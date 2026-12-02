// Where to put a popup box for a projected anchor. Pure; tested in tests/popups.test.js.
const OFFSET = 44;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function overlaps(left, top, size, a) {
  return left < a.x + a.w && left + size.w > a.x && top < a.y + a.h && top + size.h > a.y;
}

export function placePopup(screen, size, view, { margin = 24, avoid = null } = {}) {
  const onScreen = !screen.behind && screen.x >= 0 && screen.x <= view.w && screen.y >= 0 && screen.y <= view.h;
  let left = screen.x + OFFSET;
  let top = screen.y - OFFSET - size.h;
  if (left + size.w > view.w - margin) left = screen.x - OFFSET - size.w;
  if (top < margin) top = screen.y + OFFSET;
  left = clamp(left, margin, view.w - margin - size.w);
  top = clamp(top, margin, view.h - margin - size.h);

  if (avoid && overlaps(left, top, size, avoid)) {
    const below = avoid.y + avoid.h + margin;
    const right = avoid.x + avoid.w + margin;
    if (below + size.h <= view.h - margin) top = below;
    else if (right + size.w <= view.w - margin) left = right;
  }

  const leader = onScreen && !(
    screen.x >= left && screen.x <= left + size.w && screen.y >= top && screen.y <= top + size.h
  );
  return { left, top, leader };
}

// Phone layout: popups become full-width cards stacked upward from `bottom`, never above `top`.
export function stackPopups(sizes, view, { bottom, top = 0, margin = 10, gap = 8 }) {
  let edge = bottom;
  return sizes.map(({ h }) => {
    const y = Math.max(top, edge - h);
    edge = y - gap;
    return { left: margin, width: view.w - 2 * margin, top: y };
  });
}
