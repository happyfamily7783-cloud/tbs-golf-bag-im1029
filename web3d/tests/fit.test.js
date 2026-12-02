import { describe, it, expect } from 'vitest';
import { fitScale } from '../src/ui/fit.js';

describe('fitScale — shrink a text block until it fits its box', () => {
  it('keeps full size when the content already fits', () => {
    expect(fitScale(600, 700)).toBe(1);
    expect(fitScale(700, 700)).toBe(1);
  });
  it('shrinks proportionally, rounded down to 0.01 so it never overshoots', () => {
    expect(fitScale(835, 759)).toBe(0.9); // the S0 panel at 1920x950
    expect(fitScale(1000, 800)).toBe(0.8);
  });
  it('never goes below the readable floor (default 0.72)', () => {
    expect(fitScale(2000, 700)).toBe(0.72);
    expect(fitScale(2000, 700, { min: 0.6 })).toBe(0.6);
  });
  it('treats empty or unmeasured boxes as fitting', () => {
    expect(fitScale(0, 0)).toBe(1);
    expect(fitScale(500, 0)).toBe(1);
    expect(fitScale(NaN, 500)).toBe(1);
  });
});
