# Review of the English TBS report

Reviewed on 12 November 2026. Primary focus: Sections 4 and 5 of [the English Word report](</D:/học/manufactoring system/outputs/report_mau_2026/TBS_MANUFACTURING_SYSTEM_REPORT_2026_EN.docx>), pages 4–10. The Word content was inspected directly, rather than relying on the earlier QA summary. The Markdown master was also consulted. This review supplies findings and replacement passages; it does not modify the report.

## Overall assessment

The central calculations are correct for the agreed Dataset S. The main numerical conclusions—123 versus 144 gross units, 17.65% versus 3.45% balance loss, and 693 good units against a target of 700—are reproducible. The report also correctly separates company process descriptions from the constructed numerical model.

Section 4 is usable but needs substantive analytical strengthening. It moves beyond a list of stages, yet several paragraphs reach a defensible limitation without fully developing the operational mechanism or an alternative interpretation. Section 5 is technically stronger, but its formula attribution, capacity conditions and notation should be more precise. One citation placement outside these sections, in the introduction, needs correction.

| Review dimension | Editorial assessment | Reason |
| --- | --- | --- |
| Analytical depth in Section 4 | 3/5 | Clear comparisons, but documentation and coordination are not diagnostic of jobbing; handoff mechanisms and QC trade-offs need fuller treatment |
| Quantitative method in Section 5 | 4/5 | Correct arithmetic and clear assumptions; capacity exclusions and rounding convention need clearer explanation |
| Interpretation of results | 4/5 | No transfer of model performance to TBS; sensitivity and conditional optimality could deepen the discussion |
| Citation support | 4/5 | Principal lecture pages and company slides match; one introduction citation is misplaced and Table 4 combines source types too broadly |

These are review judgments, not marks under an instructor-issued rubric. Confidence is high for arithmetic and source matching, and limited for what was directly observed during the visit.

## Priority revisions

### 1 Strengthen the classification argument in Section 4.1

**Location:** page 4, paragraphs on the second and third similarities and the concluding inference.

The report correctly limits its conclusion to jobbing characteristics. However, BOMs, routing documents, coordination and review also occur in repetitive production. Their presence explains how a job is planned; it does not, by itself, distinguish jobbing from other production forms. Chapter 4 p. 11 supports the planning-document discussion, whereas p. 3 supplies the actual classification criteria.

The strongest case evidence is responsiveness to a particular request and the distinction between new and repeat samples. TBS slide 8 gives pattern-making times of 0.5–1 day for repeat samples and 1–2 days for new samples. These figures describe pattern-making categories; they are not a complete sample lead-time comparison. They show that the source recognises different development conditions and some reuse, which makes the analysis more discriminating than simply saying that development uses documents.

**Recommended edit:** distinguish evidence of customisation from supporting coordination mechanisms. Retain the unknown sample-order quantity and avoid claiming a complete system classification. Suggested replacement passage R1 appears below.

### 2 Make the handoff mechanism explicit in Section 4.2

**Location:** page 5, after the paragraph linking BOM, pattern development and material inspection.

The section repeatedly argues for aligned documents, but can explain more precisely what each document contributes. A BOM answers what materials are needed; patterns and specifications define component requirements; a process document or routing concerns how work is organised; the approved sample and review records contribute acceptance references. These outputs are complementary rather than interchangeable.

The sources support this distinction: C4 p. 11 lists BOMs, process sheets and specifications within routing documentation; TBS slides 7–8 mention BOM/routing and sample records; visit notes stage 2 record a technical process document covering cutting, sewing and gluing. The notes remain recorded information, not a verified observation of the document being used on a specific line.

**Recommended edit:** explain one conditional failure mechanism—approval or revision of a sample without corresponding alignment of production information could leave the recipient working to a different requirement. Identify this as the group’s inference, not an observed TBS failure. Use the concrete handoff to connect C3 product structure, quality and equipment considerations to the case. Suggested passage R2 follows.

### 3 Add a decision and trade-off analysis to Section 4.3

**Location:** page 6, following Table 1 or before the final conclusion.

The section accurately lists functions and avoids inferring defect reduction from inspection frequency. Its remaining weakness is that it says more about what cannot be concluded than why several checkpoints might perform different roles.

Distinguish material disposition at IQC, start-up acceptance, in-process detection, end-of-line sorting and final lot disposition. The IQC–purchasing–supplier route is directly described in slide 9; other proposed escalation routes should remain labelled as recommendations. Inspection also requires time and resources, and a corrective action may change a process rather than merely sort its output. The source does not quantify those costs or prove that the presented arrangement is optimal.

**Recommended edit:** explain how earlier checks and downstream checks answer different decisions, then state the missing outcome and resource data needed to compare alternatives. Keep the existing cautions about overlapping 20/50 samples, inline counts and 100% coverage. Suggested passage R3 follows.

### 4 Separate lecture formulas from model identities in Table 4

**Location:** page 8, Table 4 and its source note.

The equations are mathematically appropriate, but the source note “for balancing” is too broad for a mixed table. It should distinguish:

- Lecture concepts/equations: cycle time, required cycle, station lower bound and balance loss, especially C5 pp. 18, 26–29.
- Model conditions/derivations: T = T₀(1 − d), G_max = floor(T/c), the scrap-adjusted gross requirement, and the definitions of the quality and material balances.
- Capacity/utilisation background: C1 pp. 40, 44 and 50. The floor expression is a model calculation from time and cycle; it is not quoted verbatim from C1.

The text already distinguishes good output and utilisation correctly. What is needed is more precise attribution, not a new external source or a different dataset. Suggested note R4 follows.

### 5 State capacity exclusions and improve notation

**Location:** page 8, the model conditions and Table 4.

The formula c = max(s_j) represents the limiting station load in this deterministic model. G_max = floor(T/c) should be presented as model capacity excluding additional losses not represented in the task times or d. It is not a universal output formula for any manual line with blocking, starvation, transport delays or variable task times.

“c*gross” is also visually ambiguous. Use a native subscript, such as c* with subscript “gross”, or a clearly defined label such as c_req,g. Similarly, use readable subscripts for G_max, n_min and s_j. This is a notation improvement; it does not change the computed values.

The quality counts must share the same period/cohort, and X = 1 per shift becomes X_total = 5 over the five shifts. The current interpretation is consistent, but a brief scope statement would make the formulas easier to defend.

### 6 Correct the introduction citation placement

**Location:** page 1, final paragraph of Section 1.

The citation [1, pp. 4, 14] supports the course learning outcomes and actual-system comparison requirement. Those pages do not establish the sentence that detailed line operating data were not made available to the group.

This does not mean the access limitation is false. It means the attached citation does not establish it. Close the course-requirement claim with [1, p. 14], then state the scope of available materials separately as a study limitation. Do not invent a company permission or confidentiality source.

Suggested wording: “The course outline requires a study of an actual manufacturing or service system that compares theory with practice. [1, p. 14] No matched line-level task-time dataset is included in the materials available for this study; Section 5 therefore uses a separately identified constructed example.”

## Formula and arithmetic audit

All figures below were recalculated from the task times and assumptions, not copied from the report’s previous check file.

| Item | Independent check | Assessment |
| --- | --- | --- |
| Work content | 1.4 + 0.6 + 0.9 + 1.0 + 1.5 + 0.4 + 1.2 + 1.4 = 8.4 min/unit | Correct |
| B0 station loads | AB = 2.0; CDE = 3.4; FGH = 3.0 | Correct |
| B1 station loads | ABC = 2.9; DEF = 2.9; GH = 2.6 | Correct |
| B0 gross capacity | floor(420/3.4) = 123 | Correct under the model capacity convention |
| B1 gross capacity | floor(420/2.9) = 144 | Correct under the same convention |
| B0 balance loss | (3 × 3.4 − 8.4)/(3 × 3.4) = 17.6471% | Correct at 17.65% |
| B1 balance loss | (3 × 2.9 − 8.4)/(3 × 2.9) = 3.4483% | Correct at 3.45% |
| Preliminary required cycle | 420/140 = 3.00 min/unit | Correct before scrap allowance |
| Gross required cycle | 420/141 = 2.978723 min/gross | Correct at approximately 2.98; use the exact value for feasibility checks |
| Five available times | 420.0; 411.6; 403.2; 420.0; 378.0 min | Correct; total 2,032.8 min |
| Gross by shift | 144; 141; 139; 144; 130 | Correct; sum 698 |
| Good by shift | 143; 140; 138; 143; 129 | Correct; sum 693 |
| Target variance | 693 − 5 × 140 = −7 | Correct |
| Initial quality classification | 698 = 676 first-pass accepted + 22 initially defective | Correct |
| Defect disposition | 22 = 17 successfully reworked + 5 scrapped | Correct |
| First-pass yield | 676/698 = 96.8481% | Correct at 96.85% |
| Final yield | 693/698 = 99.2837% | Correct at 99.28% |
| Plan attainment | 693/700 = 99.00% | Correct; not utilisation |
| Kits | 700 supplied = 1 × 698 consumed + 2 unused | Correct; no addition of unlike units |
| Shift 5 lower bound | ceil(8.4/(378/140)) = ceil(3.1111…) = 4 | Correct; necessary, not sufficient |
| Shift 5 gross cycle | 378/141 = 2.680851 min/gross | Correct at approximately 2.68 |
| Original five-shift requirement | 700 good + 5 scrap = 705 gross and at least 705 kits | Correct |
| Separate recovery run | 7 good + 1 further scrap = 8 gross; 8 × 2.9 = 23.2 net min | Correct |
| Additional recovery kits | 8 required − 2 remaining = 6 additional | Correct |

The requirement of 705 gross in the original five shifts does not contradict 706 total gross after a separate recovery run. The first calculation assumes five scrap units; the second has six, including the extra run’s one scrap. The difference should remain explicit.

The lower station bound in C5 p. 27 is equivalent to ceil(qW/T) = ceil(W/c*) when c* = T/q. The current report correctly treats it as a bound and does not claim that four stations are automatically feasible. Likewise, calculating L for B0 remains valid even though B0 fails the target cycle: L uses the actual cycle of the configuration, while target compliance is a separate check.

## Two analytical additions available without inventing data

### A Quantify the time-loss margin for B1

This is the most useful short addition to Section 5.3 because it explains when B1 stops meeting the daily target.

With one scrap per shift, at least 141 gross units are required. Under B1:

T ≥ 141 × 2.9 = 408.9 minutes.

Since T = 420(1 − d):

d ≤ 1 − 408.9/420 = 0.02642857, or approximately 2.64%.

The model can therefore lose at most 11.1 minutes of the 420-minute shift while still meeting 140 good units, provided all other assumptions hold. This explains the table: the 2% loss shift meets the target, while the 4% and 10% loss shifts do not. It adds a decision threshold, rather than repeating the totals. It is a calculation from [8], not a measured tolerance of TBS.

### B Establish optimality only within the restricted model

The current report compares B0 and B1; it does not falsely claim global optimality. If a stronger statement is wanted, the group can support a restricted one.

Eight indivisible tasks in a chain have seven possible boundaries. Choosing two boundaries creates 21 ways to split the chain into three nonempty contiguous stations. All 21 were enumerated. The minimum maximum load is 2.9 minutes, attained only by ABC / DEF / GH.

A short lower-bound argument also works: if the cycle were below 2.9, station 1 could not include C and would carry at most AB = 2.0. At least 6.4 minutes would then remain for two stations, requiring one of them to carry at least 3.2 minutes, contradicting a cycle below 2.9. B1 attains 2.9, so it is optimal in this restricted problem.

This does not establish optimality with task splitting, parallel resources, different task times, specialised machines or actual TBS constraints. The threshold addition above is the better use of limited page space; this restricted optimality result is optional.

## Boundary convention worth stating

The agreed schedule calculates whole-unit capacity separately for each shift:

sum floor(T_shift/2.9) = 144 + 141 + 139 + 144 + 130 = 698.

Rounding only once after pooling all minutes gives floor(2,032.8/2.9) = 700. That is a different approximation, not a correction to Table 6. Equal opening and closing WIP over the study period does not by itself define the treatment of partial cycle work at every shift boundary.

For precision, state: “Whole-unit capacity is evaluated separately for each shift; residual fractions of a cycle are not pooled across shifts in this schedule.” This retains the agreed 698 gross. Do not substitute 700 gross unless the model’s boundary convention and treatment of carried work are deliberately changed. Even the pooled upper figure of 700 gross would remain below the 705 gross required with five scrap units, so the infeasibility conclusion is not overturned.

## Citation matching

The following checks refer to report reference numbers, not newly invented sources.

| Report location or claim | Owning source checked | Result |
| --- | --- | --- |
| 4.1 jobbing characteristics | [3], C4 p. 3 | Matches very low volume, nonstandardised items and specific-order customisation; case quantity remains unknown |
| 4.1 work documents and resources | [3], C4 p. 11 | Matches BOMs, job cards, process sheets, specifications and resource requirements |
| 4.1 customer-specific development and reviews | [5], slides 7–8 | Matches requirements, patterns, mock-up review, revision and daily review |
| 4.1 coordination roles | [6], stages 1–2 | Matches recorded PD, pattern-maker and engineering coordination; not independently verified observation |
| 4.2 process-design factors | [2], C3 pp. 4–5 | Matches structure, quality, equipment, volume, layout and planning |
| 4.2 BOM and routing upload | [5], slide 7 | Matches, but belongs to the particular sample-order example; report preserves this scope |
| 4.2 technical process document | [6], stage 2 | Matches cutting, sewing and gluing in the notes |
| 4.2/4.3 material feedback | [5], slide 9 | Matches IQC notification, defect sample, purchasing/supplier action and results for cutting/planning |
| 4.3 QC as a support activity | [2], C3 p. 3 | Direct match |
| 4.3 first 20/50 and inline rule | [5], slide 10 | Direct match; overlap is uncertain, not a proven 70 distinct products |
| 4.3 100% end-of-line versus final audit | [5], slides 10–11 | Correctly distinguished; slide 10 also describes a daily shelf audit, so the table is a summary rather than an exhaustive audit map |
| 4.4 plan/actual board | [6], stage 5 | Present in notes; whether directly examined remains unverified |
| 4.4 approximately 14 days | [5], slide 8 | Matches as a company-presented average, not a measured job decomposition |
| 4.4 fixed-station balancing problem | [4], C5 p. 23 | Direct match |
| 5.1 cycle time | [4], C5 p. 18 | Matches limiting station-load interpretation used in the model |
| 5.1 required cycle/lower bound | [4], C5 pp. 26–27 | Equivalent formulas; p. 27 explicitly calls the station result a lower bound |
| 5.2 balance loss | [4], C5 pp. 28–29 | Matches; the formula on p. 29 was also visually inspected |
| 5.1/5.3 capacity and utilisation | [9], C1 pp. 40, 44, 50 | Supports the conceptual distinction; not a source of the quality identities or a literal floor formula |
| 5.1–5.3 task, quality, loss and material values | [8], Dataset S | Matches the agreed group-created inputs and identities |
| 1 data-access limitation attached to [1] | [1], outline pp. 4, 14 | Does not match that particular claim; separate it from the course-requirement citation |

No fictitious reference was identified among the sources actually used. The original manuals named within TBS slides were not independently accessed; the report correctly cites the presentation rather than claiming to have reviewed those manuals. The slides support what TBS presents, not actual compliance on every product or measured line performance.

## Suggested English replacement passages

These are ready-to-use alternatives. Replace existing material where indicated to preserve the 12-page limit; do not simply append every passage.

### R1 For Section 4.1

> The evidence for jobbing characteristics is uneven. Customer-specific requests and the distinction between new and repeat samples support an interpretation of adaptable development work. TBS reports 0.5–1 day for repeat-sample pattern making and 1–2 days for new-sample pattern making; these are category-specific pattern-making figures, not complete sample lead times. [5, slide 8] By contrast, BOMs, routing documents and reviews explain how the work is coordinated, but their presence alone does not distinguish jobbing from repetitive production. The comparison therefore supports selected jobbing characteristics, while order quantity and repetition frequency remain unverified. [3, pp. 3, 11]

### R2 For Section 4.2

> Production readiness depends on complementary outputs. The BOM identifies material requirements, patterns and specifications define component requirements, and the process document explains the work to be performed. The approved sample and review records provide references for acceptance. [3, p. 11; 5, slides 7–8; 6, stage 2] A revision could therefore require corresponding changes in more than one output. If those changes are not aligned, a recipient could work to a requirement different from the current sample. This is a conditional handoff mechanism identified by the group, not evidence that such a failure occurred at TBS. It explains why document existence and document consistency are separate questions.

### R3 For Section 4.3

> The checkpoints support different decisions rather than repeating the same decision. IQC concerns material release or supplier action; initial-product checks concern start-up acceptance; inline checks can reveal deviations during processing; end-of-line inspection concerns individual output; and final audit concerns lot disposition before shipment. [5, slides 9–11] A detected defect can therefore trigger containment, correction or feedback to a preceding activity, depending on its source. Inspection also consumes time and resources. Without matched defect outcomes and inspection-resource data, the report can explain the control logic but cannot determine whether more frequent inspection would be worthwhile or whether the presented arrangement is optimal.

### R4 Replace the Table 4 source note

> Sources: cycle-time, required-cycle, station lower-bound and balance-loss relationships are adapted from C5 pp. 18 and 26–29. Capacity and utilisation concepts are discussed in C1 pp. 40, 44 and 50. The time-loss adjustment, whole-unit capacity calculation, scrap allowance, quality identities and material balance are defined or derived for Dataset S; they are not TBS operating measurements. [4; 8–9]

### R5 Clarify the capacity convention in Section 5.1

> Capacity is evaluated as a deterministic, steady-flow model. Any additional transfer, blocking, starvation or inspection time not represented in the task times or d is excluded. Whole-unit capacity is calculated separately for each shift, without pooling residual fractions of a cycle across shifts. Rework capacity outside the three stations is assumed sufficient; its additional labour and component requirements are not estimated. [8]

### R6 Add the decision threshold in Section 5.3

> The daily target also defines a time-loss limit. With one scrap, 140 good units require 141 gross and at least 141 × 2.9 = 408.9 available minutes. Thus d must not exceed 1 − 408.9/420 ≈ 2.64%, equivalent to 11.1 lost minutes. This explains why the 2% loss shift meets the target but the 4% and 10% loss shifts do not. The threshold belongs to Dataset S and assumes sufficient materials and external rework capacity. [8]

### R7 Optional restricted optimality statement in Section 5.2

> B1 is also optimal within the restricted model of eight indivisible sequential tasks divided into three nonempty contiguous stations. Exhaustive enumeration of the 21 possible boundary pairs gives a minimum maximum load of 2.9 minutes, achieved by ABC/DEF/GH. This is a group calculation from Dataset S, not a claim of optimality for the TBS line or for models with different resources or task structures. [8]

## Revision order within twelve pages

1. Correct the introduction citation and Table 4 attribution.
2. Rework 4.1 around classification evidence rather than counting general similarities.
3. Replace repetition in 4.2 and 4.3 with the handoff mechanism and decision trade-offs.
4. Add the short capacity convention and use consistent equation notation.
5. Use the loss threshold to replace part of the repeated feasibility discussion. Keep the 693/700 result and existing material balance unchanged.
6. Add the restricted optimality result only if space remains; it is not needed to make the present comparison correct.

Do not change Dataset S to force 700 good units. Its infeasibility under the stated conditions is a valid model result. After any report edit, re-export and inspect the resulting page count, especially pages 4, 6, 8 and 10.

## Source files checked

- [English report master](</D:/học/manufactoring system/outputs/report_mau_2026/TBS_MANUFACTURING_SYSTEM_REPORT_2026_EN.md>) and [Word report](</D:/học/manufactoring system/outputs/report_mau_2026/TBS_MANUFACTURING_SYSTEM_REPORT_2026_EN.docx>).
- [Course outline](</D:/học/manufactoring system/tài liệu học/Manufacturing system outline - 2026 - 261.pdf>), pp. 4, 14.
- [Chapter 3](</D:/học/manufactoring system/tài liệu học/Chapter 3 Process design.pdf>), pp. 2–5.
- [Chapter 4](</D:/học/manufactoring system/tài liệu học/Chapter 4 Jobbing and Batch.pdf>), pp. 3, 11.
- [Chapter 5](</D:/học/manufactoring system/tài liệu học/Chapter 5 MasProduction.pdf>), relevant pages 18–29; pp. 27 and 29 additionally inspected as rendered images.
- [Chapter 1](</D:/học/manufactoring system/tài liệu học/Chapter 1 Introduction.pdf>), pp. 40–42, 44, 50.
- [TBS presentation](</D:/học/manufactoring system/tài liệu thực địa/tbs-gioi-thieu-sinh-vien.pptx>), slides 6–11.
- [Detailed visit notes](</D:/học/manufactoring system/tài liệu thực địa/5_11 - THU HOẠCH TBS.docx>), stages 1–2 and 5.
- [Dataset S](</D:/học/manufactoring system/report_model/SYNTHETIC_CASE_DATA.md>) and its [three-pass QA record](</D:/học/manufactoring system/report_model/QA_3_ITERATIONS.md>), with arithmetic independently recalculated.

## Remaining research question

**Weak claim to keep qualified:** coordination documents and review activities support work organisation, but do not uniquely establish jobbing.

**Missing evidence:** a matched product-code record linking the approved sample, document versions and actual production instructions; this is needed to evaluate handoff consistency, not to complete the present model.

**Follow-up question:** does the instructor accept the clearly labelled three-page constructed example and count references/cover within the 6–12-page limit? The current outline does not resolve these points. **This needs verification.**
