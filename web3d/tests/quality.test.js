import { describe, it, expect } from 'vitest';
import { qualityGovernor } from '../src/stage/quality.js';

const feed = (gov, fps, fromMs, toMs, stepMs = 100) => {
  const out = [];
  for (let t = fromMs; t <= toMs; t += stepMs) {
    const r = gov.sample(fps, t);
    if (r !== null) out.push(r);
  }
  return out;
};

describe('qualityGovernor', () => {
  it('does nothing while fast', () => {
    expect(feed(qualityGovernor(), 60, 0, 5000)).toEqual([]);
  });
  it('ignores a short dip', () => {
    const g = qualityGovernor();
    expect(feed(g, 20, 0, 1500)).toEqual([]);
    expect(feed(g, 60, 1600, 3000)).toEqual([]);
  });
  it('drops one level after 2 s slow, then another after 2 s more', () => {
    const g = qualityGovernor();
    expect(feed(g, 20, 0, 2100)).toEqual([1]);
    expect(feed(g, 20, 2200, 4400)).toEqual([0]);
  });
  it('never goes back up and never below 0', () => {
    const g = qualityGovernor();
    feed(g, 20, 0, 4400);
    expect(feed(g, 60, 4500, 9000)).toEqual([]);
    expect(feed(g, 10, 9100, 20000)).toEqual([]);
  });
});
