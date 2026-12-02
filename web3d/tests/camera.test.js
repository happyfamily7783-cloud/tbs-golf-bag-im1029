import { describe, it, expect, beforeAll } from 'vitest';
import * as THREE from 'three';
import { createCameraRig, flightPlan } from '../src/stage/camera.js';
import { SHOTS } from '../src/world/layout.js';

beforeAll(() => {
  globalThis.window = { matchMedia: () => ({ matches: false }), addEventListener: () => {} };
});

describe('camera rig', () => {
  it('a second flyTo during a flight does not throw (rapid clicker presses)', () => {
    const rig = createCameraRig(new THREE.PerspectiveCamera());
    rig.flyTo('dev');
    expect(() => rig.flyTo('sample')).not.toThrow();
    expect(() => rig.flyTo('cutting')).not.toThrow();
  });

  it('a superseded flight still resolves, and an instant move lands exactly on the shot', async () => {
    const cam = new THREE.PerspectiveCamera();
    const rig = createCameraRig(cam);
    const first = rig.flyTo('dev');
    rig.flyTo('bay_near', { instant: true });
    await expect(first).resolves.toBeUndefined();
    SHOTS.bay_near.pos.forEach((v, i) => expect(cam.position.toArray()[i]).toBeCloseTo(v, 5));
  });

  it('with prefers-reduced-motion the camera cuts instead of flying', () => {
    const saved = globalThis.window.matchMedia;
    globalThis.window.matchMedia = () => ({ matches: true });
    try {
      const cam = new THREE.PerspectiveCamera();
      const rig = createCameraRig(cam);
      rig.flyTo('sewing');
      SHOTS.sewing.pos.forEach((v, i) => expect(cam.position.toArray()[i]).toBeCloseTo(v, 5));
    } finally {
      globalThis.window.matchMedia = saved;
    }
  });

  it('a shot can set its own lift and duration (S0 drive up the palm road stays low and slow)', () => {
    expect(flightPlan(SHOTS.lobby, 45)).toEqual({ duration: SHOTS.lobby.duration, lift: SHOTS.lobby.lift });
    expect(SHOTS.lobby.lift).toBeLessThan(1);
    expect(SHOTS.lobby.duration).toBeGreaterThan(2);
    // shots without overrides keep the default arc: 18% of the distance, capped at 14 m
    expect(flightPlan(SHOTS.dev, 20).duration).toBe(1.2);
    expect(flightPlan(SHOTS.dev, 20).lift).toBeCloseTo(3.6);
    expect(flightPlan(SHOTS.dev, 200).lift).toBe(14);
  });
});
