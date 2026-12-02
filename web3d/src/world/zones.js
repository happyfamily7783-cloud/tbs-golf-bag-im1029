// Detailed zone interiors, one static batch per zone. Illustrative layout — NOT TBS's actual floor plan.
// Development/showroom shapes follow the visit photos; production zones follow report v4 (Tables 2 and 4)
// plus typical bag-factory equipment. No faces, logos, customer marks or slide content.
import { ZONES } from './layout.js';
import { createBatch } from './batch.js';
import * as P from './props.js';

const HALF_PI = Math.PI / 2;

function development(M) {
  const b = createBatch();
  const { x, z } = ZONES.dev;
  const bagMats = [M.fabA, M.fabB, M.fabC, M.body];
  // Showroom: glass cabinets of sample bags along the back wall
  [-3, 3].forEach((dx, c) => b.at({ x: x + dx, z: z - 4.5 }, () => {
    P.displayCabinet(b, M, 5.2, 2.5, 0.65, 3, (l, y) => {
      for (let i = 0; i < 6; i += 1) {
        const bx = -2.1 + i * 0.84;
        if ((i + l + c) % 3 === 0) b.at({ x: bx, y, s: 0.55 }, () => P.golfBag(b, M, { fabric: bagMats[(i + l) % 4] }));
        else b.at({ x: bx, y }, () => P.duffel(b, M, bagMats[(i + l + c) % 4], 0.5, 0.26 + (i % 2) * 0.06, 0.28));
      }
    });
  }));
  // Free-standing plinths with full-size sample bags
  [-4, -1.5, 1].forEach((dx, i) => b.at({ x: x + dx, z: z + 3.8 }, () => {
    b.box(0.8, 0.3, 0.8, M.bodyDark, 0, 0, 0);
    b.box(0.6, 0.01, 0.6, M.led, 0, 0.3, 0);
    b.at({ y: 0.31, ry: 0.4 + i * 0.5 }, () => P.golfBag(b, M, { fabric: bagMats[i] }));
  }));
  // Long meeting table and wall screen (generic content only)
  b.at({ x: x - 0.5, z: z - 0.3 }, () => {
    P.meetingTable(b, M, 5.6, 1.5, 6, { people: 3 });
    [0, 1, 2, 3].forEach((i) => b.box(0.32, 0.03 + i * 0.03, 0.24, M.paper, -2.2 + i * 0.5, 0.76, -0.2));
    b.at({ x: 1.6, y: 0.76, ry: 0.3 }, () => P.lyingBag(b, M, M.fabB));
  });
  b.at({ x: x - 5.8, z: z - 0.3, ry: HALF_PI }, () => {
    b.box(1.4, 0.5, 0.4, M.bodyDark, 0, 0, 0.1);
    b.at({ y: 0.9 }, () => P.screenWall(b, M, 2.8, 1.6));
  });
  return b.build();
}

function sampleRoom(M) {
  const b = createBatch();
  const { x, z } = ZONES.sample;
  b.at({ x: x - 1.2, z: z - 2.0 }, () => P.patternTable(b, M, 5, 2.1));
  b.at({ x: x + 3.8, z: z - 4.2 }, () => P.plotter(b, M));
  [-4.6, -2.8].forEach((dx, i) => b.at({ x: x + dx, z: z - 4.3 }, () => P.desk(b, M, { person: i === 0 })));
  b.at({ x: x - 5.3, z: z + 0.6, ry: HALF_PI }, () => P.paperRollStand(b, M));
  b.at({ x: x + 5.3, z: z - 0.2, ry: HALF_PI }, () => P.patternRack(b, M, 3.6));
  [-3.6, -1.8, 0].forEach((dx, i) => b.at({ x: x + dx, z: z + 2.4 }, () => P.sewingStation(b, M, { person: i !== 1, fabric: [M.fabA, M.fabC, M.fabB][i] })));
  // Sample bags at each stage (PPS → sale sample → COM version)
  b.at({ x: x + 3.4, z: z + 3.2 }, () => {
    b.box(2.4, 0.2, 1.0, M.bodyDark, 0, 0, 0);
    [M.paper, M.fabA, M.fabC].forEach((m, i) => b.at({ x: -0.75 + i * 0.75, y: 0.2, ry: 0.5 }, () => P.golfBag(b, M, { fabric: m })));
  });
  return b.build();
}

function techPrep(M) {
  const b = createBatch();
  const { x, z } = ZONES.techprep;
  b.at({ x, z: z + 0.8 }, () => {
    P.meetingTable(b, M, 4.4, 1.6, 4, { people: 5 });
    b.at({ y: 0.76, ry: 0.2 }, () => P.lyingBag(b, M, M.fabC));
    [0, 1, 2].forEach((i) => b.box(0.3, 0.05 + i * 0.03, 0.22, M.paper, -1.7 + i * 0.45, 0.76, 0.3));
  });
  // 12-week planning board: blank weekly grid, no figures
  b.at({ x, z: z - 4.4 }, () => {
    b.box(6.2, 2.7, 0.1, M.bodyDark, 0, 0.35, 0);
    b.box(6.0, 2.5, 0.01, M.wall, 0, 0.45, 0.055);
    for (let c = 0; c <= 12; c += 1) b.box(0.015, 2.4, 0.01, M.steel, -2.85 + c * 0.475, 0.5, 0.065);
    for (let r = 0; r < 5; r += 1) b.box(5.8, 0.015, 0.01, M.steel, 0, 0.6 + r * 0.5, 0.065);
    for (let c = 0; c < 12; c += 1) {
      for (let r = 0; r < 4; r += 1) {
        if ((c + r * 3) % 5 < 3) b.box(0.4, 0.3, 0.01, (c < 9 ? [M.accent, M.paper, M.fabA, M.carton] : [M.top, M.top, M.top, M.top])[r], -2.6 + c * 0.475, 0.7 + r * 0.5, 0.07);
      }
    }
  });
  b.at({ x: x + 4.3, z: z - 0.5, ry: -HALF_PI }, () => P.whiteboard(b, M));
  [-1.2, 1.2].forEach((dz) => b.at({ x: x - 4.6, z: z + dz, ry: HALF_PI }, () => P.binderShelf(b, M, 2.2)));
  b.at({ x: x - 3.6, z: z + 4.1 }, () => { b.box(0.7, 0.9, 0.55, M.body, 0, 0, 0); b.box(0.5, 0.02, 0.3, M.paper, 0, 0.9, 0); });
  return b.build();
}

function warehouse(M) {
  const b = createBatch();
  const { x, z } = ZONES.warehouse;
  const fab = [M.fabA, M.fabB, M.fabC, M.roll];
  // Fabric rack (4 bays × 3 levels) along the back
  b.at({ x: x - 2.5, z: z - 3.8 }, () => {
    const levels = [0.05, 1.35, 2.65];
    P.palletRack(b, M, 4, 2.6, 1.2, levels);
    levels.forEach((y, l) => {
      for (let bay = 0; bay < 4; bay += 1) {
        const bx = -3.9 + bay * 2.6;
        if ((bay + l) % 4 === 3) b.at({ x: bx, y }, () => P.cartonStack(b, M, 3, 2, 2, 0.4));
        else for (let k = 0; k < 4; k += 1) b.at({ x: bx - 0.8 + k * 0.53, y, ry: HALF_PI }, () => P.roll(b, M, 1.3, 0.2, fab[(bay + k + l) % 4]));
      }
    });
  });
  // Leather and trims rack
  b.at({ x: x - 4.2, z: z + 0.2 }, () => {
    P.palletRack(b, M, 3, 2.4, 1.1, [0.05, 1.35, 2.65]);
    [0.05, 1.35, 2.65].forEach((y, l) => [0, 1, 2].forEach((bay) => {
      if ((bay + l) % 2) b.at({ x: -2.4 + bay * 2.4, y }, () => P.cartonStack(b, M, 3, 2, 2, 0.38));
      else for (let k = 0; k < 3; k += 1) b.at({ x: -3.0 + bay * 2.4 + k * 0.6, y, ry: HALF_PI }, () => P.roll(b, M, 1.0, 0.24, M.leather));
    }));
  });
  // Hold area: lots waiting for the IQC verdict
  [-6.2, -4.6].forEach((dx, i) => b.at({ x: x + dx, z: z + 3.4 }, () => {
    P.pallet(b, M);
    for (let k = 0; k < 3; k += 1) b.at({ y: 0.15 + (k === 2 ? 0.4 : 0), x: k === 2 ? 0 : -0.22 + k * 0.44 }, () => P.roll(b, M, 1.1, 0.2, fab[(i + k) % 3]));
  }));
  b.at({ x: x - 2.7, z: z + 3.6, ry: 0.4 }, () => P.palletJack(b, M));
  // IQC: fabric inspection machine (backlit table) + trims bench with lamp
  b.at({ x: x + 4.6, z: z + 1.4 }, () => {
    P.inspectionMachine(b, M);
    b.at({ z: 1.0 }, () => P.operator(b, M, { seated: false }));
  });
  b.at({ x: x + 4.2, z: z + 4.0 }, () => {
    P.table(b, M, 2.2, 0.8, { h: 0.85, top: M.wall });
    b.at({ x: -0.7, y: 0.85, z: -0.2 }, () => P.benchLamp(b, M));
    [0, 1, 2].forEach((i) => b.box(0.25, 0.08, 0.2, [M.carton, M.paper, M.fabC][i], -0.1 + i * 0.35, 0.85, 0.05));
    b.at({ z: -0.6, ry: Math.PI }, () => P.operator(b, M, { seated: false }));
  });
  return b.build();
}

function cutting(M) {
  const b = createBatch();
  const { x, z } = ZONES.cutting;
  b.at({ x: x - 2.6, z: z + 0.6 }, () => P.autoCutter(b, M, 7.6, 2.2));
  b.at({ x: x - 2.6, z: z - 4.4, ry: Math.PI }, () => P.operator(b, M, { seated: false }));
  // Hydraulic clicker presses with dies
  [-4.4, -2.6].forEach((dz) => b.at({ x: x + 1.2, z: z + dz, ry: -HALF_PI }, () => {
    P.clickerPress(b, M);
    b.at({ z: 0.75 }, () => P.operator(b, M, { seated: false }));
  }));
  b.at({ x: x + 4.3, z: z - 4.6, ry: -HALF_PI }, () => P.diesRack(b, M));
  // Manual spreading and gluing (by hand)
  b.at({ x: x + 1.3, z: z + 2.4 }, () => P.spreadTable(b, M, 4.4, 1.4));
  [0.3, 3.4].forEach((dz) => b.at({ x: x + 0.25, z: z + dz, ry: -HALF_PI }, () => P.operator(b, M, { seated: false })));
  b.at({ x: x + 4.1, z: z + 1.6, ry: HALF_PI }, () => {
    P.glueBench(b, M, 3.2);
    [-0.9, 0.9].forEach((dx) => b.at({ x: dx, z: 0.75 }, () => P.operator(b, M, { seated: false })));
  });
  return b.build();
}

// Four sewing rows (one per cluster), 12 machines each, with a cross-aisle in the middle.
function sewing(M) {
  const b = createBatch();
  const { x, z } = ZONES.sewing;
  const fab = [M.fabA, M.fabB, M.fabC];
  [-3.8, -0.8, 2.2, 5.2].forEach((dz, row) => {
    const rz = z + dz;
    for (let i = 0; i < 12; i += 1) {
      const mx = x - 6.0 + i * 1.05 + (i >= 6 ? 1.2 : 0);
      b.at({ x: mx, z: rz }, () => P.sewingStation(b, M, { person: (i * 7 + row * 3) % 10 !== 0, fabric: fab[(i + row) % 3] }));
    }
    [-3.4, 4.1].forEach((lx) => b.at({ x: x + lx, y: 3.1, z: rz }, () => P.overheadLight(b, M, 5.8)));
    // bins of cut parts and semi-finished bags between stations
    [1, 4, 8, 10].forEach((i) => b.at({ x: x - 6.0 + i * 1.05 + (i >= 6 ? 1.2 : 0) + 0.4, z: rz + 1.25, ry: 0.1 * i }, () => P.tote(b, M, fab[(i + row) % 3])));
  });
  [[-6.9, -2.3], [-6.9, 3.7], [7.0, 0.7]].forEach(([dx, dz], i) => b.at({ x: x + dx, z: z + dz, ry: HALF_PI }, () => P.cart(b, M, [fab[i % 3], fab[(i + 1) % 3], fab[(i + 2) % 3], M.paper])));
  return b.build();
}

function packing(M) {
  const b = createBatch();
  const { x, z } = ZONES.packing;
  // 100% end-of-line inspection table under a light frame
  b.at({ x: x - 1.5, z: z - 2.8 }, () => {
    P.table(b, M, 3.0, 1.2, { h: 0.86, top: M.wall });
    P.lightFrame(b, M, 3.0);
    [-0.8, 0.5].forEach((dx, i) => b.at({ x: dx, y: 0.86, ry: 0.1 }, () => P.lyingBag(b, M, [M.fabA, M.fabC][i])));
    [-0.8, 0.6].forEach((dx) => b.at({ x: dx, z: 0.8 }, () => P.operator(b, M, { seated: false })));
  });
  b.at({ x: x + 2.2, z: z - 2.8 }, () => {
    P.table(b, M, 1.6, 1.0, { h: 0.86 });
    b.box(0.6, 0.45, 0.45, M.carton, -0.3, 0.86, 0);
    b.at({ x: 0.45, y: 0.86, z: -0.2 }, () => P.monitor(b, M, 0.4));
    b.box(0.06, 0.16, 0.06, M.bodyDark, 0.45, 0.86, 0.2).box(0.04, 0.02, 0.02, M.alert, 0.45, 1.02, 0.22); // barcode scanner
    b.at({ z: 0.8 }, () => P.operator(b, M, { seated: false }));
  });
  // Roller conveyor carrying sealed cartons
  b.at({ x: x + 0.2, z }, () => {
    P.rollerConveyor(b, M, 7.2);
    [-2.4, -0.6, 1.4].forEach((dx) => b.box(0.55, 0.42, 0.45, M.carton, dx, 0.76, 0));
  });
  [-2.6, -0.6].forEach((dx, i) => b.at({ x: x + dx, z: z + 3.4 }, () => P.cartonStack(b, M, 3, 3 - i, 2, 0.42)));
  return b.build();
}

function finishedGoods(M) {
  const b = createBatch();
  const { x, z } = ZONES.fg;
  const rackOf = (bays) => {
    P.palletRack(b, M, bays, 2.5, 1.15, [0.05, 1.4, 2.75]);
    [0.05, 1.4, 2.75].forEach((y, l) => {
      for (let i = 0; i < bays; i += 1) {
        b.at({ x: -((bays - 1) * 2.5) / 2 + i * 2.5 - 0.55, y }, () => P.cartonStack(b, M, 2, 2 + ((i + l) % 2), 2, 0.42));
        b.at({ x: -((bays - 1) * 2.5) / 2 + i * 2.5 + 0.6, y }, () => P.cartonStack(b, M, 2, 3 - ((i + l) % 2), 2, 0.42));
      }
    });
  };
  b.at({ x: x - 0.7, z: z + 5.8 }, () => rackOf(3));
  b.at({ x: x + 2.0, z: z - 6.9 }, () => rackOf(2));
  // Leather store: temperature-controlled room against mould
  b.at({ x: x - 3.3, z: z - 5.0 }, () => P.leatherRoom(b, M, 3.2, 2.6, 2.6));
  // Staging lane at the dock and a forklift
  [-1.2, 1.4].forEach((dz) => b.at({ x: x + 3.4, z: z + dz }, () => P.cartonStack(b, M, 3, 3, 2, 0.4)));
  b.at({ x: x + 0.2, z: z + 0.3, ry: HALF_PI }, () => {
    P.forklift(b, M);
    b.at({ y: 0.12, z: 1.55 }, () => P.cartonStack(b, M, 3, 2, 2, 0.4));
  });
  return b.build();
}

export function buildZones(M) {
  return [development, sampleRoom, techPrep, warehouse, cutting, sewing, packing, finishedGoods].map((fn) => fn(M));
}
