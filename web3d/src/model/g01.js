// Dataset G-01 — group-built illustrative model (report v4, ref [8]). NOT TBS measurements.
// Every G-01 number shown on the site is derived here from the raw inputs below.

export const ELEMENTS = [1.4, 0.6, 0.9, 1.0, 1.5, 0.4, 1.2, 1.4]; // min per element, serial 1→8

// 1-based inclusive element ranges per station
export const GROUPINGS = {
  B0: [[1, 2], [3, 5], [6, 8]],
  B1: [[1, 3], [4, 6], [7, 8]],
  FOUR: [[1, 2], [3, 4], [5, 6], [7, 8]],
};

export const SHIFT_MIN = 420;
export const TARGET_GOOD = 700;
export const TARGET_PER_SHIFT = 140;
export const SHIFTS = [
  { n: 1, lambda: 0 },
  { n: 2, lambda: 0.02 },
  { n: 3, lambda: 0.04 },
  { n: 4, lambda: 0 },
  { n: 5, lambda: 0.10 },
];
export const SCRAP_PER_SHIFT = 1;
export const DEFECTS_FIRST_PASS = 22;
export const REWORKED = 17;
export const KITS = 700;

const EPS = 1e-9;
const floor = (x) => Math.floor(x + EPS);
const sum = (a) => a.reduce((s, v) => s + v, 0);

export const workContent = () => sum(ELEMENTS);

export function stationTimes(grouping) {
  return grouping.map(([a, b]) => sum(ELEMENTS.slice(a - 1, b)));
}

export function lineMetrics(grouping, T = SHIFT_MIN) {
  const times = stationTimes(grouping);
  const tc = Math.max(...times);
  const n = times.length;
  return { times, tc, qgMax: floor(T / tc), balanceLoss: (n * tc - workContent()) / (n * tc) };
}

export const takt = (units, T = SHIFT_MIN) => T / units;

export function shiftTable(groupingKey = 'B1') {
  const { tc } = lineMetrics(GROUPINGS[groupingKey]);
  return SHIFTS.map(({ n, lambda }) => {
    const T = SHIFT_MIN * (1 - lambda);
    const gross = floor(T / tc);
    const good = gross - SCRAP_PER_SHIFT;
    return { n, lambda, T, gross, good, vsTarget: good - TARGET_PER_SHIFT };
  });
}

export function totals(rows) {
  return {
    T: sum(rows.map((r) => r.T)),
    gross: sum(rows.map((r) => r.gross)),
    good: sum(rows.map((r) => r.good)),
    vsTarget: sum(rows.map((r) => r.vsTarget)),
  };
}

export function qualityFlow(rows) {
  const { gross, good } = totals(rows);
  const scrap = DEFECTS_FIRST_PASS - REWORKED;
  return {
    gross,
    defects: DEFECTS_FIRST_PASS,
    reworked: REWORKED,
    scrap,
    good,
    fpy: (gross - DEFECTS_FIRST_PASS) / gross,
    finalYield: good / gross,
    attainment: good / TARGET_GOOD,
    reworkRecovery: REWORKED / DEFECTS_FIRST_PASS,
  };
}

// Gross needed per shift for 140 good (1 scrap) at the B1 cycle time
export function threshold() {
  const { tc } = lineMetrics(GROUPINGS.B1);
  const grossNeeded = TARGET_PER_SHIFT + SCRAP_PER_SHIFT;
  const minutesNeeded = grossNeeded * tc;
  return { grossNeeded, minutesNeeded, maxLoss: SHIFT_MIN - minutesNeeded, maxLambda: 1 - minutesNeeded / SHIFT_MIN };
}

export function needFor700() {
  const rows = shiftTable('B1');
  const t = totals(rows);
  const { tc } = lineMetrics(GROUPINGS.B1);
  const scrap = DEFECTS_FIRST_PASS - REWORKED;
  const gross = TARGET_GOOD + scrap;
  const minutes = gross * tc;
  return {
    gross,
    minutes,
    kits: gross,
    shortGross: gross - t.gross,
    shortMinutes: minutes - t.T,
    shortKits: gross - KITS,
    maxGoodFromKits: KITS - scrap,
  };
}

export function recoveryRun() {
  const { tc } = lineMetrics(GROUPINGS.B1);
  const rows = shiftTable('B1');
  const t = totals(rows);
  const missingGood = TARGET_GOOD - t.good; // 7
  const gross = missingGood + SCRAP_PER_SHIFT; // 8
  const spareKits = KITS - t.gross; // 2
  return { gross, minutes: gross * tc, kits: gross, spareKits, newKits: gross - spareKits };
}

export const fmt = (n, dp = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
export const pct = (r, dp = 2) => `${fmt(r * 100, dp)}%`;
