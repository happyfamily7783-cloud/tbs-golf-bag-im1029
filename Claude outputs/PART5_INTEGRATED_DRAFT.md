# Phần 5 tích hợp từ bài Long (5.1–5.2), Xuân (5.3), Tuấn (5.4) + bổ sung an toàn (LO4)

Bản đề xuất ngày 23/11/2026, chưa đưa lên report. Lời văn giữ tối đa từ bài gốc; chỗ đổi được liệt kê ở file thống kê.

---

## 5 Quantitative Subassembly Illustration

### 5.1 Inputs and operating assumptions

The purpose of this illustration is to test how a boundary between stations can change the rate of a short serial process. The group-defined Dataset S represents G‑01, one hypothetical sewing and assembly subassembly rather than a complete golf bag; all values in Section 5 are group-constructed model inputs. Tasks A–H are generic identifiers and follow the fixed sequence shown in Table 5. [8]

**Table 5. Work elements and precedence for G‑01**

| Task | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Time (min) | 1.4 | 0.6 | 0.9 | 1.0 | 1.5 | 0.4 | 1.2 | 1.4 |

Note: A → B → C → D → E → F → G → H. All values are group-constructed inputs [8].

Each task appears once in the allocation, so total work content is W = 1.4 + 0.6 + 0.9 + 1.0 + 1.5 + 0.4 + 1.2 + 1.4 = 8.4 min/subassembly. The design has three serial stations (n = 3), staffed by one worker each. Equipment availability, operator skills and task transfer are assumed sufficiently flexible for either allocation. [8]

The planning horizon comprises five shifts. For each shift, scheduled production time after breaks is T₀ = 420 min and the target is q = 140 good subassemblies. A stock of K = 700 complete material kits covers the five-shift horizon, with k = 1 kit per gross unit. The model allows X = 1 scrapped unit per shift, identified at a subassembly output check. Initially defective units can be reworked outside the three stations, completed during the same shift, without an additional complete kit; enough separate rework capacity is assumed. [8]

For flow accounting, opening and closing work-in-process are taken as equal. For capacity, a steady-flow period is used, so start-up filling and end-of-shift emptying are not modelled. The line-level time-loss factor d gives effective running time T = T₀(1 − d); only stoppages that reduce effective line-running minutes belong in d. Transfer, blocking and other losses beyond the stated task times or d lie outside the model. [8]

Station loads and line-level capacity are calculated from the expressions in Table 6. The scheduled gross output in Section 5.3 is set equal to the theoretical whole-unit capacity for each shift; the course distinguishes this capacity from utilisation. [9, pp. 40, 44, 50]

**Table 6. Model equations and accounting conventions**

| Quantity | Expression | Unit |
|---|---|---|
| Available time | T = T₀(1 − d) | min/shift |
| Station cycle | sⱼ = Σ tᵢ (tasks at j); c = max(sⱼ) | min/subassembly |
| Gross capacity | Gₘₐₓ = ⌊T/c⌋ | gross units/shift |
| Required cycle | c* = T/q; c_req,g = T/(q + X) | min/unit |
| Station lower bound | n_min = ⌈W/c_req,g⌉ | stations |
| Balance loss | L = [(n·c − W)/(n·c)] × 100% | % |
| Quality balance | F = G − D; D = R + X; Q = G − X | units |
| Material balance | K = kG + U | kits |

Source: balancing relationships adapted from [4, pp. 18, 23, 26–29]; the scrap allowance follows the course adjustment of required volume for defective output [9, p. 38]; capacity terminology [9, pp. 40, 44, 50]. Whole-unit rounding and the quality/material identities are conventions of Dataset S [8]. G is gross output; D initially defective; F first-pass accepted; R reworked; X scrapped; Q good output; U unused kits.

### 5.2 Two allocations with the same three stations

The comparison holds the sequence, eight task times, work content and station count constant. Only the grouping is changed. In B0, stations receive AB, CDE and FGH; B1 shifts the boundaries to ABC, DEF and GH. This isolates the effect of work allocation in the constructed example. [8]

**Table 7. Capacity and balancing under a full 420-minute shift**

| Case | Station 1 | Station 2 | Station 3 | c (min) | Gₘₐₓ | L |
|---|---|---|---|---|---|---|
| B0 | AB: 2.0 | CDE: 3.4 | FGH: 3.0 | 3.4 | 123 | 17.65% |
| B1 | ABC: 2.9 | DEF: 2.9 | GH: 2.6 | 2.9 | 144 | 3.45% |

Source: calculations from Dataset S [8]; cycle and balance-loss concepts [4, pp. 18, 23, 28–29]. Gₘₐₓ is gross units/shift.

*[Figure 2 giữ nguyên hình đang có trong report và chú thích hiện tại.]*

The middle station sets B0's cycle at 3.4 min/subassembly: Gₘₐₓ = ⌊420/3.4⌋ = 123 gross units. After reassignment, B1's longest station load is 2.9 min, allowing ⌊420/2.9⌋ = 144 gross units in the same full shift. The increase of 21 units is a difference between modelled capacity ceilings within S. [4, pp. 18, 23; 8]

Balancing improves as the gap between available station time and assigned work narrows. Applying L = [(n × c − W)/(n × c)] × 100% gives 17.65% for B0 and 3.45% for B1. Equivalently, the unassigned station time per cycle is 3(3.4) − 8.4 = 1.8 station-minutes in B0, compared with 3(2.9) − 8.4 = 0.3 in B1. These are sums across stations within each cycle, not minutes of line downtime or a value for d. [4, pp. 28–29; 8]

The good-output target adds a stricter test. Without rejects, c* = 420/140 = 3.00 min/good unit. With one scrap, 140 good subassemblies require 141 gross, so c_req,g = T/(q + X) = 420/141 ≈ 2.98 min/gross unit. The station lower bound is n_min = ⌈W/c_req,g⌉ = ⌈8.4/(420/141)⌉ = 3, evaluated using the exact fraction. B0 exceeds the allowable cycle; B1 falls below it. Whether a bound can be reached is confirmed by an actual allocation, as Section 5.3 shows. [4, pp. 21, 26–27; 8]

B1 therefore passes the full-shift cycle check within S. Whether 140 good units can be produced in every shift, or 700 over five shifts, still depends on effective running time, rework and scrap outcomes, and the supply of complete kits. Those checks are addressed in Sections 5.3–5.4. [8]

### 5.3 Five shift capacity and assumed output

Criterion. A shift meets its target only if it yields at least 140 good units. With one scrap per shift, that requires 141 gross units: at a scrap rate of 1/141, the course adjustment of required volume gives 140/(1 − 1/141) = 141. B1 (c = 2.9 min, the largest station load) therefore needs at least 141 × 2.9 = 408.9 available minutes per shift. [9, p. 38; 8]

Evidence. Available time is T = 420(1 − d) and G = Gₘₐₓ = ⌊T/2.9⌋. With one scrap per shift, Q = G − 1. Table 8 applies these relationships to the five shifts. [8]

**Table 8. Five-shift schedule for Dataset S**

| Shift | d | T (min) | Gross G | Good Q | Q − 140 |
|---|---|---|---|---|---|
| 1 | 0% | 420.0 | 144 | 143 | +3 |
| 2 | 2% | 411.6 | 141 | 140 | 0 |
| 3 | 4% | 403.2 | 139 | 138 | −2 |
| 4 | 0% | 420.0 | 144 | 143 | +3 |
| 5 | 10% | 378.0 | 130 | 129 | −11 |
| Total | — | 2,032.8 | 698 | 693 | −7 |

Source: group calculations from Dataset S [8]. Good output includes successful rework outside the three stations. The total variance is against 700 good units.

Time-loss threshold. Substituting T = 420(1 − d) into T ≥ 408.9 gives d ≤ 1 − 408.9/420 ≈ 2.64%, or at most 11.1 lost minutes per shift. Shift 2 (2%, 8.4 minutes lost) meets the target. Shift 3 (4%, 16.8 minutes) is 5.7 minutes short of the threshold and Shift 5 (10%, 42 minutes) is 30.9 minutes short. This is the course's comparison of required with available time, and, as in the course's capacity examples, nominal shift hours are replaced by realistic operating time; T = 420(1 − d) plays that role here. [9, pp. 43, 46; 8] Here d is an equivalent loss of line-running time; it is not the balance loss L (3.45% for B1). The course's availability measure, A = (MTBF − MTTR)/MTBF, is one way to estimate such a loss from failure records; in S, d is set directly. [9, p. 54; 8] The threshold is conditional on material availability and enough external rework capacity.

Shift-level station requirement. In Shift 5 the gross-cycle limit is c_req,g = 378/141 ≈ 2.68 minutes, so n_min = ⌈141 × 8.4/378⌉ = ⌈3.13⌉ = 4, whereas a full 420-minute shift needs only three stations (Section 5.2). With three stations, the available station time is 3 × 378 = 1,134 minutes, below the 141 × 8.4 = 1,184.4 work-minutes required for 141 gross units, so no redistribution of unchanged work can meet the Shift 5 target. Applying the largest candidate rule with this limit gives AB, CD, EF and GH, with a cycle of 2.6 minutes and ⌊378/2.6⌋ = 145 gross units, so four stations are feasible within S at a balance loss of 19.2%. Shift 3 shows why a bound must still be checked by an allocation: its bound is three stations, but its limit of 403.2/141 ≈ 2.86 minutes is below the best three-station cycle of 2.9 minutes, so four stations would also be needed. Fixing the required cycle and minimising stations is the course's first type of line-balancing problem; the B0-to-B1 comparison in Section 5.2 is the second type, which fixes the stations and minimises the cycle. [4, pp. 22–23, 26–27, 64–72; 8] The course also lists overtime, parallel stations and extra workers at the bottleneck as support techniques [4, p. 77]; S fixes three stations with one worker each, so Section 6 discusses them as implementation options.

Rounding scope. The schedule floors capacity separately for each shift and sums to 698 gross. Pooling all 2,032.8 minutes and flooring once gives ⌊2,032.8/2.9⌋ = 700, which is only a rate-based upper comparison: carrying work across shift boundaries needs a planned WIP handover, as in the course's rule of preparing WIP for the next shift, and S does not model it. [3, p. 28; 8] Neither convention reaches the 705 gross units needed for 700 good units with five scrap units.

Aggregate versus per-shift targets. Shifts 3 and 5 miss 140 good units. Surpluses from Shifts 1 and 4 (+6 in total) offset only part of the −13 deficit, leaving −7. Offsetting is valid only for an aggregate target, or under a stated delivery or inventory rule that the model does not specify. Section 5.4 explains the remaining gap through the quality and material balance. [8]

### 5.4 Quality material balance and target feasibility

Criterion. With one scrap per shift, 700 good units over five shifts require 700 + 5 = 705 gross units. That requirement must hold in three places at once: time (at least 705 × 2.9 = 2,044.5 available minutes for B1, the course's required-time versus available-time check [9, p. 46]), materials (at least 705 kits at k = 1) and the quality identity Q = G − X. Failing any one of these necessary conditions is enough to make the target infeasible. [8]

Evidence. Each gross unit is classified at the subassembly output check as first-pass accepted (F) or initially defective (D). A defective unit is either reworked successfully (R) or scrapped (X), so F = G − D, D = R + X and Q = F + R = G − X. Materials follow K = k × G + U. Table 9 gives the five-shift totals; the shift-by-shift classification is listed in Appendix A. [8]

**Table 9. Quality and material balance of the five-shift schedule**

| Item | Value | How it is obtained |
|---|---|---|
| Gross units made (G) | 698 | Sum of the five shifts (Table 8) |
| Defective at first check (D) | 22 | D = R + X = 17 + 5 |
| Passed first check (F) | 676 | F = G − D = 698 − 22 |
| Repaired (R) | 17 | Rework outside the three stations |
| Scrapped (X) | 5 | One per shift |
| Good units (Q) | 693 | Q = F + R = G − X |
| Kits supplied (K) | 700 | Initial supply |
| Kits used | 698 | One kit per gross unit |
| Kits left (U) | 2 | U = 700 − 698 |

Source: group calculations from Dataset S [8]. Repaired units are already counted in G and use no additional complete kit.

Quality within the same cohort. First-pass yield is F/G = 676/698 = 96.85%, final yield is Q/G = 693/698 = 99.28% and plan attainment is Q/700 = 693/700 = 99.00%. Rework recovers 17/22 = 77.27% of defective units. The three ratios answer different questions: yields describe what the output check accepted, while attainment compares accepted output with demand. A final yield of 99.28% therefore coexists with a seven-unit shortfall, and adding R to G would count reworked units twice. Because S fixes one scrap per shift, shift-level final yield only moves between 99.23% (Shift 5) and 99.31% (Shifts 1 and 4); the misses of Shifts 3 and 5 therefore come from available time, not from quality variation. These yields are also not utilisation: G = Gₘₐₓ by construction, so G/Gₘₐₓ = 1 is an assumption. [9, p. 50; 8]

Material balance. Kits and units are kept apart: 700 kits = 698 used + 2 unused, and 698 gross = 693 good + 5 scrap. At the scheduled output, materials are not the binding resource, but they would be the next one. Even with unlimited time, 700 kits allow at most 700 gross units, and with five scrap units that gives Q_max = K − X = 695 good units, five short of 700. Reaching 705 gross needs five more kits. [8]

Feasibility of the 700-good target. Table 10 sets the requirement against the schedule. Feasible gross output is the smaller of the time limit and the material limit, min(698, 700) = 698, so time binds first. [8]

**Table 10. Requirement for 700 good units against the five-shift schedule**

| Item | Needed for 700 good | Five-shift schedule | Gap |
|---|---|---|---|
| Gross units | 705 | 698 | −7 |
| Good units | 700 | 693 | −7 |
| Available minutes (B1, c = 2.9) | 2,044.5 | 2,032.8 | −11.7 |
| Kits (k = 1) | 705 | 700 | −5 |

Source: group calculations from [8]. The gross, good and minute rows express one time shortfall; the kit row is a separate supply condition.

The 11.7-minute shortfall equals 4.03 gross units at 2.9 minutes each. Flooring each shift separately forfeits a further 2.97 units (2,032.8/2.9 = 700.97 against 698), and together they give the seven-unit gap (705 − 698). The five-kit gap is a separate condition on the same 705 units and is not added to the seven-unit gap. Equivalently, 700 − 693 = (700 − 698) + 5: with zero scrap, 698 gross units would still be two short of 700, while the five scrap units raise the requirement from 700 to 705 gross. [8]

Conditional recovery run. After Shift 5, recovering seven good units with one further scrap requires 7 + 1 = 8 gross units, 8 × 2.9 = 23.2 minutes of net running time and eight kits: the two unused kits plus six additional kits. The totals become 706 gross, six scrap and 700 good across the extended horizon; the sixth scrap belongs to the extra run, so this is consistent with the original 705-gross requirement. Without that further scrap, the run would need seven gross units, 20.3 minutes and five additional kits. With a 10% loss as in Shift 5, 23.2 running minutes would take about 25.8 elapsed minutes. Start-up, rework staffing, inspection and material delivery are excluded, so this is a feasibility check rather than an overtime schedule, and Shifts 3 and 5 still remain below 140 good units. [8]

Under S, the five-shift schedule closes in both quality and material accounting yet delivers 693 of the 700 good units targeted. Time caps gross output at 698 against the 705 required, and 700 kits would cap good output at 695 even if time were sufficient. [8]

---

## Bổ sung an toàn lao động và môi trường vận hành (LO4)

### A. Thêm 1 câu vào cuối đoạn 1 của mục 3.5 (dữ kiện thực tế)

The finished-goods warehouse is itself audited for occupational safety and fire prevention, storage conditions and labour compliance, and leather products are kept in temperature-controlled storage to prevent mould. [6–7]

### B. Mục mới 6.4 Safety and operating environment (mục 6.4 cũ đổi thành 6.5)

The course expects a manufacturing system to be discussed in terms of safety and its operating environment as well as output. [1, p. 4] At TBS, safety is an audited condition of the finished-goods warehouse, alongside storage conditions and labour compliance, and storage is matched to the material, as with temperature-controlled storage for leather. [6–7] The changes examined in Sections 5 and 6 would also alter operators' work, so the group proposes that each change pass a safety and operating check before it is released (Table 12).

**Table 12. Proposed safety and operating checks for the changes considered**

| Change considered | What changes for operators | Check before release |
|---|---|---|
| Moving task boundaries (B0 to B1) | An operator takes over a task and its tools from a neighbouring station | Training and sign-off for the new task; guarding and tool set-up at the receiving station |
| Adding a fourth station (Shifts 3 and 5) | One more operator, machine and work area on the line | Clear walkways; space for materials and WIP so that they do not block aisles |
| Recovery run or overtime | Longer working time after a full shift | Working-time and rest limits under labour rules; supervisors and inspectors present |
| Rework outside the line | Defective units are moved to and handled in a separate area | Marked rework area that keeps walkways and fire exits clear |

Source: group proposal based on [4, p. 77; 6; 8].

These checks follow from the course's support techniques for line balancing, namely overtime, extra workers and parallel stations [4, p. 77]: each technique changes working time, staffing or space as well as capacity, so a capacity gain should be accepted only together with its safety check.

### C. Sửa câu đầu mục 6.5 (6.4 cũ) để không lặp

Any real redistribution of work would also require checks of equipment, operator skills, movement, quality responsibilities and space (Section 6.4). Adding a station could require another operator or machine, and external rework requires its own labour; both would enter the cost of an actual proposal. [2, p. 4; 4, pp. 75–77; 8]

### D. Thêm 1 câu vào Phần 7 (đoạn 3)

Any change in allocation, staffing or working time is also subject to the safety and operating checks proposed in Section 6.4.

---

## Đánh số lại bảng và tài liệu tham khảo

- Bảng: Phần 5 dùng Bảng 5–10 (Bảng 11 của Tuấn bỏ, số liệu đưa vào lời văn). Checklist 6.2 thành Bảng 11; bảng an toàn mới là Bảng 12; Phụ lục A thành Bảng 13.
- [1] giữ pp. 4, 14 (LO4 ở tr. 4).
- [3] Chapter 4: pp. 3, 11 → pp. 3, 11, 13–16, 28, 30, 33–37.
- [4] Chapter 5: pp. 18–29 → pp. 7, 18–29, 64–77, 80–81.
- [9] Chapter 1: pp. 38–50 → pp. 38–54.
- Phụ lục A: bỏ 2 đoạn cuối (vật tư và đợt bù) vì đã nằm trong 5.4.
