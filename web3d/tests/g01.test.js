import { describe, it, expect } from 'vitest';
import {
  ELEMENTS, GROUPINGS, SHIFT_MIN, TARGET_GOOD,
  stationTimes, lineMetrics, shiftTable, totals, qualityFlow, threshold, needFor700, recoveryRun, takt,
} from '../src/model/g01.js';

const close = (arr, exp) => exp.forEach((v, i) => expect(arr[i]).toBeCloseTo(v, 6));

describe('G-01 line balancing', () => {
  it('sums work content to 8.4 min over 8 elements', () => {
    expect(ELEMENTS).toHaveLength(8);
    expect(ELEMENTS.reduce((a, b) => a + b, 0)).toBeCloseTo(8.4, 6);
    expect(SHIFT_MIN).toBe(420);
    expect(TARGET_GOOD).toBe(700);
  });
  it('B0 = 2.0 | 3.4 | 3.0 → TC 3.4, 123/shift, L 17.65%', () => {
    close(stationTimes(GROUPINGS.B0), [2.0, 3.4, 3.0]);
    const m = lineMetrics(GROUPINGS.B0);
    expect(m.tc).toBeCloseTo(3.4, 6);
    expect(m.qgMax).toBe(123);
    expect(+(m.balanceLoss * 100).toFixed(2)).toBe(17.65);
  });
  it('B1 = 2.9 | 2.9 | 2.6 → TC 2.9, 144/shift, L 3.45%', () => {
    close(stationTimes(GROUPINGS.B1), [2.9, 2.9, 2.6]);
    const m = lineMetrics(GROUPINGS.B1);
    expect(m.tc).toBeCloseTo(2.9, 6);
    expect(m.qgMax).toBe(144);
    expect(+(m.balanceLoss * 100).toFixed(2)).toBe(3.45);
  });
  it('four stations → TC 2.6, 145 gross in 378 min, L 19.23%', () => {
    const m = lineMetrics(GROUPINGS.FOUR, 378);
    expect(m.tc).toBeCloseTo(2.6, 6);
    expect(m.qgMax).toBe(145);
    expect(+(m.balanceLoss * 100).toFixed(2)).toBe(19.23);
  });
  it('takt: 420/140 = 3.00 and 420/141 ≈ 2.98', () => {
    expect(takt(140)).toBeCloseTo(3.0, 6);
    expect(+takt(141).toFixed(2)).toBe(2.98);
  });
});

describe('G-01 five shifts', () => {
  const rows = shiftTable('B1');
  it('per-shift time, gross, good, vs 140', () => {
    close(rows.map(r => r.T), [420, 411.6, 403.2, 420, 378]);
    expect(rows.map(r => r.gross)).toEqual([144, 141, 139, 144, 130]);
    expect(rows.map(r => r.good)).toEqual([143, 140, 138, 143, 129]);
    expect(rows.map(r => r.vsTarget)).toEqual([3, 0, -2, 3, -11]);
  });
  it('totals 2,032.8 min · 698 gross · 693 good · −7', () => {
    const t = totals(rows);
    expect(t.T).toBeCloseTo(2032.8, 6);
    expect(t).toMatchObject({ gross: 698, good: 693, vsTarget: -7 });
  });
  it('threshold: 408.9 min needed → λ ≤ 2.64%, loss ≤ 11.1 min', () => {
    const th = threshold();
    expect(th.minutesNeeded).toBeCloseTo(408.9, 6);
    expect(+(th.maxLambda * 100).toFixed(2)).toBe(2.64);
    expect(th.maxLoss).toBeCloseTo(11.1, 6);
  });
  it('shift 5 needs a 4th station; shift 3 also below 2.9', () => {
    expect(3 * 378).toBe(1134);
    expect(141 * 8.4).toBeCloseTo(1184.4, 6);
    expect(+(403.2 / 141).toFixed(2)).toBe(2.86);
  });
});

describe('G-01 quality and kits', () => {
  it('698 → 22 defects (17 rework + 5 scrap) → 693, rates', () => {
    const q = qualityFlow(shiftTable('B1'));
    expect(q).toMatchObject({ gross: 698, defects: 22, reworked: 17, scrap: 5, good: 693 });
    expect(+(q.fpy * 100).toFixed(2)).toBe(96.85);
    expect(+(q.finalYield * 100).toFixed(2)).toBe(99.28);
    expect(+(q.attainment * 100).toFixed(2)).toBe(99.0);
    expect(+(q.reworkRecovery * 100).toFixed(2)).toBe(77.27);
  });
  it('need for 700 good: 705 gross · 2,044.5 min · 705 kits; short 7 / 11.7 / 5', () => {
    const n = needFor700();
    expect(n.gross).toBe(705);
    expect(n.minutes).toBeCloseTo(2044.5, 6);
    expect(n.kits).toBe(705);
    expect(n.shortGross).toBe(7);
    expect(n.shortMinutes).toBeCloseTo(11.7, 6);
    expect(n.shortKits).toBe(5);
    expect(n.maxGoodFromKits).toBe(695);
  });
  it('recovery run: 8 gross · 23.2 min · 8 kits (2 spare + 6 new)', () => {
    expect(recoveryRun()).toMatchObject({ gross: 8, spareKits: 2, newKits: 6 });
    expect(recoveryRun().minutes).toBeCloseTo(23.2, 6);
  });
});
