# Manufacturing System 2026 — agreed report framework

Status: project baseline updated on **17 November 2026**. The user confirmed that the instructor has **removed the page limit only**, and requested a **16–18-page main-body plan**, with 17 pages as the working target. No other assignment change was reported. The group visit to TBS took place on **5 November 2026**, as confirmed by the user on 12 November. The S subassembly dataset and its operating parameters remain the group's **agreed report model**. This is a working plan, not the instructor's rubric. This revision updates local planning files; it does not establish that the shared Google Doc or existing Word/PDF reports have been revised.

## 1. Assignment and objective

The assignment baseline is page 14 of `tài liệu học/Manufacturing system outline - 2026 - 261.pdf`: study an actual manufacturing/services system and compare theory and practice. Its original 6–12 A4-page requirement is **superseded by the instructor's removal of the page limit, as reported by the user on 17 November 2026**. The 16–18-page target below is the group's editorial choice, not an instructor requirement. Course learning outcomes on page 4 include analyzing manufacturing-system principles and presenting relevant operational solutions. The previous-year slide requiring one chosen chapter and a strengths/weaknesses format is not the 2026 assignment.

Research objective: analyze how sample-development information and materials are handed to golf-bag production, how quality checks support the handoffs, and how a separately constructed sewing/assembly subassembly dataset can demonstrate Chapter 5 calculations. The slides describe a general process, not measurements or proof of implementation on the specific golf-bag line.

Working research questions:

- **RQ1 — actual case:** How do technical information, approved samples, and materials move from sample development into golf-bag production, and how do quality checks and feedback support those handoffs?
- **RQ2 — constructed illustration:** For a defined sewing/assembly subassembly, how does work allocation affect cycle time and theoretical capacity, and is the five-shift good-output target feasible under the stated time, quality, and material assumptions?

## 2. Case boundary and evidence

- Real case: the golf-bag context recorded during the TBS visit, analyzed alongside TBS's general bag-process presentation. The core is the path from sample development through technical/material handoffs to production and quality control. Final inspection/packing close that path. Do not assert that every step in the general slide deck was observed on the visited line, or generalize the visited area to every TBS facility.
- Main company source: `tài liệu thực địa/tbs-gioi-thieu-sinh-vien.pptx` (12 slides). Supporting visit notes are in `tài liệu thực địa/`. The company withheld detailed line-level operational data as confidential.
- Public company or other reliable sources may establish context at their stated date and organizational level. A corporate total, bag-business figure, or old website statement cannot be used as a measurement of a particular TBS product, line, or shift. Verify any unstable public claim at use time.
- Mark each claim as: company-provided statement; directly observed during visit; public-source claim; calculation from identified inputs; or hypothetical assumption/simulation. Preserve product, area, line, shift, date, units, and source where applicable. Treat a slide's process or QC rule as a described policy unless implementation was directly observed or verified.
- The company slide contains some numerical QC rules and sample-development figures. Those support analysis of control design, not actual defect rates, line output, utilization, or bottlenecks. Do not combine figures from different scopes into an invented lead time or cost.
- Confirm whether company slides, photographs, named customers, and internal figures may be reproduced or quoted in the submitted report. Where permission is uncertain, paraphrase at an appropriate level and use an independently drawn schematic.

## 3. Two analysis layers

**Layer A — actual TBS case:** map the workflow from sample development to production, actors, material/information handoffs, and quality checks. Compare sample development with C4 jobbing characteristics (without asserting Q=1 for every job), handoff with C3 process design/C4 routing, and quality checks with C3. Use C8's plan–actual–compare–adjust cycle only if the recorded production board's provenance is clarified. C5 provides a measurement question, not a diagnosis of TBS line balance.

**Layer B — constructed subassembly example:** use the agreed S dataset for one G-01 sewing/assembly **subassembly**, not an entire golf bag. Give the A–H order, work times, station assignments, available shift time, target, downtime and quality conditions. Use C5/C1 to examine target cycle, theoretical capacity, balance, and the five-shift schedule. State the group-created source at the start and under numeric tables, without repeating the same caveat in every sentence. Never attribute outputs, utilization, bottlenecks or improvement percentages to TBS. Staffing, equipment, and rework are defined conditions of this model.

The example explains how to analyze a line when inputs are defined. Its conclusions hold for that dataset. The report can be completed from existing slides, visit notes, lectures and the group-created dataset; no additional factory visit is part of the plan. Case-based recommendations concern a handoff checklist and planning checks, without quantified promises of benefit.

Working boards for the two central sections: `boards/04_KNOWLEDGE_BOARD.md` and `boards/05_FORMULA_BOARD.md` (with matching Obsidian `.canvas` overviews). The numerical report model is fixed in `report_model/SYNTHETIC_CASE_DATA.md`.

The full example dataset is `report_model/SYNTHETIC_CASE_DATA.md`; the current 16–18-page writing guide is `report_model/DETAILED_REPORT_TEMPLATE.md`. The dataset extends the earlier three-scenario formula board to a connected five-shift planning, quality, and material-flow example. Every added operating value is hypothetical. The page-plan revision does not change the approved inputs or arithmetic.

The current three-pass audit is `report_model/QA_3_ITERATIONS.md`. It records source corrections, unit-consistent material accounting, the model's infeasible five-shift target under its own scrap assumption, and PDF layout checks. Read its open questions before converting the working template into a submitted report.

## 4. Agreed 16–18-page structure

Use **17 A4 pages of main text** as the first drafting target, with **16–18 pages** as an editorial range. Main text means Sections 1–7, including their essential figures, tables and captions. For this planning budget, the cover, contents, references and appendices are separate; this is a group convention, not a rule from the instructor. Do not force a weak extra page or omit necessary evidence to hit an exact count. The shares are not official grading weights.

| Part | Target pages | Purpose |
| --- | ---: | --- |
| 1. Introduction | 1.0 | Research question, rationale, case boundary |
| 2. Sources and methodology | 1.0 | Evidence roles, analytical steps, confidentiality and limitations |
| 3. The TBS manufacturing system | 3.0 | Process map, technical/material handoffs and described QC checkpoints |
| 4. Theory–practice analysis | 5.0 | Sample development/jobbing; process-design handoff; QC and feedback; evidence limits and bridge to C5 |
| 5. Quantitative subassembly illustration | 4.0 | Defined inputs; B0/B1; five-shift output; quality/material balances and feasibility |
| 6. Discussion and recommendations | 2.0 | Integrated findings; proposed handoff checklist; planning checks and conditional pilot |
| 7. Conclusion | 1.0 | Direct answer to both research questions, contribution and limitations |
| **Main-text total** | **17.0** | Parts 4–5 receive 9 pages (about 53%); references are listed separately. |

At **16 pages**, reduce Part 3 to 2.5 and Part 4 to 4.5 by removing repeated descriptions and combining the comparison summary. At **18 pages**, keep the 17-page plan and add 0.5 to Part 4 for a source-supported comparison or alternative interpretation, and 0.5 to Part 6 for the proposed checklist/pilot design. Do not invent data or add unrelated chapters to fill pages.

Avoid repeating the process description in Part 4; each comparison must add analysis. Part 5 demonstrates calculations under defined assumptions; Part 6 interprets their conditional relevance without copying the calculation sequence. Keep real TBS evidence and the hypothetical model visually and verbally distinct. Use appendices for the full shift dataset, extended calculations and permitted supporting records; retain essential inputs/results in the main text.

This revision supersedes older 12-page planning instructions in supporting dossiers, reviews and existing report outputs. Historical export/page checks describe their original versions only and do not validate the future 16–18-page report.

## 5. Decisions still requiring verification

- The page-limit question is resolved by the user's 17 November update; do not ask whether references/appendices fit within the former 12-page limit. The instructor's detailed marking rubric and any stated expectations for the illustrative model have not been located. This needs verification; neither is assumed to have changed.
- The 2026 outline says groups of five and submission in week 11; the project's earlier working materials mentioned eight members and an unconfirmed schedule. Confirm the actual course arrangement before relying on administrative dates.
- The constructed subassembly configuration and parameter set in `report_model/` are agreed inputs for the report. Cite them as group-created model data.
- Report language: **English**, as instructed by the user on 12 November 2026; use English for reports in this project. The exact final title and permission to reproduce company material remain to be confirmed before submitting.

## 6. Team delivery plan updated 17 November 2026

The current assignments and verified file links are recorded in `TEAM_ASSIGNMENT_2026.md`. Six members write Parts 4–5; Nguyễn Thành Khôi writes Parts 1–3 and 6–7 and integrates the report. Đàm Minh Khôi prepares slides rather than report content. The roster is the eight people in the user's supplied image.

The new English exemplar is `outputs/team_pack_2026-11-17/TBS_SAMPLE_REPORT_2026_EN.docx` with a Markdown master beside it. The Word export and native Google Docs export were checked as 17 main-text pages plus one reference page and one model-record appendix page. Its numerical inputs remain Dataset S. This is a sample for the group, not a report submitted to the instructor. Older report files and the old shared working Doc are separate versions. Deadlines and presentation duration remain unassigned.
