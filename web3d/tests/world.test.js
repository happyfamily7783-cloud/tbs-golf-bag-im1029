import { describe, it, expect } from 'vitest';
import { SCENES } from '../src/data/scenes.js';
import { validateScenes } from '../src/data/validate.js';
import { ANCHORS, SHOTS, zoneOf } from '../src/world/layout.js';

describe('world layout vs scene data', () => {
  it('real anchors and shots validate every scene', () => {
    expect(validateScenes(SCENES, { ANCHORS, SHOTS, zoneOf })).toEqual([]);
  });
  it('every anchor and shot is a finite 3-vector', () => {
    Object.values(ANCHORS).forEach((a) => {
      expect(a).toHaveLength(3);
      a.forEach((v) => expect(Number.isFinite(v)).toBe(true));
    });
    Object.values(SHOTS).forEach((s) => [...s.pos, ...s.target].forEach((v) => expect(Number.isFinite(v)).toBe(true)));
  });
  it('model-bay anchors sit in the bay zone, everything else in the factory', () => {
    expect(zoneOf('bay_st1')).toBe('bay');
    expect(zoneOf('bay_sign')).toBe('bay');
    expect(zoneOf('sewing')).toBe('factory');
    Object.entries(ANCHORS).filter(([id]) => zoneOf(id) === 'bay').forEach(([, [, , z]]) => expect(z).toBeLessThan(-18));
    Object.entries(ANCHORS).filter(([id]) => zoneOf(id) === 'factory').forEach(([, [, , z]]) => expect(z).toBeGreaterThan(-18));
  });
});

describe('S0 walk-in path', () => {
  it('the straight gate → lobby flight clears both gate pillars and stays below the palm crowns', async () => {
    const { CAMPUS } = await import('../src/world/layout.js');
    const a = SHOTS.campus_gate.pos;
    const b = SHOTS.lobby.pos;
    const t = (a[2] - CAMPUS.gateZ) / (a[2] - b[2]);
    const x = a[0] + (b[0] - a[0]) * t;
    const pillars = [-1, 1].map((s) => CAMPUS.roadX + s * 4.4);
    // through the gateway, not the fence: between the pillars with half a pillar + near plane to spare
    expect(x).toBeGreaterThan(pillars[0] + 1.05);
    expect(x).toBeLessThan(pillars[1] - 1.05);
    expect(Math.max(a[1], b[1]) + SHOTS.lobby.lift).toBeLessThan(4.5);
    // both ends inside the road (±3.2 m), so the line stays ≥ 2.5 m from the palm rows at ±5.7 m
    [a, b].forEach((p) => expect(Math.abs(p[0] - CAMPUS.roadX)).toBeLessThanOrEqual(3.2));
  });
});
