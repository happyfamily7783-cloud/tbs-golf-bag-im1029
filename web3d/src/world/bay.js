// MODEL BAY: separate fenced area for Dataset G-01 only. Tower height = station time.
import * as THREE from 'three';
import { THEME } from '../theme.js';
import gsap from 'gsap';
import { ZONES, BAY_STATIONS_X, BAY_Z, BAY_SCALE, BAY_REQUIRED } from './layout.js';
import { materials, box, hazardStrip, textPlane, COLOR } from './kit.js';
import { GROUPINGS, stationTimes } from '../model/g01.js';

const TOWER = 2.2;

function timeLabel(text) {
  const m = textPlane(text, { size: 0.9, color: THEME.text.bay, font: '600 92px "IBM Plex Mono", monospace' });
  return m;
}

export function buildBay(scene) {
  const M = materials();
  const group = new THREE.Group();
  const { x, z, w, d } = ZONES.bay;
  const x0 = x - w / 2; const x1 = x + w / 2; const z0 = z - d / 2; const z1 = z + d / 2;

  // Hazard border + raised floor plate so it reads as a different place
  const plate = box(w, 0.08, d, M.bodyDark, x, 0, z);
  plate.receiveShadow = true;
  group.add(plate);
  [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]].forEach(([a, b, c, e]) => group.add(hazardStrip(a, b, c, e, 0.7)));

  // Sign
  const sign = textPlane('MODEL G-01 — group-built illustrative data, not TBS measurements', {
    size: 0.6, color: THEME.text.signInk, bg: THEME.text.signBg, font: '600 70px "IBM Plex Mono", monospace',
  });
  // Back edge, above the towers: always in frame behind the data, never between camera and towers.
  sign.position.set(x - 1.5, 4.6, z0 - 0.3);
  group.add(sign, box(0.12, 4.9, 0.12, M.steel, x - 7.9, 0, z0 - 0.4), box(0.12, 4.9, 0.12, M.steel, x + 4.9, 0, z0 - 0.4));
  const signGlow = new THREE.PointLight(COLOR.sodium, 0, 10, 2);
  signGlow.position.set(x - 1.5, 5.5, z0 + 2);
  group.add(signGlow);

  // Conveyor + benches
  group.add(box(w - 3, 0.5, 0.9, M.steel, x, 0, BAY_Z + 3));
  const benches = BAY_STATIONS_X.map((sx) => {
    const b = box(2.8, 0.85, 1.6, M.body, sx, 0, BAY_Z + 1.4);
    group.add(b);
    return b;
  });

  // Towers: unit-height boxes scaled in y
  const towers = BAY_STATIONS_X.map((sx) => {
    const top = M.accent.clone();
    const mats = [M.top, M.top, top, M.bodyDark, M.top, M.top];
    const geo = new THREE.BoxGeometry(TOWER, 1, TOWER);
    geo.translate(0, 0.5, 0);
    const t = new THREE.Mesh(geo, mats);
    t.position.set(sx, 0, BAY_Z);
    t.scale.y = 0.001;
    t.castShadow = true;
    t.userData.topMat = top;
    const label = timeLabel('0.0');
    label.position.set(sx, 0.6, BAY_Z + TOWER / 2 + 0.05);
    group.add(t, label);
    return { mesh: t, label, value: 0 };
  });

  // Required-cycle plane (dashed outline + faint fill)
  const planeY = BAY_REQUIRED * BAY_SCALE;
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(BAY_STATIONS_X[3] - BAY_STATIONS_X[0] + 4, 4),
    new THREE.MeshBasicMaterial({ color: COLOR.accent, transparent: true, opacity: 0.06, side: THREE.DoubleSide, depthWrite: false }),
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.set((BAY_STATIONS_X[0] + BAY_STATIONS_X[3]) / 2, planeY, BAY_Z);
  const edgeGeo = new THREE.EdgesGeometry(fill.geometry);
  const edge = new THREE.LineSegments(edgeGeo, new THREE.LineDashedMaterial({ color: COLOR.accentDim, dashSize: 0.5, gapSize: 0.35 }));
  edge.rotation.copy(fill.rotation); edge.position.copy(fill.position);
  edge.computeLineDistances();
  const planeLabel = textPlane('REQUIRED 3.00', { size: 0.7, color: THEME.text.bayDim, font: '600 80px "IBM Plex Mono", monospace' });
  planeLabel.position.set(BAY_STATIONS_X[3] + 3.2, planeY + 0.3, BAY_Z);
  group.add(fill, edge, planeLabel);

  scene.add(group);

  function setLabel(tower, value) {
    const old = tower.label;
    const next = timeLabel(value > 0 ? value.toFixed(1) : '');
    next.position.copy(old.position);
    group.remove(old);
    old.material.map.dispose(); old.material.dispose(); old.geometry.dispose();
    group.add(next);
    tower.label = next;
  }

  let config = null;
  function setConfig(cfg, { instant = false } = {}) {
    if (cfg === config) return;
    config = cfg;
    const times = cfg === 'OFF' ? [0, 0, 0, 0] : stationTimes(GROUPINGS[cfg]);
    while (times.length < 4) times.push(0);
    towers.forEach((tw, i) => {
      const v = times[i];
      const h = Math.max(0.001, v * BAY_SCALE);
      const over = v > BAY_REQUIRED + 1e-9;
      tw.mesh.userData.topMat.color.setHex(over ? COLOR.alert : COLOR.accent);
      tw.mesh.userData.topMat.emissive.setHex(over ? COLOR.alert : COLOR.accent);
      setLabel(tw, v);
      benches[i].visible = v > 0;
      const yLabel = h + 0.6;
      if (instant) {
        tw.mesh.scale.y = h; tw.label.position.y = yLabel;
      } else {
        gsap.to(tw.mesh.scale, { y: h, duration: 0.8, ease: 'power3.inOut' });
        gsap.to(tw.label.position, { y: yLabel, duration: 0.8, ease: 'power3.inOut' });
      }
    });
  }

  function setHighlight(ids) {
    signGlow.intensity = ids.includes('bay_sign') ? 40 : 0;
  }

  setConfig('OFF', { instant: true });
  return { group, setConfig, setHighlight };
}
