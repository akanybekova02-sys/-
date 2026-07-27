import React, { useEffect, useRef } from 'react';
import { Trophy, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Marble } from '../types';

interface VictoryModalProps {
  topMarbles: Marble[];
  onPlayAgain: () => void;
  coinsEarned: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  decay: number;
  gravity: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  exploded: boolean;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  topMarbles,
  onPlayAgain,
  coinsEarned
}) => {
  const winner = topMarbles[0];
  const second = topMarbles[1];
  const third = topMarbles[2];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Trigger confetti burst on mount + interval
  useEffect(() => {
    const fireConfetti = () => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6', '#eab308']
      });
    };

    fireConfetti();
    const interval = setInterval(fireConfetti, 2500);

    return () => clearInterval(interval);
  }, []);

  // Dedicated Particle Fireworks Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];
    const rockets: FireworkRocket[] = [];

    const colors = [
      '#f59e0b', '#fbbf24', '#f43f5e', '#ec4899',
      '#a855f7', '#3b82f6', '#06b6d4', '#10b981', '#34d399'
    ];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Spawn rockets
    const spawnRocket = () => {
      const x = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
      const targetY = Math.random() * (canvas.height * 0.4) + canvas.height * 0.1;
      rockets.push({
        x,
        y: canvas.height,
        targetY,
        vx: (Math.random() - 0.5) * 2,
        vy: -(Math.random() * 4 + 10),
        color: colors[Math.floor(Math.random() * colors.length)],
        exploded: false
      });
    };

    // Explosion function
    const explode = (x: number, y: number, color: string) => {
      const particleCount = 45 + Math.floor(Math.random() * 25);
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const speed = Math.random() * 6 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1.0,
          color,
          size: Math.random() * 3.5 + 1.5,
          decay: Math.random() * 0.02 + 0.015,
          gravity: 0.12
        });
      }
    };

    // Spawn initial rockets
    spawnRocket();
    spawnRocket();

    let frame = 0;
    const render = () => {
      frame++;
      // Semi-transparent background overwrite for glowing motion trails
      ctx.fillStyle = 'rgba(2, 6, 23, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (frame % 35 === 0) {
        spawnRocket();
      }

      // Update & render rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;

        // Draw rocket path spark
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fill();

        // Trail spark
        particles.push({
          x: r.x,
          y: r.y,
          vx: (Math.random() - 0.5) * 0.5,
          vy: Math.random() * 1.5 + 0.5,
          alpha: 0.8,
          color: r.color,
          size: 1.5,
          decay: 0.05,
          gravity: 0.02
        });

        // Check explosion
        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update & render explosion particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.98; // Drag
        p.vy *= 0.98;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Glowing halo effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fade-in">
      {/* Particle Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      />

      <div className="bg-slate-900 border-2 border-amber-400 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-white shadow-2xl flex flex-col gap-6 relative overflow-hidden z-10">
        {/* Decorative Background Rays */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Title */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="p-3 bg-amber-400/10 rounded-2xl border border-amber-400/30 text-amber-400 mb-1">
            <Trophy className="w-10 h-10 animate-bounce" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wider bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
            RACE FINISHED!
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            100 Countries Marble Race Simulation Complete
          </p>
        </div>

        {/* Podium Top 3 */}
        <div className="grid grid-cols-3 gap-3 items-end pt-4 pb-2">
          {/* 2nd Place */}
          {second && (
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex flex-col items-center text-center gap-2">
              <span className="text-xs font-black text-slate-300">#2 SILVER</span>
              {second.country.flagUrl ? (
                <img
                  src={second.country.flagUrl}
                  alt={second.country.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-cover rounded-full shadow border border-slate-700"
                />
              ) : (
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-slate-800 border border-slate-700 font-bold">
                  {second.country.avatarEmoji || '🥈'}
                </div>
              )}
              <span className="text-xs font-bold truncate max-w-[90px] text-slate-200">
                {second.country.name}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {second.finishTime?.toFixed(1)}s
              </span>
            </div>
          )}

          {/* 1st Place Champion */}
          {winner && (
            <div className="bg-gradient-to-b from-amber-500/20 to-slate-950 p-4 rounded-2xl border-2 border-amber-400 flex flex-col items-center text-center gap-2 -translate-y-3 shadow-xl shadow-amber-500/10">
              <CrownIcon className="w-6 h-6 text-amber-400" />
              {winner.country.flagUrl ? (
                <img
                  src={winner.country.flagUrl}
                  alt={winner.country.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 object-cover rounded-full shadow-2xl border-2 border-amber-400"
                />
              ) : (
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl bg-amber-500/20 border-2 border-amber-400 font-bold">
                  {winner.country.avatarEmoji || '👑'}
                </div>
              )}
              <span className="text-sm font-black text-amber-300 truncate max-w-[110px]">
                {winner.country.name}
              </span>
              <span className="text-xs font-mono font-bold text-amber-400">
                {winner.finishTime?.toFixed(1)}s
              </span>
            </div>
          )}

          {/* 3rd Place */}
          {third && (
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex flex-col items-center text-center gap-2">
              <span className="text-xs font-black text-amber-600">#3 BRONZE</span>
              {third.country.flagUrl ? (
                <img
                  src={third.country.flagUrl}
                  alt={third.country.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-cover rounded-full shadow border border-slate-700"
                />
              ) : (
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-slate-800 border border-slate-700 font-bold">
                  {third.country.avatarEmoji || '🥉'}
                </div>
              )}
              <span className="text-xs font-bold truncate max-w-[90px] text-slate-200">
                {third.country.name}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {third.finishTime?.toFixed(1)}s
              </span>
            </div>
          )}
        </div>

        {/* Prediction Coins Reward */}
        {coinsEarned > 0 && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-center justify-between text-emerald-300 text-xs font-bold">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
              <span>Correct Prediction Reward!</span>
            </div>
            <span className="text-amber-400 font-extrabold text-sm">
              +{coinsEarned} Coins
            </span>
          </div>
        )}

        {/* Play Again Button */}
        <button
          onClick={onPlayAgain}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl shadow-amber-500/20 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>RACE AGAIN</span>
        </button>
      </div>
    </div>
  );
};

function CrownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5z" />
    </svg>
  );
}
