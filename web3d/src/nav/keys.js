// Map a KeyboardEvent.key to a presenter command. Clickers send PageDown/PageUp, '.', 'b'.
// F5 and Escape return null so the browser keeps its default behaviour.
const MAP = {
  ArrowRight: 'next', ArrowDown: 'next', PageDown: 'next', ' ': 'next', Enter: 'next',
  ArrowLeft: 'prev', ArrowUp: 'prev', PageUp: 'prev',
  b: 'black', B: 'black', '.': 'black',
  f: 'full', F: 'full',
  r: 'reset', R: 'reset',
  t: 'theme', T: 'theme',
};

export function keyToCommand(key) {
  if (key in MAP) return MAP[key];
  if (key === 'Home') return { goto: 0 };
  if (key === '0') return { goto: 10 };
  if (/^[1-9]$/.test(key)) return { goto: Number(key) };
  return null;
}

// While blacked out, next/prev only bring the screen back (like PowerPoint), so no step is
// ever shown behind a black screen.
export function routeCommand(cmd, { black = false } = {}) {
  if (black && (cmd === 'next' || cmd === 'prev')) return 'unblack';
  return cmd;
}

// Touch swipe on the 3D view → presenter command. Swipe left = next (like turning a page).
const SWIPE_MIN = 50; // px
const SWIPE_MAX_MS = 800;
export function swipeCommand({ dx, dy, dt }) {
  if (dt > SWIPE_MAX_MS || Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.5) return null;
  return dx < 0 ? 'next' : 'prev';
}
