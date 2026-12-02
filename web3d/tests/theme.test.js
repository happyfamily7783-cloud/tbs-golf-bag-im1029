import { describe, it, expect } from 'vitest';
import { THEMES, THEME_ORDER, resolveTheme, nextTheme } from '../src/theme.js';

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
  it('offers at least two light themes besides night', () => {
    expect(THEME_ORDER[0]).toBe('night');
    expect(THEME_ORDER.filter((n) => !THEMES[n].dark).length).toBeGreaterThanOrEqual(2);
  });
  it('URL beats saved choice; unknown names fall back to night', () => {
    expect(resolveTheme('?theme=day', 'paper')).toBe('day');
    expect(resolveTheme('', 'paper')).toBe('paper');
    expect(resolveTheme('?theme=neon', 'bogus')).toBe('night');
    expect(resolveTheme('', null)).toBe('night');
  });
  it('nextTheme cycles through all themes and wraps', () => {
    let n = 'night';
    const seen = [];
    THEME_ORDER.forEach(() => { n = nextTheme(n); seen.push(n); });
    expect(seen[seen.length - 1]).toBe('night');
    expect(new Set(seen).size).toBe(THEME_ORDER.length);
  });
});
