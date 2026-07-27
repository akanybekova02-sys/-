import { TrackConfig, Obstacle } from '../types';

// Helper generator for peg grids
function generatePegGrid(
  startX: number,
  startY: number,
  rows: number,
  cols: number,
  spacingX: number,
  spacingY: number,
  pegRadius: number = 8
): Obstacle[] {
  const pegs: Obstacle[] = [];
  let idCounter = 1;
  for (let r = 0; r < rows; r++) {
    const isOdd = r % 2 === 1;
    const xOffset = isOdd ? spacingX / 2 : 0;
    const colsInRow = isOdd ? cols - 1 : cols;
    for (let c = 0; c < colsInRow; c++) {
      pegs.push({
        id: `peg-${r}-${c}-${idCounter++}`,
        type: 'peg',
        x: startX + xOffset + c * spacingX,
        y: startY + r * spacingY,
        radius: pegRadius,
        restitution: 0.8
      });
    }
  }
  return pegs;
}

export const TRACKS: TrackConfig[] = [
  {
    id: 'classic-downhill',
    name: 'Classic Downhill Rush (100 Countries)',
    description: 'The ultimate 100 country marble run with peg grids, rotating paddle wheels, funnel chokes, and boosters!',
    icon: 'Trophy',
    width: 900,
    height: 3800,
    gravity: 0.35,
    friction: 0.992,
    restitution: 0.7,
    startArea: {
      x: 100,
      y: 80,
      width: 700,
      height: 140
    },
    finishLine: {
      y: 3650,
      x1: 150,
      x2: 750
    },
    hasWalls: true,
    obstacles: [
      // Top funnels directing marbles into the peg matrix
      { id: 'wall-top-l', type: 'wall', x: 0, y: 220, points: [{ x: 0, y: 220 }, { x: 120, y: 320 }] },
      { id: 'wall-top-r', type: 'wall', x: 0, y: 220, points: [{ x: 900, y: 220 }, { x: 780, y: 320 }] },

      // Section 1: Peg Matrix (Plinko / Galton Board style)
      ...generatePegGrid(180, 360, 8, 11, 55, 45, 7),

      // Section 2: Rotating Paddle Wheels
      { id: 'spinner-1', type: 'spinner', x: 280, y: 880, radius: 75, rotationSpeed: 0.03, restitution: 0.9 },
      { id: 'spinner-2', type: 'spinner', x: 620, y: 880, radius: 75, rotationSpeed: -0.03, restitution: 0.9 },
      { id: 'spinner-3', type: 'spinner', x: 450, y: 1040, radius: 85, rotationSpeed: 0.04, restitution: 0.9 },

      // Elastic Bumpers
      { id: 'bumper-1', type: 'bumper', x: 160, y: 1020, radius: 32, restitution: 1.8 },
      { id: 'bumper-2', type: 'bumper', x: 740, y: 1020, radius: 32, restitution: 1.8 },

      // Section 3: ZigZag Ramps
      { id: 'ramp-1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 1220 }, { x: 650, y: 1320 }] },
      { id: 'ramp-2', type: 'wall', x: 0, y: 0, points: [{ x: 250, y: 1450 }, { x: 900, y: 1550 }] },
      { id: 'ramp-3', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 1680 }, { x: 650, y: 1780 }] },

      // Speed Boosters on Ramps
      { id: 'boost-1', type: 'booster', x: 500, y: 1300, radius: 24, boostPower: 12 },
      { id: 'boost-2', type: 'booster', x: 400, y: 1530, radius: 24, boostPower: 12 },
      { id: 'boost-3', type: 'booster', x: 500, y: 1760, radius: 24, boostPower: 12 },

      // Section 4: Double Funnel Choke
      { id: 'funnel-wall-1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 1900 }, { x: 380, y: 2050 }] },
      { id: 'funnel-wall-2', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 1900 }, { x: 520, y: 2050 }] },

      // Spinner inside funnel exit
      { id: 'spinner-funnel', type: 'spinner', x: 450, y: 2180, radius: 65, rotationSpeed: -0.05 },

      // Section 5: Dense Peg Forest & Elastic Bumpers
      ...generatePegGrid(160, 2350, 10, 12, 52, 42, 6),

      { id: 'bumper-mid-1', type: 'bumper', x: 120, y: 2500, radius: 38, restitution: 2.0 },
      { id: 'bumper-mid-2', type: 'bumper', x: 780, y: 2500, radius: 38, restitution: 2.0 },
      { id: 'bumper-mid-3', type: 'bumper', x: 450, y: 2800, radius: 45, restitution: 2.2 },

      // Section 6: Twin Teleport Portals
      { id: 'portal-in-1', type: 'teleport', x: 220, y: 2950, radius: 28, targetPortalId: 'portal-out-1' },
      { id: 'portal-out-1', type: 'teleport', x: 680, y: 3180, radius: 28 },

      { id: 'portal-in-2', type: 'teleport', x: 680, y: 2950, radius: 28, targetPortalId: 'portal-out-2' },
      { id: 'portal-out-2', type: 'teleport', x: 220, y: 3180, radius: 28 },

      // Final Sprint to Finish Line
      { id: 'final-ramp-1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 3350 }, { x: 320, y: 3450 }] },
      { id: 'final-ramp-2', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 3350 }, { x: 580, y: 3450 }] },

      { id: 'final-boost-1', type: 'booster', x: 450, y: 3520, radius: 30, boostPower: 15 }
    ]
  },
  {
    id: 'pinball-mayhem',
    name: 'Pinball & Bumper Mayhem',
    description: 'High elasticity elastic bumpers, gigantic spinners, and chaotic bouncy chaos!',
    icon: 'Zap',
    width: 900,
    height: 3000,
    gravity: 0.32,
    friction: 0.994,
    restitution: 0.85,
    startArea: {
      x: 150,
      y: 70,
      width: 600,
      height: 120
    },
    finishLine: {
      y: 2880,
      x1: 200,
      x2: 700
    },
    hasWalls: true,
    obstacles: [
      // Giant Pinball Bumpers
      { id: 'p-bump-1', type: 'bumper', x: 450, y: 350, radius: 55, restitution: 2.2 },
      { id: 'p-bump-2', type: 'bumper', x: 220, y: 550, radius: 50, restitution: 2.2 },
      { id: 'p-bump-3', type: 'bumper', x: 680, y: 550, radius: 50, restitution: 2.2 },

      // Tri-Spinners
      { id: 'p-spin-1', type: 'spinner', x: 320, y: 800, radius: 90, rotationSpeed: 0.05, restitution: 1.0 },
      { id: 'p-spin-2', type: 'spinner', x: 580, y: 800, radius: 90, rotationSpeed: -0.05, restitution: 1.0 },

      // Bumper Slingshots
      { id: 'p-bump-4', type: 'bumper', x: 120, y: 1100, radius: 45, restitution: 2.5 },
      { id: 'p-bump-5', type: 'bumper', x: 450, y: 1150, radius: 60, restitution: 2.5 },
      { id: 'p-bump-6', type: 'bumper', x: 780, y: 1100, radius: 45, restitution: 2.5 },

      // Mid Peg Field
      ...generatePegGrid(180, 1350, 6, 10, 60, 50, 8),

      // Mega Center Wheel
      { id: 'p-spin-mega', type: 'spinner', x: 450, y: 1800, radius: 120, rotationSpeed: 0.06 },

      // Boosters & Teleports
      { id: 'p-boost-1', type: 'booster', x: 200, y: 2100, radius: 30, boostPower: 16 },
      { id: 'p-boost-2', type: 'booster', x: 700, y: 2100, radius: 30, boostPower: 16 },

      { id: 'p-portal-in', type: 'teleport', x: 450, y: 2250, radius: 32, targetPortalId: 'p-portal-out' },
      { id: 'p-portal-out', type: 'teleport', x: 450, y: 2550, radius: 32 },

      { id: 'p-bump-final-1', type: 'bumper', x: 280, y: 2700, radius: 40, restitution: 2.0 },
      { id: 'p-bump-final-2', type: 'bumper', x: 620, y: 2700, radius: 40, restitution: 2.0 }
    ]
  },
  {
    id: 'battle-royale',
    name: 'Elimination Battle Royale Arena',
    description: '100 country marbles fight in a circular arena! The outer ring collapses—marbles that fall into the abyss are eliminated until only 1 winner remains!',
    icon: 'ShieldAlert',
    width: 900,
    height: 1200,
    gravity: 0.08, // Low gravity to let marbles swirl around center
    friction: 0.995,
    restitution: 0.9,
    isElimination: true,
    startArea: {
      x: 250,
      y: 250,
      width: 400,
      height: 400
    },
    finishLine: {
      y: 9999, // No finish line in elimination, last survivor wins!
      x1: 0,
      x2: 0
    },
    hasWalls: false, // Marbles can fall out of bounds!
    obstacles: [
      // Central Spinner Vortex
      { id: 'br-spinner-center', type: 'spinner', x: 450, y: 450, radius: 80, rotationSpeed: 0.04 },
      // Surrounding Bumpers pushing marbles toward edges!
      { id: 'br-bump-1', type: 'bumper', x: 450, y: 280, radius: 35, restitution: 2.0 },
      { id: 'br-bump-2', type: 'bumper', x: 450, y: 620, radius: 35, restitution: 2.0 },
      { id: 'br-bump-3', type: 'bumper', x: 280, y: 450, radius: 35, restitution: 2.0 },
      { id: 'br-bump-4', type: 'bumper', x: 620, y: 450, radius: 35, restitution: 2.0 }
    ]
  }
];
