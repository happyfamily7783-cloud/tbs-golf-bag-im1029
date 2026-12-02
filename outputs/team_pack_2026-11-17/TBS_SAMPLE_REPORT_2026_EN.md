# Sample Development and Production Handoffs at TBS

Manufacturing System 2026

## 1 Introduction

### 1.1 Background and problem focus

The visit to TBS on 5 November 2026 raised a specific manufacturing-system question: how does a customer requirement become an approved sample, usable technical information, suitable materials and instructions for production? This report examines those connections in the golf-bag context recorded in the group's visit notes. The company presentation supplies the general bag-manufacturing process, while the notes establish the context of the visit. The scope is therefore a set of development and production interfaces, rather than every activity at TBS or a measured routing for one complete golf bag. [5, slides 6–11; 6–7]

Handoffs matter to this analysis because a physical sample, a material requirement and a work instruction answer different operational questions. A recipient needs to identify the applicable requirement before deciding whether work can proceed. This is the analytical focus selected for the case; it does not imply that the group observed a handoff failure at TBS. The course outline calls for an actual-system study comparing theory and practice, which provides the basis for this approach. [1, pp. 4, 14; 2, pp. 3–5; 3, p. 11]

### 1.2 Objectives and research questions

The objectives are to map the relevant flows, explain selected practices using course concepts, and demonstrate a quantitative planning check with explicitly defined inputs. Two questions organise the report.

**RQ1:** How do technical information, approved samples and materials move from sample development into golf-bag production, and how do quality checks and feedback support those handoffs?

**RQ2:** For a defined sewing and assembly subassembly, how does work allocation affect cycle time and theoretical capacity, and is the five-shift good-output target feasible under stated time, quality and material assumptions?

### 1.3 Scope and contribution

The first question is addressed through the TBS presentation and visit notes. No matched line-level task-time dataset is included in the materials available for this study. The second question therefore uses Dataset S, constructed by the group for subassembly G‑01. Its numbers and outcomes are not measurements of TBS performance. [8]

The case analysis identifies documented inputs, acceptance decisions and limits to interpretation. The numerical illustration shows why a favourable station allocation alone does not ensure a feasible good-output plan. The report proceeds from sources and system description to theory–practice analysis, the constructed illustration, recommendations and conclusions. These two evidence levels remain distinct throughout.

<!-- PAGEBREAK -->

## 2 Sources and Methodology

### 2.1 Evidence base

Four source groups have separate analytical roles. Table 1 identifies what each can establish and the boundary that applies when interpreting it. Public corporate statistics are not needed to answer the two research questions and are not used as substitutes for line-level evidence.

Table 1. Evidence sources and their roles

| Source group | Analytical use | Interpretation boundary |
| --- | --- | --- |
| Course outline and lectures [1–4, 9] | Assignment purpose, classification criteria, process-design and balancing concepts | Concepts do not establish what a particular TBS line actually does |
| TBS presentation [5] | Described development process and inspection rules | Policy and process description, not verified compliance or defect outcomes |
| Visit notes [6–7] | Golf-bag context and recorded development, material and production activities | Direct observation and explanations are not consistently distinguished |
| Group Dataset S [8] | Defined task times, operating conditions and reproducible calculations | Constructed inputs and outputs, not TBS measurements |

Source: classification of the materials used in this report. Original manuals named within the TBS presentation were not independently reviewed.

### 2.2 Analytical procedure

First, the process is reconstructed from the five broad stages in the presentation. Information, materials and products are separated so that the diagram does not imply that all activities occur in a single uninterrupted sequence. Relevant details from the notes are attributed to those notes rather than automatically described as direct observations. [5–7]

Second, the report compares sample development with the jobbing criteria in Chapter 4, examines handoffs through Chapters 3 and 4, and explains QC as a support activity. Each comparison separates source evidence from the group's interpretation and identifies evidence that would be needed for a stronger conclusion. [2–3]

Third, Chapter 5 concepts are applied to two allocations of eight sequential tasks across three stations. Dataset S then supplies five shifts of time-loss and quality assumptions. Station loads, capacity, quality and material balances are recalculated consistently for those defined periods. Chapter 1 supports the distinction between capacity and utilisation; the model's floor calculation and quality identities are not represented as quotations from the lectures. [4; 8–9]

### 2.3 Limitations and use of materials

No matched product-code record is available linking approved sample versions, actual production instructions, task times and quality outcomes. The report consequently cannot establish the effectiveness of handoff controls, diagnose TBS line imbalance or estimate a causal improvement. The numerical illustration demonstrates a method under stated conditions, not an empirical test of the company.

Figures are independently drawn summaries. Company-specific quantities and rules retain their stated scope, and the customer brand is omitted. Reproduction of source photographs or internal forms would require confirmation of permission; neither is necessary for the present analysis.

<!-- PAGEBREAK -->

## 3 The TBS Manufacturing System

### 3.1 Case context and process overview

The case concerns the connection between sample development and production in the golf bag context recorded by the group. The company presentation describes five broad stages for the bag business: development intake, sample making, incoming material inspection, production and shipment. Figure 1 reconstructs these stages and separates the associated flows. It is not a measured routing for a particular golf bag model, and it does not establish that every activity shown was directly observed on the visited line. [5, slides 6–11; 6]

{{PROCESS_FIGURE}}

Figure 1. Five stages and their handoffs. Drawn by the group from the TBS presentation [5, slides 6–11], with the golf bag context from [6–7]. Connections indicate workflow relationships, not measured durations or a fully sequential schedule.

### 3.2 From requirements to an approved sample

At development intake, TBS describes receiving customer requirements and technical documents, issuing a bill of materials (BOM) and ordering materials. Sample making then develops patterns, a mock-up and a complete sample for customer approval. Slide 8 lists customer documents including the PD grid, Matrix, BOM and sample approval form, together with internal documents such as patterns, a sample detail checklist, review records and material swatches. The report does not assume that every document is generated by the same department. [5, slides 6–8]

These items support different decisions. Patterns specify component shapes and dimensions, the BOM identifies material requirements, and the sample and review records provide a basis for checking the developing product. The output of development is therefore both a physical sample and transferable information. If a sample is handed over without its corresponding document versions, the recipient may lack a clear basis for identifying the approved specification. This is an operational risk inferred by the group, not a documented incident at TBS. [3, p. 11; 5, slide 8]

Slide 8 reports approximately 14 days on average for a sample, whereas slide 7 presents a separate sample-order schedule using N+ milestones. The sources do not establish identical order types or start and finish points. The report therefore preserves their separate scopes rather than adding the milestones together or deriving a waiting-time share from the 14-day figure. [5, slides 7–8]

<!-- PAGEBREAK -->

### 3.3 Material preparation and incoming inspection

The incoming quality control (IQC) flow presented by TBS directs materials from the warehouse to inspection before release to production. For nonconforming materials, IQC notifies purchasing and supplies a defect sample so that purchasing can work with the supplier. Results are recorded against the purchase order (PO). For fabric and leather, the slides also describe communicating results to cutting and planning. IQC therefore produces both a material disposition and information for downstream functions. [5, slide 9]

Different checks are presented for accessories, fabric, leather and colour. For example, slide 9 specifies sampling 10% of each accessory lot and rejecting a lot when the defect rate reaches 3%; fabric and leather inspection includes a four-point system. These are rules described in the presentation, not measured defect rates from a lot examined by the group. They cannot be used to calculate the visited line’s scrap rate or finished output. [5, slide 9]

The visit notes also record comparison with reference materials, material planning and issuing against BOM information. However, the group does not have a complete record tracing one order from its BOM through actual material release. These notes establish context for the handoff but do not establish inventory accuracy or the speed of material response. [6–7]

Table 2. Selected handoff objects in the described process

| Interface | Information or object transferred | Basis for interpretation |
| --- | --- | --- |
| Development to sample work | Requirements, BOM, patterns and review information | Documents listed in slides 7–8; engineering activities recorded in [6] |
| Materials to production | Inspected materials and disposition information | IQC pass/reject route in slide 9 |
| Technical preparation to production | Sample reference and criteria for difficult operations | Pre-production meeting in slide 10 |
| Output to shipment | Finished goods and order/packaging checks | End-of-line and final-audit descriptions in slides 10–11 |

Source: group synthesis of [5, slides 7–11; 6, stages 1–3]. These are functional interfaces, not a verified responsibility matrix or measured release record.

The table distinguishes the object transferred from evidence that the transfer is consistently controlled. For example, an accepted material lot and a current pattern are complementary inputs; neither can replace the other. A complete assessment would trace their identities and acceptance status for the same product release. The present sources describe the relationships but do not provide that trace. This distinction becomes central to Section 4.2.

<!-- PAGEBREAK -->

### 3.4 Production and quality checkpoints

TBS presents production as cutting, sewing and finishing with quality control along the line. Slide 10 begins with a pre-production meeting that identifies difficult operations and potential defects from the pre-production sample. It then describes checking the first 20 products for appearance, workmanship and dimensions, reviewing the first 50 for workmanship approval, daily inline inspection of at least five products per operation per shift, 100% end-of-line inspection and sampling audits. [5, slides 6, 10]

These checkpoints place comparisons with requirements at different stages. Initial-product checks address issues at production start-up; inline checks examine work during processing; end-of-line inspection screens output before transfer. Their frequency or coverage does not reveal how many defects were detected, repeated or missed. Assessing those outcomes requires records for the same product, lot and period. [5, slide 10; group interpretation]

### 3.5 Final audit and shipment handoff

For shipment, TBS describes a final audit using AQL sampling on each PO, covering appearance, workmanship, dimensions and packaging. Other activities include allocating cartons by destination, confirming information, booking transport, receiving finished goods and dispatching them. This final audit is separate from 100% end-of-line inspection. A sampling decision should not be presented as evidence that every unit is defect-free. [5, slides 10–11]

Across the five stages, the central issue is alignment between the sample, technical requirements, materials and order-specific products. Inspection, records and feedback must therefore be considered alongside processing: they provide a basis for deciding whether an input or product can proceed to the next stage. [2, pp. 2–3; 5, slides 6–11]

The shipment stage also changes the unit of control. An individual unit can pass an end-of-line check while a purchase-order lot still requires final-audit and packaging decisions. A recorded lot acceptance is therefore not interchangeable with a first-pass yield for individual subassemblies. The report preserves this distinction when the constructed model later classifies units at its own output check. [5, slides 10–11; 8]

Descriptions of checks should also be separated from the presentation's statements about intended benefits. The source sets an aim of detecting problems before products reach the customer, but it does not supply a matched dataset demonstrating the size of that effect. The analysis can explain the control design without treating the aim as a measured result. [5, slide 10]

<!-- PAGEBREAK -->

## 4 Theory Practice Analysis

### 4.1 Sample development and jobbing characteristics

Chapter 4 describes jobbing through very low volume, limited product standardisation and work responding to specific requirements. It also identifies routing documents, BOMs, job cards and resource requirements. Applying these concepts requires an appropriate unit of analysis. This report examines an individual sample-development job rather than classifying the whole factory as a jobbing system. [3, pp. 3, 11]

The first similarity concerns requirement-specific inputs. In the TBS presentation, work begins with customer requirements and documents, followed by pattern development, mock-up review and sample adjustment. This sequence has characteristics of responding to a particular request rather than simply repeating an entirely stable product. The visit notes additionally describe coordination among product development, pattern making and product engineering. [5, slides 7–8; 6, stages 1–2]

Work documentation explains coordination but is weaker evidence for classification. Chapter 4 lists BOMs, job cards and resource requirements, and the TBS presentation identifies patterns, checklists and review records. These show how an individual requirement can be made executable. Their presence alone does not distinguish jobbing from repetitive production, where documents are also needed. Classification must therefore rely more directly on customisation, quantity and repetition than on counting documents. [3, pp. 3, 11; 5, slide 8]

Development review provides a further coordination mechanism. Slide 8 includes mock-up review, pattern revision, complete sample making and daily review. These activities allow requirements to be clarified before the sample becomes a reference for subsequent work. Operationally, they create a need for change control: recipients should be able to identify which pattern and BOM correspond to the sample under review. The evidence describes reviews and documents, but it does not establish the version-control mechanism or a rate of document discrepancies at TBS. [5, slide 8; group interpretation]

The case sources do not establish quantity per sample-development job or the frequency of similar orders. Shipment destinations in slide 7 do not establish job quantity, so Q = 1 remains unverified. Slide 8 distinguishes repeat from new samples and gives 0.5–1 day versus 1–2 days for pattern making. These are category-specific pattern-making figures, not total sample lead times. The repeat category is consistent with possible reuse, but it does not establish which documents or tasks are reused or how often orders repeat. [3, p. 3; 5, slides 7–8]

The defensible conclusion is that **sample development shares selected jobbing characteristics through requirement-specific work, while its documents and reviews explain how that work is coordinated**. This does not establish Q = 1 for every order or classify the entire production system. The practical lesson is that flexibility in development should be accompanied by explicit inputs, review results and identifiable output versions. Otherwise, flexibility can create ambiguity at the handoff. This lesson follows from the document relationships in the case; it is not a measured finding about handoff failures at TBS.

<!-- PAGEBREAK -->

### 4.2 Turning an approved sample into production inputs

Chapter 3 identifies product structure, quality, equipment and volume as factors in process design. Related decisions include process selection, facilities layout and human-resource planning. Chapter 4 adds that routing documentation should help identify the resources needed to complete the work. An approved sample is therefore only one component of production readiness. BOM preparation and material ordering already appear at development intake; sample approval must be aligned with the applicable documents, rather than treated as the starting point of all preparation. [2, pp. 4–5; 3, p. 11; 5, slides 6–8]

The TBS case links BOM release, pattern development, sample completion and material inspection. Slide 7 also mentions uploading the BOM and routing within a particular sample-order schedule. Notes from the sample-room stage record product engineering preparing a technical process document. These sources support the conclusion that development generates information for subsequent work. They do not show that research and development independently determines all machines, layouts or staffing on a production line. [5, slides 7–9; 6, stage 2]

The handoff can be examined through three questions. **What does the recipient receive?** Technical recipients need the sample, patterns and corresponding requirements; material functions need item specifications and BOM requirements; quality functions need criteria for comparison. **What permits transfer?** The presentation identifies sample approval, material inspection and pre-production preparation. **Who receives information when a discrepancy occurs?** The IQC example identifies purchasing as the contact for supplier action and also communicates relevant results to cutting and planning. [5, slides 6–10]

The connection with theory is the use of structured inputs to make the product executable. A sample that meets appearance requirements does not establish that the available material is suitable or that an operator has the matching technical instructions. For example, a material colour discrepancy cannot be resolved using a quantity requirement alone: it requires a quality reference and a disposition decision. This is the group’s illustration of document functions, not an observed defective lot. [2, p. 5; 5, slides 8–9]

The mechanism is complementary rather than additive. The BOM identifies materials, patterns define component requirements, and the process document identifies work to be performed. The sample and review records supply a reference for acceptance. A change to the approved design could therefore require corresponding changes in more than one output. If the changes are not aligned, the recipient could execute a different requirement from the current sample. This is a conditional failure mechanism identified by the group, not evidence of such an incident at TBS. [3, p. 11; 5, slides 7–8; 6, stage 2]

Distinguishing these functions improves the theory–practice comparison: it explains why several inputs must be ready together before production, rather than assuming that sample approval by itself establishes complete production readiness.

<!-- PAGEBREAK -->

### 4.2 Continued analysis of handoff consistency

What remains uncertain is how synchronisation among these inputs is maintained. The sources mention several documents, but the group has not traced one product code across versions, release dates and recipients. The existence of a BOM, routing or management system therefore does not establish effective coordination by itself. A stronger assessment would trace the customer requirement, approved sample, pattern, BOM and production instruction for the same code. Such evidence would be more directly relevant than a company-wide statement about system capability.

The resulting lesson is that **each handoff needs an identifiable output and a clear acceptance condition**. The group proposes checking sample, pattern, BOM and material criteria for consistency before accepting a production handoff for that code. This makes the handoff more checkable, but the current sources do not support a percentage reduction in defects or time. The proposal also does not imply that TBS lacks such controls, since their actual implementation was not fully assessed.

An evidence-based evaluation would use one product code as the tracing unit. It would link the customer requirement, sample approval, applicable pattern and BOM, material acceptance information and instructions released to the receiving activity. The relevant question would be whether these refer to a consistent release, not simply whether each document exists. A documented discrepancy, if found, would then need its own date, scope and resolution before being treated as a system finding.

An alternative interpretation must remain open: the described documents and reviews may already be supported by effective controls that the visit materials do not reveal. The absence of a complete trace in the study is not evidence that the company lacks traceability. For this reason, the proposed checklist in Section 6 is a way of making acceptance conditions explicit for review, rather than a claim that TBS currently has no comparable procedure.

There is also a design trade-off. Adding fields can improve the visibility of required inputs, but duplicated recording or unclear ownership can create additional work. A useful checklist should therefore reuse the identifiers and records already maintained, identify only the acceptance conditions needed at the interface, and define who can resolve an exception. These are proposal criteria derived by the group from the handoff relationships, not measured time savings.

This analysis establishes a bridge to quality control. When technical and material inputs are consistent, the next decision concerns whether the actual input or output meets the applicable requirement. QC supplies acceptance information, while effective feedback requires an identifiable recipient and action. Section 4.3 examines those separate decisions using the checkpoints described by TBS. [2, p. 3; 5, slides 9–11]

<!-- PAGEBREAK -->

### 4.3 Quality control as a support and feedback activity

Chapter 3 treats quality control as a support activity alongside maintenance, tool supply and material transport. This helps explain why system analysis cannot stop at cutting, sewing or assembly. Checks provide information for deciding whether inputs and outputs can continue through the process. [2, p. 3]

TBS places checks at incoming material receipt, production start-up, processing and shipment. Table 3 summarises their functions while separating the described control design from outcomes that have not been measured. [5, slides 9–11]

Table 3. Functions of the checkpoints presented by TBS

| Checkpoint | Object and function | Evidence needed to assess outcomes |
| --- | --- | --- |
| IQC | Materials before release; comparison with input criteria | Lot records, inspection results and material disposition |
| First 20 and 50 products | First 20: appearance, workmanship, dimensions; first 50: workmanship approval | Product/lot identity, detected defects and decisions |
| Inline | Checks during processing; at least five products per operation per shift in the slides | Inspection logs, detection and recurrence records |
| 100% end-of-line | Output screening, defect handling and cause investigation | Matched inspection, rework and scrap counts |
| Final audit by PO | Sampled checks of finished products and packaging | Sampling plan, results and lot disposition |

Source: selected checkpoints from [5, slides 9–11]. Slide 10 also describes daily AQL shelf audits, separate from final PO audits in slide 11. The last column lists evidence needed for assessment, not records proven absent at TBS.

The clearest documented feedback example is IQC: a nonconforming material leads to notification of purchasing and a defect sample for supplier action. This shows that inspection should lead to a decision and an accountable recipient, not simply a pass/fail entry. The end-of-line description mentions defect handling and cause investigation but does not specify every feedback route. Assigning method-related issues to engineering or requirement discrepancies to product development is therefore a group proposal, subject to the actual organisation. [5, slides 9–10]

The numerical inspection rules also require careful interpretation. The first 20 products may overlap with the first 50 if they refer to the same lot; the source does not justify adding them into 70 distinct units. The inline rule cannot be multiplied by the eight A–H labels in Dataset S because those labels are not verified TBS inspection operations. Similarly, 100% inspection describes coverage, not a zero probability of missed defects. [5, slide 10; 8]

The supported conclusion is that **TBS presents checks at multiple points and identifies some feedback responsibilities**. Evaluating effectiveness requires inspection outcomes traceable to products, lots and periods. Inspection frequency alone cannot demonstrate prevented defects, successful correction or reduced recurrence.

The selected checks address distinct decisions: material release, start-up acceptance, in-process deviation, individual-output screening and final lot disposition. Their complementary functions can be explained, but the presentation does not quantify each checkpoint's contribution. [5, slides 9–11; group interpretation]

Inspection consumes resources. Without matched outcomes, inspection effort and follow-up records, the report cannot establish whether more frequent checks are worthwhile. Assessment should examine corrective actions alongside detection counts, rather than equating inspection volume with effectiveness.

<!-- PAGEBREAK -->

### 4.4 Limits of the comparison and the line balancing question

The comparisons explain the case at the level of requirements, documents, handoffs and inspection. However, the available sources do not provide task times, station loads and available minutes for the same product, line and shift. The group therefore cannot identify a rate-limiting station or calculate balance loss for a TBS line. Notes about production groups do not substitute for task-time data and implementation constraints. [4, pp. 18–29; 6, stage 5]

Table 4. Supported comparisons and their limits

| Lecture principle | Case source | Defensible conclusion |
| --- | --- | --- |
| Jobbing and work documents C4 pp. 3, 11 | TBS slides 7–8; sample-room notes | Requirement-specific work supports selected jobbing features; documents explain coordination; order quantity remains unknown |
| Process design C3 pp. 4–5 | TBS slides 6–10; engineering notes | Samples, patterns, BOMs and materials are connected inputs; code-level consistency is untested |
| QC as support C3 p. 3 | TBS slides 9–11 | Multiple checkpoints are described; defect reduction is not measured |
| Cycle time and balancing C5 pp. 18–29 | Production-area notes; no matched station-time dataset | A measurement question can be defined; actual imbalance cannot be diagnosed |

Source: group comparison of [2–7]. Dataset S results are not inserted as evidence of TBS operating performance.

Progress monitoring has a similar limitation. The production-stage notes mention a board comparing planned and actual quantities, but do not clearly identify whether it was directly examined or explained to the group. This report treats it as recorded information and does not infer update frequency, adjustment speed or delivery effects. Likewise, the average sample duration of approximately 14 days cannot be separated into processing, waiting, transport and inspection without matched milestones for the same job. [5, slide 8; 6, stage 5]

These limits lead to a narrower quantitative question: **given eight tasks with defined precedence and times, how do two allocations across the same three stations affect cycle time, and does the resulting capacity satisfy the good-output plan?** This corresponds to the Chapter 5 balancing problem with a fixed number of stations. [4, p. 23]

Section 5 answers using Dataset S. Defining G‑01 as a subassembly, rather than a complete golf bag, maintains the intended scope of its 8.4-minute work content. Nevertheless, the group has no empirical benchmark showing that these times represent a TBS subassembly. The model demonstrates a method and a consistency check when inputs are specified; it does not estimate the actual line’s performance. [8]

<!-- PAGEBREAK -->

## 5 Quantitative Subassembly Illustration

### 5.1 Inputs and operating assumptions

**All data in Section 5 come from Dataset S, constructed and agreed by the group.** G‑01 is a hypothetical sewing and assembly subassembly. A–H are neutral task labels, not verified TBS routing. There are n = 3 stations with one worker per station; equipment is assumed to be general purpose and workers can receive tasks when station boundaries change. [8]

Table 5. Task times with precedence A → B → C → D → E → F → G → H

| Task | A | B | C | D | E | F | G | H |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Min/unit | 1.4 | 0.6 | 0.9 | 1.0 | 1.5 | 0.4 | 1.2 | 1.4 |

Source: Dataset S [8]. Total work content W = 8.4 minutes per subassembly. Each task is assigned once and precedence is maintained.

A shift has T₀ = 420 minutes after planned breaks; the target is q = 140 good units per shift over five shifts. The fraction d is an assumed equivalent loss of line-running time; a station stoppage is represented only insofar as it reduces this effective time. Defects are identified at the subassembly output check. Rework is completed outside the three stations within the same shift, uses no additional complete kit, and leaves exactly one scrapped unit per shift. Opening and closing WIP are assumed equal for the flow balance. Separately, the steady-flow capacity convention excludes line filling and emptying. Initial material supply is K = 700 kits with k = 1 kit per gross unit. These are model conditions, not observed factory conditions. [8]

Table 6. Formulas used in the model

| Quantity | Formula and interpretation |
| --- | --- |
| Available minutes | T = T₀ × (1 − d), minutes per shift |
| Required cycle | c* = T/q; allowing X scrap gives c_req,g = T/(q + X) |
| Station lower bound | n_min = ceil(W/c_req,g) for the gross target; a lower bound, not proof of feasibility |
| Load and cycle | s_j = sum of task times at station j; c = max(s_j) |
| Gross capacity | G_max = floor(T/c), whole units before quality classification |
| Balance loss | L = (n × c − W)/(n × c) × 100% |
| Quality balance | F = G − D; D = R + X; Q = F + R = G − X |
| Material balance | K = k × G + U, with both sides expressed in kits |

Sources: cycle, required-cycle, station-bound and balance-loss relationships are adapted from [4, pp. 18, 26–29]. The time adjustment, whole-unit capacity, scrap allowance and quality/material identities are defined or derived for S [8]. Capacity/utilisation concepts come from [9, pp. 40, 44, 50]. ceil rounds up; floor rounds down. G is assumed gross output; D initially defective; F first-pass accepted; R successfully reworked; X scrapped; Q good after rework; U unused kits.

Capacity, good output and measured output are different quantities. Chapter 1 requires a defined period and basis for capacity/utilisation. Since this model has one serial line, its output capacity is not multiplied by three merely because it has three stations. The shift schedule deliberately sets G = G_max to test output at calculated capacity. [9, pp. 40–50; 8]

Capacity follows a deterministic steady-flow convention. Additional transfer, blocking, starvation or inspection losses not represented in task times or d are excluded. External rework capacity is assumed sufficient; its labour and loose-component needs are not estimated. Whole-unit capacity is calculated separately for each shift, without pooling residual fractions of a cycle across shifts. [8]

<!-- PAGEBREAK -->

### 5.2 Two allocations with the same three stations

B0 assigns AB to station 1, CDE to station 2 and FGH to station 3. Their loads are 2.0, 3.4 and 3.0 minutes per unit. The largest load determines c_B0 = 3.4 minutes, giving floor(420/3.4) = 123 gross units in a full shift. Total work content remains 8.4 minutes per subassembly. [8]

B1 changes the boundaries to ABC, DEF and GH. Loads become 2.9, 2.9 and 2.6 minutes, so c_B1 = 2.9 and G_max = floor(420/2.9) = 144 gross units. Both options retain all tasks, precedence and three stations. The difference comes from load allocation rather than a reduction in total task time. [8]

Table 7. B0 and B1 with 420 available minutes

| Option | Station loads 1 / 2 / 3 | Cycle min/unit | Gross/shift | L |
| --- | --- | --- | --- | --- |
| B0 | 2.0 / 3.4 / 3.0 | 3.4 | 123 | 17.65% |
| B1 | 2.9 / 2.9 / 2.6 | 2.9 | 144 | 3.45% |

Source: group calculations from [8] using [4, pp. 18–29]. Gross/shift is theoretical model capacity.

{{LOAD_FIGURE}}

Figure 2. Station loads for both allocations. Drawn from Dataset S [8]. The 3.00-minute reference is the preliminary target cycle before allowing for scrap.

For B0, L = (3 × 3.4 − 8.4)/(3 × 3.4) × 100% = 17.65%. For B1, L = (3 × 2.9 − 8.4)/(3 × 2.9) × 100% = 3.45%. Each ratio uses its own configuration’s cycle time. Summed idle station-time decreases from 1.8 to 0.3 station-minutes per cycle. This is balance loss, not the shift’s downtime fraction. [4, pp. 28–29; 8]

Before allowing for scrap, c* = 420/140 = 3.00 minutes. With one scrap, 140 good units require 141 gross, giving c_req,g = 420/141 ≈ 2.98 minutes and n_min = ceil(8.4/(420/141)) = 3. B0 fails this gross-cycle limit; B1 meets it. Feasibility uses the exact ratio, not its rounded display. The 21-unit difference is theoretical capacity within S, not a promised TBS improvement; implementation would require equipment, skill, quality, space and safety checks.

<!-- PAGEBREAK -->

### 5.3 Five shift capacity and assumed output

For B1, T = 420(1 − d) and G_max = floor(T/2.9). Table 8 assumes G = G_max; with one scrap per shift, Q = G − 1. The time-loss fractions and quality counts are model inputs. [8]

Table 8. Five-shift schedule for Dataset S

| Shift | d | T min | Gross G | Good Q | Q − 140 |
| --- | --- | --- | --- | --- | --- |
| 1 | 0% | 420.0 | 144 | 143 | +3 |
| 2 | 2% | 411.6 | 141 | 140 | 0 |
| 3 | 4% | 403.2 | 139 | 138 | −2 |
| 4 | 0% | 420.0 | 144 | 143 | +3 |
| 5 | 10% | 378.0 | 130 | 129 | −11 |
| Total | — | 2,032.8 | 698 | 693 | −7 |

Source: group calculations from [8]. Good output includes successful rework outside the three stations. The total variance is against 700 good units.

**Capacity constraint.** Shift 5 has only 378 minutes. The preliminary cycle is 378/140 = 2.70 minutes; with one scrap, the gross-cycle limit is c_req,g = 378/141 ≈ 2.68. The consistent bound is n_min = ceil(8.4/(378/141)) = 4. Thus three stations cannot meet the target merely by reallocating unchanged work. Four remains a lower bound, not proof of a feasible four-station allocation. [4, pp. 26–27; 8]

**Time-loss threshold.** With one scrap, 140 good units require 141 gross. B1 therefore needs at least 141 × 2.9 = 408.9 available minutes. Substituting T = 420(1 − d) gives d ≤ 1 − 408.9/420 ≈ 2.64%, equivalent to no more than 11.1 lost minutes. This derived threshold explains why the 2% loss shift meets the target whereas the 4% and 10% loss shifts do not. It is conditional on S, material availability and sufficient external rework capacity. [8]

Whole-unit rounding also has a defined scope. The schedule sums five separately rounded capacities to obtain 698 gross. Pooling all 2,032.8 minutes and rounding only once gives floor(2,032.8/2.9) = 700 as a rate-based upper comparison. It is not a validated schedule: carrying work across boundaries and associated timing would need separate modelling. It does not replace the agreed per-shift convention. Neither convention would reach the 705 gross required for 700 good with five scrap units. [8]

The total target and the daily targets remain separate. Shifts 3 and 5 miss 140 good units; surpluses on other shifts can offset quantities only for an aggregate target or under a specified delivery/inventory rule. The model's aggregate shortfall does not establish that each shift met its own requirement.

<!-- PAGEBREAK -->

### 5.4 Quality material balance and target feasibility

**Quality within the same cohort.** The 698 gross units comprise 676 accepted on the first pass and 22 initially defective. Of the 22, 17 are successfully reworked and five scrapped. Good output is therefore 676 + 17 = 698 − 5 = 693. First-pass yield is 676/698 = 96.85%; final yield is 693/698 = 99.28%; plan attainment is 693/700 = 99.00%. These ratios answer different questions. The ratio G/G_max equals 1 by construction and therefore supplies no independent utilisation measurement. [8; 9, p. 50]

**Materials and feasibility.** With k = 1 kit per gross unit, 700 supplied kits = 698 used + 2 unused. The separate product balance is 698 gross = 693 good + 5 scrap. Producing 700 good units over five shifts with one scrap each requires at least 705 gross units and 705 kits. The schedule permits only 698 gross and leaves two kits unused, so material supply is not binding at that output. Separately, 700 kits are insufficient for the 705-gross target requirement. Time capacity and supply each fail a necessary target condition; their gaps must not be added as independent lost output. [8]

**Conditional recovery run.** After shift 5, recovering seven good units with one further scrap requires eight gross units and 8 × 2.9 = 23.2 minutes of net running time. Eight kits are needed: the two remaining kits plus six additional kits. This excludes start-up, rework staffing, inspection and material delivery, so it is not a complete overtime schedule. The result shows why balancing must be checked together with available time, quality and materials. [8]

Final yield and plan attainment must not be substituted for one another. The 99.28% final yield describes the outcome of the 698 gross units classified at the model's output check, including successful rework. The 99.00% attainment compares 693 good units with demand for 700. A high final yield can coexist with a shortfall when insufficient gross capacity is available. Likewise, adding reworked units to gross production would count the same units twice. [8]

The recovery calculation changes the time horizon and scrap assumption. The original five-shift requirement of 705 gross allows five scrap units. A separate eight-gross recovery run introduces a sixth scrap, giving 706 total gross and 700 good across the extended horizon. The six additional kits are consistent with that enlarged total, not a contradiction of the original five-shift requirement. The extra run remains conditional because additional elapsed time and resources are not estimated. [8]

<!-- PAGEBREAK -->

## 6 Discussion and Recommendations

### 6.1 Integrated findings

The case and the model address related questions at different evidence levels. The TBS materials describe how requirements, samples, technical documents, material inspection and production checks are connected. They support an analysis of handoff and control design, but not a measurement of control effectiveness. Dataset S separately shows that the same work content and station count can produce different cycle times, and that even the better allocation can fail a good-output plan once time, scrap and materials are considered. [2–9]

The connection is the need to define inputs and acceptance conditions before assessing performance. In the real case, the relevant inputs are identifiable requirements, documents and materials. In S, they are explicit task times, allocations and operating conditions. The model does not prove that TBS has the same numerical constraints; it illustrates the discipline of checking whether a conclusion follows from the inputs available.

### 6.2 Proposed handoff checklist

Table 9. Proposed fields for a technical and material handoff

| Check | Information to confirm | Proposed response if unresolved |
| --- | --- | --- |
| Sample reference | Product code and applicable approval status | Hold the decision on readiness until the reference is clarified |
| Technical release | Matching pattern, BOM and instruction versions | Identify which function can confirm the current release |
| Material readiness | Required specification and recorded input disposition | Route a discrepancy to the appropriate material/quality contact |
| Acceptance criteria | Requirements the receiving activity will use | Resolve ambiguity before treating the handoff as accepted |
| Exception contact | Named function, issue identity and closure record | Assign follow-up and retain the resolution with the release |

Source: group proposal based on the inputs described in [5, slides 6–10; 6]. This is not a verified TBS form or responsibility assignment.

The checklist is intended to make one interface checkable, not to add a second copy of every technical record. Its exact owner and use would need confirmation against the organisation. A recipient should be able to identify the records matching the approved sample and determine whom to contact when something differs. The current evidence provides no baseline for a percentage reduction in defects or lead time.

A trade-off follows: more visible confirmation can also require recording time. A practical version should reuse existing identifiers and avoid duplicate approval steps. Testing whether the checklist clarifies an interface is more defensible than assuming that a longer form must improve performance.

<!-- PAGEBREAK -->

### 6.3 Planning checks and a conditional pilot

Dataset S suggests a sequence of planning checks: identify whether demand is for gross or good units; determine the gross requirement implied by the scrap assumption; establish available minutes at the correct scope; compare station loads with the required cycle; and verify material and external rework resources. These checks explain why B1 can satisfy the full-shift cycle requirement yet still yield only 693 good units across the specified five shifts. [8]

The order matters analytically. A feasible station cycle cannot compensate for missing kits, and sufficient materials cannot compensate for inadequate running time. Conversely, a station lower bound does not prove that indivisible tasks, machines, skills and precedence can be arranged feasibly. The illustrative allocation should therefore be used to demonstrate planning logic, not prescribed as the ABC/DEF/GH solution for TBS. [4, pp. 21, 26–27; 8]

If a future review is authorised, a small, clearly bounded pilot could trace an actual handoff for a selected product release. Before collecting data, participants would agree the release identifier, the records to be checked, the person recording exceptions and the meaning of a completed handoff. Suitable records would include missing or conflicting information and the documented response. Elapsed handoff time should be recorded only after consistent start and finish events are defined.

Such a pilot is a proposal, not an activity completed in this study. It is also not a condition for finishing the present report. If outcomes before and after a change are compared, product scope, shift conditions and recording methods would need to be sufficiently comparable. Otherwise, an apparent difference could reflect a different workload or reporting practice rather than the change itself.

### 6.4 Implementation conditions and trade offs

Any real redistribution of work would require checks of equipment, operator skills, movement, quality responsibilities, space and safety. Adding a station could require another operator or machine; the model does not estimate those costs or establish a net benefit. External rework in S is assumed sufficient, so its additional labour cannot be treated as free or omitted when evaluating an actual proposal. [4, p. 21; 8]

The recommendations are therefore limited to explicit handoff acceptance conditions, accountable feedback and feasibility checks. They neither imply that TBS lacks comparable controls nor promise a quantified factory improvement. Stronger implementation claims would need a matched product-code trace, time records and outcome evidence not supplied by the current case materials.

<!-- PAGEBREAK -->

## 7 Conclusion

In answer to RQ1, the TBS presentation connects development intake, sample approval, material preparation and inspection, production with QC, and final audit and shipment. Chapters 3 and 4 help explain why the approved sample must be connected to corresponding patterns, BOMs, material criteria and work documents. Requirement-specific sample work supports selected jobbing characteristics; its documents and reviews explain coordination, while checkpoints supply acceptance information and some feedback routes. The sources do not establish implementation effectiveness or defect reduction on a particular TBS line. [2–7]

In answer to RQ2, for Dataset S, retaining three stations and W = 8.4 minutes per subassembly, B1 reduces cycle time from 3.4 to 2.9 minutes and balance loss from 17.65% to 3.45%. However, the five-shift schedule yields only 693 of the targeted 700 good units after time losses and scrap. Materials are nonbinding at 698 gross but independently insufficient for the 705 gross needed to deliver 700 good units. These results illustrate the need to consider allocation, time and good output together; they do not describe actual TBS performance. [8]

The principal limits are the notes’ incomplete separation of observation from explanation, the absence of a traced product-code record and the lack of line-time measurements. The model also depends on strong assumptions about general-purpose equipment, task transfer and external rework. Recommendations therefore concern checkable handoffs, accountable feedback and plan feasibility, without quantified promises of factory benefits.

The distinction between design and effectiveness is the central case finding. The sources provide a coherent basis for discussing the intended role of documents and checkpoints, while leaving their actual consistency and outcome effects open. Recognising that boundary allows theory to explain the available evidence without supplying missing factory facts.

The numerical contribution is a reproducible feasibility check. Balance loss describes unused station time at a configuration's own cycle, while time-loss d reduces available running minutes. First-pass yield, final yield and plan attainment have different denominators and cannot be substituted for each other. Material kits and subassembly units must also remain distinct in the balance equations. Keeping these definitions aligned is necessary to interpret the 693/700 result correctly. [8]

A defensible next step would be to verify one permitted handoff record and its applicable versions before extending claims about implementation. For the current study, the conclusions remain a documented case interpretation and a clearly bounded constructed illustration. Together they support a practical lesson: specify what is transferred, how it is accepted and which constraints must hold before judging a production plan feasible.

<!-- PAGEBREAK -->

## References

[1] Đường Võ Hùng. Manufacturing system outline 2026 261. Course outline, pp. 4, 14.

[2] Đường Võ Hùng. Chapter 3 Process design. Manufacturing System lecture materials, pp. 2–5.

[3] Đường Võ Hùng. Chapter 4 Jobbing and Batch. Manufacturing System lecture materials, pp. 3, 11.

[4] Đường Võ Hùng. Chapter 5 MasProduction. Manufacturing System lecture materials, pp. 18–29.

[5] TBS. Student introduction presentation. File tbs-gioi-thieu-sinh-vien.pptx supplied to the group, slides 6–11. Manuals cited within the slides were not independently reviewed.

[6] Student group. 5_11 - THU HOẠCH TBS. Internal visit notes, stages 1–5; visit dated 5 November 2026.

[7] Student group. Tham quan nhà máy TBS and note tham quan nhà máy 5_11. Internal notes from the visit of 5 November 2026.

[8] Student group. Dataset S for sewing and assembly subassembly G‑01. Constructed model data agreed on 12 November 2026; SYNTHETIC_CASE_DATA.md.

[9] Đường Võ Hùng. Chapter 1 Introduction. Manufacturing System lecture materials, pp. 40–50, on capacity and utilisation.

<!-- PAGEBREAK -->

## Appendix A Reproducible model records

All values in this appendix belong to group-constructed Dataset S. They are not TBS measurements. The available-time calculation is T = 420(1 − d); gross output is set equal to the whole-unit model capacity for each shift. [8]

Table 10. Full quality classification for the five shifts

| Shift | Gross G | Initial defects D | Reworked R | Scrap X | Good Q |
| --- | --- | --- | --- | --- | --- |
| 1 | 144 | 5 | 4 | 1 | 143 |
| 2 | 141 | 4 | 3 | 1 | 140 |
| 3 | 139 | 4 | 3 | 1 | 138 |
| 4 | 144 | 5 | 4 | 1 | 143 |
| 5 | 130 | 4 | 3 | 1 | 129 |
| Total | 698 | 22 | 17 | 5 | 693 |

Source: Dataset S and its five-shift CSV [8]. Initial accepted units are F = G − D; each row satisfies D = R + X and Q = F + R = G − X.

The time-loss fractions are 0%, 2%, 4%, 0% and 10%. They give 420.0, 411.6, 403.2, 420.0 and 378.0 available minutes. Separate shift rounding gives 144, 141, 139, 144 and 130 gross units, respectively. Residual fractions of cycles are not pooled across shifts.

The material convention is k = 1 complete kit per gross unit. Rework uses no additional complete kit; loose components and rework labour are outside the model. Opening and closing WIP are equal. Accordingly, initial supply of 700 kits equals 698 consumed kits plus two unused kits, while the separate product balance is 698 gross = 693 good + five scrap.

The optional recovery run is outside the original five-shift horizon. With one additional scrap, eight further gross units yield seven good units and need eight kits. The two remaining kits reduce the additional supply to six kits. Net running time is 8 × 2.9 = 23.2 minutes, excluding start-up, inspection, material handling and external rework resources.
