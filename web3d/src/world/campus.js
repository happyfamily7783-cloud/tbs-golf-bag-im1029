// Campus in front of the factory for the S0 opening: gate → palm-lined road → glass lobby.
// Shapes follow the visit photos; colours stay in the Night Shift palette. No logos reproduced —
// the only lettering is a plain stencil name of the site visited.
import * as THREE from 'three';
import { THEME } from '../theme.js';
import { CAMPUS } from './layout.js';
import { createBatch } from './batch.js';
import { textPlane } from './kit.js';
import * as P from './props.js';

const { roadX: RX, lobbyBack: LB, lobbyFront: LF, lobbyW: LW, gateZ: GZ, roadEnd: RE } = CAMPUS;

// Deterministic jitter so the palms look natural but identical on every load.
const jitter = (i, k = 1) => (Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;

function palm(b, M, h, lean, turn, seed) {
  const n = 7;
  const pt = (t) => new THREE.Vector3(lean * h * t * t, h * t, 0);
  b.at({ ry: turn }, () => {
    for (let i = 0; i < n; i += 1) {
      const p0 = pt(i / n);
      const v = pt((i + 1) / n).sub(p0);
      const r = 0.2 - (0.07 * i) / n;
      b.cyl(r, v.length() + 0.04, M.trunk, p0.x, p0.y, 0, { rz: -Math.atan2(v.x, v.y), seg: 8, r2: r * 0.94 });
    }
    const top = pt(1);
    b.sphere(0.26, M.trunk, top.x, top.y, 0);
    for (let k = 0; k < 11; k += 1) {
      const yaw = (k / 11) * Math.PI * 2 + jitter(seed, k) * 0.4;
      const rise = -0.45 + Math.abs(jitter(seed, k + 3)) * 0.35;
      b.at({ x: top.x, y: top.y, ry: yaw, rx: rise }, () => {
        b.box(0.8, 0.03, 1.3, M.frond, 0, 0, 0.65);
        b.at({ z: 1.25, rx: 0.75 }, () => {
          b.box(0.7, 0.03, 1.1, M.frond, 0, 0, 0.55);
          b.at({ z: 1.05, rx: 0.6 }, () => b.box(0.42, 0.03, 0.8, M.frond, 0, 0, 0.4));
        });
      });
    }
  });
}

function streetLamp(b, M, side) {
  b.cyl(0.07, 5.2, M.steel, 0, 0, 0, { seg: 8 });
  b.box(1.2, 0.08, 0.08, M.steel, side * 0.6, 5.1, 0);
  b.box(0.5, 0.14, 0.26, M.bodyDark, side * 1.15, 5.0, 0);
  b.box(0.44, 0.02, 0.2, M.led, side * 1.15, 4.99, 0);
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,190,110,0.85)');
  grd.addColorStop(0.45, 'rgba(255,170,80,0.3)');
  grd.addColorStop(1, 'rgba(255,160,60,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Soft light pools on the ground under each lamp (additive decals; no real lights, so it stays cheap).
function lightPools(spots) {
  const mat = new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, opacity: THEME.light.pools, blending: THREE.AdditiveBlending, depthWrite: false });
  const b = createBatch();
  const disc = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  spots.forEach(([x, z, r]) => b.geo(disc, mat, x, 0.13, z, { sx: r * 2, sy: 1, sz: r * 2 }));
  return b.build({ shadow: false });
}

// Night sky with a low sodium glow at the horizon, so palm and gate silhouettes read against it.
// Factory shots look down at the floor and never see it.
function sky() {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 256);
  THEME.sky
    .forEach(([t, col]) => grd.addColorStop(t, col));
  g.fillStyle = grd; g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(240, 32, 16), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
  mesh.position.y = -6;
  mesh.renderOrder = -1;
  return mesh;
}

function ground(b, M) {
  b.box(140, 0.02, RE - 19.6, M.grass, RX, 0, (RE + 19.6) / 2);
  b.box(LW, 0.03, LB - 19.6, M.kerb, RX, 0.005, (LB + 19.6) / 2); // covered link to the factory floor
  b.box(6.4, 0.03, RE - LF, M.asphalt, RX, 0.005, (RE + LF) / 2);
  b.box(LW + 8, 0.04, 6, M.kerb, RX, 0.005, LF + 3);
  for (let z = LF + 8; z < RE; z += 4) b.box(0.14, 0.01, 1.8, M.paper, RX, 0.03, z);
  [-1, 1].forEach((s) => {
    b.box(1.4, 0.12, GZ - LF - 6, M.kerb, RX + s * 3.9, 0, (GZ + LF + 6) / 2);
    for (let z = LF + 8; z < GZ - 1; z += 6.4) b.box(0.8, 0.7, 4.6, M.frond, RX + s * 7.4, 0, z + 2.3);
  });
}

function gate(b, M) {
  [-1, 1].forEach((s) => {
    b.box(1.1, 3.4, 1.1, M.wall, RX + s * 4.4, 0, GZ);
    b.box(1.3, 0.2, 1.3, M.kerb, RX + s * 4.4, 3.4, GZ);
    b.box(0.6, 0.12, 0.06, M.led, RX + s * 4.4, 2.9, GZ + 0.56);
    // perimeter fence: posts and rails
    for (let x = 5.4; x < 44; x += 3) b.box(0.1, 2.0, 0.1, M.steel, RX + s * x, 0, GZ);
    [0.5, 1.2, 1.9].forEach((y) => b.box(39, 0.06, 0.06, M.steel, RX + s * 24.4, y, GZ));
    b.box(39, 0.4, 0.3, M.wall, RX + s * 24.4, 0, GZ);
  });
  // boom barrier (raised) on the inbound lane
  b.box(0.5, 1.0, 0.5, M.bodyDark, RX + 3.3, 0, GZ + 1.6);
  b.at({ x: RX + 3.3, y: 1.0, z: GZ + 1.6, rz: 0.25 }, () => {
    for (let i = 0; i < 6; i += 1) b.box(0.08, 0.6, 0.08, i % 2 ? M.paper : M.accent, 0, i * 0.6, 0);
  });
  // guard house
  b.at({ x: RX + 7.6, z: GZ + 2.2 }, () => {
    b.box(2.6, 0.9, 2.4, M.wall, 0, 0, 0);
    b.box(2.6, 1.3, 2.4, M.glass, 0, 0.9, 0);
    b.box(2.4, 1.2, 2.2, M.glow, 0, 0.95, 0);
    b.box(3.2, 0.25, 3.0, M.bodyDark, 0, 2.2, 0);
    [[-1.25, -1.15], [1.25, -1.15], [-1.25, 1.15], [1.25, 1.15]].forEach(([x, z]) => b.box(0.1, 1.3, 0.1, M.steel, x, 0.9, z));
  });
  // name monolith base (text plane added separately)
  b.box(4.6, 1.5, 0.6, M.wall, RX - 13, 0, GZ + 1.8);
  b.box(4.8, 0.1, 0.7, M.kerb, RX - 13, 1.5, GZ + 1.8);
}

function lobby(b, M) {
  const x0 = RX - LW / 2;
  const x1 = RX + LW / 2;
  const h = 5;
  b.box(LW, 0.06, LF - LB, M.kerb, RX, 0, (LF + LB) / 2);
  b.box(LW + 0.8, 0.5, LF - LB + 0.8, M.bodyDark, RX, h, (LF + LB) / 2);
  b.box(LW + 0.8, 0.12, 0.1, M.led, RX, h - 0.1, LF + 0.42);
  [x0, x1].forEach((x) => b.box(0.35, h, LF - LB, M.wall, x, 0, (LF + LB) / 2));
  b.box(LW - 0.4, h - 0.4, 0.08, M.glow, RX, 0.2, LB + 0.3); // lit interior back wall
  // glass curtain wall with mullions and transoms
  b.box(LW, h - 0.2, 0.04, M.glass, RX, 0.06, LF);
  for (let x = x0 + 1.6; x < x1 - 0.1; x += 1.6) b.box(0.08, h, 0.14, M.steel, x, 0, LF);
  [0.06, 2.7, h - 0.1].forEach((y) => b.box(LW, 0.1, 0.14, M.steel, RX, y, LF));
  // entrance doors
  [-1.25, 0, 1.25].forEach((dx) => b.box(0.14, 2.65, 0.2, M.steel, RX + dx, 0, LF + 0.02));
  [-0.18, 0.18].forEach((dx) => b.box(0.04, 0.9, 0.06, M.steel, RX + dx, 0.9, LF + 0.1));
  // canopy over the entrance
  b.box(7.2, 0.28, 3.4, M.bodyDark, RX, 3.5, LF + 1.7);
  b.box(7.0, 0.04, 3.2, M.led, RX, 3.48, LF + 1.7);
  [-3.2, 3.2].forEach((dx) => b.box(0.18, 3.5, 0.18, M.steel, RX + dx, 0, LF + 3.2));
  // interior: reception desk, sample bags on plinths, ceiling light strips
  b.at({ x: RX, z: LB + 2.6 }, () => {
    b.box(3.4, 1.05, 0.7, M.wood, 0, 0, 0);
    b.box(3.6, 0.05, 0.85, M.bodyDark, 0, 1.05, 0);
  });
  [-5.2, -3.6, 3.6, 5.2].forEach((dx, i) => b.at({ x: RX + dx, z: LB + 3.6 }, () => {
    b.box(0.7, 0.35, 0.7, M.bodyDark, 0, 0, 0);
    b.at({ y: 0.35, ry: i * 0.7 }, () => P.golfBag(b, M, { fabric: [M.fabA, M.fabC, M.fabB, M.leather][i] }));
  }));
  for (let z = LB + 1.2; z < LF; z += 1.6) b.box(LW - 1.2, 0.03, 0.12, M.led, RX, h - 0.04, z);
  // planters by the doors
  [-2.6, 2.6].forEach((dx) => {
    b.cyl(0.38, 0.6, M.bodyDark, RX + dx, 0, LF + 0.9, { seg: 12 });
    b.sphere(0.5, M.frond, RX + dx, 0.95, LF + 0.9);
  });
}

export function buildCampus(M) {
  const group = new THREE.Group();
  const b = createBatch();
  ground(b, M);
  gate(b, M);
  lobby(b, M);
  const lampSpots = [];
  let i = 0;
  // two rows of palms on the grass strips either side of the road
  for (let z = LF + 6.5; z < GZ - 1; z += 4.8) {
    [-1, 1].forEach((s) => {
      const turn = (s > 0 ? Math.PI : 0) + jitter(i, 5) * 0.6;
      b.at({ x: RX + s * 5.7, z: z + jitter(i, 7) * 0.6 }, () => palm(b, M, 6.2 + Math.abs(jitter(i)) * 2.4, 0.06 + Math.abs(jitter(i, 2)) * 0.1, turn, i));
      i += 1;
    });
  }
  for (let z = LF + 9.6, k = 0; z < GZ + 12; z += 9.6, k += 1) {
    const s = k % 2 ? 1 : -1;
    b.at({ x: RX + s * 3.4, z }, () => streetLamp(b, M, -s));
    lampSpots.push([RX + s * 2.25, z, 3.6]);
  }
  group.add(b.build());
  lampSpots.push([RX, LF + 2.2, 5.5], [RX + 7.6, GZ + 2.2, 2.4]);
  group.add(lightPools(lampSpots));

  const sign = textPlane('TBS · ZONE II', { size: 0.7, color: THEME.text.campus, font: '800 96px "Big Shoulders Display", Impact, sans-serif' });
  sign.position.set(RX - 13, 0.78, GZ + 2.12);
  const fascia = textPlane('ZONE II', { size: 0.42, color: THEME.text.campus, font: '800 96px "Big Shoulders Display", Impact, sans-serif' });
  fascia.position.set(RX, 3.64, LF + 3.42);
  group.add(sign, fascia, sky());
  return group;
}
