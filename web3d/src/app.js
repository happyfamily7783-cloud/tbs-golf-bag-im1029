// Renders a nav state ({scene, step}) onto the 3D world and the HTML overlay.
import { SCENES } from './data/scenes.js';
import { resolveState } from './data/state.js';

export function createApp({ stage, rig, factory, bay, overlay, panels, popups }) {
  let lastShot = null;

  function render({ scene: si, step }, { instant = false } = {}) {
    const scene = SCENES[si];
    const vs = resolveState(scene, step);
    if (vs.shot && (vs.shot !== lastShot || instant)) {
      lastShot = vs.shot;
      rig.flyTo(vs.shot, { instant });
    }
    bay.setConfig(vs.bay, { instant });
    factory.setHighlight(vs.highlight);
    bay.setHighlight(vs.highlight);
    stage.setDim(vs.dim);
    overlay.setDim(vs.dim);
    overlay.setScene(scene, vs.step, vs.stepCount, si);
    panels.show(scene, vs.panel, vs.step);
    popups.show(vs.popups);
  }

  return { render, stepCounts: SCENES.map((s) => s.steps.length) };
}
