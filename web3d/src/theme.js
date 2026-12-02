// Colour themes. Day Shift is the default: classroom projectors wash out dark scenes. Paper is the
// highest-contrast fallback; Night Shift is the original dark look. A theme is chosen once at load
// (?theme=night or the saved choice); switching reloads the page at the same step, so every
// material is built in the right colours.
export const STORE_KEY = 'tbs-theme-v2'; // v2: choices saved while Night was the default no longer apply
export const DEFAULT_THEME = 'day';

const night = {
  label: 'Night Shift',
  dark: true,
  color: {
    bg: 0x0b0b0a, floor: 0x141310, body: 0x2a2723, bodyDark: 0x1c1a17, top: 0x3b362e, steel: 0x46443f,
    paper: 0xb9b09c, roll: 0x5a4e3c, carton: 0x6b5638, accent: 0xf0a422, accentDim: 0xc98a1e,
    alert: 0xc4472b, sodium: 0xffb347, wood: 0x4a3d2c, rubber: 0x121110, glass: 0x8c9694,
    screen: 0x3d2c14, led: 0xffd9a0, glow: 0x6e4f22, fabA: 0x4d4134, fabB: 0x383b35, fabC: 0x5a3a2a,
    leather: 0x4a3222, shirt: 0x3b362d, head: 0x564939, grass: 0x181c13, asphalt: 0x1b1a18,
    kerb: 0x37342d, trunk: 0x5a4b38, frond: 0x3a4228, wall: 0x2f2c27, lamp: 0x7a5a2c, grid: 0x1f1d18,
    dust: 0xffcf8a, stripeBg: '#17150f', stripe: '#8a6418',
  },
  light: {
    exposure: 1.05, hemiSky: 0x4a4030, hemiGround: 0x0a0a0a, hemi: 1.1, sunColor: 0x7d8ea0, sun: 0.35,
    spot: 900, spotDim: 380, shaft: 0.03, fogMin: 0.0035, fogMax: 0.011, fogK: 0.45, dust: 0.55, pools: 1,
  },
  sky: [[0, '#0b0b0a'], [0.25, '#12100c'], [0.42, '#2e2112'], [0.49, '#6b4a22'], [0.515, '#2a1f12'], [0.6, '#0b0b0a'], [1, '#0b0b0a']],
  text: {
    floor: 'rgba(160,130,70,0.55)', sign: '#6b5a38', bay: '#f0a422', bayDim: '#c98a1e',
    signInk: '#0b0b0a', signBg: '#f0a422', campus: '#d8c7a2',
  },
};

// Warm daylight factory: mid-light concrete (not white: projectors glare), mid-grey machines,
// darker amber so it still reads on a light floor.
const day = {
  label: 'Day Shift',
  dark: false,
  color: {
    bg: 0xd6d0c4, floor: 0xb3ab9c, body: 0x6d6a63, bodyDark: 0x55524c, top: 0x8f8a80, steel: 0x80838a,
    paper: 0xf2ede2, roll: 0x8a7a5f, carton: 0xb08a55, accent: 0xe08a00, accentDim: 0xb86e00,
    alert: 0xc23b1f, sodium: 0xfff1d6, wood: 0x9c7f5a, rubber: 0x2b2a28, glass: 0xbfd0d4,
    screen: 0x46525a, led: 0xffffff, glow: 0xd9b77a, fabA: 0x6f6150, fabB: 0x4f5a55, fabC: 0x8a4f35,
    leather: 0x6b4630, shirt: 0x5f6b78, head: 0x6e5a48, grass: 0x7d8f55, asphalt: 0x5d5b57,
    kerb: 0xa8a397, trunk: 0x8a7458, frond: 0x5f7a3a, wall: 0xcfc8ba, lamp: 0xf5e6c8, grid: 0xa49d8e,
    dust: 0xffffff, stripeBg: '#e2d9c4', stripe: '#d08a10',
  },
  light: {
    exposure: 0.9, hemiSky: 0xfff6e6, hemiGround: 0x8a8070, hemi: 2.1, sunColor: 0xfff1dc, sun: 1.45,
    spot: 320, spotDim: 220, shaft: 0, fogMin: 0.002, fogMax: 0.006, fogK: 0.3, dust: 0, pools: 0.12,
  },
  sky: [[0, '#9fbbd0'], [0.4, '#cbd8df'], [0.49, '#efe6d3'], [0.52, '#d9d3c7'], [1, '#d9d3c7']],
  text: {
    floor: 'rgba(90,70,40,0.6)', sign: '#6b5a38', bay: '#b86e00', bayDim: '#9a5d00',
    signInk: '#1e1b16', signBg: '#f0a422', campus: '#2e2a24',
  },
};

// Cool white + navy + signal orange: the highest-contrast option for a weak projector.
const paper = {
  label: 'Paper',
  dark: false,
  color: {
    bg: 0xeef0f2, floor: 0xdde1e5, body: 0x3c4a5c, bodyDark: 0x2c3846, top: 0x5b6b80, steel: 0x8b939c,
    paper: 0xffffff, roll: 0x6f7f93, carton: 0xc9a57a, accent: 0xff6a13, accentDim: 0xd9540a,
    alert: 0xd7263d, sodium: 0xffffff, wood: 0xb79b78, rubber: 0x22272e, glass: 0xcfe3ef,
    screen: 0x1f2a36, led: 0xffffff, glow: 0xffc59e, fabA: 0x55667c, fabB: 0x7d8b99, fabC: 0xc4683a,
    leather: 0x7a4e36, shirt: 0x2f3d4f, head: 0x7d6a5c, grass: 0x9fb38a, asphalt: 0x8b9198,
    kerb: 0xc8ccd1, trunk: 0x9a8a76, frond: 0x6f8f5a, wall: 0xe4e7ea, lamp: 0xffffff, grid: 0xc0c6cd,
    dust: 0xffffff, stripeBg: '#eef0f2', stripe: '#ff6a13',
  },
  light: {
    exposure: 1.0, hemiSky: 0xffffff, hemiGround: 0x9aa3ad, hemi: 2.4, sunColor: 0xffffff, sun: 1.4,
    spot: 280, spotDim: 200, shaft: 0, fogMin: 0.0015, fogMax: 0.005, fogK: 0.25, dust: 0, pools: 0,
  },
  sky: [[0, '#d5dfe8'], [0.48, '#f4f6f8'], [1, '#eef0f2']],
  text: {
    floor: 'rgba(40,55,75,0.5)', sign: '#3c4a5c', bay: '#d9540a', bayDim: '#b8460a',
    signInk: '#ffffff', signBg: '#ff6a13', campus: '#2c3846',
  },
};

export const THEMES = { night, day, paper };
export const THEME_ORDER = ['day', 'paper', 'night'];

export function resolveTheme(search, stored) {
  const fromUrl = new URLSearchParams(search || '').get('theme');
  if (fromUrl && THEMES[fromUrl]) return fromUrl;
  if (stored && THEMES[stored]) return stored;
  return DEFAULT_THEME;
}

export const nextTheme = (name) => THEME_ORDER[(THEME_ORDER.indexOf(name) + 1) % THEME_ORDER.length];

function readStored() {
  try { return globalThis.localStorage?.getItem(STORE_KEY) ?? null; } catch { return null; }
}

export const THEME_NAME = typeof window === 'undefined' ? DEFAULT_THEME : resolveTheme(window.location.search, readStored());
export const THEME = THEMES[THEME_NAME];

// Remember the choice, drop ?theme= from the URL, and reload at the same step.
export function switchTheme(name) {
  try { localStorage.setItem(STORE_KEY, name); } catch { /* private mode: URL param still works */ }
  const url = new URL(window.location.href);
  if (url.searchParams.has('theme')) {
    url.searchParams.delete('theme'); // a different query string loads a fresh page
    window.location.replace(url.href);
  } else {
    window.location.reload();
  }
}
