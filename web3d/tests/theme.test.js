import { describe, it, expect } from 'vitest';
import { THEMES, THEME_ORDER, DEFAULT_THEME, STORE_KEY, resolveTheme, nextTheme } from '../src/theme.js';

describe('themes', () => {
  it('every theme defines every colour, light and text key that Night Shift defines', () => {
    const keys = (o) => Object.keys(o).sort();
    THEME_ORDER.forEach((name) => {
      const t = THEMES[name];
      expect(keys(t.color)).toEqual(keys(THEMES.night.color));
      expect(keys(t.light)).toEqual(keys(THEMES.night.light));
      expect(keys(t.text)).toEqual(keys(THEMES.night.text));
      expect(t.sky.length).toBeGreaterThan(1);
    });
  });
  it('opens in Day Shift; night is still offered', () => {
    expect(DEFAULT_THEME).toBe('day');
    expect(THEME_ORDER[0]).toBe('day');
    expect(THEME_ORDER).toContain('night');
    expect(THEME_ORDER.filter((n) => !THEMES[n].dark).length).toBeGreaterThanOrEqual(2);
  });
  it('URL beats saved choice; unknown names fall back to day', () => {
    expect(resolveTheme('?theme=night', 'paper')).toBe('night');
    expect(resolveTheme('', 'paper')).toBe('paper');
    expect(resolveTheme('?theme=neon', 'bogus')).toBe('day');
    expect(resolveTheme('', null)).toBe('day');
  });
  it('uses a fresh storage key so choices saved before Day became default are ignored', () => {
    expect(STORE_KEY).toBe('tbs-theme-v2');
  });
  it('nextTheme cycles through all themes and wraps', () => {
    let n = 'day';
    const seen = [];
    THEME_ORDER.forEach(() => { n = nextTheme(n); seen.push(n); });
    expect(seen[seen.length - 1]).toBe('day');
    expect(new Set(seen).size).toBe(THEME_ORDER.length);
  });
});
