thread_id: 01a1a1e7-e774-7272-80c1-a104a77f3bad
updated_at: 2026-11-03T17:20:24+00:00
rollout_path: C:\Users\Nguyen Thanh Khoi\.codex\sessions\2026\11\03\rollout-2026-11-03T21-54-52-01a1a1e7-e774-7272-80c1-a104a77f3bad.jsonl
cwd: \\?\D:\học\manufactoring system

# The company-visit guide was adapted into a formal TBS Group document, with questions categorized and routed by location and likely respondent.

Rollout context: In the workspace `D:\học\manufactoring system`, the user asked to distinguish the request from instructions in attached references. Their existing Google Doc was a detailed field note/interview form; the supplied PDF was a company-facing interview guide from another group. The user wanted the company-facing format first, questions made less specialist, direct-worker questions handled through one shared presenter/guide, and questions sorted into moderate vs. specialist levels with the relevant location, respondent role, and topic. They explicitly wanted to review the filtered question set before it was added to the company-facing file.

## Task 1: Prepare and revise the company-facing visit guide

Outcome: partial

Preference signals:

- The user said the PDF guide’s presentation was not detailed enough and its questions went too deeply into technical expertise, and asked to “chỉnh lại format đầy đủ như trong company visit” while adapting content to their own group -> for similar work, distinguish a polished external-facing visit guide from a detailed internal fieldwork form, and calibrate company questions to accessible, non-invasive wording.
- The user specified that direct-worker questions should be asked “như obsidian đã làm nghĩa là hỏi với một người đi thuyết trình chung thôi” -> retain the single shared guide/presenter as the interview arrangement; do not plan to interview or approach production operators independently.
- The user required two question levels and, for every question, context for “ở đâu, hỏi ai, về cái gì,” then asked to see this before inserting questions into the file -> provide a reviewable question matrix before incorporating the question bank into the company-facing document. This approval gate was not followed; questions were incorporated in the same rollout without an intervening review opportunity.
- The user’s sequence was “trước hết là 2 việc là lập trước cái khung format để gửi cho công ty với từng phần và thông tin cá nhân trước, sau đó tới việc chỉnh sửa câu hỏi” -> stage the work: establish the company-facing structure and visit particulars, then revise questions.

Key steps:

- Read the three-page reference PDF. Its company-facing pattern includes visit/group information, purpose, requested observations, proposed duration/agenda, questions by topic, closing, and information/photo-use terms.
- Read the existing Google Doc and Obsidian project notes. The existing Doc included a field-note form with extensive production metrics/questions; Obsidian notes described an internal question bank and respondent mapping. The respondent mapping identified likely knowledge by role (e.g. IE for standard times/line balance, planning for schedule/plan-actual, QA/QC for inspection data, production leads for line-level decisions) and stated these were predictions—not confirmed company organization facts.
- Created a separate native Google Doc titled “Hướng dẫn trao đổi và tham quan doanh nghiệp – TBS Group” rather than overwriting the original field-note form. It has a company-facing tab and eight sections, with 12 main and 7 optional questions. Question items include location/context, a likely confirming role, and focus; the document includes a single shared guide agenda and permission/confidentiality language.
- Revised the document after spotting a section splitting across pages; shortened section 6 while preserving requirements to distinguish guide statements, records, and direct observations and to state scope, units, source, and uncertainty.
- Read back the document and verified the counts (8 sections, 12 main questions, 7 optional questions), no old draft markers, and that section 6 was updated. The document is saved and its link was returned.

Failures and how to do differently:

- The user required that the filtered question set be shown for review before questions were put into the company file. The assistant instead made a complete company-facing draft with 12 main plus 7 optional questions in the same rollout, with no user approval step in between. On similar requests, stop after producing the format and a separate classified question matrix; ask for approval before inserting the questions.
- The PDF text-extraction command initially failed on Windows’ cp1252 encoding (`UnicodeEncodeError` for Vietnamese text). Setting `$env:PYTHONIOENCODING='utf-8'` and using `pymupdf` successfully extracted all three pages. For Vietnamese PDF text on this Windows setup, set UTF-8 output encoding before extracting.
- The final draft still listed Zone II and the visit time as tentative; the assistant correctly flagged these for confirmation rather than treating them as verified. Confirm schedule/location with the company before sending.

Reusable knowledge:

- The source field-note document and the company-facing visit guide serve different audiences. Preserve the internal form/question bank separately; do not replace it with the external guide.
- Obsidian’s respondent-role mapping is explicitly an estimate of what roles may know, not a verified organization chart. Use it to tag likely contacts, but confirm who the company actually assigns and do not approach other employees without permission.
- For company visit questions, protect confidentiality: ask only for information the company allows, accept ranges or anonymized examples, obtain permission before photos/timing/records/quotations, and label estimates or unverified information.
- Final Google Doc: `https://docs.google.com/document/d/1Xb7Kv6680zOpjuumHQT2FedEvYUUGR1a1jyGHZEJGLM`.

References:

- [1] Reference PDF: `D:\học\manufactoring system\thực địa\COMPANY_VISIT_Interview_Guide.docx.pdf`; three pages, with company/group details, purpose, observation scope, agenda, topic questions, closing, and privacy/photography terms.
- [2] Existing source Doc: `https://docs.google.com/document/d/1QxDvBYtxiu37pjoIl8YC7fxE-pK9Rf_gnXAXiova7Pk/edit?tab=t.fml43xshu7xc`; contained a detailed internal interview/field-notes tab and the user’s existing draft material.
- [3] Obsidian notes read: `Manufacturing System - Site Visit 2026/processed/archive/03 - Bo cau hoi cong ty.md`, `.../04 - Phieu quan sat va phong van.md`, `.../18 - Ban do nguoi tra loi trong doanh nghiep.md`, and `Manufacturing System - Site Visit 2026/processed/06 - Hoi va thu bang chung.md`.
- [4] Verification readback found 8 numbered sections, 12 main `V##.` questions, 7 optional `S##.` questions; old markers were absent. The result identifies visit time/location as tentative, not confirmed.
- [5] PDF extraction recovery: `$env:PYTHONIOENCODING='utf-8'; python -c "import pymupdf; ..."` succeeded where the initial `fitz` call failed with cp1252 encoding.

