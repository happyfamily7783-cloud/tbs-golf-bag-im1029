# Web thuyết trình 3D TBS — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Một web tĩnh, một nhà máy 3D liền mạch (hướng A · Night Shift), điều khiển bằng clicker qua 11 scene S0–S10 để thay slide trong buổi thuyết trình 20–25 phút ngày 09/12/2026.

**Architecture:** Dữ liệu (chữ + số + bước) tách hẳn khỏi hiển thị: `scenes.js` khai báo mỗi scene là danh sách bước; `resolveState(scene, k)` (hàm thuần) gộp bước 0..k thành một `ViewState`; app chỉ việc vẽ `ViewState` (camera tới shot, cấu hình MODEL BAY, popup, panel). Vì vậy Back/reload chỉ là vẽ lại state khác. Số G-01 được tính bằng code từ dữ liệu gốc, không gõ tay.

**Tech Stack:** Vite (vanilla JS, ES modules) · three · gsap · vitest. Font Google: Big Shoulders Display, IBM Plex Mono.

**Spec:** `web3d/DESIGN_WEB3D.md` (đã duyệt 02/12/2026) + nội dung scene ở `progress.md` mục 3. Executor đọc cả hai.

## Global Constraints
- Mọi chữ hiển thị: tiếng Anh, lấy sát văn report v4 / progress.md §3; không viết mạnh hơn report. Chỉ mở PDF report để kiểm một câu/số cụ thể.
- Mọi popup/khối có số hoặc khẳng định có `source` ∈ `"TBS DOC" | "FIELD" | "GROUP READING" | "MODEL G-01"` và hiện nhãn đó.
- Số G-01 mang nhãn `MODEL G-01` ở mọi scene; popup G-01 không gắn anchor thuộc khu nhà máy thật.
- Không tên thương hiệu khách hàng; không tái hiện biểu mẫu nội bộ; dòng cố định góc màn: `Illustrative 3D layout — not TBS's actual floor plan`.
- Màu: nền #0B0B0A–#121110; accent duy nhất #F0A422 (chữ nhỏ dùng #C98A1E); màu "thiếu/không đạt" #C4472B dùng tiết chế. Hazard stripe chỉ cho lối đi, viền MODEL BAY, nền nhãn `MODEL G-01`.
- Chữ nhỏ nhất ≈ 22 px @1080p; số chính popup ≥ 56 px; khung 16:9, ổn ở 1920×1080 và 1280×720.
- Chuyển cảnh ≤ 1.5 s; `prefers-reduced-motion` → cắt/fade.
- Không commit/push/deploy khi Cody chưa yêu cầu. Deploy công khai chỉ sau khi Cody xác nhận.
- Hạn: xong Task 1–9 trước hết 06/12/2026.

## Review Focus
1. Bấm next liên tục khi camera đang bay → nhảy ngay tới state đích, không chồng tween, không bỏ bước. (test: Task 3 `rapid next`; Task 8 kiểm tay)
2. Reload giữa chừng (`#S6.3`) → về đúng scene/bước; hash hỏng (`#S99.1`, `#abc`) → `S0.0`. (test: Task 3)
3. Back ở bước 0 của một scene → bước cuối scene trước; Back ở S0.0 và Next ở bước cuối S10 → đứng yên. (test: Task 3)
4. Anchor ở sau lưng camera hoặc ra ngoài khung → popup không bay lung tung: đặt sát mép trong khung, ẩn đường dẫn. (test: Task 6 `placePopup`)
5. Máy yếu (FPS < 30 kéo dài 2 s) → tự giảm chất lượng một bậc, không nhấp nháy lên xuống. (test: Task 4 `qualityGovernor`)

---

## File Structure
```
web3d/
  package.json · vite.config.js · index.html
  src/main.js                 khởi động: stage + world + ui + app
  src/app.js                  render(ViewState): nối nav → camera/bay/ui
  src/model/g01.js            dữ liệu gốc G-01 + hàm tính
  src/data/scenes.js          11 scene, bước, popup, panel (chữ + source)
  src/data/state.js           resolveState()
  src/data/validate.js        validateScenes()
  src/nav/nav.js              createNav(), toHash(), fromHash()
  src/nav/keys.js             keyToCommand()
  src/stage/stage.js          renderer, ánh sáng sodium, fog, bụi, qualityGovernor
  src/stage/camera.js         SHOTS, flyTo()
  src/world/kit.js            box(), materials Night Shift
  src/world/factory.js        các khu, cổng, beacon QC, tuyến phản hồi; ANCHORS, zoneOf()
  src/world/bay.js            MODEL BAY: tháp trạm, mặt phẳng cycle, cấu hình B0/B1/4ST
  src/ui/style.css            toàn bộ CSS overlay
  src/ui/overlay.js           tiêu đề, rail S0–S10, disclaimer, màn đen
  src/ui/popups.js            popup + placePopup()
  src/ui/panels.js            panel S0,S1,S5,S7,S8,S9,S10 (HTML/SVG)
  tests/*.test.js
```

---

### Task 1: Khung dự án + mô hình G-01

**Files:**
- Create: `web3d/package.json`, `web3d/vite.config.js`, `web3d/index.html`, `web3d/src/main.js` (tạm chỉ log "ok"), `web3d/src/model/g01.js`
- Test: `web3d/tests/g01.test.js`

**Interfaces:**
- Produces (`src/model/g01.js`):
  - `ELEMENTS: number[]` = `[1.4,0.6,0.9,1.0,1.5,0.4,1.2,1.4]`
  - `GROUPINGS = { B0:[[1,2],[3,5],[6,8]], B1:[[1,3],[4,6],[7,8]], FOUR:[[1,2],[3,4],[5,6],[7,8]] }` (chỉ số element 1-based, đoạn liên tiếp)
  - `SHIFT_MIN = 420`, `TARGET_GOOD = 700`, `SHIFTS = [{n:1,lambda:0},{n:2,lambda:0.02},{n:3,lambda:0.04},{n:4,lambda:0},{n:5,lambda:0.10}]`, `SCRAP_PER_SHIFT = 1`, `DEFECTS_FIRST_PASS = 22`, `REWORKED = 17`, `KITS = 700`
  - `stationTimes(grouping) -> number[]`
  - `lineMetrics(grouping, T=420) -> { tc, qgMax, balanceLoss }` (tc = max; qgMax = floor(T/tc); balanceLoss = (N·tc − Σt)/(N·tc))
  - `shiftTable(grouping='B1') -> [{n, lambda, T, gross, good, vsTarget}]` + `totals(rows) -> {T, gross, good, vsTarget}`
  - `qualityFlow(rows) -> { gross, defects, reworked, scrap, good, fpy, finalYield, attainment, reworkRecovery }`
  - `threshold() -> { minutesNeeded, maxLambda, maxLoss }` (141 gross × tc B1)
  - `needFor700() -> { gross, minutes, kits, shortGross, shortMinutes, shortKits }`
  - Mọi số trả về dạng số thô; làm tròn chỉ ở UI qua `fmt(n, dp)`.

- [ ] **Step 1: Scaffold.** `npm create vite@latest` không dùng; tự viết `package.json` với scripts `dev`, `build`, `preview`, `test` (`vitest run`); deps `three`, `gsap`; devDeps `vite`, `vitest`. `npm install`. `npm run build` phải thành công với `main.js` tạm.
- [ ] **Step 2: Viết test thất bại** `tests/g01.test.js`:
```js
expect(stationTimes(GROUPINGS.B0)).toEqual([2.0,3.4,3.0])        // toBeCloseTo từng phần tử
expect(lineMetrics(GROUPINGS.B0)).toMatchObject({qgMax:123}); tc≈3.4; balanceLoss≈0.1765 (2dp %)
expect(lineMetrics(GROUPINGS.B1)).toMatchObject({qgMax:144}); tc≈2.9; balanceLoss≈0.0345
FOUR: tc≈2.6, qgMax(378)=145, balanceLoss≈0.1923
shiftTable('B1') gross = [144,141,139,144,130], good = [143,140,138,143,129], T = [420,411.6,403.2,420,378], vsTarget(140) = [3,0,-2,3,-11]
totals: T≈2032.8, gross 698, good 693, vsTarget -7
qualityFlow: defects 22, reworked 17, scrap 5, fpy≈0.9685, finalYield≈0.9928, attainment=0.99, reworkRecovery≈0.7727
threshold(): minutesNeeded≈408.9, maxLambda≈0.0264, maxLoss≈11.1
needFor700(): gross 705, minutes≈2044.5, kits 705, shortGross 7, shortMinutes≈11.7, shortKits 5
takt: 420/140 = 3.00 ; 420/141 ≈ 2.98
shift 5: 3×378=1134 < 141×8.4=1184.4 ; shift 3: 403.2/141 ≈ 2.86 < 2.9
```
- [ ] **Step 3:** `npx vitest run tests/g01.test.js` → FAIL (module chưa có).
- [ ] **Step 4:** Implement `src/model/g01.js` theo Interfaces.
- [ ] **Step 5:** `npx vitest run` → PASS toàn bộ.

---

### Task 2: Dữ liệu 11 scene + kiểm tra hợp lệ

**Files:**
- Create: `src/data/scenes.js`, `src/data/state.js`, `src/data/validate.js`
- Test: `tests/scenes.test.js`

**Interfaces:**
- Consumes: `g01.js` (Task 1) — mọi số G-01 trong scenes lấy từ hàm, không gõ tay.
- Produces:
  - Kiểu `Popup = { id, anchor: AnchorId|null, title, big?, rows?: [label,value][], body?, source }`
  - Kiểu `Step = { shot?: ShotId, bay?: 'B0'|'B1'|'FOUR'|'OFF', panel?: PanelId|null, popups?: PopupId[], highlight?: AnchorId[], dim?: boolean }`
  - Kiểu `Scene = { id:'S0'..'S10', kicker, title, sub?, popups: Record<PopupId,Popup>, steps: Step[] }`
  - `SCENES: Scene[]` (độ dài 11)
  - `resolveState(scene, k) -> ViewState = { sceneId, step:k, shot, bay, panel, popups: Popup[], highlight: AnchorId[], dim }` — `shot/bay/panel/dim` mang từ bước trước nếu bước hiện tại không khai báo; `popups/highlight` chỉ của bước k (mặc định `[]`).
  - `validateScenes(SCENES, { zoneOf, SHOTS, PANELS }) -> string[]` (mảng lỗi, rỗng = hợp lệ).
  - `AnchorId`, `ShotId` là chuỗi; danh sách chuẩn khai báo ở Task 5/4 — trong task này dùng đúng các id dưới đây.

**Khung bước từng scene** (popup lấy nội dung từ progress.md §3; ⟨G⟩ = `MODEL G-01`):

| Scene | Bước (shot · popup/panel) |
|---|---|
| S0 | 1 `aerial`, dim, panel `hook` (câu hỏi chính) · 2 + RQ1 · 3 + RQ2 (cụm "700 good units in 5 shifts" có nhãn ⟨G⟩) |
| S1 | 1 panel `evidence` (4 nguồn) · 2 highlight `bay_sign` + "real case and model kept apart" |
| S2 | `dev`: dev_intake · `sample`: sample_kickoff, sample_rate (~14 days · 1,500–2,000/month · 2 R&D centres, scope TBS Bag) · `sample`: pattern_time · `techprep`: planning_12wk · `cutting`: cutting · `sewing`: sewing_rows · `packing`: packing_100 · `fg`: fg_wh |
| S3 | `gate1`…`gate4`: handoff_1…4 (rows: Transferred / Accepted when) · 5 panel `handoff_q` (3 câu hỏi + thông điệp, GROUP READING) |
| S4 | `qc_iqc`, `qc_first` (ghi chú "same units — not 70"), `qc_inline`, `qc_critical`, `qc_eol`, `qc_final` (AQL 2.5: 501–1,200 → 80, accept ≤5), `qc_shelf` ("beyond course rules"), `qc_overview` + highlight tuyến phản hồi (route_doc nét liền TBS DOC, route_prop nét đứt GROUP READING) |
| S5 | panel `scorecard`: 1 match×5 · 2 partial×2 · 3 control loop 3/4 · 4 classification (GROUP READING) |
| S6 | `bay`, bay `B0`, popup b0 ⟨G⟩ · 2 panel `formulas` (3 công thức) · 3 bay `B1` · 4 popup b1 + "+21/shift (theoretical ceiling)" · 5 popup takt (3.00 / 2.98) |
| S7 | panel `shifts` (bảng 5 ca, bar T) · 2 threshold ⟨G⟩ · 3 `bay_close`, bay `FOUR`, popup shift5 · 4 note "λ (lost running time) ≠ L (balance loss)" |
| S8 | panel `quality`: 1 dòng 698→22 (17 rework + 5 scrap)→693 · 2 metrics · 3 kits · 4 need-for-700 + recovery run (8 gross · 23.2 min · 8 kits) |
| S9 | `gate2` popup prop_checklist · `techprep` prop_planning (không số) · `qc_overview` prop_feedback · `techprep` prop_plan_actual · panel `safety` |
| S10 | `wide_end`, panel `conclusion`: 1 ba bài học · 2 câu chốt · 3 giới hạn |

Speaker notes không vào web. Các id shot dùng: `aerial dev sample techprep cutting sewing packing fg gate1 gate2 gate3 gate4 qc_iqc qc_first qc_inline qc_critical qc_eol qc_final qc_shelf qc_overview bay bay_close wide_end`. Panel id: `hook evidence handoff_q scorecard formulas shifts quality safety conclusion`.

- [ ] **Step 1: Viết test thất bại** `tests/scenes.test.js`:
```js
expect(SCENES.map(s=>s.id)).toEqual(['S0',...,'S10'])
every scene: 1 <= steps.length <= 8
validateScenes(SCENES, stubCtx) → []   // stubCtx: zoneOf = id => id.startsWith('bay')?'bay':'factory', SHOTS/PANELS từ danh sách trên
// validator bắt lỗi:
popup có chữ số trong big/rows/body mà thiếu source → lỗi chứa popup id
popup source 'MODEL G-01' với anchor 'sewing' → lỗi "G-01 anchored in factory"
step.shot không có trong SHOTS → lỗi
chuỗi chứa tên thương hiệu khách hàng (regex /titleist/i) → lỗi
// số khớp model:
popup S6 b1 chứa '2.9', '144', '3.45%'; S8 metrics chứa '96.85%', '99.28%', '99.00%', '77.27%'
// resolveState:
resolveState(S6,0).bay==='B0'; resolveState(S6,1).bay==='B0' (mang từ bước 0); resolveState(S6,2).bay==='B1'; resolveState(S6,1).popups chỉ gồm popup của bước 1
```
- [ ] **Step 2:** `npx vitest run tests/scenes.test.js` → FAIL.
- [ ] **Step 3:** Implement `state.js`, `validate.js`, rồi soạn `scenes.js` theo bảng trên. Chữ: dịch/lấy từ progress.md §3; câu nào là trích report thì kiểm bằng tìm kiếm có mục tiêu trong PDF (vd `pdftotext` + grep), không đọc cả report.
- [ ] **Step 4:** `npx vitest run` → PASS.

---

### Task 3: Điều hướng + phím clicker + URL hash

**Files:** Create `src/nav/nav.js`, `src/nav/keys.js` · Test `tests/nav.test.js`

**Interfaces:**
- Produces:
  - `keyToCommand(key: string) -> 'next'|'prev'|'black'|'full'|'reset'|{goto:number}|null` — next: `ArrowRight PageDown ' ' Enter`; prev: `ArrowLeft PageUp`; black: `b B .`; full: `f F`; reset: `r R`; `0`→{goto:10}, `1`–`9`→{goto:n}, `Home`→{goto:0}; F5/Escape → null (để trình duyệt xử lý).
  - `createNav(stepCounts: number[], start={scene:0,step:0}) -> { state(), next(), prev(), goto(i), reset(), onChange(fn) }` — `state()` trả `{scene, step}`; mỗi lệnh gọi `fn(state)` đúng 1 lần khi state đổi.
  - `toHash({scene,step}) -> '#S6.3'`; `fromHash(hash, stepCounts) -> {scene,step}` (không hợp lệ → `{0,0}`; step vượt → bước cuối).

- [ ] **Step 1: Test thất bại:**
```js
next ở bước cuối S2 → {scene:3, step:0}; prev ở S3.0 → {2, last}
prev ở S0.0 → giữ nguyên, onChange không gọi; next ở S10 cuối → giữ nguyên
rapid next: gọi next() 5 lần liên tiếp → state tiến đúng 5 bước, onChange 5 lần
goto(6) → {6,0}; reset ở S6.3 → {6,0}
fromHash('#S6.3') → {6,3}; '#S99.1' → {0,0}; '#abc' → {0,0}; '#S6.99' → {6,last}
toHash(fromHash('#S4.2')) === '#S4.2'
keyToCommand('PageDown')==='next'; ('.')==='black'; ('0') → {goto:10}; ('Escape')===null; ('F5')===null
```
- [ ] **Step 2:** chạy → FAIL. **Step 3:** implement. **Step 4:** `npx vitest run` → PASS.

---

### Task 4: Sân khấu Night Shift + camera

**Files:** Create `src/stage/stage.js`, `src/stage/camera.js`, `src/world/kit.js` · Test `tests/quality.test.js` · Modify `src/main.js`

**Interfaces:**
- Produces:
  - `createStage(canvas) -> { scene, camera, renderer, setQuality(level:0|1|2), onFrame(fn), spot: SpotLight }` — fog tối, đèn ambient rất thấp, 1 SpotLight sodium (#FFB347) theo dõi `spot.target`; hạt bụi (Points) trôi chậm, tắt ở quality 0; shadow chỉ ở quality 2; pixelRatio: q2=min(dpr,2), q1=1, q0=0.75.
  - `qualityGovernor({low=30, holdMs=2000}) -> { sample(fps, nowMs) -> level|null }` — bắt đầu 2; FPS < low liên tục ≥ holdMs → giảm 1 bậc; không bao giờ tăng lại trong phiên.
  - `SHOTS: Record<ShotId,{pos:[x,y,z], target:[x,y,z]}>` (đủ id ở Task 2) — giá trị đặt cùng lúc với Task 5 khi biết toạ độ khu.
  - `flyTo(camera, shotId, {instant=false}) -> Promise` — GSAP ≤1.2 s ease `power2.inOut`; gọi lần mới thì `kill()` tween cũ; `instant` hoặc reduced-motion → đặt ngay. Spot target theo `shot.target`.
  - `kit.js`: `box(w,h,d, mat)`, `MAT = { floor, body, top, accentTop, hazard, paper }` (MeshStandardMaterial tông Night Shift; `hazard` dùng CanvasTexture sọc).
  - Lớp grain: `<div class="grain">` CSS (SVG feTurbulence) phủ trên canvas — thuộc Task 7 style, stage chỉ chừa z-index.
- [ ] **Step 1: Test thất bại** `qualityGovernor`: fps 60 suốt → null; fps 20 trong 1.5 s → null; 20 trong 2.1 s → 1; tiếp 20 thêm 2.1 s → 0; rồi 60 → null (không tăng).
- [ ] **Step 2:** FAIL → **Step 3:** implement → **Step 4:** PASS.
- [ ] **Step 5:** `main.js` dựng stage với sàn + 1 khối thử, `npm run dev`, mở trong browser pane: nền tối, quầng sodium, bụi; chụp màn hình xác nhận.

---

### Task 5: Thế giới nhà máy + MODEL BAY

**Files:** Create `src/world/factory.js`, `src/world/bay.js` · Modify `src/stage/camera.js` (điền SHOTS) · Test `tests/world.test.js`

**Interfaces:**
- Consumes: `kit.js`, `g01.js` (`stationTimes`, `GROUPINGS`).
- Produces:
  - `buildFactory(scene) -> { group, setHighlight(ids: AnchorId[]), setDim(bool) }` — 7 khu theo design §5.2 (dev, sample, warehouse+IQC, techprep, production: cutting/sewing/packing, fg+dock), lối đi có hazard, 4 khung cổng `gate1..4`, 7 beacon QC (first20/50 chung một beacon), 2 tuyến phản hồi (`route_doc` liền, `route_prop` đứt). Hai luồng hội tụ tại lối vào xưởng (Sample→Techprep và Warehouse→Production). Khối thấp, đơn giản.
  - `ANCHORS: Record<AnchorId,[x,y,z]>` gồm mọi id dùng trong scenes (dev, sample, techprep, cutting, sewing, packing, fg, gate1..4, qc_*, route_doc, route_prop, bay_sign, bay_st1..bay_st4, bay_plane).
  - `zoneOf(id) -> 'factory'|'bay'` (id bắt đầu `bay` → 'bay').
  - `buildBay(scene) -> { group, setConfig(cfg:'B0'|'B1'|'FOUR'|'OFF', {instant}) }` — khu tách riêng có viền hazard + biển "MODEL G-01 — group-built illustrative data, not TBS measurements"; tháp trạm cao = station time (×1 đơn vị/phút), mặt trên #F0A422, tháp là bottleneck mặt trên #C4472B khi tc > 3.00; mặt phẳng nét đứt ở cao 3.00; FOUR hiện trạm 4; đổi cấu hình = GSAP tween chiều cao ≤ 0.8 s.
- [ ] **Step 1: Test thất bại** `tests/world.test.js` (không cần WebGL, chỉ dữ liệu): mọi anchor được scenes dùng có trong `ANCHORS`; mọi popup `MODEL G-01` có anchor null hoặc `zoneOf==='bay'` (chạy `validateScenes` với `zoneOf`, `SHOTS` thật → `[]`); mọi `ShotId` trong scenes có trong `SHOTS`.
- [ ] **Step 2:** FAIL → **Step 3:** implement factory, bay, SHOTS → **Step 4:** PASS.
- [ ] **Step 5:** Kiểm mắt trong browser pane: đi lần lượt các shot bằng một vòng lặp tạm trong console; chụp `aerial`, `sewing`, `gate2`, `bay` — khu rõ, không khối nào che anchor chính.

---

### Task 6: Popup + định vị theo anchor

**Files:** Create `src/ui/popups.js` · Test `tests/popups.test.js`

**Interfaces:**
- Produces:
  - `placePopup(screen:{x,y,behind:boolean}, size:{w,h}, view:{w,h}, margin=24) -> {left, top, leader:boolean}` — mặc định đặt popup lệch phải-trên anchor; kẹp trong khung; `behind` hoặc anchor ngoài khung → kẹp mép gần nhất, `leader:false`.
  - `createPopups(root, camera) -> { show(popups: Popup[]), update() }` — popup anchor null đặt ở cột phải cố định; anchor có → chiếu `Vector3.project`, gọi `placePopup` mỗi frame; vẽ đường dẫn mảnh tới anchor khi `leader`. Nhãn nguồn: `MODEL G-01` nền hazard sọc; các nguồn khác viền #C98A1E. Bấm chuột vào hotspot (chấm sodium tại anchor) bật/tắt popup đó.
- [ ] **Step 1: Test thất bại:**
```js
placePopup({x:500,y:400,behind:false},{w:300,h:200},{w:1920,h:1080}) → nằm trong khung, leader:true
x=1900 → left+300 <= 1920-24
behind:true → leader:false, trong khung
view 1280×720 → vẫn trong khung
```
- [ ] **Step 2:** FAIL → **Step 3:** implement → **Step 4:** PASS.

---

### Task 7: Overlay, panel và giao diện Night Shift

**Files:** Create `src/ui/style.css`, `src/ui/overlay.js`, `src/ui/panels.js`

**Interfaces:**
- Consumes: `Scene`, `ViewState` (Task 2), `g01.js` cho S7/S8.
- Produces:
  - `createOverlay(root) -> { setScene(scene, stepIndex, total), setRail(sceneIdx), setBlack(bool) }` — khối tiêu đề góc trên trái (kicker Plex Mono #C98A1E; title Big Shoulders 900 viết hoa, cụm `<em>` màu #F0A422; sub Plex Mono); rail S0–S10 dưới đáy (đã qua nâu #6B5A38, hiện tại #F0A422); disclaimer cố định góc dưới phải; lớp `.grain`; màn đen.
  - `PANELS: Record<PanelId, (scene, step) -> HTMLElement>` và `createPanels(root) -> { show(panelId|null, scene, step) }` — panel nổi trên nền nhà máy làm mờ: `hook evidence handoff_q scorecard formulas shifts quality safety conclusion`. `shifts`: bảng 5 ca + thanh T theo phút (ca 5 thanh #C4472B), cột "vs 140". `quality`: sơ đồ thanh 698 → 22 (17/5) → 693, các bước lộ dần theo step. `scorecard`: 8 thẻ, nhãn Match/Partial/Control loop.
  - Kích thước chữ theo Global Constraints, dùng `clamp()` theo `vw` để 1280×720 vẫn ≥ ~16 px.
- [ ] **Step 1:** Trang tạm `?panel=<id>&step=<k>` hiển thị một panel riêng; mở từng panel trong browser pane ở 1920×1080 và 1280×720 (resize_window), chụp màn hình; xác nhận: không tràn, số khớp model, nhãn nguồn hiện đủ.

---

### Task 8: Nối toàn bộ — app chạy 11 scene

**Files:** Create `src/app.js` · Modify `src/main.js`, `index.html`

**Interfaces:**
- Consumes: tất cả ở trên.
- Produces: `render(viewState, {instant})` — `flyTo(shot)`, `bay.setConfig(bay)` (scene không có bay → 'OFF' chỉ khi state chưa từng đặt; giữ nguyên khi vẫn ở cụm S6–S8), `factory.setDim(dim)`, `setHighlight`, `popups.show`, `panels.show`, `overlay.setScene`. `main.js`: `createNav(stepCounts, fromHash(location.hash))`; `onChange` → cập nhật `location.hash` (replaceState) + `render`; keydown → `keyToCommand`; `full` → `requestFullscreen`; `black` → overlay.setBlack(toggle); lần render đầu dùng `instant:true`.
- [ ] **Step 1:** `npm run dev`; trong browser pane bấm `→` đi hết S0.0 → S10 cuối, chụp màn hình mỗi scene ở bước cuối. Xác nhận: không popup thừa sau Back, bấm `→` 5 lần nhanh khi đang bay vẫn tới đúng bước, `#S6.3` + reload về đúng chỗ, `.` làm đen, `F` full-screen, `5` nhảy S5.
- [ ] **Step 2:** `npx vitest run` → toàn bộ PASS; `npm run build` thành công, `npm run preview` chạy giống dev.

---

### Task 9: Kiểm cuối + bàn giao P5

**Files:** Modify `progress.md`, `CLAUDE.md` (nếu cần đường dẫn chạy)

- [ ] **Step 1:** Đối chiếu số: lập bảng mọi số TBS DOC/FIELD đang hiện trên web ↔ vị trí trong report v4/pptx (grep có mục tiêu). Số G-01 đã có test.
- [ ] **Step 2:** Kiểm hiệu năng: DevTools FPS ở 1920×1080; giả lập CPU chậm 4× → governor hạ bậc, không giật khi chuyển cảnh.
- [ ] **Step 3:** Kiểm `prefers-reduced-motion` (emulate) → chuyển cảnh không bay.
- [ ] **Step 4:** Cập nhật progress.md: P4 xong, checklist, nhật ký; ghi lệnh chạy (`npm run dev` / `npm run preview`) và danh sách chữ để Cody duyệt ở P5.
- [ ] **Step 5:** Hỏi Cody về deploy (Vercel/Netlify) — không tự deploy.
