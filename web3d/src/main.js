import './ui/style.css';
import { createStage } from './stage/stage.js';
import { createCameraRig } from './stage/camera.js';
import { buildFactory } from './world/factory.js';
import { buildBay } from './world/bay.js';
import { createOverlay } from './ui/overlay.js';
import { createPanels } from './ui/panels.js';
import { createPopups } from './ui/popups.js';
import { createApp } from './app.js';
import { createNav, toHash, fromHash } from './nav/nav.js';
import { keyToCommand, routeCommand } from './nav/keys.js';
import { el } from './ui/dom.js';
import { createTouchControls } from './ui/touch.js';
import { SHOTS } from './world/layout.js';
import gsap from 'gsap';
import { THEME, THEME_NAME, nextTheme, switchTheme } from './theme.js';

// Camera moves must land on time even after a frame hitch (weak classroom PC, background tab).
gsap.ticker.lagSmoothing(0);

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

async function boot() {
  document.documentElement.dataset.theme = THEME_NAME;
  const loading = el('div', 'loading', `${THEME.label.toUpperCase()} · LOADING`);
  document.body.append(loading);

  if (!hasWebGL()) {
    loading.remove();
    document.body.append(el('div', 'nogl', 'This presentation needs WebGL. Please open it in an up-to-date Chrome or Edge with hardware acceleration turned on.'));
    return;
  }

  // Canvas text (floor labels, bay sign) needs the web fonts first; don't wait forever on a slow network.
  // fonts.ready alone resolves before any face starts loading, so ask for the exact faces.
  const faces = ['800 96px "Big Shoulders Display"', '600 92px "IBM Plex Mono"'].map((f) => document.fonts.load(f));
  await Promise.race([Promise.all(faces).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);

  const canvas = document.getElementById('stage');
  const ui = document.getElementById('ui');
  const stage = createStage(canvas);
  const factory = buildFactory(stage.scene);
  const bay = buildBay(stage.scene);
  const rig = createCameraRig(stage.camera, { onAim: (t) => stage.aimLight(t) });
  rig.attachDrag(canvas);

  const overlay = createOverlay(ui);
  const panels = createPanels(ui, { titleEl: overlay.titleEl });
  const popups = createPopups(ui, stage.camera, { avoidEl: overlay.titleEl, panelEl: panels.element, footEl: overlay.footEl });
  stage.onFrame((dt) => { factory.update(dt); popups.update(); });
  window.addEventListener('resize', () => panels.fit());
  document.fonts?.ready.then(() => panels.fit()); // webfonts change line wraps

  const app = createApp({ stage, rig, factory, bay, overlay, panels, popups });
  // Dev-only hook for framing shots in the browser; stripped from production builds.
  if (import.meta.env.DEV) window.__dbg = { stage, rig, SHOTS };
  const nav = createNav(app.stepCounts, fromHash(window.location.hash, app.stepCounts));
  function run(raw) {
    const cmd = routeCommand(raw, { black: overlay.isBlack() });
    if (cmd === 'unblack') overlay.toggleBlack();
    else if (cmd === 'next') nav.next();
    else if (cmd === 'prev') nav.prev();
    else if (cmd === 'reset') nav.reset();
    else if (cmd === 'black') overlay.toggleBlack();
    else if (cmd === 'theme') switchTheme(nextTheme(THEME_NAME));
    else if (cmd === 'full') {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
    } else if (cmd.goto !== undefined) nav.goto(cmd.goto);
  }

  const touch = createTouchControls(ui, canvas, { onCommand: run });
  overlay.onSegment((i) => run({ goto: i }));
  const show = (s, opts) => {
    touch.setPosition(s, app.stepCounts[s.scene]);
    app.render(s, opts);
  };
  nav.onChange((s) => {
    window.history.replaceState(null, '', toHash(s));
    show(s);
  });
  window.history.replaceState(null, '', toHash(nav.state()));
  show(nav.state(), { instant: true });

  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const cmd = keyToCommand(e.key);
    if (cmd === null) return;
    e.preventDefault();
    run(cmd);
  });

  window.addEventListener('hashchange', () => {
    nav.jump(fromHash(window.location.hash, app.stepCounts));
  });

  loading.classList.add('done');
  setTimeout(() => loading.remove(), 700);
}

boot();
