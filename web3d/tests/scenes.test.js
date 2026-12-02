import { describe, it, expect } from 'vitest';
import { SCENES } from '../src/data/scenes.js';
import { resolveState } from '../src/data/state.js';
import { validateScenes } from '../src/data/validate.js';

import { SHOTS, zoneOf } from '../src/world/layout.js';

// Real camera shots and zones (layout.js is plain data), so the check can't drift from the world.
export const stubCtx = { SHOTS, zoneOf };
const byId = (id) => SCENES.find((s) => s.id === id);
const allText = (scene) => JSON.stringify(scene);

describe('scene data', () => {
  it('has 11 scenes S0..S10 with 1–9 steps each', () => {
    expect(SCENES.map((s) => s.id)).toEqual(['S0', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10']);
    SCENES.forEach((s) => {
      expect(s.steps.length).toBeGreaterThanOrEqual(1);
      expect(s.steps.length).toBeLessThanOrEqual(9);
    });
  });
  it('passes validation', () => {
    expect(validateScenes(SCENES, stubCtx)).toEqual([]);
  });
  it('shows the G-01 numbers from the model', () => {
    const s6 = allText(byId('S6'));
    ['2.9', '144', '3.45%', '3.4', '123', '17.65%', '3.00', '2.98'].forEach((n) => expect(s6).toContain(n));
    const s8 = allText(byId('S8'));
    ['96.85%', '99.28%', '99.00%', '77.27%', '698', '693', '705', '2,044.5', '11.7', '23.2'].forEach((n) => expect(s8).toContain(n));
    const s7 = allText(byId('S7'));
    ['408.9', '2.64%', '11.1', '1,184.4', '1,134', '19.23%', '145'].forEach((n) => expect(s7).toContain(n));
  });
  it('shows the verified TBS numbers', () => {
    const s2 = allText(byId('S2'));
    ['~14 days', '1,500–2,000', '10–14', '12-week'].forEach((n) => expect(s2).toContain(n));
    const s4 = allText(byId('S4'));
    ['10%', '3%', '501–1,200', '80', '≤ 5', '≥ 5'].forEach((n) => expect(s4).toContain(n));
  });
  it('tags the RQ2 700-in-5-shifts phrase as MODEL G-01', () => {
    const item = byId('S0').panels.hook.items.find((it) => /700/.test(it.text));
    expect(item.source).toBe('MODEL G-01');
  });
});

describe('validator catches problems', () => {
  const base = () => ({ id: 'SX', title: 'T', popups: {}, panels: {}, steps: [{ shot: 'bay' }] });
  it('numbers without source', () => {
    const s = base();
    s.popups.p = { id: 'p', anchor: null, title: 'x', big: '42' };
    expect(validateScenes([s], stubCtx).join()).toContain('SX/p');
  });
  it('G-01 popup anchored in the real factory', () => {
    const s = base();
    s.popups.p = { id: 'p', anchor: 'sewing', title: 'x', big: '2.9', source: 'MODEL G-01' };
    expect(validateScenes([s], stubCtx).join()).toContain('G-01 anchored in factory');
  });
  it('unknown shot', () => {
    const s = base();
    s.steps.push({ shot: 'nowhere' });
    expect(validateScenes([s], stubCtx).join()).toContain('unknown shot');
  });
  it('customer brand name', () => {
    const s = base();
    s.sub = 'Made for Titleist';
    expect(validateScenes([s], stubCtx).join()).toContain('brand');
  });
});

describe('resolveState', () => {
  const s6 = byId('S6');
  it('carries bay forward and switches to B1', () => {
    expect(resolveState(s6, 0).bay).toBe('B0');
    expect(resolveState(s6, 1).bay).toBe('B0');
    expect(resolveState(s6, 2).bay).toBe('B1');
  });
  it('popups belong to the current step only', () => {
    expect(resolveState(s6, 1).popups.map((p) => p.id)).toEqual(s6.steps[1].popups);
    expect(resolveState(s6, 2).popups).toEqual([]);
  });
  it('clamps the step index', () => {
    expect(resolveState(s6, 99).step).toBe(s6.steps.length - 1);
  });
});

describe('S4 checkpoint copy matches report v4 Table 4', () => {
  const pop = (id) => byId('S4').popups[id];
  it('critical areas are the marked floor areas, from the field visit [6]', () => {
    expect(pop('qc_critical').source).toBe('FIELD');
    expect(pop('qc_critical').body).toBe('Floor areas whose errors would affect later areas are marked.');
  });
  it('IQC samples 10% of each accessory lot; first 20 covers style, workmanship and measurements', () => {
    expect(pop('qc_iqc').unit).toBe('of each accessory lot');
    expect(pop('qc_first').rows[0][1]).toBe('style, workmanship + full measurements');
  });
});

describe('S0 opening walk-in', () => {
  it('opens at the campus gate, passes the lobby, then rises to the factory aerial', () => {
    const s0 = SCENES[0];
    expect([0, 1, 2].map((k) => resolveState(s0, k).shot)).toEqual(['campus_gate', 'lobby', 'aerial']);
    // the hook panel stays up through the walk-in
    expect([0, 1, 2].every((k) => resolveState(s0, k).panel === 'hook')).toBe(true);
  });
});
