# Second review and applied corrections

Review date: 17 November 2026. Scope: the current English exemplar, especially Sections 4 and 5, with related conclusions and references. This review concerns the logic and source support of the report; it does not validate TBS operating performance.

## Deliverables and result

The corrections were applied to the existing `TBS_SAMPLE_REPORT_2026_EN.docx`, its Markdown master, and the existing shared Google Doc:

https://docs.google.com/document/d/1WfXHFyXIB2NjjFS1Tzt-FaOZ-BtsEVSZz2tzYWP8CSU/edit

Twenty scoped text corrections were made, including qualifications, source-note corrections and removal of repetition. This is not a count of twenty arithmetic errors. Dataset S inputs and all principal numerical results remain unchanged. The Markdown file is the current textual master; rerunning an older report-assembly script without these corrections could restore superseded wording.

## Main corrections and evidence

| Location | Problem corrected | Evidence or reasoning |
| --- | --- | --- |
| 4.1 | Shipment destinations did not establish quantity per sample job. Repeat-sample categories did not prove actual document reuse or order frequency. | TBS slides 7–8; Chapter 4 p. 3. Retained a qualified comparison with selected jobbing characteristics. The 0.5–1 and 1–2 day figures concern pattern making, not complete sample lead time. |
| 4.2 | Sample approval could be read as the beginning of all technical and material preparation. | TBS slides 6–8 already place BOM/material preparation in development intake. Revised the chronology and clarified that the proposal concerns acceptance of a production handoff, rather than activation of a product code. |
| 4.3, Table 3 | The first-20 and first-50 requirements needed distinct descriptions; daily AQL shelf audit was not distinguished from final PO audit. | TBS slide 10: first 20 appearance/workmanship/dimensions; first 50 workmanship approval; separate daily AQL shelf audits. Slide 11: final PO audit. The table now explicitly presents selected checkpoints. It does not infer that missing evidence in the group pack means TBS lacks records. |
| 5.1 | Equal opening/closing WIP was used to justify excluding filling and emptying. | Equal WIP supports the aggregate flow balance, but does not establish zero transient time. Exclusion of filling/emptying is now stated separately as a steady-flow model convention. |
| 5.1–5.3 | The station lower bound needed the same scrap-adjusted gross requirement used for good-output feasibility. | Chapter 5 pp. 26–27 supplies the lower-bound logic; Dataset S supplies the scrap assumption. The bound is now ceil(W / [T/(q+X)]). Full shift: 3 stations; shift 5: 4. A lower bound does not establish a feasible allocation. Exact ratios are used before rounding. |
| 5.2 | Summed unused station time could be mistaken for elapsed line time or downtime. | Chapter 5 pp. 28–29 and the stated loads. The 1.8 and 0.3 values are station-minutes per cycle; balance loss is distinct from the assumed time-loss fraction d. |
| 5.3 | Pooling available time could be interpreted as an executable five-shift schedule. | Dataset S explicitly rounds each shift separately. The pooled result of 700 gross is a rate-based upper comparison, not a validated carry-over schedule; the agreed result remains 698 gross. |
| 5.4 | Material shortage relative to the target could be confused with a binding material constraint at actual model output. | At 698 gross, 700 kits leave 2 unused. Separately, 700 good with 5 scrap requires 705 gross/kits. Capacity and material gaps overlap and must not be added as independent lost output. |
| 5.4 | Quality identities and utilisation needed more precise source attribution and cohort definitions. | Quality balances are defined within Dataset S. Chapter 1 p. 50 supports the utilisation concept. G/G_max = 1 is imposed by the schedule, not an independently measured utilisation result. Final yield uses the 698 units classified at the output check, without assuming all were started within that period when WIP exists. |
| 7 and References | Conclusions needed to reflect the qualified classification and material argument; a notation aside did not belong in reference [9]. | Conclusions were aligned with the corrected body. The bibliography retains only bibliographic information for [9]. |

## Independent arithmetic check

- Total work content W = 8.4 minutes per unit. B0: loads 2.0/3.4/3.0, cycle 3.4, gross capacity 123, balance loss 17.65%. B1: loads 2.9/2.9/2.6, cycle 2.9, gross capacity 144, balance loss 3.45%.
- Five available times: 420.0, 411.6, 403.2, 420.0 and 378.0 minutes. Separately rounded gross capacities: 144, 141, 139, 144 and 130; total 698. Good outputs: 143, 140, 138, 143 and 129; total 693 versus target 700.
- Quality balance: 22 initially defective = 17 successfully reworked + 5 scrapped. First-pass accepted = 676. FPY = 96.85%; final yield = 99.28%; target attainment = 99.00%. Every shift balances against the CSV.
- A shift needs at least 141 × 2.9 = 408.9 available minutes for 140 good with one scrap. The equivalent loss threshold is approximately 2.64%, or 11.1 minutes out of 420.
- Material balance: 700 kits = 698 used + 2 unused. Original five-shift target requires at least 705 gross/kits with five scrap. Capacity gap is 7 gross; kit gap to that target is 5. These are separate necessary-condition checks, not additive losses.
- The optional recovery run introduces another scrap: 8 gross gives 7 additional good, needs 23.2 net running minutes and 6 additional kits after using the 2 remaining kits. The extended total is 706 gross, 700 good and 6 scrap. This uses a different time horizon and scrap total from the original 705-gross requirement.

## Sources actually rechecked

Original TBS introduction PPTX, slides 6–11; original Chapter 3 PDF pp. 3–5; Chapter 4 pp. 3 and 11; Chapter 5 pp. 18, 21, 23 and 26–29; Chapter 1 pp. 40, 44 and 50; three original visit-note DOCX files; `SYNTHETIC_CASE_DATA.md` and `shift_data.csv`. These sources support the bounded case/model argument; they do not supply measured TBS line performance. Factory manuals referenced within the TBS slides were not independently available and are not treated as independently reviewed sources.

## Delivery verification

- Word and exported Google Docs each have 17 main pages, one reference page and one appendix page: 19 total. The final Google export and changed Word pages were visually inspected; unchanged Word pages 1–5, 10, 15–16 and 19 are pixel-identical to the previously inspected export.
- Native Google Docs text matches the corrected Word text after whitespace normalization. All twenty intended text changes were confirmed; two inline images and ten tables remain present.
- PDF text-bound checks found no words outside page boundaries. The report's title border sanitizer check passed.
- Evidence files in this folder include `changes.json`, `arithmetic_and_structure_check.json`, primary-source extracts, before/after snapshots, exported PDFs and rendered page images. No new sharing invitations were sent during this review.

## Remaining research limits

**One weak claim to avoid:** B1 will improve a real TBS line. The calculated comparison depends on flexible equipment and workers, unchanged quality, sufficient external rework capacity and omitted transient losses. Real implementation remains unverified.

**One missing source:** a permitted matched product-code record linking the approved sample, BOM/pattern versions, production instructions, operating conditions and observed outcome. Without it, handoff effectiveness and quantified factory improvement cannot be established.

**One useful follow-up question:** which statements in the visit notes record direct group observation, and which repeat the host's explanation? Resolving this would strengthen the case evidence without changing Dataset S.
