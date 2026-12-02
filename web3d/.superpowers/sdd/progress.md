# SDD ledger — plan: web3d/docs/plans/2026-12-02-web3d-presentation.md
Ruling: không dùng git/worktree/commit — thư mục không phải repo và Cody chưa yêu cầu commit — mất lịch sử từng bước nếu sai.
Pre-flight: T2 dùng ShotId/AnchorId do T4/T5 định nghĩa → T2 test dùng stub, T5 chạy lại validate với dữ liệu thật.
Task 1: complete (no git; tests: npx vitest run tests/g01.test.js → 12 passed)
Task 2: Ruling: S2 có 9 bước (thêm IQC stage để đủ 5 giai đoạn) — giới hạn test nâng lên 9 — S2 dài hơn ~2 phút.
Task 2: Ruling: thêm shot gates_overview cho bước tổng kết S3 — cần khung nhìn cả 4 cổng — không.
Task 2: Ruling: validator bỏ qua label panel (RQ1, Lesson 1…) khi tìm số — label là nhãn, không phải khẳng định — một label có số thật có thể lọt (S1 đã gắn nguồn).
Task 2: Ruling: panel có items với trường at (bước hiện), ViewState.step dùng để lộ dần — plan chưa nói panel lưu chữ ở đâu.
Task 2: complete (tests: npx vitest run → 24 passed)
Task 3: complete (tests: npx vitest run → all passed)
Task 3: Ruling: sửa kỳ vọng test rapid-next (S0 có 3 bước → 5 lần next tới S2.0) — test sai, code đúng.
Task 3: complete (tests: npx vitest run → 30 passed)
Task 4: Ruling: qualityGovernor tách file src/stage/quality.js — để test không cần WebGL — không.
Task 4: Ruling: fog density theo khoảng cách camera (0.0035–0.011) — cảnh aerial bị fog nuốt hết — cảnh xa hơi sáng hơn bản mockup.
Task 4: complete (quality.test 4 passed; kiểm mắt 1280x720: aerial/sewing/bay/gate3, console không lỗi)
Task 5: Ruling: ANCHORS/SHOTS/zoneOf đặt ở src/world/layout.js (thuần dữ liệu) thay vì factory.js/camera.js — test không cần three — không.
Task 5: Ruling: cột nhà xưởng dời ra z=-31/19 — cột z=-18 che MODEL BAY — không.
Task 5: complete (world.test 3 passed; tổng 37 passed)
Task 6: Ruling: placePopup takes an options object {margin, avoid} instead of a bare margin — callers need to pass the title rect to avoid — cost if wrong: one call-site signature change.
Task 6: Ruling: MODEL G-01 popups use anchor null (stack in right column) — anchored popups covered the towers they describe — cost if wrong: no leader line to the tower; the tower labels carry the values.
Task 6: complete (no git; tests: npx vitest run → popups 6/6, suite green)
Task 7: Ruling: formulas/shifts panels dock left (DOCK_LEFT) — they would cover the bay towers and the right-column popups — cost if wrong: CSS class swap.
Task 7: complete (no git; visual check 1280x720 S0/S1/S6/S7/S8/S10)
Task 8: Ruling: nav.jump({scene, step}) added for hashchange — goto() always reset to step 0, so #S6.3 landed on S6.0 — cost if wrong: none (tested).
Task 8: Ruling: gsap.ticker.lagSmoothing(0) — after a frame hitch the camera must land on time — cost if wrong: one jerky frame after a hitch.
Task 8: Ruling: gate shots and bay shots reframed by eye; S6 gets its own closer shot bay_near; S7/S8 keep 'bay' (Cody approved those) — cost if wrong: retune numbers in layout.js.
Task 8: Ruling: bay sign moved from the front edge to the back edge (x 10.5, y 4.6, size 0.6) — at the closer S6 framing the front sign sat between camera and towers — cost if wrong: sign less prominent in far shots.
Task 8: Ruling: scenes.test uses the real SHOTS/zoneOf from layout.js instead of a hand-copied id list — the copy drifted when bay_near was added — cost if wrong: none.
Task 8: fixed flyTo during a flight threw "null.kill" (tween.progress(1) fired onComplete, nulling tween) and aborted render — tests/camera.test.js RED→GREEN, suite 46/46; flight now stops in place and continues, superseded promise resolves.
Task 8: verified in browser S0–S10 incl. S6.0/6.1/6.4, S9.0–9.4 (hash clamp #S9.9→#S9.4), S10.0/10.2, rapid → x5, ← across scenes; npm run build OK (chunk-size warning only). Not yet: '.', 'F', number keys, npm run preview, reduced motion, 1920.
Task 9: Ruling: flyTo interrupted mid-flight continues from the current point (1.2 s) instead of snapping to the target as spec line 106 says — snapping looked like a jump cut; the state (popups/panels) still updates immediately — cost if wrong: on fast presses the camera lands ~1.2 s after the last press; switch to snap in camera.js (one line).
Task 9: Ruling: Critical areas popup (S4) relabelled FIELD with report v4 Table 4 text — it carried TBS DOC and the pre-production-meeting wording — cost if wrong: none, matches report.
Task 9: Ruling: IQC unit "of each accessory lot", First 20 "style, workmanship + full measurements" — wording aligned with v4 Table 4.
Task 9: verified: keys . b B f r 0-9 Home Escape; reduced motion (camera test + CSS); preview build at 1920x1080, no console errors; ~38 fps in the app pane (not the classroom PC).
Task 9: complete (no git; tests: npx vitest run → 49 passed before final review)
Final review: code-reviewer (opus), verdict APPROVE with 1 Important.
Final: fixed blackout + next advanced the deck behind the black screen — nav.test "next/prev while blacked out only lifts the blackout" RED→GREEN, suite 52/52.
Final: fixed (re-graded Minor→Important: G-01 numbers on screen unlabelled in every scene, breaks project rule) rail label "693 vs 700" → "Output gap" — nav.test "scene rail shows no numbers" RED→GREEN, suite 52/52.
Final: fixed (re-graded from Declined: a clicker sending ArrowDown/ArrowUp would not move the deck) ArrowDown/ArrowUp mapped — nav.test "maps ArrowDown/ArrowUp" RED→GREEN, suite 52/52.
Final: Ruling: fonts fix (re-graded Minor→Important: 3D labels baked in fallback fonts in every scene) applied without a unit test — document.fonts.load of the exact faces raced against 2.5 s; bay sign weight 700→600 (only 400/500/600 loaded); verified in browser fonts.check true — cost if wrong: labels in Impact/Consolas.
Final: Ruling: S6.4 floating popups overflow at 1280x720 (reviewer declined) — checked on screen, takt popup ends above the rail — cost if wrong: popup bottom clipped.
Final: minor (deferred): popups that persist across steps fade out and back in (popups.js rebuilds on every show).
Final: minor (deferred): drag has no pointercancel / touch-action:none — touch drag can stick on a touchscreen laptop.
Final: minor (deferred): rAF loop is scheduled last in loop(); an exception in a frame would stop 3D rendering (no known trigger).
Final: minor (deferred): boot() has no catch — if WebGLRenderer throws after hasWebGL() passed, loading screen stays.
Final: minor (deferred): holding a key auto-repeats through steps (no e.repeat guard).
Final: minor (deferred): ANCHORS.bay_sign still at the old sign position (only used for an S1 highlight).
Final: minor (deferred): 30 Hz projector could sit at the 30 fps governor threshold and drop quality needlessly.
Realism pass (02/12, Cody: "cả hai" = zone detail + S0 walk-in): batch.js/props.js/zones.js/campus.js; flightPlan() RED→GREEN (float compare fixed in test); S0 shots RED→GREEN; gate-path clearance test; suite 58/58; build OK.
Ruling: S0.0/S0.1 run undimmed (dim false), S0.2 dims — the night campus is unreadable on a projector at spot 380 — cost if wrong: hook panel slightly less contrast over the campus.
Ruling: front column row (z 19) removed, lamps raised to y 13.6 — both sat between close shots (y 10–13, z 20–26) and their zones — cost if wrong: factory reads less like a closed building from the campus.
Ruling: gate name text moved out of frame (x −19) — it filled the bottom-left of S0.0 — cost if wrong: none (site name still on the lobby canopy).
Final (realism pass): fixed sky dome clipped by far plane — radius 330→240. Fixed lobby roof in gate2/qc_iqc — campus moved +8 m z (CAMPUS.lobbyBack 27.5), covered-link slab fills the gap; checked S3.1/S4.0 by eye. Fixed palm trunk in opening frame and trunk clearance — gate/lobby shots both in the right lane, world.test asserts |x−roadX| ≤ 3.2. Pools y 0.13; batch.put Euler order explicit 'XYZ'; boom barrier raised (rz 0.25). Lobby shot target y 3.6 so the ZONE II canopy clears the title. Suite 58/58.
Mobile pass (02/12): touch controls src/ui/touch.js, swipeCommand (keys.js), stackPopups (place.js), fitFov (stage/fov.js), compact CSS ≤760px + short-landscape CSS; tests/touch.test.js 6 tests; suite 64/64. Ruling: touch nav shown via CSS (hover:none or ≤760px) so the projector/desktop view is unchanged — cost if wrong: a touch-screen classroom PC shows the buttons.
Themes (02/12): src/theme.js (night/day/paper), COLOR + lights + sky + 3D text from THEME, CSS vars per html[data-theme]; tests/theme.test.js 4 tests + key 't'; suite 68/68. Ruling: theme switch reloads the page at the same hash instead of recolouring live — materials, canvas textures and fog are built once; cost if wrong: ~2 s reload when switching mid-talk.
Day default + projector pass (02/12): DEFAULT_THEME day, STORE_KEY tbs-theme-v2; ui/fit.js fitScale + panels.fit (zoom on .pin, floor 0.72, else scroll); .foot opaque footer holds rail+disclaimer; halos removed; --accent-strong for amber text; tests 73/73. Ruling: panel shrink uses CSS zoom on an inner wrapper rather than scaling every font var — one knob, max-height stays on the outer box — cost if wrong: browsers without zoom (Firefox <126) show the panel scrolling instead of shrinking. Ruling: STORE_KEY bumped so saved Night choices from before don't override the new default — cost: anyone who had picked a theme must press t again.
