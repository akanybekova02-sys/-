import { Marble, TrackConfig, Obstacle, FinishLine, Vector2D } from '../types';
import { playSound } from '../utils/audio';

// Preload flag images into cache for fast canvas rendering
const imageCache: Map<string, HTMLImageElement> = new Map();

export function getOrCreateFlagImage(flagUrl?: string): HTMLImageElement | undefined {
  if (!flagUrl) return undefined;
  if (imageCache.has(flagUrl)) {
    return imageCache.get(flagUrl);
  }

  let targetUrl = flagUrl;
  if (flagUrl.startsWith('http') && !flagUrl.includes('flagcdn.com') && !flagUrl.includes('wsrv.nl')) {
    targetUrl = `https://wsrv.nl/?url=${encodeURIComponent(flagUrl)}&w=200&h=200&fit=cover&a=top`;
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = targetUrl;
  imageCache.set(flagUrl, img);
  return img;
}

export function preloadImages(countries: Array<import('../types').Country>): Promise<void> {
  const promises = countries.map((country) => {
    if (!country.flagUrl) return Promise.resolve();
    const img = getOrCreateFlagImage(country.flagUrl);
    if (!img) return Promise.resolve();
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();

    return new Promise<void>((resolve) => {
      const onLoad = () => {
        cleanup();
        resolve();
      };
      const onError = () => {
        cleanup();
        resolve();
      };
      const cleanup = () => {
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
      };
      img.addEventListener('load', onLoad);
      img.addEventListener('error', onError);
    });
  });

  return Promise.all(promises).then(() => undefined);
}

// Interactive Power-Up & Shockwave Physics Functions
export function applyShockwave(
  marbles: Marble[],
  x: number,
  y: number,
  force: number = 35,
  radius: number = 180
): void {
  for (const m of marbles) {
    if (m.eliminated) continue;
    const dx = m.x - x;
    const dy = m.y - y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < radius && dist > 0) {
      const nx = dx / dist;
      const ny = dy / dist;
      const factor = (1 - dist / radius) * force;
      m.vx += nx * factor;
      m.vy += ny * factor;
      m.nitroTime = 1.2; // Trigger fire speed trail
    }
  }
}

export function applyMagnetForce(
  marbles: Marble[],
  x: number,
  y: number,
  force: number = 20,
  radius: number = 220
): void {
  for (const m of marbles) {
    if (m.eliminated || m.finished) continue;
    const dx = x - m.x;
    const dy = y - m.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < radius && dist > 0) {
      const nx = dx / dist;
      const ny = dy / dist;
      const factor = (1 - dist / radius) * force;
      m.vx += nx * factor;
      m.vy += ny * factor;
    }
  }
}

export function applyBoostToMarble(m: Marble, boostX: number = 0, boostY: number = -18): void {
  m.vx += boostX;
  m.vy += boostY;
  m.nitroTime = 2.0;
}

export function initializeMarbles(
  countries: Array<import('../types').Country>,
  track: TrackConfig,
  marbleRadius: number = 18
): Marble[] {
  const { x: startX, y: startY, width: startW, height: startH } = track.startArea;

  // Shuffle countries slightly or grid them cleanly in start box
  const cols = Math.ceil(Math.sqrt(countries.length * 1.8));
  const spacingX = startW / cols;
  const rows = Math.ceil(countries.length / cols);
  const spacingY = Math.min(spacingX, startH / Math.max(rows, 1));

  return countries.map((country, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);

    const posX = startX + spacingX / 2 + col * spacingX + (Math.random() - 0.5) * 6;
    const posY = startY + spacingY / 2 + row * spacingY + (Math.random() - 0.5) * 6;

    const img = country.flagUrl ? getOrCreateFlagImage(country.flagUrl) : undefined;

    return {
      id: `marble-${country.code}-${idx}`,
      country,
      x: posX,
      y: posY,
      vx: (Math.random() - 0.5) * 1.5,
      vy: Math.random() * 0.5,
      radius: marbleRadius,
      mass: 1.0 + (Math.random() - 0.5) * 0.05,
      finished: false,
      eliminated: false,
      trail: [],
      color: country.color,
      imageObj: img
    };
  });
}

// Distance helper
function distance(x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

// Line segment distance helper
function pointToSegmentDistance(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): { dist: number; closestX: number; closestY: number; normalX: number; normalY: number } {
  const abx = bx - ax;
  const aby = by - ay;
  const ab2 = abx * abx + aby * aby;

  let t = 0;
  if (ab2 > 0) {
    t = ((px - ax) * abx + (py - ay) * aby) / ab2;
    t = Math.max(0, Math.min(1, t));
  }

  const closestX = ax + t * abx;
  const closestY = ay + t * aby;

  const dx = px - closestX;
  const dy = py - closestY;
  const dist = Math.sqrt(dx * dx + dy * dy);

  const normalX = dist > 0 ? dx / dist : 0;
  const normalY = dist > 0 ? dy / dist : -1;

  return { dist, closestX, closestY, normalX, normalY };
}

export function updatePhysics(
  marbles: Marble[],
  track: TrackConfig,
  dt: number,
  soundEnabled: boolean,
  raceTime: number,
  onMarbleFinish?: (marble: Marble, rank: number) => void,
  onMarbleEliminated?: (marble: Marble) => void,
  weather: 'clear' | 'rain' | 'snow' | 'storm' = 'clear'
): { marbles: Marble[]; finishedCount: number } {
  const subSteps = 4;
  const subDt = (dt / subSteps) * Math.min(track.gravity > 0.1 ? 1.0 : 0.8, 1.2);
  const finishY = track.finishLine.y;

  let soundCooldown = 0;

  // Track state
  const activeMarbles = marbles.filter((m) => !m.finished && !m.eliminated);
  let finishedCount = marbles.filter((m) => m.finished).length;

  for (let step = 0; step < subSteps; step++) {
    // 1. Update obstacle rotations
    for (const obstacle of track.obstacles) {
      if (obstacle.type === 'spinner') {
        obstacle.rotation = (obstacle.rotation || 0) + (obstacle.rotationSpeed || 0.03) * subDt * 60;
      }
    }

    // 2. Move active marbles & integrate gravity
    for (let i = 0; i < marbles.length; i++) {
      const m = marbles[i];
      if (m.finished || m.eliminated) continue;

      // Apply Gravity (Increased base gravity for fast thrilling downhill action)
      const effectiveGravity = Math.max(track.gravity, 0.45);
      m.vy += effectiveGravity * subDt * 80;

      // Anti-Stuck & Auto-Unstick Logic: ensure no marble gets trapped or stuck high up on the track
      const currentSpeed = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
      if (currentSpeed < 1.5 && !track.isElimination) {
        // Downward gravity nudge
        m.vy += 0.9;
        m.vx += (Math.random() - 0.5) * 2.2;
      }
      if (currentSpeed < 0.6) {
        // Active unstick impulse for jammed marbles
        m.vy += 2.2;
        m.vx += (Math.random() - 0.5) * 4.0;
      }

      // Apply Air Resistance / Friction (Modified by weather conditions)
      let effectiveFriction = track.friction;
      if (weather === 'rain') {
        effectiveFriction = Math.min(0.996, track.friction + 0.008); // Slippery track hydroplaning
        m.vx += (Math.random() - 0.5) * 0.15;
      } else if (weather === 'snow') {
        effectiveFriction = Math.max(0.970, track.friction - 0.010); // Slush resistance and drag
        m.vx += (Math.random() - 0.5) * 0.10;
      } else if (weather === 'storm') {
        effectiveFriction = Math.min(0.997, track.friction + 0.009); // Very slippery + strong wind gusts
        m.vx += (Math.random() - 0.42) * 0.45; // Storm wind push!
      }

      m.vx *= Math.pow(effectiveFriction, subDt * 60);
      m.vy *= Math.pow(effectiveFriction, subDt * 60);

      // Handle Nitro Boost & Shield timers
      if (m.nitroTime && m.nitroTime > 0) {
        m.nitroTime -= subDt;
        m.vy += 1.2; // extra downward acceleration
        if (m.nitroTime <= 0) m.nitroTime = 0;
      }
      if (m.shieldTime && m.shieldTime > 0) {
        m.shieldTime -= subDt;
        if (m.shieldTime <= 0) m.shieldTime = 0;
      }

      // Higher Terminal velocity cap for thrilling fast-paced races
      const maxSpeed = (m.nitroTime && m.nitroTime > 0) ? 38 : 28;
      const speed = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
      if (speed > maxSpeed) {
        m.vx = (m.vx / speed) * maxSpeed;
        m.vy = (m.vy / speed) * maxSpeed;
      }

      m.x += m.vx * subDt * 60;
      m.y += m.vy * subDt * 60;

      // Record trail for top fast marbles
      if (step === 0 && speed > 6) {
        m.trail.push({ x: m.x, y: m.y });
        if (m.trail.length > 8) m.trail.shift();
      } else if (m.trail.length > 0 && speed <= 6) {
        m.trail.shift();
      }

      // Check Elimination Mode boundaries
      if (track.isElimination) {
        const arenaCenterX = track.width / 2;
        const arenaCenterY = 450;
        const distFromCenter = distance(m.x, m.y, arenaCenterX, arenaCenterY);
        const maxArenaRadius = 400 - Math.min(raceTime * 2.5, 220); // Ring shrinks over time!

        if (distFromCenter > maxArenaRadius + m.radius) {
          m.eliminated = true;
          if (soundEnabled) playSound.eliminated();
          if (onMarbleEliminated) onMarbleEliminated(m);
        }
      }

      // Check Finish Line (Downhill Tracks)
      if (!track.isElimination && m.y >= finishY && !m.finished) {
        if (m.x >= track.finishLine.x1 && m.x <= track.finishLine.x2) {
          m.finished = true;
          finishedCount++;
          m.finishTime = raceTime;
          m.finishRank = finishedCount;

          if (soundEnabled && finishedCount <= 3) {
            playSound.finish();
          }

          if (onMarbleFinish) {
            onMarbleFinish(m, finishedCount);
          }
        }
      }

      // Track Side Wall Collisions
      if (track.hasWalls) {
        if (m.x - m.radius < 0) {
          m.x = m.radius;
          m.vx = Math.abs(m.vx) * track.restitution;
        } else if (m.x + m.radius > track.width) {
          m.x = track.width - m.radius;
          m.vx = -Math.abs(m.vx) * track.restitution;
        }
        if (m.y - m.radius < 0) {
          m.y = m.radius;
          m.vy = Math.abs(m.vy) * track.restitution;
        }
      }
    }

    // 3. Marble-to-Obstacle Collisions
    for (let i = 0; i < marbles.length; i++) {
      const m = marbles[i];
      if (m.eliminated) continue; // Finished marbles still interact with obstacles & walls

      for (const obs of track.obstacles) {
        if (obs.type === 'peg' || obs.type === 'bumper') {
          const obsR = obs.radius || 10;
          const d = distance(m.x, m.y, obs.x, obs.y);
          const minDist = m.radius + obsR;

          if (d < minDist && d > 0) {
            const nx = (m.x - obs.x) / d;
            const ny = (m.y - obs.y) / d;

            // Separate
            const overlap = minDist - d;
            m.x += nx * overlap;
            m.y += ny * overlap;

            // Reflect velocity with restitution
            const dot = m.vx * nx + m.vy * ny;
            if (dot < 0) {
              const bounciness = obs.type === 'bumper' ? (obs.restitution || 2.0) : track.restitution;
              m.vx -= (1 + bounciness) * dot * nx;
              m.vy -= (1 + bounciness) * dot * ny;

              if (soundEnabled && soundCooldown <= 0) {
                if (obs.type === 'bumper') playSound.bumper();
                else playSound.clack(0.3);
                soundCooldown = 2;
              }
            }
          }
        } else if (obs.type === 'booster') {
          const obsR = obs.radius || 25;
          const d = distance(m.x, m.y, obs.x, obs.y);
          if (d < m.radius + obsR) {
            const boost = obs.boostPower || 12;
            m.vy += boost * 0.2; // Push downwards
            m.vx += (Math.random() - 0.5) * 2;
            if (soundEnabled && soundCooldown <= 0) {
              playSound.boost();
              soundCooldown = 4;
            }
          }
        } else if (obs.type === 'teleport' && obs.targetPortalId) {
          const obsR = obs.radius || 25;
          const d = distance(m.x, m.y, obs.x, obs.y);
          if (d < m.radius + obsR) {
            const targetPortal = track.obstacles.find((o) => o.id === obs.targetPortalId);
            if (targetPortal) {
              m.x = targetPortal.x;
              m.y = targetPortal.y + m.radius + 10;
              m.vy = Math.abs(m.vy) + 4; // Eject downwards
              if (soundEnabled) playSound.boost();
            }
          }
        } else if (obs.type === 'wall' && obs.points && obs.points.length >= 2) {
          for (let p = 0; p < obs.points.length - 1; p++) {
            const p1 = obs.points[p];
            const p2 = obs.points[p + 1];
            
            const abx = p2.x - p1.x;
            const aby = p2.y - p1.y;
            const abLen2 = abx * abx + aby * aby;
            if (abLen2 === 0) continue;

            // Projection parameter
            let t = ((m.x - p1.x) * abx + (m.y - p1.y) * aby) / abLen2;
            t = Math.max(0, Math.min(1, t));

            const closestX = p1.x + t * abx;
            const closestY = p1.y + t * aby;

            const dx = m.x - closestX;
            const dy = m.y - closestY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < m.radius) {
              let nx = dist > 0 ? dx / dist : -aby / Math.sqrt(abLen2);
              let ny = dist > 0 ? dy / dist : abx / Math.sqrt(abLen2);

              // Check if velocity vector is moving into the wall normal
              let dot = m.vx * nx + m.vy * ny;

              // If marble penetrated through the segment (moving in direction of normal)
              if (dot > 0) {
                nx = -nx;
                ny = -ny;
                dot = -dot;
              }

              // Separate marble from wall
              const overlap = m.radius - dist;
              m.x += nx * overlap;
              m.y += ny * overlap;

              if (dot < 0) {
                const bounciness = track.restitution;
                m.vx -= (1 + bounciness) * dot * nx;
                m.vy -= (1 + bounciness) * dot * ny;

                if (soundEnabled && soundCooldown <= 0) {
                  playSound.clack(0.2);
                  soundCooldown = 2;
                }
              }
            }
          }
        } else if (obs.type === 'spinner') {
          const spinR = obs.radius || 60;
          const d = distance(m.x, m.y, obs.x, obs.y);
          if (d < spinR + m.radius) {
            // Rotating paddle wheel hit
            const angle = Math.atan2(m.y - obs.y, m.x - obs.x);
            const rot = obs.rotation || 0;
            const rotSpeed = (obs.rotationSpeed || 0.04) * 50;

            const nx = Math.cos(angle);
            const ny = Math.sin(angle);

            // Separate
            const overlap = spinR + m.radius - d;
            m.x += nx * overlap * 0.5;
            m.y += ny * overlap * 0.5;

            // Tangential velocity push
            const tangX = -ny * rotSpeed;
            const tangY = nx * rotSpeed;

            m.vx += tangX * 0.4;
            m.vy += tangY * 0.4;

            if (soundEnabled && soundCooldown <= 0) {
              playSound.clack(0.4);
              soundCooldown = 2;
            }
          }
        }
      }
    }

    // 4. Marble-to-Marble Elastic Collisions
    for (let i = 0; i < activeMarbles.length; i++) {
      const m1 = activeMarbles[i];
      for (let j = i + 1; j < activeMarbles.length; j++) {
        const m2 = activeMarbles[j];

        const dx = m2.x - m1.x;
        const dy = m2.y - m1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = m1.radius + m2.radius;

        if (dist < minDist && dist > 0) {
          const nx = dx / dist;
          const ny = dy / dist;

          // Positional overlap resolution
          const overlap = 0.5 * (minDist - dist);
          m1.x -= nx * overlap;
          m1.y -= ny * overlap;
          m2.x += nx * overlap;
          m2.y += ny * overlap;

          // Relative velocity along normal
          const kx = m1.vx - m2.vx;
          const ky = m1.vy - m2.vy;
          const p = 2 * (nx * kx + ny * ky) / (m1.mass + m2.mass);

          if (p > 0) {
            m1.vx -= p * m2.mass * nx * track.restitution;
            m1.vy -= p * m2.mass * ny * track.restitution;
            m2.vx += p * m1.mass * nx * track.restitution;
            m2.vy += p * m1.mass * ny * track.restitution;

            if (soundEnabled && soundCooldown <= 0 && p > 1.5) {
              playSound.clack(Math.min(p / 10, 0.6));
              soundCooldown = 3;
            }
          }
        }
      }
    }

    if (soundCooldown > 0) soundCooldown--;
  }

  return { marbles, finishedCount };
}
