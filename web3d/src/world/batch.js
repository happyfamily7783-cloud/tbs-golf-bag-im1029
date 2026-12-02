// Static batcher: collect many small parts, merge them into one mesh per material.
// Keeps draw calls low (a sewing hall of ~500 parts becomes ~10 meshes) for weak classroom PCs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const GEO = new Map(); // shared unit geometries keyed by shape
const unitBox = () => {
  if (!GEO.has('box')) GEO.set('box', new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0));
  return GEO.get('box');
};

export function createBatch() {
  const parts = new Map(); // material -> geometry[]
  let frame = new THREE.Matrix4();
  const stack = [];
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();

  function put(geo, mat, x, y, z, { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
    e.set(rx, ry, rz, 'XYZ');
    q.setFromEuler(e);
    m.compose(p.set(x, y, z), q, s.set(sx, sy, sz)).premultiply(frame);
    const g = geo.clone().applyMatrix4(m);
    if (!parts.has(mat)) parts.set(mat, []);
    parts.get(mat).push(g);
  }

  const api = {
    // Box whose base sits at y (same convention as kit.box).
    box(w, h, d, mat, x = 0, y = 0, z = 0, rot = {}) {
      put(unitBox(), mat, x, y, z, { ...rot, sx: w, sy: h, sz: d });
      return api;
    },
    // Cylinder (or cone when r2 is given) whose base sits at y.
    cyl(r, h, mat, x = 0, y = 0, z = 0, { seg = 10, r2 = r, ...rot } = {}) {
      const key = `cyl${seg}:${r2 / r}`;
      if (!GEO.has(key)) GEO.set(key, new THREE.CylinderGeometry(r2 / r, 1, 1, seg).translate(0, 0.5, 0));
      put(GEO.get(key), mat, x, y, z, { ...rot, sx: r, sy: h, sz: r });
      return api;
    },
    sphere(r, mat, x = 0, y = 0, z = 0, rot = {}) {
      if (!GEO.has('sph')) GEO.set('sph', new THREE.SphereGeometry(1, 10, 8));
      put(GEO.get('sph'), mat, x, y, z, { sx: r, sy: r, sz: r, ...rot });
      return api;
    },
    geo(geometry, mat, x = 0, y = 0, z = 0, rot = {}) {
      put(geometry, mat, x, y, z, rot);
      return api;
    },
    // Draw fn() in a local frame placed at (x, y, z) and turned (yaw ry, then pitch rx / roll rz).
    at({ x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s: scale = 1 }, fn) {
      stack.push(frame.clone());
      e.set(rx, ry, rz, 'YXZ');
      q.setFromEuler(e);
      frame = frame.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q.clone(), new THREE.Vector3(scale, scale, scale)));
      fn();
      frame = stack.pop();
      return api;
    },
    count: () => [...parts.values()].reduce((n, list) => n + list.length, 0),
    // One mesh per material. Transparent materials never cast shadows.
    build({ shadow = true } = {}) {
      const group = new THREE.Group();
      parts.forEach((list, mat) => {
        const mesh = new THREE.Mesh(mergeGeometries(list, false), mat);
        list.forEach((g) => g.dispose());
        mesh.castShadow = shadow && !mat.transparent;
        mesh.receiveShadow = !mat.transparent;
        group.add(mesh);
      });
      parts.clear();
      return group;
    },
  };
  return api;
}
