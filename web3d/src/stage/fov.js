// Vertical fov that keeps roughly the landscape horizontal view on narrow (portrait) screens.
const WIDE = 1.4; // aspect from which the design fov is used unchanged
const MAX_FOV = 72;
const RAD = Math.PI / 180;

export function fitFov(baseFov, aspect) {
  if (aspect >= WIDE) return baseFov;
  const tanV = (Math.tan((baseFov / 2) * RAD) * WIDE) / aspect;
  return Math.min(MAX_FOV, (2 * Math.atan(tanV)) / RAD);
}
