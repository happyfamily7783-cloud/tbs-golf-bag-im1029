import { describe, it, expect } from 'vitest';
import { placePopup } from '../src/ui/place.js';

const inside = (r, size, view, margin = 24) => {
  expect(r.left).toBeGreaterThanOrEqual(margin);
  expect(r.top).toBeGreaterThanOrEqual(margin);
  expect(r.left + size.w).toBeLessThanOrEqual(view.w - margin);
  expect(r.top + size.h).toBeLessThanOrEqual(view.h - margin);
};

describe('placePopup', () => {
  const size = { w: 300, h: 200 };
  const hd = { w: 1920, h: 1080 };
  it('sits up-right of a visible anchor with a leader line', () => {
    const r = placePopup({ x: 500, y: 600, behind: false }, size, hd);
    inside(r, size, hd);
    expect(r.leader).toBe(true);
    expect(r.left).toBeGreaterThan(500);
    expect(r.top).toBeLessThan(600);
  });
  it('flips left near the right edge and stays inside', () => {
    const r = placePopup({ x: 1900, y: 500, behind: false }, size, hd);
    inside(r, size, hd);
    expect(r.left + size.w).toBeLessThanOrEqual(1920 - 24);
  });
  it('clamps an anchor behind the camera, no leader', () => {
    const r = placePopup({ x: -4000, y: 9000, behind: true }, size, hd);
    inside(r, size, hd);
    expect(r.leader).toBe(false);
  });
  it('drops the leader when the anchor is off-screen', () => {
    const r = placePopup({ x: 2400, y: 300, behind: false }, size, hd);
    inside(r, size, hd);
    expect(r.leader).toBe(false);
  });
  it('fits 1280×720', () => {
    const sd = { w: 1280, h: 720 };
    [[10, 10], [1270, 710], [640, 360]].forEach(([x, y]) => inside(placePopup({ x, y, behind: false }, size, sd), size, sd));
  });
  it('keeps clear of a reserved title region', () => {
    const r = placePopup({ x: 200, y: 200, behind: false }, size, hd, { avoid: { x: 0, y: 0, w: 900, h: 420 } });
    const overlaps = r.left < 900 && r.top < 420;
    expect(overlaps).toBe(false);
  });
});
