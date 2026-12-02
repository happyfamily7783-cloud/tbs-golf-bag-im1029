// World layout: zone centres, anchor points and camera shots. Units ≈ metres; y is up.
// Illustrative only — NOT TBS's actual floor plan.
//
//   z = -12   DEV ── gate1 ── SAMPLE ────────── TECH PREP
//                                                  │ gate3
//   z =  +2                       (production entrance) ── CUTTING ─ SEWING ─ PACKING ─ gate4 ─ FG/DOCK
//                                    ▲ gate2
//   z = +10   WAREHOUSE + IQC ───────┘
//   z = -22   MODEL BAY (separate, fenced) — Dataset G-01 only

export const ZONES = {
  dev:       { x: -34, z: -12, w: 12, d: 10, label: 'DEVELOPMENT' },
  sample:    { x: -18, z: -12, w: 12, d: 10, label: 'SAMPLE ROOM' },
  techprep:  { x: -4,  z: -12, w: 10, d: 10, label: 'TECH PREP & PLANNING' },
  warehouse: { x: -28, z: 11,  w: 16, d: 10, label: 'WAREHOUSE · IQC' },
  cutting:   { x: 0,   z: 6,   w: 10, d: 12, label: 'CUTTING & GLUING' },
  sewing:    { x: 14,  z: 5,   w: 14, d: 14, label: 'SEWING' },
  packing:   { x: 27,  z: 5,   w: 8,  d: 10, label: 'INSPECTION · PACKING' },
  fg:        { x: 39,  z: 2,   w: 10, d: 14, label: 'FINISHED GOODS · DOCK' },
  bay:       { x: 12,  z: -24, w: 24, d: 10, label: 'MODEL BAY' },
};

// Campus in front of the factory (S0 opening): gate → palm road → lobby. Shapes from the visit photos.
// Lobby set 8 m clear of the factory edge so its roof never enters the gate2 / qc_iqc close shots.
export const CAMPUS = { roadX: -6, lobbyBack: 27.5, lobbyFront: 34, lobbyW: 16, gateZ: 74, roadEnd: 100 };

// Bay station x positions (4 slots; the 4th only shows in the FOUR configuration)
export const BAY_STATIONS_X = [4, 9.5, 15, 20.5];
export const BAY_Z = -24;
export const BAY_SCALE = 1.2; // metres of tower height per minute of station time
export const BAY_REQUIRED = 3.0; // required cycle (min) drawn as the dashed plane

const towerTop = 3.4 * BAY_SCALE + 0.6;

export const ANCHORS = {
  dev: [-34, 2.4, -12],
  sample: [-18, 2.4, -12],
  techprep: [-4, 2.4, -12],
  warehouse: [-31, 3.2, 11],
  cutting: [0, 1.6, 6],
  sewing: [14, 1.6, 5],
  packing: [27, 1.8, 5],
  fg: [39, 2.6, 2],
  gate1: [-26, 4.4, -12],
  gate2: [-12, 4.4, 9],
  gate3: [-4, 4.4, -4],
  gate4: [33, 4.4, 3],
  qc_iqc: [-21, 3.0, 13],
  qc_first: [8, 3.0, 0],
  qc_inline: [14, 3.0, 1],
  qc_critical: [19, 3.0, 9],
  qc_eol: [24, 3.0, 3],
  qc_final: [30, 3.0, 8],
  qc_shelf: [41, 3.0, -4],
  route_doc: [-18, 1.4, 2],
  route_prop: [18, 1.4, 12],
  bay_sign: [-0.5, 4.2, -20],
  bay_st1: [BAY_STATIONS_X[0], towerTop, BAY_Z],
  bay_st2: [BAY_STATIONS_X[1], towerTop, BAY_Z],
  bay_st3: [BAY_STATIONS_X[2], towerTop, BAY_Z],
  bay_st4: [BAY_STATIONS_X[3], towerTop, BAY_Z],
  bay_plane: [23.5, BAY_REQUIRED * BAY_SCALE, BAY_Z - 1.5],
};

export const zoneOf = (id) => (id.startsWith('bay') ? 'bay' : 'factory');

// Camera shot: pos (camera position) and target (look-at). Default framing looks at the
// target from front-right and above, leaving the right third free for popups.
const near = (t, dx = 9, dy = 9, dz = 14) => ({ pos: [t[0] + dx, t[1] + dy, t[2] + dz], target: [t[0] + 3, t[1], t[2]] });

export const SHOTS = {
  aerial: { pos: [-6, 62, 58], target: [2, 0, -2], duration: 1.8 },
  // S0 opening: outside the gate looking up the palm road, then at the lobby doors
  // Both ends sit in the right lane, so the straight gate → lobby flight stays on the road (clear of the
  // pillars and ≥ 2.5 m from the palm trunks); targets aim right so the lobby lands left of the hook panel.
  campus_gate: { pos: [-6.5, 3.2, 92], target: [3.5, 3, 38], lift: 0.4, duration: 2.0 },
  lobby: { pos: [-3.2, 2.6, 50], target: [-1.7, 3.6, 35.1], lift: 0.6, duration: 2.8 },
  dev: near(ANCHORS.dev),
  sample: near(ANCHORS.sample),
  warehouse: near(ANCHORS.warehouse, 8, 10, 15),
  techprep: near(ANCHORS.techprep),
  cutting: near(ANCHORS.cutting, 8, 9, 15),
  sewing: near(ANCHORS.sewing, 6, 11, 17),
  packing: near(ANCHORS.packing),
  fg: near(ANCHORS.fg, 4, 10, 16),
  gate1: { pos: [ANCHORS.gate1[0] + 9, 7, ANCHORS.gate1[2] + 12], target: [ANCHORS.gate1[0] + 2, 2.2, ANCHORS.gate1[2]] },
  gate2: { pos: [ANCHORS.gate2[0] + 9, 7, ANCHORS.gate2[2] + 12], target: [ANCHORS.gate2[0] + 2, 2.2, ANCHORS.gate2[2]] },
  gate3: { pos: [ANCHORS.gate3[0] + 9, 7, ANCHORS.gate3[2] + 12], target: [ANCHORS.gate3[0] + 2, 2.2, ANCHORS.gate3[2]] },
  gate4: { pos: [ANCHORS.gate4[0] + 7, 7, ANCHORS.gate4[2] + 13], target: [ANCHORS.gate4[0] + 2, 2.2, ANCHORS.gate4[2]] },
  gates_overview: { pos: [-4, 44, 40], target: [2, 0, -2] },
  qc_iqc: near(ANCHORS.qc_iqc, 8, 7, 13),
  qc_first: near(ANCHORS.qc_first, 7, 7, 13),
  qc_inline: near(ANCHORS.qc_inline, 7, 7, 13),
  qc_critical: near(ANCHORS.qc_critical, 7, 7, 13),
  qc_eol: near(ANCHORS.qc_eol, 7, 7, 13),
  qc_final: near(ANCHORS.qc_final, 7, 7, 13),
  qc_shelf: near(ANCHORS.qc_shelf, 3, 7, 14),
  qc_overview: { pos: [12, 38, 40], target: [10, 0, 3] },
  bay: { pos: [23, 13, 0], target: [19, 2.6, -24] },
  // S6: closer framing on the three B0/B1 towers (x 4–15), right column left free for popups
  bay_near: { pos: [14, 10.5, -6], target: [11.5, 4.2, -24] },
  bay_close: { pos: [25, 10, -8], target: [20, 2.6, -24] },
  wide_end: { pos: [-20, 70, 78], target: [4, 0, -4] },
};
