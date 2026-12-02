// Detailed, generic equipment drawn into a static batch at the local origin.
// Shapes follow typical bag-factory equipment and the field photos; no logos, no faces, no brand marks.
// Convention: an operator's working side is local +z, facing -z toward the equipment.

import * as THREE from 'three';

const HALF_PI = Math.PI / 2;
const RIM = new THREE.TorusGeometry(0.28, 0.02, 5, 18).rotateX(HALF_PI);

/* ------------------------------------------------------------ people & furniture */
export function operator(b, M, { seated = true } = {}) {
  if (seated) {
    b.box(0.13, 0.12, 0.42, M.shirt, -0.1, 0.42, -0.16).box(0.13, 0.12, 0.42, M.shirt, 0.1, 0.42, -0.16);
    b.box(0.11, 0.44, 0.12, M.bodyDark, -0.1, 0, -0.36).box(0.11, 0.44, 0.12, M.bodyDark, 0.1, 0, -0.36);
    b.box(0.36, 0.5, 0.22, M.shirt, 0, 0.52, 0.02, { rx: -0.12 });
    b.box(0.08, 0.08, 0.34, M.shirt, -0.22, 0.86, -0.18, { rx: 0.35 }).box(0.08, 0.08, 0.34, M.shirt, 0.22, 0.86, -0.18, { rx: 0.35 });
    b.sphere(0.11, M.head, 0, 1.17, -0.06);
    return;
  }
  b.box(0.13, 0.82, 0.15, M.bodyDark, -0.1, 0, 0).box(0.13, 0.82, 0.15, M.bodyDark, 0.1, 0, 0);
  b.box(0.38, 0.6, 0.22, M.shirt, 0, 0.82, 0);
  b.box(0.08, 0.56, 0.08, M.shirt, -0.24, 0.86, -0.04, { rx: 0.25 }).box(0.08, 0.56, 0.08, M.shirt, 0.24, 0.86, -0.04, { rx: 0.25 });
  b.sphere(0.12, M.head, 0, 1.56, 0);
}

// Office chair, back on local +z (sitter faces -z).
export function chair(b, M, mat = M.bodyDark) {
  b.box(0.5, 0.03, 0.05, M.steel, 0, 0.04, 0).box(0.05, 0.03, 0.5, M.steel, 0, 0.04, 0);
  b.cyl(0.03, 0.4, M.steel, 0, 0.05, 0, { seg: 6 });
  b.box(0.46, 0.08, 0.44, mat, 0, 0.44, 0);
  b.box(0.42, 0.46, 0.06, mat, 0, 0.56, 0.22, { rx: -0.1 });
}

export function stool(b, M) {
  b.cyl(0.03, 0.42, M.steel, 0, 0, 0, { seg: 6 });
  b.box(0.36, 0.03, 0.06, M.steel, 0, 0.02, 0).box(0.06, 0.03, 0.36, M.steel, 0, 0.02, 0);
  b.cyl(0.19, 0.06, M.bodyDark, 0, 0.42, 0, { seg: 12 });
  b.box(0.34, 0.24, 0.05, M.bodyDark, 0, 0.5, 0.18);
}

// Rectangular table: top at h, length along x.
export function table(b, M, len, wid, { h = 0.74, top = M.wood, legs = M.steel } = {}) {
  b.box(len, 0.05, wid, top, 0, h - 0.05, 0);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => b.box(0.06, h - 0.05, 0.06, legs, sx * (len / 2 - 0.08), 0, sz * (wid / 2 - 0.08)));
}

export function meetingTable(b, M, len, wid, perSide, { people = 0 } = {}) {
  b.box(len, 0.06, wid, M.wood, 0, 0.7, 0);
  b.box(0.12, 0.7, wid * 0.6, M.bodyDark, -len / 3, 0, 0).box(0.12, 0.7, wid * 0.6, M.bodyDark, len / 3, 0, 0);
  for (let i = 0; i < perSide; i += 1) {
    const x = -len / 2 + (len / perSide) * (i + 0.5);
    b.at({ x, z: -wid / 2 - 0.4, ry: Math.PI }, () => { chair(b, M); if (i < people) operator(b, M); });
    b.at({ x, z: wid / 2 + 0.4 }, () => { chair(b, M); if (i + perSide < people) operator(b, M); });
  }
}

export function monitor(b, M, w = 0.6) {
  b.box(0.22, 0.02, 0.16, M.bodyDark, 0, 0, 0).box(0.05, 0.3, 0.04, M.bodyDark, 0, 0.02, -0.02);
  b.box(w + 0.04, w * 0.6, 0.03, M.bodyDark, 0, 0.18, 0);
  b.box(w, w * 0.6 - 0.04, 0.01, M.screen, 0, 0.2, 0.017);
}

export function desk(b, M, { person = false } = {}) {
  table(b, M, 1.5, 0.75);
  b.at({ x: -0.25, y: 0.74, z: -0.15 }, () => monitor(b, M));
  b.at({ x: 0.45, y: 0.74, z: -0.15 }, () => monitor(b, M, 0.45));
  b.box(0.45, 0.02, 0.15, M.bodyDark, -0.2, 0.74, 0.15);
  b.at({ z: 0.75 }, () => { chair(b, M); if (person) operator(b, M); });
}

/* ------------------------------------------------------------ bags & goods */
export function golfBag(b, M, { fabric = M.body, trim = M.bodyDark } = {}) {
  b.cyl(0.29, 0.08, M.rubber, 0, 0, 0, { seg: 14 });
  b.cyl(0.26, 0.95, fabric, 0, 0.06, 0, { seg: 14 });
  b.cyl(0.3, 0.14, trim, 0, 0.98, 0, { seg: 14 });
  b.cyl(0.25, 0.01, M.rubber, 0, 1.115, 0, { seg: 14 }); // open top, dark inside
  b.geo(RIM, M.accent, 0, 1.12, 0);
  b.box(0.48, 0.05, 0.025, trim, 0, 1.1, 0).box(0.025, 0.05, 0.48, trim, 0, 1.1, 0); // club dividers
  b.box(0.32, 0.5, 0.1, trim, 0, 0.22, 0.27);
  b.box(0.2, 0.18, 0.08, trim, 0, 0.62, 0.26);
  b.box(0.07, 0.78, 0.05, M.bodyDark, 0, 0.18, -0.29, { rx: 0.12 });
  b.cyl(0.014, 0.85, M.steel, 0.12, 0.05, -0.2, { seg: 5, rx: -0.28 }).cyl(0.014, 0.85, M.steel, -0.12, 0.05, -0.2, { seg: 5, rx: -0.28 });
}

// Bag lying on its side, axis along x.
export function lyingBag(b, M, fabric = M.body) {
  b.at({ y: 0.27, rz: -HALF_PI }, () => {
    b.cyl(0.26, 1.0, fabric, 0, -0.5, 0, { seg: 12 });
    b.cyl(0.3, 0.14, M.bodyDark, 0, 0.42, 0, { seg: 12 });
  });
}

export function duffel(b, M, mat, w = 0.5, h = 0.28, d = 0.26) {
  b.box(w, h, d, mat, 0, 0, 0);
  b.box(w * 0.92, 0.05, d * 1.02, M.bodyDark, 0, h * 0.55, 0);
  b.box(w * 0.6, 0.03, 0.03, M.bodyDark, 0, h + 0.09, 0);
  b.box(0.03, 0.1, 0.03, M.bodyDark, -w * 0.3, h, 0).box(0.03, 0.1, 0.03, M.bodyDark, w * 0.3, h, 0);
}

// Horizontal roll centred on the origin, axis along local x, resting on y = 0.
export function roll(b, M, len, r, mat) {
  b.cyl(r, len, mat, -len / 2, r, 0, { rz: -HALF_PI, seg: 12 });
  b.cyl(r * 0.28, len + 0.06, M.paper, -len / 2 - 0.03, r, 0, { rz: -HALF_PI, seg: 8 });
}

export function pallet(b, M) {
  for (let i = 0; i < 5; i += 1) b.box(1.2, 0.03, 0.16, M.roll, 0, 0.12, -0.42 + i * 0.21);
  [-0.5, 0, 0.5].forEach((x) => b.box(0.12, 0.12, 1.0, M.roll, x, 0, 0));
}

export function cartonStack(b, M, nx, ny, nz, s = 0.38) {
  pallet(b, M);
  for (let i = 0; i < nx; i += 1) for (let j = 0; j < ny; j += 1) for (let k = 0; k < nz; k += 1) {
    b.box(s * 0.97, s * 0.8, s * 0.97, M.carton, -((nx - 1) * s) / 2 + i * s, 0.15 + j * s * 0.8, -((nz - 1) * s) / 2 + k * s);
  }
  b.box(nx * s * 0.6, 0.004, 0.05, M.paper, 0, 0.15 + ny * s * 0.8, 0); // strap
}

export function tote(b, M, mat) {
  b.box(0.5, 0.28, 0.36, M.bodyDark, 0, 0, 0);
  b.box(0.44, 0.06, 0.3, mat, 0, 0.24, 0);
}

export function cart(b, M, mats) {
  [[-0.35, -0.22], [0.35, -0.22], [-0.35, 0.22], [0.35, 0.22]].forEach(([x, z]) => b.cyl(0.06, 0.04, M.rubber, x, 0.06, z - 0.02, { rx: HALF_PI, seg: 8 }));
  b.box(0.9, 0.05, 0.6, M.steel, 0, 0.12, 0).box(0.9, 0.04, 0.6, M.steel, 0, 0.62, 0);
  b.box(0.04, 1.0, 0.04, M.steel, -0.43, 0.12, -0.28).box(0.04, 1.0, 0.04, M.steel, -0.43, 0.12, 0.28);
  b.box(0.04, 0.04, 0.6, M.steel, -0.43, 1.1, 0);
  mats.forEach((m, i) => b.at({ x: i % 2 ? 0.2 : -0.18, y: i < 2 ? 0.17 : 0.66 }, () => tote(b, M, m)));
}

/* ------------------------------------------------------------ development & sample */
// Glass showroom cabinet; fill(level, x) places goods on each shelf.
export function displayCabinet(b, M, w, h, d, levels, fill) {
  b.box(w, 0.16, d, M.bodyDark, 0, 0, 0);
  b.box(w, h, 0.04, M.wall, 0, 0, -d / 2);
  b.box(w, 0.1, d, M.bodyDark, 0, h, 0);
  b.box(w - 0.1, 0.02, 0.04, M.led, 0, h - 0.02, d / 2 - 0.08);
  [-w / 2, w / 2].forEach((x) => b.box(0.05, h, d, M.steel, x, 0, 0));
  for (let i = 0; i < 3; i += 1) b.box(0.03, h - 0.16, 0.03, M.steel, -w / 2 + (w / 3) * (i + 0.5) + w / 6, 0.16, d / 2 - 0.01);
  b.box(w, h - 0.16, 0.01, M.glass, 0, 0.16, d / 2);
  const gap = (h - 0.3) / levels;
  for (let l = 0; l < levels; l += 1) {
    const y = 0.16 + l * gap;
    if (l > 0) b.box(w - 0.1, 0.02, d - 0.08, M.glass, 0, y, 0);
    fill(l, y);
  }
}

export function screenWall(b, M, w, h) {
  b.box(w + 0.1, h + 0.1, 0.06, M.bodyDark, 0, 0, 0);
  b.box(w, h, 0.01, M.screen, 0, 0.05, 0.035);
  b.box(w * 0.5, 0.04, 0.01, M.glow, -w * 0.18, h * 0.72, 0.04); // generic title bar, no content
  b.box(w * 0.7, 0.025, 0.01, M.glow, -w * 0.08, h * 0.5, 0.04);
  b.box(w * 0.6, 0.025, 0.01, M.glow, -w * 0.13, h * 0.38, 0.04);
}

export function patternTable(b, M, len, wid) {
  table(b, M, len, wid, { h: 0.9, top: M.wall, legs: M.bodyDark });
  b.box(len - 0.3, 0.004, wid - 0.25, M.paper, 0, 0.9, 0);
  [[-1.4, -0.3, 0.7, 0.5, 0.3], [-0.4, 0.25, 0.9, 0.4, -0.2], [0.7, -0.2, 0.6, 0.6, 0.6], [1.5, 0.3, 0.5, 0.35, 0]].forEach(([x, z, w, d, r]) => {
    if (Math.abs(x) + w / 2 < len / 2) b.box(w, 0.006, d, M.carton, x, 0.905, z, { ry: r });
  });
  b.box(1.0, 0.012, 0.05, M.steel, 0.2, 0.91, -wid / 2 + 0.25, { ry: 0.1 });
}

export function plotter(b, M) {
  b.box(0.06, 0.72, 0.4, M.bodyDark, -0.9, 0, 0).box(0.06, 0.72, 0.4, M.bodyDark, 0.9, 0, 0);
  b.box(2.0, 0.34, 0.45, M.body, 0, 0.72, 0);
  b.box(1.8, 0.02, 0.5, M.paper, 0, 0.6, 0.35, { rx: 0.5 });
  b.box(0.2, 0.08, 0.04, M.led, 0.8, 0.95, 0.22);
}

export function paperRollStand(b, M) {
  b.box(0.06, 1.1, 0.4, M.steel, -0.8, 0, 0).box(0.06, 1.1, 0.4, M.steel, 0.8, 0, 0);
  b.cyl(0.18, 1.56, M.paper, -0.78, 0.92, 0, { rz: -HALF_PI, seg: 14 });
}

export function patternRack(b, M, len) {
  b.box(0.06, 2.0, 0.5, M.steel, -len / 2, 0, 0).box(0.06, 2.0, 0.5, M.steel, len / 2, 0, 0);
  b.box(len, 0.04, 0.04, M.steel, 0, 1.9, 0);
  for (let x = -len / 2 + 0.2; x < len / 2 - 0.1; x += 0.22) {
    b.box(0.012, 0.12, 0.012, M.steel, x, 1.78, 0);
    b.box(0.008, 0.62 + ((x * 7) % 0.2), 0.48, M.carton, x, 1.16 - ((x * 7) % 0.2), 0);
  }
}

export function whiteboard(b, M) {
  b.box(0.05, 1.9, 0.05, M.steel, -0.95, 0, 0).box(0.05, 1.9, 0.05, M.steel, 0.95, 0, 0);
  b.box(0.5, 0.04, 0.05, M.steel, -0.95, 0.06, 0).box(0.5, 0.04, 0.05, M.steel, 0.95, 0.06, 0);
  b.box(1.8, 1.0, 0.03, M.paper, 0, 0.85, 0);
  b.box(1.86, 0.03, 0.05, M.steel, 0, 1.85, 0).box(1.86, 0.05, 0.08, M.steel, 0, 0.82, 0.02);
}

export function binderShelf(b, M, w) {
  b.box(w, 2.0, 0.04, M.bodyDark, 0, 0, -0.18);
  [-w / 2, w / 2].forEach((x) => b.box(0.04, 2.0, 0.4, M.bodyDark, x, 0, 0));
  const mats = [M.fabA, M.fabB, M.carton, M.fabC, M.paper];
  [0.05, 0.7, 1.35].forEach((y, l) => {
    b.box(w, 0.03, 0.4, M.bodyDark, 0, y, 0);
    for (let i = 0; i < Math.floor(w / 0.09) - 2; i += 1) {
      b.box(0.07, 0.42 - (i % 3) * 0.03, 0.3, mats[(i + l) % mats.length], -w / 2 + 0.12 + i * 0.09, y + 0.03, 0);
    }
  });
}

/* ------------------------------------------------------------ sewing */
export function sewingStation(b, M, { person = true, fabric = M.fabA } = {}) {
  table(b, M, 1.05, 0.6, { h: 0.76, top: M.wood });
  b.box(0.26, 0.2, 0.22, M.bodyDark, 0.25, 0.45, 0); // motor
  b.box(0.04, 0.04, 0.2, M.bodyDark, -0.2, 0.06, 0.15); // pedal
  b.box(0.5, 0.06, 0.2, M.steel, -0.05, 0.76, -0.02); // bed
  b.box(0.1, 0.3, 0.16, M.steel, 0.15, 0.82, -0.02); // pillar
  b.box(0.46, 0.1, 0.14, M.steel, -0.04, 1.08, -0.02); // arm
  b.box(0.1, 0.22, 0.14, M.steel, -0.24, 0.9, -0.02); // head
  b.cyl(0.075, 0.045, M.bodyDark, 0.2, 1.06, -0.02, { rz: -HALF_PI });
  b.box(0.012, 0.08, 0.012, M.paper, -0.24, 0.82, 0.02); // needle
  b.box(0.04, 0.025, 0.16, M.led, -0.15, 1.055, 0.0); // LED strip under the arm
  b.cyl(0.008, 0.55, M.steel, 0.42, 0.76, -0.22, { seg: 4 });
  b.cyl(0.03, 0.12, M.fabC, 0.38, 0.79, -0.2, { r2: 0.012, seg: 8 }).cyl(0.03, 0.12, M.paper, 0.46, 0.79, -0.2, { r2: 0.012, seg: 8 });
  b.box(0.3, 0.05, 0.24, fabric, -0.38, 0.76, 0.1); // cut-part bundle
  b.at({ z: 0.62 }, () => { stool(b, M); if (person) operator(b, M); });
}

export function overheadLight(b, M, len, y = 3.1) {
  b.box(0.015, 1.4, 0.015, M.steel, -len / 2 + 0.3, y, 0).box(0.015, 1.4, 0.015, M.steel, len / 2 - 0.3, y, 0);
  b.box(len, 0.05, 0.05, M.steel, 0, y + 1.4, 0); // cable tray
  b.box(len, 0.06, 0.16, M.bodyDark, 0, y, 0);
  b.box(len - 0.1, 0.02, 0.1, M.led, 0, y - 0.015, 0);
}

/* ------------------------------------------------------------ warehouse, IQC */
// Pallet rack with bays along local x; levels are beam heights.
export function palletRack(b, M, bays, bayW, depth, levels) {
  const top = levels[levels.length - 1] + 1.2;
  for (let i = 0; i <= bays; i += 1) {
    const x = -(bays * bayW) / 2 + i * bayW;
    [-depth / 2, depth / 2].forEach((z) => b.box(0.08, top, 0.08, M.steel, x, 0, z));
    for (let y = 0.4; y < top; y += 0.6) b.box(0.03, 0.03, depth, M.steel, x, y, 0, { rx: 0.5 });
  }
  levels.forEach((y) => {
    if (y > 0.05) [-depth / 2, depth / 2].forEach((z) => b.box(bays * bayW, 0.1, 0.06, M.beam, 0, y - 0.1, z));
  });
}

export function inspectionMachine(b, M) {
  [-1.15, 1.15].forEach((x) => { b.box(0.1, 2.3, 0.12, M.steel, x, 0, -0.4); b.box(0.1, 0.06, 1.0, M.steel, x, 0, 0); });
  b.box(2.2, 0.08, 0.08, M.steel, 0, 2.25, -0.4);
  b.at({ y: 2.05, z: -0.4 }, () => roll(b, M, 1.9, 0.16, M.fabB));
  b.at({ y: 0.95, z: -0.05, rx: -0.6 }, () => {
    b.box(2.0, 0.04, 1.3, M.bodyDark, 0, -0.04, 0);
    b.box(1.9, 0.01, 1.2, M.led, 0, 0, 0);
    b.box(1.7, 0.012, 0.55, M.fabB, 0, 0.012, -0.32);
  });
  b.at({ y: 0.42, z: 0.45 }, () => roll(b, M, 1.9, 0.13, M.fabB));
  b.box(0.3, 0.4, 0.2, M.body, 1.35, 0.9, 0.2);
  b.box(0.2, 0.08, 0.01, M.led, 1.35, 1.15, 0.305);
}

export function benchLamp(b, M) {
  b.cyl(0.08, 0.03, M.bodyDark, 0, 0, 0, { seg: 8 });
  b.box(0.02, 0.5, 0.02, M.steel, 0, 0, 0, { rx: 0.3 });
  b.box(0.2, 0.06, 0.12, M.bodyDark, 0, 0.45, 0.2);
  b.box(0.18, 0.01, 0.1, M.led, 0, 0.44, 0.2);
}

export function palletJack(b, M) {
  b.box(0.16, 0.06, 1.1, M.steel, -0.2, 0.05, 0).box(0.16, 0.06, 1.1, M.steel, 0.2, 0.05, 0);
  b.box(0.6, 0.3, 0.2, M.beam, 0, 0.05, 0.6);
  b.box(0.04, 1.0, 0.04, M.steel, 0, 0.3, 0.72, { rx: -0.3 });
  b.box(0.3, 0.04, 0.04, M.bodyDark, 0, 1.25, 1.0);
}

/* ------------------------------------------------------------ cutting & gluing */
export function autoCutter(b, M, len, wid) {
  b.box(wid, 0.72, len, M.bodyDark, 0, 0, 0);
  b.box(wid + 0.1, 0.12, len, M.body, 0, 0.72, 0);
  b.box(wid - 0.1, 0.03, len - 0.2, M.rubber, 0, 0.84, 0);
  b.box(wid - 0.3, 0.015, len * 0.62, M.fabC, 0, 0.87, -len * 0.12);
  [-wid / 2, wid / 2].forEach((x) => b.box(0.08, 0.06, len, M.steel, x, 0.84, 0));
  b.at({ z: -len * 0.08 }, () => {
    [-wid / 2, wid / 2].forEach((x) => b.box(0.22, 0.42, 0.5, M.body, x, 0.84, 0));
    b.box(wid + 0.2, 0.18, 0.32, M.steel, 0, 1.2, 0);
    b.box(wid + 0.2, 0.03, 0.33, M.accent, 0, 1.38, 0);
    b.box(0.26, 0.36, 0.28, M.bodyDark, 0.3, 0.92, 0.12);
    b.box(0.04, 0.08, 0.04, M.led, 0.3, 0.9, 0.12);
  });
  b.at({ z: -len / 2 - 0.55, ry: Math.PI }, () => {
    b.box(0.9, 1.3, 0.55, M.body, 0, 0, 0);
    b.at({ y: 1.3, z: 0.05 }, () => monitor(b, M, 0.5));
  });
}

export function clickerPress(b, M) {
  b.box(0.9, 0.8, 0.75, M.body, 0, 0, 0);
  b.box(0.85, 0.06, 0.7, M.kerb, 0, 0.8, 0);
  b.box(0.92, 0.03, 0.77, M.accent, 0, 0.74, 0);
  b.cyl(0.09, 0.62, M.steel, 0.32, 0.86, -0.26, { seg: 10 });
  b.box(0.8, 0.16, 0.32, M.steel, 0.02, 1.46, -0.16, { ry: 0.35 });
  b.box(0.55, 0.05, 0.42, M.steel, -0.12, 1.36, -0.02, { ry: 0.35 });
  b.box(0.18, 0.02, 0.26, M.steel, -0.05, 0.86, 0.05); // cutting die on the board
}

export function diesRack(b, M) {
  b.box(1.2, 1.4, 0.04, M.bodyDark, 0, 0, -0.2);
  [-0.6, 0.6].forEach((x) => b.box(0.04, 1.4, 0.4, M.bodyDark, x, 0, 0));
  [0.1, 0.55, 1.0].forEach((y, l) => {
    b.box(1.2, 0.03, 0.4, M.bodyDark, 0, y, 0);
    for (let i = 0; i < 4; i += 1) b.box(0.22, 0.025, 0.3, M.steel, -0.42 + i * 0.28, y + 0.03 + (i % 2) * 0.03, 0, { ry: (i + l) * 0.2 });
  });
}

export function spreadTable(b, M, len, wid) {
  table(b, M, wid, len, { h: 0.86, top: M.wall, legs: M.bodyDark });
  [M.fabB, M.fabA, M.fabB, M.fabC].forEach((m, i) => b.box(wid - 0.2, 0.012, len - 0.5 - i * 0.08, m, 0, 0.86 + i * 0.012, 0.15));
  b.at({ y: 0.95, z: -len / 2 + 0.1 }, () => {
    b.box(0.06, 0.3, 0.3, M.steel, -wid / 2 + 0.05, -0.1, 0).box(0.06, 0.3, 0.3, M.steel, wid / 2 - 0.05, -0.1, 0);
    roll(b, M, wid - 0.2, 0.2, M.fabB);
  });
}

export function glueBench(b, M, len) {
  table(b, M, len, 0.9, { h: 0.85, top: M.body, legs: M.bodyDark });
  for (let i = 0; i < 3; i += 1) {
    b.cyl(0.08, 0.12, M.bodyDark, -len / 3 + i * (len / 3), 0.85, -0.2, { seg: 8 });
    b.box(0.35, 0.01, 0.28, M.fabA, -len / 3 + i * (len / 3) + 0.25, 0.85, 0.1);
  }
  b.box(len, 0.08, 0.95, M.bodyDark, 0, 1.95, 0);
  b.box(len * 0.92, 0.35, 0.85, M.steel, 0, 1.6, 0, {});
  b.cyl(0.18, 3.0, M.steel, 0, 2.03, -0.1, { seg: 12 });
  b.box(0.05, 1.1, 0.05, M.steel, -len / 2 + 0.05, 0.85, -0.4).box(0.05, 1.1, 0.05, M.steel, len / 2 - 0.05, 0.85, -0.4);
}

/* ------------------------------------------------------------ inspection, packing, warehouse */
export function rollerConveyor(b, M, len, wid = 0.7) {
  [-wid / 2, wid / 2].forEach((z) => b.box(len, 0.1, 0.05, M.steel, 0, 0.66, z));
  for (let x = -len / 2 + 0.3; x <= len / 2 - 0.3; x += 1.4) {
    [-wid / 2, wid / 2].forEach((z) => b.box(0.05, 0.66, 0.05, M.steel, x, 0, z));
  }
  for (let x = -len / 2 + 0.08; x < len / 2; x += 0.16) b.cyl(0.035, wid - 0.06, M.steel, x, 0.72, -wid / 2 + 0.03, { rx: HALF_PI, seg: 6 });
}

export function lightFrame(b, M, len) {
  [-len / 2, len / 2].forEach((x) => b.box(0.05, 2.1, 0.05, M.steel, x, 0, -0.45));
  b.box(len, 0.06, 0.25, M.bodyDark, 0, 2.05, -0.3);
  b.box(len - 0.1, 0.02, 0.15, M.led, 0, 2.03, -0.3);
}

export function forklift(b, M) {
  [[-0.5, 0.55], [0.5, 0.55], [-0.5, -0.65], [0.5, -0.65]].forEach(([x, z]) => b.cyl(0.24, 0.2, M.rubber, x + (x > 0 ? -0.1 : 0.1), 0.24, z, { rz: -HALF_PI, seg: 12 }));
  b.box(1.0, 0.55, 1.8, M.beam, 0, 0.18, -0.1);
  b.box(1.0, 0.7, 0.5, M.bodyDark, 0, 0.6, -0.85);
  b.box(0.5, 0.1, 0.45, M.bodyDark, 0, 0.75, -0.25).box(0.45, 0.45, 0.08, M.bodyDark, 0, 0.82, -0.5);
  b.cyl(0.14, 0.03, M.bodyDark, 0, 1.15, 0.25, { rx: 1.0 });
  [[-0.45, -0.6], [0.45, -0.6], [-0.45, 0.45], [0.45, 0.45]].forEach(([x, z]) => b.box(0.05, 1.45, 0.05, M.steel, x, 0.73, z));
  b.box(1.0, 0.05, 1.15, M.steel, 0, 2.18, -0.08);
  b.box(0.08, 2.4, 0.1, M.steel, -0.3, 0.1, 0.85).box(0.08, 2.4, 0.1, M.steel, 0.3, 0.1, 0.85);
  b.box(0.8, 0.5, 0.06, M.steel, 0, 0.12, 0.95);
  b.box(0.12, 0.04, 1.1, M.steel, -0.25, 0.08, 1.5).box(0.12, 0.04, 1.1, M.steel, 0.25, 0.08, 1.5);
}

export function leatherRoom(b, M, w, d, h) {
  b.box(w, h, 0.1, M.wall, 0, 0, -d / 2);
  b.box(0.08, h, d, M.glass, -w / 2, 0, 0).box(0.08, h, d, M.glass, w / 2, 0, 0);
  b.box(w, h, 0.04, M.glass, 0, 0, d / 2);
  [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(([x, z]) => b.box(0.08, h, 0.08, M.steel, x, 0, z));
  b.box(w, 0.08, d, M.bodyDark, 0, h, 0);
  b.box(0.9, h - 0.2, 0.06, M.steel, w / 4, 0, d / 2 + 0.01); // door frame
  b.box(0.84, 0.3, 0.22, M.paper, -w / 4, h - 0.55, -d / 2 + 0.16); // wall-mounted air-con
  b.box(0.7, 0.02, 0.02, M.bodyDark, -w / 4, h - 0.5, -d / 2 + 0.28);
  b.box(0.08, 0.03, 0.01, M.led, -w / 4 + 0.3, h - 0.35, -d / 2 + 0.28);
  [-0.6, 0.6].forEach((x) => b.at({ x: x - 0.2, z: -0.4 }, () => {
    palletRack(b, M, 1, 1.3, 0.7, [0.05, 0.8, 1.55]);
    [0.05, 0.8, 1.55].forEach((y) => [-0.3, 0.3].forEach((dx) => b.at({ x: dx, y: y + 0.02, ry: HALF_PI }, () => roll(b, M, 0.6, 0.13, M.leather))));
  }));
}
