// resolveState: fold steps 0..k of a scene into one ViewState.
// shot / bay / panel / dim carry forward when a step does not declare them;
// popups / highlight belong to the current step only.
const CARRY = ['shot', 'bay', 'panel', 'dim'];

export function resolveState(scene, k) {
  const last = scene.steps.length - 1;
  const idx = Math.max(0, Math.min(k, last));
  const carried = { shot: null, bay: 'OFF', panel: null, dim: false };
  for (let i = 0; i <= idx; i += 1) {
    const step = scene.steps[i];
    CARRY.forEach((key) => {
      if (key in step) carried[key] = step[key];
    });
  }
  const step = scene.steps[idx];
  return {
    sceneId: scene.id,
    step: idx,
    stepCount: scene.steps.length,
    ...carried,
    popups: (step.popups || []).map((id) => scene.popups[id]),
    highlight: step.highlight || [],
  };
}
