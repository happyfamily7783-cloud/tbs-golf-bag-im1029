// Renderer, Night Shift lighting, fog, drifting dust, adaptive quality.
import * as THREE from 'three';
import { fitFov } from './fov.js';
import { COLOR } from '../world/kit.js';
import { THEME } from '../theme.js';

const L = THEME.light;
import { qualityGovernor } from './quality.js';

const PIXEL_RATIO = [0.75, 1, 2];

function makeDust(count) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    pos[i * 3] = (Math.random() - 0.5) * 18;
    pos[i * 3 + 1] = Math.random() * 12;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: COLOR.dust, size: 0.06, transparent: true, opacity: L.dust, depthWrite: false });
  return new THREE.Points(geo, mat);
}

// Visible light shaft under the spot (additive cone, fades with height).
function makeShaft() {
  const geo = new THREE.ConeGeometry(5.5, 22, 32, 1, true);
  geo.translate(0, -11, 0);
  const mat = new THREE.MeshBasicMaterial({
    color: COLOR.sodium, transparent: true, opacity: 0.03, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide,
  });
  return new THREE.Mesh(geo, mat);
}

export function createStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = L.exposure;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(COLOR.bg);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(COLOR.bg, 0.0105);
  const BASE_FOV = 38;
  const camera = new THREE.PerspectiveCamera(BASE_FOV, 16 / 9, 0.5, 400);

  scene.add(new THREE.HemisphereLight(L.hemiSky, L.hemiGround, L.hemi));
  const moon = new THREE.DirectionalLight(L.sunColor, L.sun);
  moon.position.set(-40, 60, 30);
  scene.add(moon);

  const spot = new THREE.SpotLight(COLOR.sodium, L.spot, 0, 0.55, 0.65, 1.6);
  spot.position.set(0, 24, 4);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.bias = -0.0004;
  scene.add(spot, spot.target);

  const shaft = makeShaft();
  scene.add(shaft);
  const dust = makeDust(500);
  scene.add(dust);

  let quality = 2;
  let dimmed = false;
  const gov = qualityGovernor();
  const frameFns = [];

  function setQuality(level) {
    quality = level;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXEL_RATIO[level]));
    renderer.shadowMap.enabled = level === 2;
    spot.castShadow = level === 2;
    dust.visible = level > 0 && L.dust > 0;
    scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
    resize();
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = fitFov(BASE_FOV, camera.aspect); // portrait phones get a wider view
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  // Point the work light at a world position; light, shaft and dust follow.
  function aimLight(target) {
    spot.target.position.set(target.x, 0, target.z);
    spot.position.set(target.x - 2, 24, target.z + 4);
    shaft.position.copy(spot.position);
    shaft.lookAt(target.x, 0, target.z);
    shaft.rotateX(-Math.PI / 2);
    dust.position.set(target.x, 0, target.z);
  }

  function setDim(on) {
    dimmed = on;
  }

  let last = performance.now();
  let fpsAvg = 60;
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    fpsAvg = fpsAvg * 0.9 + (1 / Math.max(dt, 1e-3)) * 0.1;
    const drop = gov.sample(fpsAvg, now);
    if (drop !== null) setQuality(drop);

    const targetI = dimmed ? L.spotDim : L.spot;
    spot.intensity += (targetI - spot.intensity) * Math.min(1, dt * 4);
    shaft.material.opacity = L.shaft * (spot.intensity / L.spot);
    dust.rotation.y += dt * 0.02;
    const p = dust.geometry.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      let y = p.getY(i) + dt * 0.12;
      if (y > 12) y = 0;
      p.setY(i, y);
    }
    p.needsUpdate = true;

    const dist = camera.position.distanceTo(spot.target.position);
    scene.fog.density = Math.min(L.fogMax, Math.max(L.fogMin, L.fogK / Math.max(dist, 1)));
    frameFns.forEach((fn) => fn(dt, now));
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  setQuality(2);
  requestAnimationFrame(loop);

  return {
    scene, camera, renderer, spot,
    aimLight, setDim,
    setQuality, quality: () => quality,
    onFrame: (fn) => frameFns.push(fn),
  };
}
