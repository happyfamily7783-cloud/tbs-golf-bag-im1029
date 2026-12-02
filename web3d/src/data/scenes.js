// All on-screen copy and numbers for the 11 scenes. English, close to report v4 wording.
// Sources: TBS DOC = TBS documentation [5] · FIELD = site visit 05/11/2026 [6–7]
//          GROUP READING = the group's interpretation · MODEL G-01 = group-built dataset [8], not TBS data.
import {
  GROUPINGS, lineMetrics, stationTimes, takt, shiftTable, totals, qualityFlow,
  threshold, needFor700, recoveryRun, fmt, pct, workContent,
} from '../model/g01.js';

const TBS = 'TBS DOC';
const FIELD = 'FIELD';
const GR = 'GROUP READING';
const G = 'MODEL G-01';

const b0 = lineMetrics(GROUPINGS.B0);
const b1 = lineMetrics(GROUPINGS.B1);
const four = lineMetrics(GROUPINGS.FOUR, 378);
const times = (g) => stationTimes(g).map((t) => fmt(t, 1)).join(' | ');
const rows = shiftTable('B1');
const tot = totals(rows);
const q = qualityFlow(rows);
const th = threshold();
const need = needFor700();
const rec = recoveryRun();
const signed = (n) => (n > 0 ? `+${n}` : n === 0 ? '0' : `−${Math.abs(n)}`);

const index = (list) => Object.fromEntries(list.map((p) => [p.id, p]));

/* ------------------------------------------------------------------ S0 */
const S0 = {
  id: 'S0',
  kicker: 'IM1029 Manufacturing Systems · CC02 · Group 10',
  title: 'From customer requirement to <em>shipment</em>',
  sub: 'How a golf-bag order moves through TBS — and what the numbers say about one line.',
  popups: {},
  panels: {
    hook: {
      kind: 'hook',
      items: [
        { at: 0, label: 'The question', text: 'How does a customer requirement become an approved sample, usable technical information, inspected materials and production instructions?' },
        { at: 0, label: 'Case', text: 'TBS Zone II · golf bags · site visit 5 Nov 2026', source: FIELD },
        { at: 1, label: 'RQ1', text: 'How do information, samples and materials move from development into golf-bag production — and how does QC support each handoff?' },
        { at: 2, label: 'RQ2', text: `For one subassembly, how does work allocation affect cycle time and capacity — and are ${fmt(700)} good units in 5 shifts feasible?`, source: G },
      ],
    },
  },
  // Walk-in: gate → palm road → lobby → up over the factory (campus shapes from the visit photos).
  steps: [
    { shot: 'campus_gate', dim: false, panel: 'hook' },
    { shot: 'lobby' },
    { shot: 'aerial', dim: true },
  ],
};

/* ------------------------------------------------------------------ S1 */
const S1 = {
  id: 'S1',
  kicker: 'Evidence map',
  title: 'Four sources, <em>two worlds</em>',
  sub: 'The real case and the model stay apart from start to finish.',
  popups: {},
  panels: {
    evidence: {
      kind: 'sources',
      items: [
        { at: 0, label: 'Course lectures', text: 'Process types, process design, QC rules, line balancing, control loop' },
        { at: 0, label: 'TBS documentation [5]', text: 'Company introduction: process flow, QC rules, sample figures', source: TBS },
        { at: 0, label: 'Field research [6–7]', text: 'Site visit on 5 Nov 2026: notes and observations', source: FIELD },
        { at: 0, label: 'Dataset G-01 [8]', text: 'Group-built line dataset — illustrative, not TBS data', source: G },
        { at: 1, label: 'Why a model?', text: 'Detailed line data are confidential, so the quantitative part runs on a model — shown in a separate bay.', source: GR },
      ],
    },
  },
  steps: [
    { shot: 'aerial', dim: true, panel: 'evidence' },
    { highlight: ['bay_sign'] },
  ],
};

/* ------------------------------------------------------------------ S2 */
const S2 = {
  id: 'S2',
  kicker: 'Scene 2 · The flow',
  title: 'Five stages, <em>one flow</em>',
  sub: 'Development intake → Sample making → IQC → Production → Final audit & shipment',
  popups: index([
    { id: 'dev_intake', anchor: 'dev', source: TBS, title: 'Development intake',
      body: 'Customer requirements arrive with the PD grid, Matrix, BOM and sample approval form (SAF). BOM release and material ordering start here.' },
    { id: 'sample_kickoff', anchor: 'sample', source: FIELD, title: 'Sample making',
      body: 'Kick-off: developer + product engineer + pattern maker. Patterns built in OptiTex; PPS → sale sample → COM version for production.' },
    { id: 'sample_rate', anchor: null, source: TBS, title: 'Sample development', big: '~14 days', unit: 'per sample on average',
      rows: [['Samples per month', '1,500–2,000'], ['R&D centres', '2']], note: 'Scope: TBS Bag business unit' },
    { id: 'pattern_time', anchor: 'sample', source: TBS, title: 'Pattern making', big: '½–1 day', unit: 'repeat sample',
      rows: [['Repeat sample', '½–1 day'], ['New sample', '1–2 days']] },
    { id: 'iqc_stage', anchor: 'warehouse', source: TBS, title: 'Incoming inspection (IQC)',
      body: 'Fabric, leather and trims are checked before release to production. The rules come in Scene 4.' },
    { id: 'planning_12wk', anchor: 'techprep', source: FIELD, title: 'Planning', big: '12-week', unit: 'production plan',
      rows: [['Submitted for approval', '25th of each month'], ['Released as', 'production orders']] },
    { id: 'cutting', anchor: 'cutting', source: FIELD, title: 'Cutting & gluing centre',
      body: 'Programmed cutting machines; fabric spreading and gluing done by hand.' },
    { id: 'sewing_rows', anchor: 'sewing', source: FIELD, title: 'Sewing rows', big: '10–14', unit: 'machines per row',
      rows: [['Sewing group 3', '4 clusters'], ['Work split by', 'cluster and operation']] },
    { id: 'packing_100', anchor: 'packing', source: FIELD, title: 'Inspection & packing', big: '100%', unit: 'end-of-line inspection',
      body: 'Carton barcodes scanned and linked to SAP.' },
    { id: 'fg_wh', anchor: 'fg', source: FIELD, title: 'Finished-goods warehouse',
      body: 'Audited for safety and fire prevention; leather kept in temperature-controlled storage against mould.' },
  ]),
  panels: {},
  steps: [
    { shot: 'dev', popups: ['dev_intake'] },
    { shot: 'sample', popups: ['sample_kickoff', 'sample_rate'] },
    { shot: 'sample', popups: ['pattern_time'] },
    { shot: 'warehouse', popups: ['iqc_stage'] },
    { shot: 'techprep', popups: ['planning_12wk'] },
    { shot: 'cutting', popups: ['cutting'] },
    { shot: 'sewing', popups: ['sewing_rows'] },
    { shot: 'packing', popups: ['packing_100'] },
    { shot: 'fg', popups: ['fg_wh'] },
  ],
};

/* ------------------------------------------------------------------ S3 */
const handoff = (id, anchor, source, title, transferred, accepted) => ({
  id, anchor, source, title, rows: [['Transferred', transferred], ['Accepted when', accepted]],
});
const S3 = {
  id: 'S3',
  kicker: 'Scene 3 · Handoffs',
  title: 'What is transferred <em>≠</em> what is accepted',
  sub: 'Four gates between development and shipment.',
  popups: index([
    handoff('h1', 'gate1', TBS, 'Development → Sample making', 'requirements, BOM, patterns, review notes', 'sample review + customer approval'),
    handoff('h2', 'gate2', TBS, 'Warehouse → Production', 'materials', 'passed IQC'),
    handoff('h3', 'gate3', FIELD, 'Technical prep → Production', 'approved sample + notes on difficult operations', 'pre-production meeting, chaired by the zone executive director'),
    handoff('h4', 'gate4', TBS, 'Production → Shipment', 'finished goods + packing information', 'end-of-line inspection + final audit'),
  ]),
  panels: {
    handoff_q: {
      kind: 'stack',
      heading: 'Three questions at every handoff',
      items: [
        { at: 0, label: 'Received?', text: 'What exactly is received?' },
        { at: 0, label: 'Released?', text: 'What allows it to pass?' },
        { at: 0, label: 'Deviation?', text: 'Who is told? IQC → purchasing; fabric / leather results → cutting & planning.', source: TBS },
        { at: 0, label: 'Takeaway', text: 'A sample that "looks right" is not enough — it must match the pattern, BOM and material criteria of the same version.', source: GR },
      ],
    },
  },
  steps: [
    { shot: 'gate1', popups: ['h1'] },
    { shot: 'gate2', popups: ['h2'] },
    { shot: 'gate3', popups: ['h3'] },
    { shot: 'gate4', popups: ['h4'] },
    { shot: 'gates_overview', dim: true, panel: 'handoff_q', highlight: ['gate1', 'gate2', 'gate3', 'gate4'] },
  ],
};

/* ------------------------------------------------------------------ S4 */
const S4 = {
  id: 'S4',
  kicker: 'Scene 4 · Quality control',
  title: 'Seven layers of <em>QC</em> along the line',
  titleSource: TBS,
  sub: 'Each checkpoint serves a different decision.',
  popups: index([
    { id: 'qc_iqc', anchor: 'qc_iqc', source: TBS, title: 'IQC · incoming materials', big: '10%', unit: 'of each accessory lot',
      rows: [['Reject the lot at', '≥ 3% defective'], ['Fabric / leather', 'four-point system'], ['Colour', 'compared with the standard']],
      note: 'Decision: accept / reject the lot · course Rules 7, 1', noteSource: GR },
    { id: 'qc_first', anchor: 'qc_first', source: TBS, title: 'First 20 / first 50',
      rows: [['First 20', 'style, workmanship + full measurements'], ['First 50', 'workmanship before the full run']],
      note: 'Same units — not 70 in total · Rule 3 (group reading)', noteSource: GR },
    { id: 'qc_inline', anchor: 'qc_inline', source: TBS, title: 'Inline inspection', big: '≥ 5', unit: 'units per operation per shift',
      note: 'Decision: correct while running · Rule 4 (group reading)', noteSource: GR },
    { id: 'qc_critical', anchor: 'qc_critical', source: FIELD, title: 'Critical areas',
      body: 'Floor areas whose errors would affect later areas are marked.',
      note: 'Rules 2, 5 (group reading)', noteSource: GR },
    { id: 'qc_eol', anchor: 'qc_eol', source: TBS, title: 'End-of-line', big: '100%', unit: 'of units inspected',
      body: 'Every unit: classify the defect, repair, trace the cause.', note: 'Decision: accept / repair / reject each unit · Rule 7', noteSource: GR },
    { id: 'qc_final', anchor: 'qc_final', source: TBS, title: 'Final PO audit', big: 'AQL 2.5', unit: 'per PO',
      rows: [['Lot 501–1,200', 'sample 80'], ['Accept', '≤ 5 defects']], note: 'Decision: ship / hold the PO lot · Rule 7', noteSource: GR },
    { id: 'qc_shelf', anchor: 'qc_shelf', source: TBS, title: 'Daily shelf audit',
      body: 'Random AQL sample of goods on the shelf.', note: 'Goes beyond the course rules — no flow-line rule covers stored goods', noteSource: GR },
    { id: 'route_doc', anchor: 'route_doc', source: TBS, title: 'Documented feedback',
      body: 'IQC failure → material held, purchasing works with the supplier, cutting & planning informed.' },
    { id: 'route_prop', anchor: 'route_prop', source: GR, title: 'Proposed feedback (dashed)',
      body: 'Return each defect to the operation that caused it; repeated method errors → engineering.' },
  ]),
  panels: {},
  steps: [
    { shot: 'qc_iqc', popups: ['qc_iqc'], highlight: ['qc_iqc'] },
    { shot: 'qc_first', popups: ['qc_first'], highlight: ['qc_first'] },
    { shot: 'qc_inline', popups: ['qc_inline'], highlight: ['qc_inline'] },
    { shot: 'qc_critical', popups: ['qc_critical'], highlight: ['qc_critical'] },
    { shot: 'qc_eol', popups: ['qc_eol'], highlight: ['qc_eol'] },
    { shot: 'qc_final', popups: ['qc_final'], highlight: ['qc_final'] },
    { shot: 'qc_shelf', popups: ['qc_shelf'], highlight: ['qc_shelf'] },
    { shot: 'qc_overview', popups: ['route_doc', 'route_prop'], highlight: ['route_doc', 'route_prop', 'qc_iqc', 'qc_first', 'qc_inline', 'qc_critical', 'qc_eol', 'qc_final', 'qc_shelf'] },
  ],
};

/* ------------------------------------------------------------------ S5 */
const S5 = {
  id: 'S5',
  kicker: 'Scene 5 · Theory vs practice',
  title: 'Where TBS <em>matches</em> the course — and where it doesn\'t',
  sub: 'Eight comparisons from the report.',
  popups: {},
  panels: {
    scorecard: {
      kind: 'cards',
      source: GR,
      items: [
        { at: 0, tone: 'match', label: 'Match', text: 'Jobbing for sample development' },
        { at: 0, tone: 'match', label: 'Match', text: 'Parallel preparation (process design)' },
        { at: 0, tone: 'match', label: 'Match', text: 'Responsibility & authority — pre-production meeting' },
        { at: 0, tone: 'match', label: 'Match', text: 'QC placement — the shelf audit even goes beyond the rules' },
        { at: 0, tone: 'match', label: 'Match', text: 'Division of operations & progress tracking' },
        { at: 1, tone: 'partial', label: 'Partial', text: 'Repeat samples reuse patterns — batch-like' },
        { at: 1, tone: 'partial', label: 'Partial', text: 'Batches run on product-focused sewing lines; central cutting keeps a process focus' },
        { at: 2, tone: 'loop', label: 'Control loop · Ch. 8', text: '3 of 4 elements seen — the plan-adjustment step was not shown to the group' },
        { at: 3, tone: 'verdict', label: 'Classification', text: 'Sample development = jobbing · golf-bag line = batch on product-focused sewing lines' },
      ],
    },
  },
  steps: [
    { shot: 'aerial', dim: true, panel: 'scorecard' },
    {},
    {},
    {},
  ],
};

/* ------------------------------------------------------------------ S6 */
const S6 = {
  id: 'S6',
  kicker: 'Scene 6 · Line balancing · Model G-01',
  title: `Same work. Same 3 stations. <em>+${b1.qgMax - b0.qgMax} bags</em> a shift.`,
  titleSource: G,
  sub: `Regrouping 8 elements (Σt = ${fmt(workContent(), 1)} min) moves the bottleneck from ${fmt(b0.tc, 1)} to ${fmt(b1.tc, 1)} min.`,
  popups: index([
    { id: 'b0', anchor: null, source: G, title: 'Option B0 · 1–2 | 3–5 | 6–8', big: `${fmt(b0.tc, 1)} min`, unit: 'cycle time = slowest station',
      rows: [['Station times', times(GROUPINGS.B0)], ['Qg,max', `${b0.qgMax} / shift`], ['Balance loss', pct(b0.balanceLoss)]] },
    { id: 'b1', anchor: null, source: G, title: 'Option B1 · 1–3 | 4–6 | 7–8', big: `${fmt(b1.tc, 1)} min`, unit: 'cycle time',
      rows: [['Station times', times(GROUPINGS.B1)], ['Qg,max', `${b1.qgMax} / shift`], ['Balance loss', pct(b1.balanceLoss)]],
      note: `+${b1.qgMax - b0.qgMax} per shift vs B0 — theoretical ceiling` },
    { id: 'takt', anchor: null, source: G, title: 'Required cycle (dashed plane)',
      rows: [['TC* = 420 / 140', `${fmt(takt(140), 2)} min`], ['TC,g = 420 / 141 (1 scrap)', `${fmt(takt(141), 2)} min`]],
      note: 'B0 is above the plane; B1 is below it' },
  ]),
  panels: {
    formulas: {
      kind: 'formulas',
      source: G,
      items: [
        { at: 0, label: 'Cycle time', text: 'TC = max(Tsj)' },
        { at: 0, label: 'Max good output', text: 'Qg,max = ⌊T / TC⌋' },
        { at: 0, label: 'Balance loss', text: 'L = (N·TC − Σt) / (N·TC)' },
        { at: 0, label: 'Here', text: `T = 420 min · N = 3 stations, 1 worker each · Σt = ${fmt(workContent(), 1)} min` },
      ],
    },
  },
  steps: [
    { shot: 'bay_near', bay: 'B0', popups: ['b0'] },
    { panel: 'formulas', popups: ['b0'] },
    { panel: null, bay: 'B1' },
    { popups: ['b1'] },
    { popups: ['b1', 'takt'] },
  ],
};

/* ------------------------------------------------------------------ S7 */
const S7 = {
  id: 'S7',
  kicker: 'Scene 7 · Five shifts · Model G-01',
  title: 'Five shifts: <em>time</em> decides',
  titleSource: G,
  sub: 'Same line (B1), different minutes available.',
  popups: index([
    { id: 'threshold', anchor: null, source: G, title: 'Break-even per shift', big: `${fmt(th.minutesNeeded, 1)} min`,
      unit: `= ${th.grossNeeded} gross × ${fmt(b1.tc, 1)} min`,
      rows: [['Max lost time', `${fmt(th.maxLoss, 1)} min`], ['So λ must stay ≤', pct(th.maxLambda)]] },
    { id: 'shift5', anchor: null, source: G, title: 'Shift 5 · λ = 10%',
      rows: [
        ['Available', `3 × 378 = ${fmt(3 * 378)} work-min`],
        ['Needed', `${th.grossNeeded} × ${fmt(workContent(), 1)} = ${fmt(th.grossNeeded * workContent(), 1)} work-min`],
        ['Fix', '4th station: 1–2 | 3–4 | 5–6 | 7–8'],
        ['With 4 stations', `TC ${fmt(four.tc, 1)} · ${four.qgMax} gross · L ${pct(four.balanceLoss)}`],
      ] },
    { id: 'lambda_note', anchor: null, source: G, title: 'Two different losses',
      rows: [['λ', 'running time lost to stoppages'], ['L', 'balance loss — idle time inside each cycle']] },
  ]),
  panels: {
    shifts: {
      kind: 'shifts',
      source: G,
      target: 140,
      rows: rows.map((r) => ({ n: r.n, lambda: pct(r.lambda, 0), T: fmt(r.T, 1), Tnum: r.T, gross: r.gross, good: r.good, vs: signed(r.vsTarget) })),
      total: { T: fmt(tot.T, 1), gross: tot.gross, good: tot.good, vs: signed(tot.vsTarget) },
      items: [],
    },
  },
  steps: [
    { shot: 'bay', bay: 'B1', panel: 'shifts' },
    { popups: ['threshold'] },
    { shot: 'bay_close', bay: 'FOUR', panel: null, popups: ['shift5'] },
    { popups: ['lambda_note'] },
  ],
};

/* ------------------------------------------------------------------ S8 */
const S8 = {
  id: 'S8',
  kicker: 'Scene 8 · Model G-01',
  title: `Why <em>${q.good}</em>, not ${fmt(700)}`,
  titleSource: G,
  sub: `High yield still misses the plan by ${700 - q.good}.`,
  popups: {},
  panels: {
    quality: {
      kind: 'quality',
      source: G,
      flow: { gross: q.gross, defects: q.defects, reworked: q.reworked, scrap: q.scrap, good: q.good },
      items: [
        { at: 1, label: 'First-pass yield', value: pct(q.fpy) },
        { at: 1, label: 'Final yield', value: pct(q.finalYield) },
        { at: 1, label: 'Plan attainment', value: pct(q.attainment) },
        { at: 1, label: 'Rework recovery', value: pct(q.reworkRecovery) },
        { at: 1, label: 'Lesson', text: 'Yield ≠ attainment' },
        { at: 2, label: 'Kits', text: `${fmt(700)} kits = ${q.gross} used + ${700 - q.gross} spare. Even with enough time, ${fmt(700)} kits give at most ${need.maxGoodFromKits} good.` },
        { at: 3, label: 'For 700 good', text: `${need.gross} gross · ${fmt(need.minutes, 1)} min · ${need.kits} kits` },
        { at: 3, label: 'Short by', text: `${need.shortGross} gross · ${fmt(need.shortMinutes, 1)} min · ${need.shortKits} kits (kits are a separate condition)` },
        { at: 3, label: 'Recovery run', text: `${rec.gross} gross · ${fmt(rec.minutes, 1)} min · ${rec.kits} kits (${rec.spareKits} spare + ${rec.newKits} new) → ${fmt(700)} good — feasibility check only` },
      ],
    },
  },
  steps: [
    { shot: 'bay', bay: 'B1', dim: true, panel: 'quality' },
    {},
    {},
    {},
  ],
};

/* ------------------------------------------------------------------ S9 */
const S9 = {
  id: 'S9',
  kicker: 'Scene 9 · Proposals',
  title: 'What we <em>propose</em>',
  sub: 'Each proposal sits where it applies.',
  popups: index([
    { id: 'prop_checklist', anchor: 'gate2', source: GR, title: 'Handoff checklist · 5 fields',
      rows: [['1', 'Sample reference'], ['2', 'Technical release — pattern / BOM / WI, same version'], ['3', 'Material readiness (IQC)'], ['4', 'Acceptance criteria'], ['5', 'Exception contact']] },
    { id: 'prop_planning', anchor: 'techprep', source: GR, title: 'Planning check · 5 steps',
      rows: [['1', 'Gross or good?'], ['2', 'Gross up for scrap'], ['3', 'Available minutes, right scope'], ['4', 'Station time vs required cycle'], ['5', 'Kits & rework']] },
    { id: 'prop_feedback', anchor: 'route_prop', source: GR, title: 'QC feedback',
      body: 'Return each defect to the operation that caused it; repeated method errors go to engineering.' },
    { id: 'prop_plan_actual', anchor: 'techprep', source: GR, title: 'Close the Ch. 8 loop',
      body: 'Record every 12-week plan adjustment on the plan-vs-actual board.' },
  ]),
  panels: {
    safety: {
      kind: 'stack',
      heading: 'Safety check before applying any change',
      source: GR,
      items: [
        { at: 0, label: 'Move station boundaries', text: 'training · machine guarding' },
        { at: 0, label: 'Add a 4th station', text: 'aisle space · WIP area' },
        { at: 0, label: 'Overtime', text: 'working-hour limits' },
        { at: 0, label: 'Rework area', text: 'never block fire exits' },
      ],
    },
  },
  steps: [
    { shot: 'gate2', popups: ['prop_checklist'], highlight: ['gate2'] },
    { shot: 'techprep', popups: ['prop_planning'] },
    { shot: 'qc_overview', popups: ['prop_feedback'], highlight: ['route_prop'] },
    { shot: 'techprep', popups: ['prop_plan_actual'] },
    { shot: 'aerial', dim: true, panel: 'safety' },
  ],
};

/* ------------------------------------------------------------------ S10 */
const S10 = {
  id: 'S10',
  kicker: 'Conclusion',
  title: 'Specify the handoff <em>before</em> judging the plan',
  sub: '',
  popups: {},
  panels: {
    conclusion: {
      kind: 'conclusion',
      source: GR,
      items: [
        { at: 0, label: 'Lesson 1', text: 'Information is part of the handoff.' },
        { at: 0, label: 'Lesson 2', text: 'Theory explains most of the system — the deviations are where the learning is.' },
        { at: 0, label: 'Lesson 3', text: 'Read each checkpoint through the decision it serves.' },
        { at: 1, label: 'Closing', text: 'Specify what is transferred, how it is accepted and which constraints must hold before judging a plan feasible.' },
        { at: 2, label: 'Limits', text: 'One site visit · the classification is the group\'s reading · G-01 numbers are not TBS numbers.' },
      ],
    },
  },
  steps: [
    { shot: 'wide_end', dim: true, panel: 'conclusion' },
    {},
    {},
  ],
};

export const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
