# Revised wording — Sections 1–3 and 6–7 (proposal, 19/11/2026)

Changes: sentences about what was "not available", "not measured", "not verified" or "could not be obtained" from TBS are removed. Boundaries are now stated positively: the case is analysed at the level of the **documented design**, and the model gives **theoretical** results. Text not shown is unchanged from the current Google Doc.

---

## 1 Introduction

### 1.1 Background and problem focus

The visit to TBS on 5 November 2026 raised a specific manufacturing-system question: how does a customer requirement become an approved sample, usable technical information, suitable materials and instructions for production? This report examines those connections in the golf-bag context recorded in the group's visit notes. The company presentation documents the bag-manufacturing process, and the notes establish the context of the visit. The scope is therefore a set of development and production interfaces, analysed at the level of the documented process. [5, slides 6–11; 6–7]

Handoffs matter to this analysis because a physical sample, a material requirement and a work instruction answer different operational questions. A recipient needs to identify the applicable requirement before deciding whether work can proceed. This interface is the analytical focus selected for the case. The course outline calls for an actual-system study comparing theory and practice, which provides the basis for this approach. [1, pp. 4, 14; 2, pp. 3–5; 3, p. 11]

### 1.2 Objectives and research questions

*(unchanged)*

### 1.3 Scope and contribution

The first question is addressed through the TBS presentation and visit notes, which document the process design and its checkpoints. The second question is examined with Dataset S, a group-constructed model of subassembly G‑01 that supplies the explicit task times and operating conditions required for line-balancing calculations. [8]

The case analysis identifies documented inputs, acceptance decisions and the control logic that connects them. The numerical illustration shows why a favourable station allocation alone does not ensure a feasible good-output plan. The report proceeds from sources and system description to theory–practice analysis, the constructed illustration, recommendations and conclusions. The documented case and the constructed model are kept as two distinct evidence levels throughout.

## 2 Sources and Methodology

### 2.1 Evidence base

Four source groups have separate analytical roles. Table 1 sets out what each contributes and the level at which it is interpreted. Company-wide figures are used only within the scope stated by their source.

**Table 1. Evidence sources and their roles**

| Source group | Analytical use | Level of interpretation |
| --- | --- | --- |
| Course outline and lectures [1–4, 9] | Assignment purpose, classification criteria, process-design and balancing concepts | Theoretical criteria against which the case is compared |
| TBS presentation [5] | Development process and inspection rules | Documented process design and designed controls |
| Visit notes [6–7] | Golf-bag context and recorded development, material and production activities | Recorded context and explanations, attributed to the notes |
| Group Dataset S [8] | Defined task times, operating conditions and reproducible calculations | Group-constructed inputs and theoretical outputs |

Source: classification of the materials used in this report.

### 2.2 Analytical procedure

First, the process is reconstructed from the five broad stages in the presentation. Information, materials and products are separated so that the diagram does not imply that all activities occur in a single uninterrupted sequence. Details from the notes are attributed to those notes. [5–7]

Second, the report compares sample development with the jobbing criteria in Chapter 4, examines handoffs through Chapters 3 and 4, and explains QC as a support activity. Each comparison separates source evidence from the group's interpretation and states the conclusion that the evidence supports. [2–3]

Third, Chapter 5 concepts are applied to two allocations of eight sequential tasks across three stations. Dataset S then supplies five shifts of time-loss and quality assumptions. Station loads, capacity, quality and material balances are recalculated consistently for those defined periods. Chapter 1 supports the distinction between capacity and utilisation; the model's floor calculation and quality identities are conventions of Dataset S. [4; 8–9]

### 2.3 Analytical scope and use of materials

The case analysis is conducted at the level of documented design. It explains how the described handoffs and checkpoints are intended to work and how they relate to course theory. The numerical illustration demonstrates a planning method under stated conditions, and its results are theoretical outputs of the model.

Figures are drawn by the group from the cited sources. Company-specific quantities and rules retain their stated scope, and the customer brand is omitted. Source photographs and internal forms are not reproduced.

## 3 The TBS Manufacturing System

### 3.1 Case context and process overview

The case concerns the connection between sample development and production in the golf-bag context recorded by the group. The company presentation describes five broad stages for the bag business: development intake, sample making, incoming material inspection, production and shipment. Figure 1 reconstructs these stages and separates the associated flows as a documented process model of the case. [5, slides 6–11; 6]

*Figure 1 caption:* Five stages and their handoffs. Drawn by the group from the TBS presentation [5, slides 6–11], with the golf-bag context from [6–7]. Connections indicate workflow relationships rather than durations or a fully sequential schedule.

### 3.2 From requirements to an approved sample

*(paragraph 1 unchanged)*

These items support different decisions. Patterns specify component shapes and dimensions, the BOM identifies material requirements, and the sample and review records provide a basis for checking the developing product. The output of development is therefore both a physical sample and transferable information. If a sample is handed over without its corresponding document versions, the recipient may lack a clear basis for identifying the approved specification. The group identifies this as a theoretical risk at the interface, derived from the document relationships. [3, p. 11; 5, slide 8]

Slide 8 reports approximately 14 days on average for a sample, while slide 7 presents a separate sample-order schedule using N+ milestones. Because the two figures describe different scopes, the report treats them separately rather than adding the milestones together. [5, slides 7–8]

### 3.3 Material preparation and incoming inspection

*(paragraph 1 unchanged)*

Different checks are presented for accessories, fabric, leather and colour. For example, slide 9 specifies sampling 10% of each accessory lot and rejecting a lot when the defect rate reaches 3%; fabric and leather inspection includes a four-point system. These are acceptance rules in the documented design: they define when a lot is released or rejected. [5, slide 9]

The visit notes also record comparison with reference materials, material planning and issuing against BOM information. Together with the IQC route, these records describe the material side of the handoff. [6–7]

*Table 2 unchanged; source note:* Source: group synthesis of [5, slides 7–11; 6, stages 1–3]. The table shows functional interfaces in the documented process.

The table distinguishes the object transferred from the condition for accepting it. For example, an accepted material lot and a current pattern are complementary inputs; neither can replace the other. In a controlled release, both refer to the same product version. This distinction becomes central to Section 4.2.

### 3.4 Production and quality checkpoints

*(paragraph 1 unchanged)*

These checkpoints place comparisons with requirements at different stages. Initial-product checks address issues at production start-up; inline checks examine work during processing; end-of-line inspection screens output before transfer. Each layer is therefore designed to support a different acceptance decision. [5, slide 10; group interpretation]

### 3.5 Final audit and shipment handoff

For shipment, TBS describes a final audit using AQL sampling on each PO, covering appearance, workmanship, dimensions and packaging. Other activities include allocating cartons by destination, confirming information, booking transport, receiving finished goods and dispatching them. This final audit is separate from 100% end-of-line inspection: it accepts or holds a PO lot at a stated AQL, whereas end-of-line inspection screens individual units. [5, slides 10–11]

*(paragraphs 2–3 unchanged)*

The presentation states the aim of detecting problems before products reach the customer. The analysis treats this aim as the design intent of the checkpoint system and explains how each layer contributes to it. [5, slide 10]

## 6 Discussion and Recommendations

### 6.1 Integrated findings

The case and the model address related questions at different evidence levels. The TBS materials describe how requirements, samples, technical documents, material inspection and production checks are connected, and so support an analysis of handoff and control design. Dataset S separately shows that the same work content and station count can produce different cycle times, and that even the better allocation can fail a good-output plan once time, scrap and materials are considered. [2–9]

The connection is the need to define inputs and acceptance conditions before assessing performance. In the real case, the relevant inputs are identifiable requirements, documents and materials. In S, they are explicit task times, allocations and operating conditions. The model applies the same discipline in numerical form: a feasibility conclusion follows only from inputs that have been stated.

### 6.2 Proposed handoff checklist

*Table 9 unchanged; source note:* Source: group proposal based on the inputs described in [5, slides 6–10; 6].

The checklist is intended to make one interface checkable, not to add a second copy of every technical record. Ownership and use would be set by the organisation. A recipient should be able to identify the records matching the approved sample and determine whom to contact when something differs. The expected benefit is a clearer acceptance condition at the interface.

*(paragraph 3 unchanged)*

### 6.3 Planning checks and a conditional pilot

*(paragraphs 1–2 unchanged)*

As a next step, a small, clearly bounded pilot could trace an actual handoff for a selected product release. Before collecting data, participants would agree the release identifier, the records to be checked, the person recording exceptions and the meaning of a completed handoff. Suitable records would include missing or conflicting information and the documented response. Elapsed handoff time would be recorded once consistent start and finish events are defined.

If outcomes before and after a change are compared, product scope, shift conditions and recording methods would need to be sufficiently comparable. Otherwise, an apparent difference could reflect a different workload or reporting practice rather than the change itself.

### 6.4 Implementation conditions and trade-offs

Any real redistribution of work would require checks of equipment, operator skills, movement, quality responsibilities, space and safety. Adding a station could require another operator or machine, and external rework requires its own labour; both would enter the cost of an actual proposal. [4, p. 21; 8]

The recommendations are therefore framed as explicit handoff acceptance conditions, accountable feedback and feasibility checks. They complement the controls documented by TBS and are stated without quantified targets, which would be set from operating records during implementation.

## 7 Conclusion

In answer to RQ1, the TBS presentation connects development intake, sample approval, material preparation and inspection, production with QC, and final audit and shipment. Chapters 3 and 4 help explain why the approved sample must be connected to corresponding patterns, BOMs, material criteria and work documents. Requirement-specific sample work supports selected jobbing characteristics; its documents and reviews explain coordination, while checkpoints supply acceptance information and feedback routes. These findings describe the control design documented by TBS and its theoretical fit with course concepts. [2–7]

In answer to RQ2, for Dataset S, retaining three stations and W = 8.4 minutes per subassembly, B1 reduces cycle time from 3.4 to 2.9 minutes and balance loss from 17.65% to 3.45%. However, the five-shift schedule yields only 693 of the targeted 700 good units after time losses and scrap. Materials are nonbinding at 698 gross but independently insufficient for the 705 gross needed to deliver 700 good units. These theoretical results illustrate the need to consider allocation, time and good output together. [8]

The analysis rests on documented process descriptions, recorded visit context and a constructed model whose assumptions about general-purpose equipment, task transfer and external rework are stated explicitly. Recommendations therefore concern checkable handoffs, accountable feedback and plan feasibility.

The central case finding concerns control design. The sources provide a coherent basis for explaining the intended role of documents and checkpoints, and course theory explains why they must remain aligned across each handoff.

*(paragraph 5 unchanged)*

A natural next step would be to trace one handoff record and its applicable versions. The present conclusions combine a documented case interpretation with a clearly defined constructed illustration. Together they support a practical lesson: specify what is transferred, how it is accepted and which constraints must hold before judging a production plan feasible.
