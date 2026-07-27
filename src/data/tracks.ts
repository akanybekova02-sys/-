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
    id: 'mega-grand-labyrinth',
    name: '🏰 Гигантский Лабиринт: 10 Этажей (Mega Labyrinth)',
    description: 'Огромный 10-этажный лабиринт с ускоряющими поворотами, вращающимися воротами, порталами и трамплинами! Все 100 стран преодолевают супер-марафон!',
    icon: 'Compass',
    width: 900,
    height: 5200,
    gravity: 0.54,
    friction: 0.995,
    restitution: 0.78,
    startArea: {
      x: 100,
      y: 80,
      width: 700,
      height: 140
    },
    finishLine: {
      y: 5050,
      x1: 100,
      x2: 800
    },
    hasWalls: true,
    obstacles: [
      // Floor 1: High Velocity Entry Funnel
      { id: 'm-f1-l', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 220 }, { x: 220, y: 340 }] },
      { id: 'm-f1-r', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 220 }, { x: 680, y: 340 }] },

      // Floor 2: Serpent ZigZag Corridors with Nitro Boosters
      { id: 'm-f2-w1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 440 }, { x: 680, y: 520 }] },
      { id: 'm-f2-w2', type: 'wall', x: 0, y: 0, points: [{ x: 220, y: 640 }, { x: 900, y: 720 }] },
      { id: 'm-f2-w3', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 840 }, { x: 680, y: 920 }] },
      { id: 'm-f2-b1', type: 'booster', x: 640, y: 510, radius: 28, boostPower: 18 },
      { id: 'm-f2-b2', type: 'booster', x: 260, y: 710, radius: 28, boostPower: 18 },
      { id: 'm-f2-b3', type: 'booster', x: 640, y: 910, radius: 28, boostPower: 18 },

      // Floor 3: Rotating Gate Wheels & Elastic Bumpers
      { id: 'm-f3-s1', type: 'spinner', x: 250, y: 1100, radius: 75, rotationSpeed: 0.05, restitution: 0.9 },
      { id: 'm-f3-s2', type: 'spinner', x: 650, y: 1100, radius: 75, rotationSpeed: -0.05, restitution: 0.9 },
      { id: 'm-f3-s3', type: 'spinner', x: 450, y: 1280, radius: 85, rotationSpeed: 0.06, restitution: 0.9 },
      { id: 'm-f3-bump1', type: 'bumper', x: 120, y: 1280, radius: 35, restitution: 2.2 },
      { id: 'm-f3-bump2', type: 'bumper', x: 780, y: 1280, radius: 35, restitution: 2.2 },

      // Floor 4: Vertical Multi-Chamber Split & Peg Grid
      { id: 'm-f4-v1', type: 'wall', x: 0, y: 0, points: [{ x: 300, y: 1420 }, { x: 300, y: 1720 }] },
      { id: 'm-f4-v2', type: 'wall', x: 0, y: 0, points: [{ x: 600, y: 1420 }, { x: 600, y: 1720 }] },
      ...generatePegGrid(80, 1450, 6, 4, 45, 45, 7),
      ...generatePegGrid(350, 1450, 6, 5, 45, 45, 7),
      ...generatePegGrid(650, 1450, 6, 4, 45, 45, 7),

      // Floor 5: Teleport Portal Crossing
      { id: 'm-f5-p-in1', type: 'teleport', x: 180, y: 1850, radius: 30, targetPortalId: 'm-f5-p-out1' },
      { id: 'm-f5-p-out1', type: 'teleport', x: 720, y: 2150, radius: 30 },
      { id: 'm-f5-p-in2', type: 'teleport', x: 720, y: 1850, radius: 30, targetPortalId: 'm-f5-p-out2' },
      { id: 'm-f5-p-out2', type: 'teleport', x: 180, y: 2150, radius: 30 },

      // Floor 6: Funnel Chokes & Spinner Vortex
      { id: 'm-f6-fn1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 2320 }, { x: 360, y: 2480 }] },
      { id: 'm-f6-fn2', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 2320 }, { x: 540, y: 2480 }] },
      { id: 'm-f6-spin', type: 'spinner', x: 450, y: 2600, radius: 95, rotationSpeed: 0.06 },

      // Floor 7: Double Diamond Ramp Cascade
      { id: 'm-f7-r1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 2800 }, { x: 620, y: 2920 }] },
      { id: 'm-f7-r2', type: 'wall', x: 0, y: 0, points: [{ x: 280, y: 3060 }, { x: 900, y: 3180 }] },
      { id: 'm-f7-b1', type: 'booster', x: 580, y: 2910, radius: 28, boostPower: 18 },
      { id: 'm-f7-b2', type: 'booster', x: 320, y: 3170, radius: 28, boostPower: 18 },

      // Floor 8: Plinko Peg Forest & Bumper Slingshots
      ...generatePegGrid(140, 3320, 8, 12, 52, 42, 7),
      { id: 'm-f8-bmp1', type: 'bumper', x: 180, y: 3720, radius: 45, restitution: 2.2 },
      { id: 'm-f8-bmp2', type: 'bumper', x: 720, y: 3720, radius: 45, restitution: 2.2 },

      // Floor 9: Triple Spiral Spinners & Speed Corridors
      { id: 'm-f9-s1', type: 'spinner', x: 250, y: 3950, radius: 80, rotationSpeed: -0.06 },
      { id: 'm-f9-s2', type: 'spinner', x: 650, y: 3950, radius: 80, rotationSpeed: 0.06 },
      { id: 'm-f9-s3', type: 'spinner', x: 450, y: 4180, radius: 90, rotationSpeed: -0.07 },

      // Floor 10: Grand Final Funnel & Sprint Finish Gates
      { id: 'm-f10-w1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 4400 }, { x: 650, y: 4520 }] },
      { id: 'm-f10-w2', type: 'wall', x: 0, y: 0, points: [{ x: 250, y: 4660 }, { x: 900, y: 4780 }] },
      { id: 'm-f10-b1', type: 'booster', x: 300, y: 4920, radius: 32, boostPower: 20 },
      { id: 'm-f10-b2', type: 'booster', x: 600, y: 4920, radius: 32, boostPower: 20 },
      { id: 'm-f10-gw-l', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 4900 }, { x: 100, y: 5050 }] },
      { id: 'm-f10-gw-r', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 4900 }, { x: 800, y: 5050 }] }
    ]
  },
  {
    id: 'crazy-labyrinth',
    name: '🌀 Запутанный Лабиринт (Marble Maze)',
    description: 'Увлекательный многоуровневый лабиринт с узкими коридорами, вращающимися воротами, ускорителями и порталами!',
    icon: 'Compass',
    width: 900,
    height: 3800,
    gravity: 0.52,
    friction: 0.994,
    restitution: 0.75,
    startArea: {
      x: 120,
      y: 80,
      width: 660,
      height: 140
    },
    finishLine: {
      y: 3660,
      x1: 100,
      x2: 800
    },
    hasWalls: true,
    obstacles: [
      // Top Funnel Entry into Labyrinth Level 1
      { id: 'lab-top-l', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 220 }, { x: 220, y: 340 }] },
      { id: 'lab-top-r', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 220 }, { x: 680, y: 340 }] },

      // Labyrinth Level 1: ZigZag Corridor Maze
      { id: 'lab-w1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 440 }, { x: 680, y: 520 }] },
      { id: 'lab-w2', type: 'wall', x: 0, y: 0, points: [{ x: 220, y: 640 }, { x: 900, y: 720 }] },
      { id: 'lab-w3', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 840 }, { x: 680, y: 920 }] },

      // Speed Boosters at Maze Corner Turns
      { id: 'lab-boost1', type: 'booster', x: 640, y: 510, radius: 28, boostPower: 16 },
      { id: 'lab-boost2', type: 'booster', x: 260, y: 710, radius: 28, boostPower: 16 },
      { id: 'lab-boost3', type: 'booster', x: 640, y: 910, radius: 28, boostPower: 16 },

      // Labyrinth Level 2: Spinning Maze Doors & Bumper Barriers
      { id: 'lab-spin1', type: 'spinner', x: 250, y: 1100, radius: 75, rotationSpeed: 0.04, restitution: 0.9 },
      { id: 'lab-spin2', type: 'spinner', x: 650, y: 1100, radius: 75, rotationSpeed: -0.04, restitution: 0.9 },
      { id: 'lab-spin3', type: 'spinner', x: 450, y: 1280, radius: 85, rotationSpeed: 0.05, restitution: 0.9 },

      { id: 'lab-bump1', type: 'bumper', x: 120, y: 1280, radius: 35, restitution: 2.2 },
      { id: 'lab-bump2', type: 'bumper', x: 780, y: 1280, radius: 35, restitution: 2.2 },

      // Labyrinth Level 3: Vertical Chamber Dividers & Peg Matrix
      { id: 'lab-vert1', type: 'wall', x: 0, y: 0, points: [{ x: 300, y: 1420 }, { x: 300, y: 1720 }] },
      { id: 'lab-vert2', type: 'wall', x: 0, y: 0, points: [{ x: 600, y: 1420 }, { x: 600, y: 1720 }] },

      ...generatePegGrid(100, 1450, 6, 4, 45, 45, 7),
      ...generatePegGrid(350, 1450, 6, 5, 45, 45, 7),
      ...generatePegGrid(650, 1450, 6, 4, 45, 45, 7),

      // Labyrinth Level 4: Teleport Portal Network
      { id: 'lab-port-in1', type: 'teleport', x: 180, y: 1850, radius: 30, targetPortalId: 'lab-port-out1' },
      { id: 'lab-port-out1', type: 'teleport', x: 720, y: 2150, radius: 30 },

      { id: 'lab-port-in2', type: 'teleport', x: 720, y: 1850, radius: 30, targetPortalId: 'lab-port-out2' },
      { id: 'lab-port-out2', type: 'teleport', x: 180, y: 2150, radius: 30 },

      // Labyrinth Level 5: Spiral Funnels & Bumper Slingshots
      { id: 'lab-funnel1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 2320 }, { x: 380, y: 2480 }] },
      { id: 'lab-funnel2', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 2320 }, { x: 520, y: 2480 }] },

      { id: 'lab-spin-mid', type: 'spinner', x: 450, y: 2600, radius: 95, rotationSpeed: 0.06 },

      ...generatePegGrid(160, 2750, 8, 12, 52, 42, 7),

      { id: 'lab-bump-mid1', type: 'bumper', x: 200, y: 3150, radius: 45, restitution: 2.2 },
      { id: 'lab-bump-mid2', type: 'bumper', x: 700, y: 3150, radius: 45, restitution: 2.2 },

      // Final Mega Boosters to the Finish Gate
      { id: 'lab-final-boost1', type: 'booster', x: 320, y: 3420, radius: 32, boostPower: 18 },
      { id: 'lab-final-boost2', type: 'booster', x: 580, y: 3420, radius: 32, boostPower: 18 },

      { id: 'lab-final-wall-l', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 3500 }, { x: 100, y: 3660 }] },
      { id: 'lab-final-wall-r', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 3500 }, { x: 800, y: 3660 }] }
    ]
  },
  {
    id: 'classic-downhill',
    name: '⚡ Fast Downhill Rush (100 Countries)',
    description: 'Скоростной спуск для 100 стран! Мячи стремительно пролетают препятствия и финишируют без задержек.',
    icon: 'Trophy',
    width: 900,
    height: 3800,
    gravity: 0.50,
    friction: 0.993,
    restitution: 0.75,
    startArea: {
      x: 100,
      y: 80,
      width: 700,
      height: 140
    },
    finishLine: {
      y: 3650,
      x1: 100,
      x2: 800
    },
    hasWalls: true,
    obstacles: [
      // Top funnels directing marbles into the peg matrix
      { id: 'wall-top-l', type: 'wall', x: 0, y: 220, points: [{ x: 0, y: 220 }, { x: 150, y: 320 }] },
      { id: 'wall-top-r', type: 'wall', x: 0, y: 220, points: [{ x: 900, y: 220 }, { x: 750, y: 320 }] },

      // Section 1: Peg Matrix (Plinko / Galton Board style)
      ...generatePegGrid(180, 360, 8, 11, 55, 45, 7),

      // Section 2: Rotating Paddle Wheels
      { id: 'spinner-1', type: 'spinner', x: 280, y: 880, radius: 75, rotationSpeed: 0.04, restitution: 0.9 },
      { id: 'spinner-2', type: 'spinner', x: 620, y: 880, radius: 75, rotationSpeed: -0.04, restitution: 0.9 },
      { id: 'spinner-3', type: 'spinner', x: 450, y: 1040, radius: 85, rotationSpeed: 0.05, restitution: 0.9 },

      // Elastic Bumpers
      { id: 'bumper-1', type: 'bumper', x: 160, y: 1020, radius: 32, restitution: 2.0 },
      { id: 'bumper-2', type: 'bumper', x: 740, y: 1020, radius: 32, restitution: 2.0 },

      // Section 3: ZigZag Ramps
      { id: 'ramp-1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 1220 }, { x: 650, y: 1340 }] },
      { id: 'ramp-2', type: 'wall', x: 0, y: 0, points: [{ x: 250, y: 1450 }, { x: 900, y: 1570 }] },
      { id: 'ramp-3', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 1680 }, { x: 650, y: 1800 }] },

      // Speed Boosters on Ramps
      { id: 'boost-1', type: 'booster', x: 500, y: 1300, radius: 26, boostPower: 16 },
      { id: 'boost-2', type: 'booster', x: 400, y: 1530, radius: 26, boostPower: 16 },
      { id: 'boost-3', type: 'booster', x: 500, y: 1760, radius: 26, boostPower: 16 },

      // Section 4: Double Funnel Choke
      { id: 'funnel-wall-1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 1900 }, { x: 360, y: 2050 }] },
      { id: 'funnel-wall-2', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 1900 }, { x: 540, y: 2050 }] },

      // Spinner inside funnel exit
      { id: 'spinner-funnel', type: 'spinner', x: 450, y: 2180, radius: 65, rotationSpeed: -0.06 },

      // Section 5: Dense Peg Forest & Elastic Bumpers
      ...generatePegGrid(160, 2350, 10, 12, 52, 42, 6),

      { id: 'bumper-mid-1', type: 'bumper', x: 120, y: 2500, radius: 38, restitution: 2.2 },
      { id: 'bumper-mid-2', type: 'bumper', x: 780, y: 2500, radius: 38, restitution: 2.2 },
      { id: 'bumper-mid-3', type: 'bumper', x: 450, y: 2800, radius: 45, restitution: 2.2 },

      // Section 6: Twin Teleport Portals
      { id: 'portal-in-1', type: 'teleport', x: 220, y: 2950, radius: 28, targetPortalId: 'portal-out-1' },
      { id: 'portal-out-1', type: 'teleport', x: 680, y: 3180, radius: 28 },

      { id: 'portal-in-2', type: 'teleport', x: 680, y: 2950, radius: 28, targetPortalId: 'portal-out-2' },
      { id: 'portal-out-2', type: 'teleport', x: 220, y: 3180, radius: 28 },

      // Final Sprint to Finish Line
      { id: 'final-ramp-1', type: 'wall', x: 0, y: 0, points: [{ x: 0, y: 3350 }, { x: 300, y: 3450 }] },
      { id: 'final-ramp-2', type: 'wall', x: 0, y: 0, points: [{ x: 900, y: 3350 }, { x: 600, y: 3450 }] },

      { id: 'final-boost-1', type: 'booster', x: 450, y: 3520, radius: 32, boostPower: 18 }
    ]
  },
  {
    id: 'pinball-mayhem',
    name: '🎯 Pinball Bumper Mayhem',
    description: 'Высочайшая упругость бамперов, быстрые вращатели и гигантские отскоки!',
    icon: 'Zap',
    width: 900,
    height: 3000,
    gravity: 0.48,
    friction: 0.995,
    restitution: 0.85,
    startArea: {
      x: 150,
      y: 70,
      width: 600,
      height: 120
    },
    finishLine: {
      y: 2880,
      x1: 150,
      x2: 750
    },
    hasWalls: true,
    obstacles: [
      // Giant Pinball Bumpers
      { id: 'p-bump-1', type: 'bumper', x: 450, y: 350, radius: 55, restitution: 2.4 },
      { id: 'p-bump-2', type: 'bumper', x: 220, y: 550, radius: 50, restitution: 2.4 },
      { id: 'p-bump-3', type: 'bumper', x: 680, y: 550, radius: 50, restitution: 2.4 },

      // Tri-Spinners
      { id: 'p-spin-1', type: 'spinner', x: 320, y: 800, radius: 90, rotationSpeed: 0.06, restitution: 1.0 },
      { id: 'p-spin-2', type: 'spinner', x: 580, y: 800, radius: 90, rotationSpeed: -0.06, restitution: 1.0 },

      // Bumper Slingshots
      { id: 'p-bump-4', type: 'bumper', x: 120, y: 1100, radius: 45, restitution: 2.5 },
      { id: 'p-bump-5', type: 'bumper', x: 450, y: 1150, radius: 60, restitution: 2.5 },
      { id: 'p-bump-6', type: 'bumper', x: 780, y: 1100, radius: 45, restitution: 2.5 },

      // Mid Peg Field
      ...generatePegGrid(180, 1350, 6, 10, 60, 50, 8),

      // Mega Center Wheel
      { id: 'p-spin-mega', type: 'spinner', x: 450, y: 1800, radius: 120, rotationSpeed: 0.07 },

      // Boosters & Teleports
      { id: 'p-boost-1', type: 'booster', x: 200, y: 2100, radius: 32, boostPower: 18 },
      { id: 'p-boost-2', type: 'booster', x: 700, y: 2100, radius: 32, boostPower: 18 },

      { id: 'p-portal-in', type: 'teleport', x: 450, y: 2250, radius: 32, targetPortalId: 'p-portal-out' },
      { id: 'p-portal-out', type: 'teleport', x: 450, y: 2550, radius: 32 },

      { id: 'p-bump-final-1', type: 'bumper', x: 280, y: 2700, radius: 40, restitution: 2.2 },
      { id: 'p-bump-final-2', type: 'bumper', x: 620, y: 2700, radius: 40, restitution: 2.2 }
    ]
  },
  {
    id: 'battle-royale',
    name: '👑 Elimination Arena (Выбывание)',
    description: '100 стран сражаются на круглом арене! Внешний ринг сужается, падающие шары выбывают!',
    icon: 'ShieldAlert',
    width: 900,
    height: 1200,
    gravity: 0.12, // Swirling gravity around center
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
      y: 9999, // Last survivor wins!
      x1: 0,
      x2: 0
    },
    hasWalls: false,
    obstacles: [
      { id: 'br-spinner-center', type: 'spinner', x: 450, y: 450, radius: 80, rotationSpeed: 0.05 },
      { id: 'br-bump-1', type: 'bumper', x: 450, y: 280, radius: 35, restitution: 2.2 },
      { id: 'br-bump-2', type: 'bumper', x: 450, y: 620, radius: 35, restitution: 2.2 },
      { id: 'br-bump-3', type: 'bumper', x: 280, y: 450, radius: 35, restitution: 2.2 },
      { id: 'br-bump-4', type: 'bumper', x: 620, y: 450, radius: 35, restitution: 2.2 }
    ]
  }
];
