// Camera rig: fly between named shots with GSAP; light-drag to look around, springs back.
import * as THREE from 'three';
import gsap from 'gsap';
import { SHOTS } from '../world/layout.js';

const FLY_SECONDS = 1.2;
const MAX_LIFT = 14;

// Duration and mid-flight lift for a move to `shot` over `distance` metres. A shot may override
// either (the S0 drive up the palm road stays low and slow); otherwise long moves arc over the floor.
export function flightPlan(shot, distance) {
  return {
    duration: shot.duration ?? FLY_SECONDS,
    lift: shot.lift ?? Math.min(MAX_LIFT, distance * 0.18),
  };
}

const prefersReduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createCameraRig(camera, { onAim } = {}) {
  const pos = new THREE.Vector3(...SHOTS.aerial.pos);
  const target = new THREE.Vector3(...SHOTS.aerial.target);
  const drag = { yaw: 0, pitch: 0, active: false, x: 0, y: 0 };
  let tween = null;
  let settle = null; // resolves the in-flight promise when a newer move supersedes it
  let currentShot = null;

  function apply() {
    const off = pos.clone().sub(target);
    off.applyAxisAngle(new THREE.Vector3(0, 1, 0), drag.yaw);
    const right = new THREE.Vector3().crossVectors(off, new THREE.Vector3(0, 1, 0)).normalize();
    off.applyAxisAngle(right, drag.pitch);
    camera.position.copy(target).add(off);
    camera.lookAt(target);
    if (onAim) onAim(target);
  }

  function flyTo(shotId, { instant = false } = {}) {
    const shot = SHOTS[shotId];
    if (!shot) return Promise.resolve();
    // A press during a flight: stop where the camera is and fly on from there (no snap).
    if (tween) { const t = tween; tween = null; t.kill(); }
    if (settle) { const r = settle; settle = null; r(); }
    currentShot = shotId;
    const toPos = new THREE.Vector3(...shot.pos);
    const toTarget = new THREE.Vector3(...shot.target);
    if (instant || prefersReduced()) {
      pos.copy(toPos); target.copy(toTarget); apply();
      return Promise.resolve();
    }
    const from = { p: pos.clone(), t: target.clone() };
    const state = { k: 0 };
    const { duration, lift } = flightPlan(shot, from.p.distanceTo(toPos));
    return new Promise((resolve) => {
      settle = resolve;
      tween = gsap.to(state, {
        k: 1, duration, ease: 'power2.inOut',
        onUpdate: () => {
          pos.lerpVectors(from.p, toPos, state.k);
          pos.y += Math.sin(Math.PI * state.k) * lift;
          target.lerpVectors(from.t, toTarget, state.k);
          apply();
        },
        onComplete: () => { tween = null; settle = null; resolve(); },
      });
    });
  }

  function attachDrag(el) {
    el.addEventListener('pointerdown', (e) => { drag.active = true; drag.x = e.clientX; drag.y = e.clientY; });
    window.addEventListener('pointermove', (e) => {
      if (!drag.active) return;
      drag.yaw = THREE.MathUtils.clamp(drag.yaw - (e.clientX - drag.x) * 0.003, -0.6, 0.6);
      drag.pitch = THREE.MathUtils.clamp(drag.pitch - (e.clientY - drag.y) * 0.002, -0.25, 0.25);
      drag.x = e.clientX; drag.y = e.clientY;
      apply();
    });
    window.addEventListener('pointerup', () => {
      if (!drag.active) return;
      drag.active = false;
      gsap.to(drag, { yaw: 0, pitch: 0, duration: 0.8, ease: 'power2.out', onUpdate: apply });
    });
  }

  apply();
  return { flyTo, attachDrag, apply, target, currentShot: () => currentShot };
}
