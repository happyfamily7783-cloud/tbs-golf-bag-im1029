// On-screen controls for phones and tablets: ‹ / › buttons, a step counter, swipe on the 3D view,
// and a one-time hint. Shown by CSS only on touch screens (hover: none) or narrow windows.
import { el } from './dom.js';
import { swipeCommand } from '../nav/keys.js';

const HINT_MS = 4000;

export function createTouchControls(root, canvas, { onCommand }) {
  const bar = el('div', 'touchnav interactive');
  const prev = el('button', 'tn-btn', '‹');
  const next = el('button', 'tn-btn', '›');
  const where = el('span', 'tn-where');
  prev.setAttribute('aria-label', 'Previous step');
  next.setAttribute('aria-label', 'Next step');
  prev.addEventListener('click', () => onCommand('prev'));
  next.addEventListener('click', () => onCommand('next'));
  const theme = el('button', 'tn-btn tn-theme', '◐');
  theme.setAttribute('aria-label', 'Change colour theme');
  theme.addEventListener('click', () => onCommand('theme'));
  bar.append(theme, prev, where, next);
  root.append(bar);

  let start = null;
  canvas.addEventListener('pointerdown', (e) => {
    start = e.pointerType === 'touch' ? { x: e.clientX, y: e.clientY, t: performance.now() } : null;
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!start) return;
    const cmd = swipeCommand({ dx: e.clientX - start.x, dy: e.clientY - start.y, dt: performance.now() - start.t });
    start = null;
    if (cmd) onCommand(cmd);
  });
  canvas.addEventListener('pointercancel', () => { start = null; });

  if (window.matchMedia('(hover: none)').matches) {
    const hint = el('div', 'tn-hint', 'Swipe or tap › to move on');
    root.append(hint);
    setTimeout(() => hint.classList.add('gone'), HINT_MS);
    setTimeout(() => hint.remove(), HINT_MS + 800);
  }

  return {
    setPosition({ scene, step }, total) {
      where.textContent = `S${scene} · ${step + 1}/${total}`;
      prev.disabled = scene === 0 && step === 0;
    },
  };
}
