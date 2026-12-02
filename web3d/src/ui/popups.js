// Popups pinned to 3D anchors (or floating in the right column), with leader lines and hotspots.
import * as THREE from 'three';
import { ANCHORS } from '../world/layout.js';
import { placePopup, stackPopups } from './place.js';

const COMPACT = '(max-width: 760px)';
const COMPACT_BOTTOM = 82; // px kept free for the touch controls + rail
const COMPACT_TOP = 64;
import { el, tag } from './dom.js';

const v = new THREE.Vector3();

function popupNode(p) {
  const node = el('div', 'pop');
  node.append(el('div', 'pt', p.title));
  if (p.big) node.append(el('div', 'pb', p.big));
  if (p.unit) node.append(el('div', 'pu', p.unit));
  if (p.rows) {
    const dl = el('dl');
    p.rows.forEach(([k, val]) => {
      const r = el('div', 'row');
      r.append(el('dt', '', k), el('dd', '', val));
      dl.append(r);
    });
    node.append(dl);
  }
  if (p.body) node.append(el('p', 'body', p.body));
  if (p.note) node.append(el('p', 'note', p.note));
  const tags = el('div', 'tags');
  if (p.source) tags.append(tag(p.source));
  if (p.noteSource && p.noteSource !== p.source) tags.append(tag(p.noteSource));
  node.append(tags);
  return node;
}

export function createPopups(root, camera, { avoidEl, panelEl, footEl } = {}) {
  const layer = el('div', 'pops');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('leaders');
  layer.append(svg);
  root.append(layer);
  let items = [];

  function clear() {
    items.forEach((it) => { it.node.remove(); if (it.dot) it.dot.remove(); if (it.line) it.line.remove(); });
    items = [];
  }

  function show(popups) {
    clear();
    popups.forEach((p) => {
      const node = popupNode(p);
      layer.append(node);
      const it = { p, node, hidden: false };
      if (p.anchor) {
        it.dot = el('div', 'hotspot interactive');
        it.dot.title = p.title;
        it.dot.addEventListener('click', (e) => {
          e.stopPropagation();
          it.hidden = !it.hidden;
          node.classList.toggle('hidden', it.hidden);
        });
        it.line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        svg.append(it.line);
        layer.append(it.dot);
      }
      items.push(it);
      requestAnimationFrame(() => node.classList.add('on'));
    });
    update();
  }

  function update() {
    if (!items.length) return;
    // The usable height stops above the solid footer.
    const footTop = footEl && !window.matchMedia(COMPACT).matches ? footEl.getBoundingClientRect().top - 8 : window.innerHeight;
    const view = { w: window.innerWidth, h: footTop };
    const margin = Math.round(view.w * 0.042);
    let avoid = null;
    if (avoidEl) {
      const r = avoidEl.getBoundingClientRect();
      avoid = { x: r.left - 12, y: r.top - 12, w: r.width + 24, h: r.height + 24 };
    }
    const pEl = panelEl && panelEl();
    if (window.matchMedia(COMPACT).matches) { layoutCompact(view, pEl); return; }
    items.forEach((it) => { it.node.style.width = ''; });
    const placed = [];
    if (pEl) {
      const r = pEl.getBoundingClientRect();
      placed.push({ x: r.left - 12, y: r.top - 12, w: r.width + 24, h: r.height + 24 });
    }
    // floating popups stack in the right column; start higher when the stack would reach the footer
    const floats = items.filter((it) => !it.p.anchor);
    const stackH = floats.reduce((n, it) => n + it.node.offsetHeight + 16, -16);
    let floatTop = Math.max(24, Math.min(window.innerHeight * 0.1, view.h - 16 - stackH));
    floats.forEach((it) => {
      const w = it.node.offsetWidth; const h = it.node.offsetHeight;
      const left = view.w - margin - w;
      it.node.style.left = `${left}px`; it.node.style.top = `${floatTop}px`;
      placed.push({ x: left, y: floatTop, w, h });
      floatTop += h + 16;
    });
    items.filter((it) => it.p.anchor).forEach((it) => {
      const a = ANCHORS[it.p.anchor];
      v.set(a[0], a[1], a[2]).project(camera);
      const behind = v.z > 1;
      const sx = (v.x * 0.5 + 0.5) * view.w;
      const sy = (-v.y * 0.5 + 0.5) * view.h;
      const size = { w: it.node.offsetWidth, h: it.node.offsetHeight };
      let { left, top, leader } = placePopup({ x: sx, y: sy, behind }, size, view, { margin: 24, avoid });
      // nudge down past popups already placed
      placed.forEach((r) => {
        if (left < r.x + r.w && left + size.w > r.x && top < r.y + r.h && top + size.h > r.y) top = r.y + r.h + 14;
      });
      top = Math.max(24, Math.min(top, view.h - 16 - size.h));
      placed.push({ x: left, y: top, w: size.w, h: size.h });
      it.node.style.left = `${left}px`; it.node.style.top = `${top}px`;
      const visible = !behind && sx >= 0 && sx <= view.w && sy >= 0 && sy <= window.innerHeight;
      it.dot.style.display = visible ? 'block' : 'none';
      it.dot.style.left = `${sx}px`; it.dot.style.top = `${sy}px`;
      const show = leader && visible && !it.hidden;
      it.line.style.display = show ? 'block' : 'none';
      if (show) {
        const cx = Math.max(left, Math.min(sx, left + size.w));
        const cy = Math.max(top, Math.min(sy, top + size.h));
        it.line.setAttribute('x1', sx); it.line.setAttribute('y1', sy);
        it.line.setAttribute('x2', cx); it.line.setAttribute('y2', cy);
      }
    });
  }

  // Phone: full-width cards stacked above the panel (or the controls); hotspots stay, leaders go.
  function layoutCompact(view, pEl) {
    const bottom = pEl ? pEl.getBoundingClientRect().top - 8 : view.h - COMPACT_BOTTOM;
    const boxes = stackPopups(items.map((it) => ({ h: it.node.offsetHeight })), view, { bottom, top: COMPACT_TOP });
    items.forEach((it, i) => {
      const b = boxes[i];
      it.node.style.left = `${b.left}px`; it.node.style.top = `${b.top}px`; it.node.style.width = `${b.width}px`;
      if (!it.p.anchor) return;
      it.line.style.display = 'none';
      const a = ANCHORS[it.p.anchor];
      v.set(a[0], a[1], a[2]).project(camera);
      const sx = (v.x * 0.5 + 0.5) * view.w;
      const sy = (-v.y * 0.5 + 0.5) * view.h;
      const visible = v.z <= 1 && sx >= 0 && sx <= view.w && sy >= 0 && sy <= view.h;
      it.dot.style.display = visible ? 'block' : 'none';
      it.dot.style.left = `${sx}px`; it.dot.style.top = `${sy}px`;
    });
  }

  return { show, update };
}
