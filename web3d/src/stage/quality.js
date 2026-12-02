// Adaptive quality: start at level 2; after `holdMs` of continuous FPS below `low`,
// drop one level. Never raises again within a session (avoids flicker between levels).
export function qualityGovernor({ low = 30, holdMs = 2000, start = 2 } = {}) {
  let level = start;
  let slowSince = null;
  return {
    level: () => level,
    sample(fps, nowMs) {
      if (fps >= low) {
        slowSince = null;
        return null;
      }
      if (slowSince === null) slowSince = nowMs;
      if (level > 0 && nowMs - slowSince >= holdMs) {
        level -= 1;
        slowSince = nowMs;
        return level;
      }
      return null;
    },
  };
}
