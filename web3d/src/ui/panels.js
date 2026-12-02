// Floating panels for text-heavy scenes. Items with `at` reveal progressively by step.
import { el, tag } from './dom.js';
import { threshold, SHIFT_MIN } from '../model/g01.js';
import { fitScale } from './fit.js';

function itemNode(it, cls = 'item') {
  const n = el('div', cls);
  if (it.label) n.append(el('div', 'lbl', it.label));
  const body = el('div');
  if (it.text) body.append(el('div', 'txt', it.text));
  if (it.value) body.append(el('div', 'v', it.value));
  if (it.source) body.append(tag(it.source));
  n.append(body);
  n.dataset.at = it.at ?? 0;
  return n;
}

const RENDER = {
  list(panel, box) {
    if (panel.heading) box.append(el('h2', '', panel.heading));
    panel.items.forEach((it) => box.append(itemNode(it)));
  },
  cards(panel, box) {
    const grid = el('div', 'grid');
    panel.items.forEach((it) => {
      const c = itemNode(it, `item card ${it.tone || ''}`);
      grid.append(c);
    });
    box.append(grid);
  },
  formulas(panel, box) {
    box.append(el('h2', '', 'Three formulas'));
    panel.items.forEach((it, i) => {
      const n = itemNode(it, `item f${i === panel.items.length - 1 ? ' here' : ''}`);
      box.append(n);
    });
  },
  shifts(panel, box) {
    box.append(el('h2', '', 'Five shifts on line B1 · target 140 good each'));
    const th = threshold();
    const table = el('table');
    const head = el('tr');
    ['Shift', 'λ', 'T min', '', 'Gross', 'Good', 'vs 140'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    const markLeft = `${(th.minutesNeeded / SHIFT_MIN) * 100}%`;
    panel.rows.forEach((r) => {
      const tr = el('tr');
      const bar = el('td', 'bar');
      const b = el('div', `b${r.Tnum < th.minutesNeeded ? ' short' : ''}`);
      b.style.width = `${(r.Tnum / SHIFT_MIN) * 100}%`;
      const mark = el('div', 'mark');
      mark.style.left = markLeft;
      bar.append(b, mark);
      const vs = el('td', r.vs.startsWith('−') ? 'neg' : r.vs.startsWith('+') ? 'pos' : '', r.vs);
      tr.append(el('td', '', String(r.n)), el('td', '', r.lambda), el('td', '', r.T), bar, el('td', '', String(r.gross)), el('td', '', String(r.good)), vs);
      table.append(tr);
    });
    const t = panel.total;
    const tr = el('tr', 'total');
    tr.append(el('td', '', 'Total'), el('td'), el('td', '', t.T), el('td'), el('td', '', String(t.gross)), el('td', '', String(t.good)), el('td', 'neg', t.vs));
    table.append(tr);
    box.append(table, el('p', 'legend', `Bar = minutes available (of ${SHIFT_MIN}). Dashed line = break-even ${th.minutesNeeded.toFixed(1)} min.`));
  },
  quality(panel, box) {
    const f = panel.flow;
    const flow = el('div', 'item flow');
    flow.dataset.at = 0;
    const lane = (label, segs, n) => {
      const l = el('div', 'lane');
      const bars = el('div', 'bars');
      segs.forEach(([cls, val]) => {
        const s = el('div', `seg ${cls}`);
        s.style.width = `${(val / f.gross) * 100}%`;
        bars.append(s);
      });
      l.append(el('div', 'lbl', label), bars, el('div', 'n', String(n)));
      return l;
    };
    flow.append(
      lane('Gross made', [['ok', f.gross]], f.gross),
      lane('First pass', [['ok', f.gross - f.defects], ['def', f.defects]], `${f.defects} def.`),
      lane('After rework', [['ok', f.gross - f.defects], ['rw', f.reworked], ['def', f.scrap]], `${f.scrap} scrap`),
      lane('Good', [['ok', f.good]], f.good),
    );
    box.append(flow);
    const metrics = el('div', 'metrics');
    const lines = el('div', 'lines');
    panel.items.forEach((it) => {
      if (it.value) metrics.append(itemNode(it, 'item metric'));
      else lines.append(itemNode(it, `item${it.label === 'Lesson' ? ' lesson' : ''}`));
    });
    box.append(metrics, lines, tag(panel.source));
  },
};
RENDER.hook = RENDER.list;
RENDER.sources = RENDER.list;
RENDER.stack = RENDER.list;
RENDER.conclusion = RENDER.list;

const DOCK_LEFT = ['formulas', 'shifts'];

export function createPanels(root, { titleEl } = {}) {
  let node = null;
  let key = null;

  function show(scene, panelId, step) {
    const k = panelId ? `${scene.id}:${panelId}` : null;
    if (k !== key) {
      if (node) { const old = node; old.classList.remove('on'); setTimeout(() => old.remove(), 500); }
      node = null;
      key = k;
      if (panelId) {
        const panel = scene.panels[panelId];
        node = el('section', `panel k-${panel.kind}`);
        const inner = el('div', 'pin'); // scaled as one block by fit()
        RENDER[panel.kind](panel, inner);
        if (panel.source && panel.kind !== 'quality') {
          const src = el('div', 'src');
          src.append(tag(panel.source));
          inner.append(src);
        }
        node.append(inner);
        if (DOCK_LEFT.includes(panel.kind)) node.classList.add('dock-left');
        root.append(node);
        fit();
        requestAnimationFrame(() => node && node.classList.add('on'));
      }
    }
    if (node) {
      node.querySelectorAll('[data-at]').forEach((n) => n.classList.toggle('on', Number(n.dataset.at) <= step));
      // On small screens the panel scrolls: bring this step's newly revealed lines into view.
      const fresh = [...node.querySelectorAll('[data-at]')].filter((n) => Number(n.dataset.at) === step);
      if (step > 0 && fresh.length && node.scrollHeight > node.clientHeight) {
        fresh[fresh.length - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }

  // Shrink the whole panel (all steps revealed or not: hidden items still take their space) so it
  // never spills past its box onto the footer. Below the floor it scrolls instead.
  function fit() {
    if (!node) return;
    const inner = node.firstElementChild;
    inner.style.zoom = '';
    node.style.maxHeight = '';
    if (node.classList.contains('dock-left') && titleEl) {
      // docked bottom-left under the title: its top must stay below the title block
      const titleBottom = titleEl.offsetTop + titleEl.offsetHeight + 20;
      const bottom = parseFloat(getComputedStyle(node).bottom);
      const room = window.innerHeight - bottom - titleBottom;
      if (room < parseFloat(getComputedStyle(node).maxHeight)) node.style.maxHeight = `${Math.max(120, room)}px`;
    }
    const cs = getComputedStyle(node);
    const maxH = parseFloat(cs.maxHeight); // 'none' on phones → NaN → use the live height
    const box = (Number.isFinite(maxH) ? maxH : node.clientHeight) - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const k = fitScale(inner.scrollHeight, box);
    if (k < 1) inner.style.zoom = String(k);
    node.classList.toggle('scrolls', inner.getBoundingClientRect().height > box + 1);
  }

  return { show, fit, element: () => node };
}
