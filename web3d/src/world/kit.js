// Building blocks for the low-poly Night Shift factory.
import * as THREE from 'three';
import { THEME } from '../theme.js';

// Palette comes from the active theme (see src/theme.js); Night Shift is the default.
export const COLOR = { ...THEME.color };

const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0.08, ...extra });

function stripeTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = COLOR.stripeBg; g.fillRect(0, 0, 64, 64);
  g.fillStyle = COLOR.stripe;
  for (let i = -64; i < 128; i += 32) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 16, 0); g.lineTo(i + 16 - 64, 64); g.lineTo(i - 64, 64); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let MAT = null;
export function materials() {
  if (MAT) return MAT;
  MAT = {
    floor: std(COLOR.floor, { roughness: 0.96 }),
    body: std(COLOR.body),
    bodyDark: std(COLOR.bodyDark),
    top: std(COLOR.top),
    steel: std(COLOR.steel, { metalness: 0.4, roughness: 0.6 }),
    paper: std(COLOR.paper, { roughness: 1 }),
    roll: std(COLOR.roll),
    carton: std(COLOR.carton),
    accent: std(COLOR.accent, { emissive: COLOR.accent, emissiveIntensity: 0.35 }),
    alert: std(COLOR.alert, { emissive: COLOR.alert, emissiveIntensity: 0.3 }),
    lamp: new THREE.MeshBasicMaterial({ color: COLOR.lamp }),
    hazard: new THREE.MeshStandardMaterial({ map: stripeTexture(), roughness: 1 }),
    // Detail kit — shapes follow the field photos, colours stay in the Night Shift palette.
    wood: std(COLOR.wood, { roughness: 0.7 }),
    rubber: std(COLOR.rubber, { roughness: 1 }),
    beam: std(COLOR.accentDim, { metalness: 0.3, roughness: 0.55 }),
    glass: new THREE.MeshStandardMaterial({ color: COLOR.glass, transparent: true, opacity: 0.16, roughness: 0.08, metalness: 0.5, depthWrite: false }),
    screen: new THREE.MeshBasicMaterial({ color: COLOR.screen }),
    led: new THREE.MeshBasicMaterial({ color: COLOR.led }),
    glow: new THREE.MeshBasicMaterial({ color: COLOR.glow }),
    fabA: std(COLOR.fabA),
    fabB: std(COLOR.fabB),
    fabC: std(COLOR.fabC),
    leather: std(COLOR.leather, { roughness: 0.6 }),
    shirt: std(COLOR.shirt, { roughness: 1 }),
    head: std(COLOR.head, { roughness: 1 }),
    grass: std(COLOR.grass, { roughness: 1 }),
    asphalt: std(COLOR.asphalt, { roughness: 1 }),
    kerb: std(COLOR.kerb, { roughness: 1 }),
    trunk: std(COLOR.trunk, { roughness: 1 }),
    frond: std(COLOR.frond, { roughness: 0.9, side: THREE.DoubleSide }),
    wall: std(COLOR.wall, { roughness: 0.95 }),
  };
  return MAT;
}

// Box whose base sits on y = 0 at its local origin.
export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.translate(0, h / 2, 0);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function cylinder(r, h, mat, x = 0, y = 0, z = 0, seg = 12) {
  const geo = new THREE.CylinderGeometry(r, r, h, seg);
  geo.translate(0, h / 2, 0);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

// Golf-bag silhouette: tall cylinder + collar ring + strap block.
export function golfBag(x, z, mat) {
  const g = new THREE.Group();
  const M = materials();
  g.add(cylinder(0.32, 1.1, mat || M.body, 0, 0, 0, 14));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 6, 16), M.accent);
  ring.rotation.x = Math.PI / 2; ring.position.y = 1.1;
  g.add(ring);
  g.add(box(0.12, 0.6, 0.2, M.bodyDark, 0.34, 0.3, 0));
  g.position.set(x, 0, z);
  return g;
}

// Hazard-striped floor strip from (x1,z1) to (x2,z2).
export function hazardStrip(x1, z1, x2, z2, width = 0.6) {
  const M = materials();
  const len = Math.hypot(x2 - x1, z2 - z1);
  const mat = M.hazard.clone();
  mat.map = M.hazard.map.clone();
  mat.map.needsUpdate = true;
  mat.map.repeat.set(len / 1.2, 1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(len, width), mat);
  m.rotation.x = -Math.PI / 2;
  m.rotation.z = -Math.atan2(z2 - z1, x2 - x1);
  m.position.set((x1 + x2) / 2, 0.02, (z1 + z2) / 2);
  m.receiveShadow = true;
  return m;
}

// Canvas-text plane (stencilled floor label or sign).
export function textPlane(text, { size = 3, color = THEME.text.sign, font = '800 96px "Big Shoulders Display", Impact, sans-serif', bg = null, w = null } = {}) {
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  g.font = font;
  const tw = Math.ceil(g.measureText(text).width) + 40;
  c.width = w || tw; c.height = 128;
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
  g.font = font; g.fillStyle = color; g.textBaseline = 'middle';
  g.fillText(text, 20, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: !bg, depthWrite: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * (c.width / c.height), size), mat);
  return m;
}

export function floorLabel(text, x, z, size = 1.6) {
  const m = textPlane(text, { size, color: THEME.text.floor });
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.03, z);
  return m;
}
