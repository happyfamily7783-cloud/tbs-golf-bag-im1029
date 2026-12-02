import { describe, it, expect } from 'vitest';
import { swipeCommand } from '../src/nav/keys.js';
import { stackPopups } from '../src/ui/place.js';
import { fitFov } from '../src/stage/fov.js';

describe('swipeCommand', () => {
  it('a quick horizontal swipe left goes next, right goes back', () => {
    expect(swipeCommand({ dx: -90, dy: 10, dt: 250 })).toBe('next');
    expect(swipeCommand({ dx: 90, dy: -12, dt: 250 })).toBe('prev');
  });
  it('ignores taps, slow drags and mostly-vertical moves', () => {
    expect(swipeCommand({ dx: -8, dy: 2, dt: 120 })).toBeNull();
    expect(swipeCommand({ dx: -120, dy: 0, dt: 1400 })).toBeNull();
    expect(swipeCommand({ dx: -70, dy: 80, dt: 200 })).toBeNull();
  });
});

describe('stackPopups (phone layout)', () => {
  it('stacks popups upward from the bottom limit, full width minus margins', () => {
    const out = stackPopups([{ h: 120 }, { h: 200 }], { w: 375, h: 812 }, { bottom: 740, margin: 10, gap: 8 });
    expect(out[0]).toEqual({ left: 10, width: 355, top: 740 - 120 });
    expect(out[1].top).toBe(740 - 120 - 8 - 200);
  });
  it('never pushes a popup above the top limit', () => {
    const out = stackPopups([{ h: 500 }, { h: 500 }], { w: 375, h: 812 }, { bottom: 740, top: 180, margin: 10, gap: 8 });
    out.forEach((p) => expect(p.top).toBeGreaterThanOrEqual(180));
  });
});

describe('fitFov', () => {
  it('keeps the design fov on landscape screens', () => {
    expect(fitFov(38, 16 / 9)).toBe(38);
    expect(fitFov(38, 1.4)).toBe(38);
  });
  it('widens the vertical fov on portrait phones, capped at 72', () => {
    const f = fitFov(38, 375 / 812);
    expect(f).toBeGreaterThan(55);
    expect(f).toBeLessThanOrEqual(72);
  });
});
