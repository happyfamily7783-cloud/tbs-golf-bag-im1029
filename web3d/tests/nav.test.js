import { describe, it, expect, vi } from 'vitest';
import { createNav, toHash, fromHash } from '../src/nav/nav.js';
import { keyToCommand, routeCommand } from '../src/nav/keys.js';
import { RAIL_NAMES } from '../src/ui/overlay.js';

const COUNTS = [3, 2, 9, 5, 8, 4, 5, 4, 4, 5, 3];

describe('createNav', () => {
  it('next crosses to the following scene; prev returns to the last step', () => {
    const nav = createNav(COUNTS, { scene: 2, step: 8 });
    nav.next();
    expect(nav.state()).toEqual({ scene: 3, step: 0 });
    nav.prev();
    expect(nav.state()).toEqual({ scene: 2, step: 8 });
  });
  it('stays put at both ends without notifying', () => {
    const fn = vi.fn();
    const nav = createNav(COUNTS);
    nav.onChange(fn);
    nav.prev();
    expect(nav.state()).toEqual({ scene: 0, step: 0 });
    const end = createNav(COUNTS, { scene: 10, step: 2 });
    end.onChange(fn);
    end.next();
    expect(end.state()).toEqual({ scene: 10, step: 2 });
    expect(fn).not.toHaveBeenCalled();
  });
  it('rapid next advances exactly once per press', () => {
    const fn = vi.fn();
    const nav = createNav(COUNTS);
    nav.onChange(fn);
    for (let i = 0; i < 5; i += 1) nav.next();
    expect(nav.state()).toEqual({ scene: 2, step: 0 });
    expect(fn).toHaveBeenCalledTimes(5);
  });
  it('goto and reset', () => {
    const nav = createNav(COUNTS, { scene: 4, step: 3 });
    nav.goto(6);
    expect(nav.state()).toEqual({ scene: 6, step: 0 });
    nav.next(); nav.next();
    nav.reset();
    expect(nav.state()).toEqual({ scene: 6, step: 0 });
    nav.goto(42);
    expect(nav.state()).toEqual({ scene: 6, step: 0 });
  });
});

describe('jump', () => {
  it('goes straight to a scene/step and notifies once', () => {
    const fn = vi.fn();
    const nav = createNav(COUNTS, { scene: 2, step: 1 });
    nav.onChange(fn);
    nav.jump({ scene: 2, step: 6 });
    expect(nav.state()).toEqual({ scene: 2, step: 6 });
    nav.jump({ scene: 3, step: 2 });
    expect(nav.state()).toEqual({ scene: 3, step: 2 });
    expect(fn).toHaveBeenCalledTimes(2);
    nav.jump({ scene: 3, step: 99 });
    expect(nav.state()).toEqual({ scene: 3, step: 4 });
  });
});

describe('hash', () => {
  it('round-trips and rejects junk', () => {
    expect(fromHash('#S6.3', COUNTS)).toEqual({ scene: 6, step: 3 });
    expect(fromHash('#S99.1', COUNTS)).toEqual({ scene: 0, step: 0 });
    expect(fromHash('#abc', COUNTS)).toEqual({ scene: 0, step: 0 });
    expect(fromHash('', COUNTS)).toEqual({ scene: 0, step: 0 });
    expect(fromHash('#S6.99', COUNTS)).toEqual({ scene: 6, step: 4 });
    expect(toHash(fromHash('#S4.2', COUNTS))).toBe('#S4.2');
  });
});

describe('keyToCommand', () => {
  it('maps clicker and keyboard keys', () => {
    ['ArrowRight', 'PageDown', ' ', 'Enter'].forEach((k) => expect(keyToCommand(k)).toBe('next'));
    ['ArrowLeft', 'PageUp'].forEach((k) => expect(keyToCommand(k)).toBe('prev'));
    ['b', 'B', '.'].forEach((k) => expect(keyToCommand(k)).toBe('black'));
    expect(keyToCommand('f')).toBe('full');
    expect(keyToCommand('r')).toBe('reset');
    expect(keyToCommand('0')).toEqual({ goto: 10 });
    expect(keyToCommand('5')).toEqual({ goto: 5 });
    expect(keyToCommand('Home')).toEqual({ goto: 0 });
    expect(keyToCommand('t')).toBe('theme');
    expect(keyToCommand('Escape')).toBeNull();
    expect(keyToCommand('F5')).toBeNull();
  });
});

describe('presenter safety', () => {
  it('maps ArrowDown/ArrowUp too (some clickers send them)', () => {
    expect(keyToCommand('ArrowDown')).toBe('next');
    expect(keyToCommand('ArrowUp')).toBe('prev');
  });
  it('next/prev while blacked out only lifts the blackout, never moves the deck', () => {
    expect(routeCommand('next', { black: true })).toBe('unblack');
    expect(routeCommand('prev', { black: true })).toBe('unblack');
    expect(routeCommand('next', { black: false })).toBe('next');
    expect(routeCommand('black', { black: true })).toBe('black');
    expect(routeCommand({ goto: 3 }, { black: true })).toEqual({ goto: 3 });
  });
  it('the scene rail shows no numbers (G-01 numbers must never appear unlabelled)', () => {
    expect(RAIL_NAMES).toHaveLength(11);
    RAIL_NAMES.forEach((n) => expect(n).not.toMatch(/\d/));
  });
});
