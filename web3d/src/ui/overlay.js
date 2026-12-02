// Fixed chrome: title block, scene rail, disclaimer, grain, dimmer, blackout.
import { el, tag } from './dom.js';

// No numbers here: the rail is on screen in every scene, without a source label.
export const RAIL_NAMES = ['Intro', 'Evidence', 'Flow', 'Handoffs', 'QC', 'Scorecard', 'Balancing', 'Shifts', 'Output gap', 'Proposals', 'Close'];

const GRAIN_SVG = `<svg viewBox="0 0 300 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
<rect width="100%" height="100%" filter="url(#g)"/></svg>`;

export function createOverlay(root) {
  const vignette = el('div', 'vignette');
  const scrim = el('div', 'scrim'); // soft wash behind the title so it reads over any scene
  const dimmer = el('div', 'dimmer');
  const grain = el('div', 'grain');
  grain.innerHTML = GRAIN_SVG;

  const title = el('header', 'title');
  const kicker = el('div', 'kicker');
  const h1 = el('h1');
  const sub = el('p', 'sub');
  const titleTag = el('div');
  title.append(kicker, h1, sub, titleTag);

  const rail = el('nav', 'rail');
  rail.setAttribute('aria-label', 'Scenes');
  let onSeg = () => {};
  const segs = RAIL_NAMES.map((name, i) => {
    const s = el('div', 'seg interactive', `S${i}`);
    s.append(el('span', 'nm', ` ${name}`));
    s.addEventListener('click', () => onSeg(i)); // tap a scene to jump there
    rail.append(s);
    return s;
  });
  const disclaimer = el('div', 'disclaimer', "Illustrative 3D layout — not TBS's actual floor plan");
  // Solid footer: progress rail + disclaimer on one opaque strip, so they never sit on the 3D scene.
  const foot = el('footer', 'foot');
  foot.append(rail, disclaimer);
  const blackout = el('div', 'blackout');

  root.append(vignette, scrim, dimmer, grain, title, foot);
  document.body.append(blackout);

  let currentScene = null;
  function setScene(scene, step, total, sceneIndex) {
    if (currentScene !== scene.id) {
      currentScene = scene.id;
      kicker.textContent = scene.kicker;
      h1.innerHTML = scene.title; // own data only; may contain <em>
      sub.textContent = scene.sub || '';
      titleTag.replaceChildren(...(scene.titleSource ? [tag(scene.titleSource)] : []));
      title.classList.remove('swap');
      void title.offsetWidth;
      title.classList.add('swap');
    }
    segs.forEach((s, i) => {
      s.classList.toggle('on', i === sceneIndex);
      s.classList.toggle('done', i < sceneIndex);
      s.querySelector('.dots')?.remove();
    });
    const dots = el('span', 'dots');
    for (let i = 0; i < total; i += 1) dots.append(el('i', i <= step ? 'on' : ''));
    segs[sceneIndex].append(dots);
  }

  return {
    titleEl: title,
    footEl: foot,
    setScene,
    setDim: (on) => dimmer.classList.toggle('on', on),
    toggleBlack: () => blackout.classList.toggle('on'),
    isBlack: () => blackout.classList.contains('on'),
    onSegment: (fn) => { onSeg = fn; },
  };
}
