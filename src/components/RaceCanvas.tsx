import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Marble, TrackConfig, GameSettings } from '../types';

interface RaceCanvasProps {
  marbles: Marble[];
  track: TrackConfig;
  settings: GameSettings;
  onSelectMarble: (marble: Marble) => void;
  winnerMarble: Marble | null;
  onUpdateSettings?: (newSettings: Partial<GameSettings>) => void;
}

export const RaceCanvas: React.FC<RaceCanvasProps> = ({
  marbles,
  track,
  settings,
  onSelectMarble,
  winnerMarble,
  onUpdateSettings
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
  const cameraXRef = useRef<number>(track.width / 2);
  const cameraYRef = useRef<number>(100);
  const confettiTriggeredRef = useRef<boolean>(false);
  const weatherParticlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    length: number;
    alpha: number;
    sway: number;
  }>>([]);

  // Fullscreen event listener
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(() => {});
      }
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullScreen(false);
    }
  };

  // Trigger confetti when a winner is crowned!
  useEffect(() => {
    if (winnerMarble && !confettiTriggeredRef.current) {
      confettiTriggeredRef.current = true;
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
      });
    }
    if (!winnerMarble) {
      confettiTriggeredRef.current = false;
    }
  }, [winnerMarble]);

  // Main canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      // 1. Calculate Target Focal Point & Dynamic Zoom Scale for ALL Marbles (Including Winners)
      const baseScale = width / track.width;
      // All non-eliminated marbles (including winners who finished and those still racing)
      const targetMarbles = marbles.filter((m) => !m.eliminated);

      let minX = Infinity, maxX = -Infinity;
      let minY = Infinity, maxY = -Infinity;
      let sumX = 0, sumY = 0;

      for (const m of targetMarbles) {
        if (m.x < minX) minX = m.x;
        if (m.x > maxX) maxX = m.x;
        if (m.y < minY) minY = m.y;
        if (m.y > maxY) maxY = m.y;
        sumX += m.x;
        sumY += m.y;
      }

      let targetX = track.width / 2;
      let targetY = 100;
      let effectiveZoom = settings.cameraMode === 'full' ? 1.0 : (settings.zoomLevel || 1.8);

      let focusedMarble: Marble | null = null;
      if (settings.focusedMarbleId) {
        focusedMarble = marbles.find((m) => m.id === settings.focusedMarbleId) || null;
      }

      if (focusedMarble) {
        // Explicitly selected single marble
        targetX = focusedMarble.x;
        targetY = focusedMarble.y;
      } else if (settings.cameraMode === 'leader') {
        // Leader single marble (highest Y value)
        const lead = targetMarbles.length > 0 ? targetMarbles.reduce((p, c) => (c.y > p.y ? c : p)) : null;
        if (lead) {
          targetX = lead.x;
          targetY = lead.y;
        }
      } else if (settings.cameraMode === 'full') {
        targetX = track.width / 2;
        targetY = track.height / 2;
      } else {
        // Default 'group' mode: Center on ALL marbles (including winners)
        if (targetMarbles.length > 0) {
          targetX = (minX + maxX) / 2;
          targetY = (minY + maxY) / 2;

          // Compute zoom required to fit ALL marbles and winners on screen
          const spreadW = Math.max(200, (maxX - minX) + 140);
          const spreadH = Math.max(250, (maxY - minY) + 180);

          const fitZoomX = width / (spreadW * baseScale);
          const fitZoomY = height / (spreadH * baseScale);
          const autoFitZoom = Math.min(fitZoomX, fitZoomY);

          // Allow zooming out automatically to fit all balls including winners
          effectiveZoom = Math.min(settings.zoomLevel || 1.8, Math.max(0.5, autoFitZoom));
        }
      }

      // Viewport dimension in world units
      const effectiveScale = baseScale * effectiveZoom;
      const viewW = width / effectiveScale;
      const viewH = height / effectiveScale;

      // Clamp camera focal point
      const minCamX = viewW / 2;
      const maxCamX = Math.max(minCamX, track.width - viewW / 2);
      const clampedTargetX = Math.max(minCamX, Math.min(targetX, maxCamX));

      const minCamY = viewH / 2;
      const maxCamY = Math.max(minCamY, track.height - viewH / 2);
      const clampedTargetY = Math.max(minCamY, Math.min(targetY, maxCamY));

      // Smooth camera lerp
      cameraXRef.current += (clampedTargetX - cameraXRef.current) * 0.12;
      cameraYRef.current += (clampedTargetY - cameraYRef.current) * 0.12;

      const camX = cameraXRef.current;
      const camY = cameraYRef.current;

      ctx.save();
      ctx.clearRect(0, 0, width, height);

      // Background Arena Pattern
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      if (settings.cameraMode === 'full') {
        const fullScaleY = height / track.height;
        ctx.scale(baseScale, fullScaleY);
      } else {
        ctx.scale(effectiveScale, effectiveScale);
        ctx.translate(viewW / 2 - camX, viewH / 2 - camY);
      }

      // Grid Lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < track.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, track.height);
        ctx.stroke();
      }

      // 2. Draw Track Side Walls
      if (track.hasWalls) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 8;
        ctx.shadowColor = '#0284c7';
        ctx.shadowBlur = 12;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, track.height);
        ctx.moveTo(track.width, 0);
        ctx.lineTo(track.width, track.height);
        ctx.stroke();

        ctx.shadowBlur = 0;
      }

      // 3. Draw Track Obstacles
      for (const obs of track.obstacles) {
        if (obs.type === 'peg') {
          const r = obs.radius || 8;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, r, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(obs.x - r * 0.3, obs.y - r * 0.3, 1, obs.x, obs.y, r);
          grad.addColorStop(0, '#f8fafc');
          grad.addColorStop(0.6, '#94a3b8');
          grad.addColorStop(1, '#475569');
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else if (obs.type === 'bumper') {
          const r = obs.radius || 35;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, r, 0, Math.PI * 2);
          ctx.fillStyle = '#f43f5e';
          ctx.shadowColor = '#f43f5e';
          ctx.shadowBlur = 15;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(obs.x, obs.y, r * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = '#ffe4e6';
          ctx.fill();

          ctx.shadowBlur = 0;
        } else if (obs.type === 'spinner') {
          const r = obs.radius || 60;
          const rot = obs.rotation || 0;

          ctx.save();
          ctx.translate(obs.x, obs.y);
          ctx.rotate(rot);

          // Blades
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 4;

          const numBlades = 4;
          for (let b = 0; b < numBlades; b++) {
            ctx.rotate((Math.PI * 2) / numBlades);
            ctx.fillRect(-8, 0, 16, r);
            ctx.strokeRect(-8, 0, 16, r);
          }

          // Center Hub
          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.fillStyle = '#334155';
          ctx.fill();
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.restore();
        } else if (obs.type === 'booster') {
          const r = obs.radius || 25;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, r, 0, Math.PI * 2);
          ctx.fillStyle = '#10b981';
          ctx.shadowColor = '#10b981';
          ctx.shadowBlur = 15;
          ctx.fill();

          // Arrow symbol
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(obs.x, obs.y + r * 0.5);
          ctx.lineTo(obs.x - r * 0.4, obs.y - r * 0.2);
          ctx.lineTo(obs.x + r * 0.4, obs.y - r * 0.2);
          ctx.closePath();
          ctx.fill();

          ctx.shadowBlur = 0;
        } else if (obs.type === 'teleport') {
          const r = obs.radius || 25;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, r, 0, Math.PI * 2);
          ctx.fillStyle = '#8b5cf6';
          ctx.shadowColor = '#a855f7';
          ctx.shadowBlur = 18;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(obs.x, obs.y, r * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = '#f5d0fe';
          ctx.fill();

          ctx.shadowBlur = 0;
        } else if (obs.type === 'wall' && obs.points) {
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          for (let p = 0; p < obs.points.length; p++) {
            const pt = obs.points[p];
            if (p === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
      }

      // 4. Draw Finish Line Banner
      if (!track.isElimination) {
        const fy = track.finishLine.y;
        const fx1 = track.finishLine.x1;
        const fx2 = track.finishLine.x2;

        // Checkered pattern
        const squareSize = 16;
        for (let x = fx1; x < fx2; x += squareSize) {
          for (let row = 0; row < 2; row++) {
            const isBlack = (Math.floor(x / squareSize) + row) % 2 === 0;
            ctx.fillStyle = isBlack ? '#000000' : '#ffffff';
            ctx.fillRect(x, fy + row * squareSize, squareSize, squareSize);
          }
        }

        // Finish Banner Posts
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(fx1, fy - 20);
        ctx.lineTo(fx1, fy + 40);
        ctx.moveTo(fx2, fy - 20);
        ctx.lineTo(fx2, fy + 40);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FINISH LINE', (fx1 + fx2) / 2, fy - 10);
      }

      // 5. Draw Marbles Trails
      for (const m of marbles) {
        if (m.trail && m.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(m.trail[0].x, m.trail[0].y);
          for (let t = 1; t < m.trail.length; t++) {
            ctx.lineTo(m.trail[t].x, m.trail[t].y);
          }
          ctx.strokeStyle = m.color;
          ctx.lineWidth = m.radius * 0.8;
          ctx.globalAlpha = 0.35;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }
      }

      // 6. Draw Marbles (Flag Spheres with Rolling Animation)
      const sortedMarbles = [...marbles].sort((a, b) => {
        if (a.id === settings.focusedMarbleId) return 1;
        if (b.id === settings.focusedMarbleId) return -1;
        return a.y - b.y;
      });

      for (const m of sortedMarbles) {
        if (m.eliminated) continue;

        ctx.save();
        ctx.translate(m.x, m.y);

        // Calculate visual rolling angle based on position & movement
        const isPortraitCategory = settings.skinCategory === 'footballers' || settings.skinCategory === 'animals';
        const rollAngle = isPortraitCategory ? 0 : (m.x * 0.08 + m.y * 0.08);
        ctx.rotate(rollAngle);

        // Circular clip path for Flag
        ctx.beginPath();
        ctx.arc(0, 0, m.radius, 0, Math.PI * 2);
        ctx.clip();

        // Draw Flag Image or Fallback Color & Avatar Emoji
        const hasImage = m.imageObj && m.imageObj.complete && m.imageObj.naturalWidth > 0;

        if (hasImage && m.imageObj) {
          ctx.fillStyle = m.color || '#1e293b';
          ctx.fillRect(-m.radius, -m.radius, m.radius * 2, m.radius * 2);
          ctx.drawImage(m.imageObj, -m.radius, -m.radius, m.radius * 2, m.radius * 2);
        } else {
          ctx.fillStyle = m.color || '#334155';
          ctx.fillRect(-m.radius, -m.radius, m.radius * 2, m.radius * 2);

          if (m.country.avatarEmoji) {
            ctx.fillStyle = '#ffffff';
            ctx.font = `bold ${Math.round(m.radius * 1.1)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(m.country.avatarEmoji, 0, 0);
          } else {
            ctx.fillStyle = '#ffffff';
            ctx.font = `bold ${Math.round(m.radius * 0.7)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(m.country.code.slice(0, 3).toUpperCase(), 0, 0);
          }
        }

        // Circular ring border for sharp player face outlines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, m.radius - 1, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore(); // Restore marble rotation transform

        // 3D Glass Sphere Highlight Overlay
        ctx.save();
        ctx.translate(m.x, m.y);
        const glassGrad = ctx.createRadialGradient(
          -m.radius * 0.3,
          -m.radius * 0.3,
          1,
          0,
          0,
          m.radius
        );
        glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
        glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.08)');
        glassGrad.addColorStop(0.9, 'rgba(0, 0, 0, 0.25)');
        glassGrad.addColorStop(1, 'rgba(0, 0, 0, 0.55)');

        ctx.fillStyle = glassGrad;
        ctx.beginPath();
        ctx.arc(0, 0, m.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Outer Border
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);

        if (m.id === settings.focusedMarbleId) {
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 4;
          ctx.stroke();

          // Selection indicator ring
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius + 6, 0, Math.PI * 2);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (m.country.code === settings.favoriteCountryCode) {
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 3;
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Country/Player label badge below marble if labels are on
        if (settings.showLabels) {
          const labelText = m.country.name.split(' ')[0];
          ctx.font = 'bold 9px sans-serif';
          const tw = Math.max(32, ctx.measureText(labelText).width + 8);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
          ctx.fillRect(m.x - tw / 2, m.y + m.radius + 2, tw, 13);
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText(labelText, m.x, m.y + m.radius + 11);
        }
      }

      // --- Draw Dynamic Weather Particles Overlay ---
      if (settings.weather && settings.weather !== 'clear') {
        const weather = settings.weather;

        // Atmospheric Tint for Storm / Rain / Snow
        if (weather === 'storm') {
          ctx.fillStyle = 'rgba(8, 12, 28, 0.35)';
          ctx.fillRect(0, 0, track.width, track.height);

          // Occasional Lightning Flash
          if (Math.random() < 0.015) {
            ctx.fillStyle = 'rgba(238, 242, 255, 0.4)';
            ctx.fillRect(0, 0, track.width, track.height);
          }
        } else if (weather === 'rain') {
          ctx.fillStyle = 'rgba(12, 20, 38, 0.15)';
          ctx.fillRect(0, 0, track.width, track.height);
        } else if (weather === 'snow') {
          ctx.fillStyle = 'rgba(220, 235, 255, 0.06)';
          ctx.fillRect(0, 0, track.width, track.height);
        }

        // Initialize particle pool if needed
        if (weatherParticlesRef.current.length < 160) {
          weatherParticlesRef.current = Array.from({ length: 160 }, () => ({
            x: Math.random() * track.width,
            y: Math.random() * track.height,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 10 + 5,
            size: Math.random() * 3 + 1,
            length: Math.random() * 15 + 8,
            alpha: Math.random() * 0.5 + 0.4,
            sway: Math.random() * Math.PI * 2
          }));
        }

        ctx.save();
        for (const p of weatherParticlesRef.current) {
          if (weather === 'rain') {
            p.vx = -1.5;
            p.vy = 16 + p.size * 2;
            p.x += p.vx;
            p.y += p.vy;

            if (p.y > track.height) { p.y = -20; p.x = Math.random() * track.width; }
            if (p.x < 0) p.x = track.width;

            ctx.strokeStyle = `rgba(186, 230, 253, ${p.alpha * 0.8})`;
            ctx.lineWidth = Math.max(1, p.size * 0.6);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.vx * 0.8, p.y + p.length);
            ctx.stroke();
          } else if (weather === 'snow') {
            p.sway += 0.04;
            p.vx = Math.sin(p.sway) * 1.2;
            p.vy = 2.2 + p.size * 0.6;
            p.x += p.vx;
            p.y += p.vy;

            if (p.y > track.height) { p.y = -10; p.x = Math.random() * track.width; }

            ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2);
            ctx.fill();
          } else if (weather === 'storm') {
            p.vx = -4.8; // Gale wind push
            p.vy = 22 + p.size * 3;
            p.x += p.vx;
            p.y += p.vy;

            if (p.y > track.height) { p.y = -30; p.x = Math.random() * (track.width + 200); }
            if (p.x < -50) p.x = track.width + 50;

            ctx.strokeStyle = `rgba(224, 242, 254, ${p.alpha * 0.9})`;
            ctx.lineWidth = Math.max(1.2, p.size * 0.8);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.vx * 1.2, p.y + p.length * 1.3);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      ctx.restore(); // Camera transform restore
      ctx.restore(); // Base context restore

      animFrameId = requestAnimationFrame(render);
    };

    animFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animFrameId);
  }, [marbles, track, settings]);

  // Click on marble to focus camera
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = (e.clientX - rect.left) * (canvas.width / rect.width);
    const clickY = (e.clientY - rect.top) * (canvas.height / rect.height);

    const zoom = settings.cameraMode === 'full' ? 1.0 : (settings.zoomLevel || 1.8);
    const baseScale = canvas.width / track.width;

    let worldX: number;
    let worldY: number;

    if (settings.cameraMode === 'full') {
      const fullScaleY = canvas.height / track.height;
      worldX = clickX / baseScale;
      worldY = clickY / fullScaleY;
    } else {
      const effectiveScale = baseScale * zoom;
      const viewW = canvas.width / effectiveScale;
      const viewH = canvas.height / effectiveScale;

      const camX = cameraXRef.current;
      const camY = cameraYRef.current;

      worldX = clickX / effectiveScale + (camX - viewW / 2);
      worldY = clickY / effectiveScale + (camY - viewH / 2);
    }

    // Find clicked marble
    const clicked = marbles.find(
      (m) => Math.hypot(m.x - worldX, m.y - worldY) < m.radius + 12
    );

    if (clicked) {
      onSelectMarble(clicked);
    }
  };

  // Find currently followed marble info badge
  const activeMarbles = marbles.filter((m) => !m.finished && !m.eliminated);
  let followedMarble: Marble | null = null;
  if (settings.focusedMarbleId) {
    followedMarble = marbles.find((m) => m.id === settings.focusedMarbleId) || null;
  }
  if (!followedMarble && activeMarbles.length > 0) {
    followedMarble = activeMarbles.reduce((prev, curr) => (curr.y > prev.y ? curr : prev));
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center bg-slate-950 overflow-hidden select-none ${
        isFullScreen ? 'fixed inset-0 z-50 w-screen h-screen' : ''
      }`}
    >
      <canvas
        ref={canvasRef}
        width={900}
        height={650}
        onClick={handleCanvasClick}
        className="w-full h-full object-contain cursor-pointer shadow-2xl rounded-xl border border-slate-800"
      />

      {/* Floating On-Canvas Quick Controls (Zoom, Camera Mode, Slow Speed & Fullscreen) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/95 border border-slate-700/80 backdrop-blur-md px-4 py-2 rounded-2xl shadow-2xl flex flex-wrap items-center justify-center gap-3 z-10 text-xs">
        {/* Following Badge */}
        {followedMarble && (
          <div className="flex items-center gap-2 border-r border-slate-700 pr-3 text-amber-300 font-bold">
            <img
              src={followedMarble.country.flagUrl}
              alt={followedMarble.country.name}
              className="w-5 h-3.5 object-cover rounded shadow"
            />
            <span className="hidden sm:inline text-[11px] truncate max-w-[120px]">
              {followedMarble.country.name}
            </span>
          </div>
        )}

        {/* Slow Motion Crawl Toggle */}
        {onUpdateSettings && (
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold px-1">🐢</span>
            {[0.1, 0.25, 0.5, 1.0].map((spd) => (
              <button
                key={spd}
                onClick={() => onUpdateSettings({ simSpeed: spd })}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold transition-all ${
                  settings.simSpeed === spd
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {spd === 0.1 ? '0.1x' : spd === 0.25 ? '0.25x' : spd === 0.5 ? '0.5x' : '1.0x'}
              </button>
            ))}
          </div>
        )}

        {/* Camera Mode Selection Bar */}
        {onUpdateSettings && (
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => onUpdateSettings({ cameraMode: 'group', focusedMarbleId: null })}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                settings.cameraMode === 'group'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="View all balls and winners together"
            >
              All Balls 🌐
            </button>
            <button
              onClick={() => onUpdateSettings({ cameraMode: 'leader' })}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                settings.cameraMode === 'leader'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Follow lead #1 ball"
            >
              Leader 🥇
            </button>
            <button
              onClick={() => onUpdateSettings({ cameraMode: 'full', zoomLevel: 1.0 })}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                settings.cameraMode === 'full'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Full track overview"
            >
              Overview 🗺️
            </button>
          </div>
        )}

        {/* Dynamic Zoom Level Buttons */}
        {onUpdateSettings && (
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold px-1">🔍</span>
            {[
              { label: '1x', val: 1.0 },
              { label: '1.8x', val: 1.8 },
              { label: '2.5x', val: 2.5 },
              { label: '4.0x', val: 4.0 }
            ].map((z) => (
              <button
                key={z.val}
                onClick={() => onUpdateSettings({ zoomLevel: z.val })}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold transition-all ${
                  settings.zoomLevel === z.val
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        )}

        {/* Weather Overlay Selector */}
        {onUpdateSettings && (
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'clear', label: '☀️ Clear' },
              { id: 'rain', label: '🌧️ Rain' },
              { id: 'snow', label: '❄️ Snow' },
              { id: 'storm', label: '🌩️ Storm' }
            ].map((w) => (
              <button
                key={w.id}
                onClick={() => onUpdateSettings({ weather: w.id as any })}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                  settings.weather === w.id
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        )}

        {/* Fullscreen Toggle Button */}
        <button
          onClick={toggleFullScreen}
          className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-slate-700/80 ${
            isFullScreen
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
              : 'bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700'
          }`}
          title="Toggle Full Screen Mode"
        >
          {isFullScreen ? 'Exit Fullscreen ↙' : 'Full Screen ⛶'}
        </button>
      </div>

      {/* Winner Spotlight Overlay */}
      {winnerMarble && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900/90 border-2 border-amber-400 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce z-20">
          <img
            src={winnerMarble.country.flagUrl}
            alt={winnerMarble.country.name}
            className="w-10 h-7 object-cover rounded shadow"
          />
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              🏆 WINNER CROWNED!
            </div>
            <div className="text-lg font-black text-white">
              {winnerMarble.country.name}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

