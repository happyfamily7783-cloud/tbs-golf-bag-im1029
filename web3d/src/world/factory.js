// The real-case factory: zones, gates, QC beacons, feedback routes. Illustrative layout only.
import * as THREE from 'three';
import { ZONES, ANCHORS } from './layout.js';
import { materials, box, cylinder, hazardStrip, floorLabel, COLOR } from './kit.js';
import { buildZones } from './zones.js';
import { createBatch } from './batch.js';
import { buildCampus } from './campus.js';

function gate(M, [x, , z], rotY = 0) {
  const g = new THREE.Group();
  g.add(box(0.35, 4, 0.35, M.steel, -1.8, 0, 0), box(0.35, 4, 0.35, M.steel, 1.8, 0, 0), box(4, 0.35, 0.35, M.steel, 0, 4, 0));
  const strip = box(3.6, 0.12, 0.4, M.top.clone(), 0, 4.35, 0);
  g.add(strip);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.userData.strip = strip;
  return g;
}

function beacon(M, [x, y, z]) {
  const g = new THREE.Group();
  g.add(cylinder(0.08, y - 0.4, M.steel, 0, 0, 0, 6));
  const mat = new THREE.MeshStandardMaterial({ color: COLOR.accentDim, emissive: COLOR.accent, emissiveIntensity: 0.25, roughness: 0.4 });
  const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), mat);
  head.position.y = y - 0.2;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.85, 32), new THREE.MeshBasicMaterial({ color: COLOR.accent, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04;
  g.add(head, ring);
  g.position.set(x, 0, z);
  g.userData = { head, ring };
  return g;
}

function route(points, dashed) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0.25, z)));
  const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(80));
  const mat = dashed
    ? new THREE.LineDashedMaterial({ color: COLOR.accent, dashSize: 0.7, gapSize: 0.5, transparent: true, opacity: 0.25 })
    : new THREE.LineBasicMaterial({ color: COLOR.accent, transparent: true, opacity: 0.25 });
  const line = new THREE.Line(geo, mat);
  if (dashed) line.computeLineDistances();
  return line;
}

// Floor grid limited to the factory footprint (the campus outside has its own ground).
function floorGrid(x0, x1, z0, z1, step) {
  const pts = [];
  for (let x = x0; x <= x1; x += step) pts.push(x, 0.01, z0, x, 0.01, z1);
  for (let z = z0; z <= z1; z += step) pts.push(x0, 0.01, z, x1, 0.01, z);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: COLOR.grid }));
}

function lamps(M) {
  const b = createBatch();
  for (let x = -36; x <= 42; x += 12) {
    for (let z = -12; z <= 12; z += 12) {
      // above every close camera shot (those sit at y ≈ 10–13), so fixtures never fill the frame
      b.box(1.6, 0.15, 0.5, M.lamp, x, 13.6, z).box(0.06, 1.2, 0.06, M.steel, x, 13.75, z);
    }
  }
  for (let x = -40; x <= 46; x += 14) {
    b.box(0.4, 11, 0.4, M.steel, x, 0, -31); // back row only: a front row would stand between the close shots and the zones
  }
  return b.build();
}

export function buildFactory(scene) {
  const M = materials();
  const group = new THREE.Group();

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(220, 160), M.floor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);
  group.add(floorGrid(-48, 56, -36, 19.5, 2));

  buildZones(M).forEach((z) => group.add(z));
  group.add(buildCampus(M));
  group.add(lamps(M));

  Object.entries(ZONES).filter(([k]) => k !== 'bay').forEach(([, zn]) => {
    group.add(floorLabel(zn.label, zn.x - zn.w / 2 + 0.5 + zn.label.length * 0.33, zn.z + zn.d / 2 + 0.2, 1.1));
  });

  // Walkways (hazard strips) along the flow and the two converging feeds
  [
    [-40, -6.5, -2, -6.5], [-2, -6.5, -2, 0], [-20, 4.5, -6, 4.5], [-6, 0, 44, 0],
  ].forEach(([a, b, c, d]) => group.add(hazardStrip(a, b, c, d, 0.5)));
  // IQC hold area (lots wait here for the verdict)
  [[-35.4, 13.2, -31.4, 13.2], [-31.4, 13.2, -31.4, 15.8], [-31.4, 15.8, -35.4, 15.8], [-35.4, 15.8, -35.4, 13.2]]
    .forEach(([a, b, c, d]) => group.add(hazardStrip(a, b, c, d, 0.22)));
  group.add(floorLabel('HOLD', -30.2, 15.2, 0.7));

  const gates = {
    gate1: gate(M, ANCHORS.gate1, Math.PI / 2),
    gate2: gate(M, ANCHORS.gate2, Math.PI / 2),
    gate3: gate(M, ANCHORS.gate3, 0),
    gate4: gate(M, ANCHORS.gate4, Math.PI / 2),
  };
  Object.values(gates).forEach((g) => group.add(g));

  const beaconIds = ['qc_iqc', 'qc_first', 'qc_inline', 'qc_critical', 'qc_eol', 'qc_final', 'qc_shelf'];
  const beacons = Object.fromEntries(beaconIds.map((id) => [id, beacon(M, ANCHORS[id])]));
  Object.values(beacons).forEach((b) => group.add(b));

  const routes = {
    route_doc: route([[-21, 13], [-18, 2], [-12, -6], [-4, -8], [0, 4]], false),
    route_prop: route([[24, 3], [22, 12], [16, 12], [10, 9], [6, -4], [-2, -9]], true),
  };
  Object.values(routes).forEach((r) => group.add(r));

  scene.add(group);

  let highlighted = new Set();
  let t = 0;

  function setHighlight(ids) {
    highlighted = new Set(ids);
    Object.entries(gates).forEach(([id, g]) => {
      const on = highlighted.has(id);
      g.userData.strip.material.color.setHex(on ? COLOR.accent : COLOR.top);
      g.userData.strip.material.emissive.setHex(on ? COLOR.accent : 0x000000);
      g.userData.strip.material.emissiveIntensity = on ? 0.8 : 0;
    });
    Object.entries(routes).forEach(([id, r]) => { r.material.opacity = highlighted.has(id) ? 0.95 : 0.25; });
  }

  function update(dt) {
    t += dt;
    Object.entries(beacons).forEach(([id, b]) => {
      const on = highlighted.has(id);
      const pulse = on ? 0.6 + 0.4 * Math.sin(t * 4) : 0;
      b.userData.head.material.emissiveIntensity = on ? 1.2 + pulse : 0.25;
      b.userData.head.rotation.y += dt * (on ? 1.5 : 0.3);
      b.userData.ring.material.opacity = on ? 0.35 + 0.3 * pulse : 0;
      b.userData.ring.scale.setScalar(on ? 1 + 0.25 * pulse : 1);
    });
  }

  return { group, setHighlight, update };
}
