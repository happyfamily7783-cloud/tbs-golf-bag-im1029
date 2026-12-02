// Scene/step navigation. Pure state machine; the app renders whatever state() returns.

export function createNav(stepCounts, start = { scene: 0, step: 0 }) {
  let cur = { ...start };
  const listeners = [];
  const set = (next) => {
    if (next.scene === cur.scene && next.step === cur.step) return;
    cur = next;
    listeners.forEach((fn) => fn({ ...cur }));
  };
  const lastScene = stepCounts.length - 1;

  return {
    state: () => ({ ...cur }),
    onChange: (fn) => listeners.push(fn),
    next() {
      if (cur.step < stepCounts[cur.scene] - 1) set({ scene: cur.scene, step: cur.step + 1 });
      else if (cur.scene < lastScene) set({ scene: cur.scene + 1, step: 0 });
    },
    prev() {
      if (cur.step > 0) set({ scene: cur.scene, step: cur.step - 1 });
      else if (cur.scene > 0) set({ scene: cur.scene - 1, step: stepCounts[cur.scene - 1] - 1 });
    },
    goto(i) {
      if (Number.isInteger(i) && i >= 0 && i <= lastScene) set({ scene: i, step: 0 });
    },
    jump({ scene, step }) {
      if (!Number.isInteger(scene) || scene < 0 || scene > lastScene) return;
      set({ scene, step: Math.max(0, Math.min(step | 0, stepCounts[scene] - 1)) });
    },
    reset() {
      set({ scene: cur.scene, step: 0 });
    },
  };
}

export const toHash = ({ scene, step }) => `#S${scene}.${step}`;

export function fromHash(hash, stepCounts) {
  const m = /^#S(\d+)\.(\d+)$/.exec(hash || '');
  if (!m) return { scene: 0, step: 0 };
  const scene = Number(m[1]);
  if (scene >= stepCounts.length) return { scene: 0, step: 0 };
  return { scene, step: Math.min(Number(m[2]), stepCounts[scene] - 1) };
}
