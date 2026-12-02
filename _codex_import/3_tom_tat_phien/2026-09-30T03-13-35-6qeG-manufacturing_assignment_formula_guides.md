thread_id: 01a0f04d-a41f-7711-b79c-8292818f4cf6
updated_at: 2026-10-02T02:12:20+00:00
rollout_path: \\?\C:\Users\Nguyen Thanh Khoi\.codex\sessions\2026\09\30\rollout-2026-09-30T10-13-35-01a0f04d-a41f-7711-b79c-8292818f4cf6.jsonl
cwd: \\?\D:\học\manufactoring system

# Formula-only tutoring from manufacturing assignment documents

Rollout context: The user asked in Vietnamese for formulas and related knowledge for each exercise in attached Word assignments, explicitly without solving, substituting numbers, or giving final answers. Work was done in `D:\học\manufactoring system` using PowerShell and local Word/PDF extraction.

## Task 1: Extract formulas and concepts from Assignments AIC.docx

Outcome: success

Preference signals:
- The user asked for “công thức và kiến thức ... mà ko giải ra” and later requested the same treatment for another file, indicating a reusable preference for formula/concept study guides without numerical substitution or solved answers.
- The response was organized by problem, with symbols, formulas, pitfalls, and verification notes in Vietnamese; future similar document requests should preserve this structure.

Key steps:
- Read `Assignments AIC.docx` directly from the DOCX XML, including math text and media inventory, after the ordinary ZIP open failed because Word had the file locked.
- Cross-checked formulas against `Chapter 1 Introduction.pdf`, especially pages 34–59, and rendered formula pages for visual inspection.
- Produced a nine-problem guide covering batch MLT/production rate, flow-line cycle time, capacity/utilization, WIP/TIP ratios, scheduling, availability, preventive maintenance, and automatic-lathe bottlenecks.

Failures and how to do differently:
- Initial `ZipFile.OpenRead()` failed with “The process cannot access the file ... because it is being used by another process.” Use `FileShare.ReadWrite` with a `FileStream` and `ZipArchive` when the DOCX is open in Word.
- `fitz` was unavailable and `pypdf` initially hit a CP1252 encoding error; use the bundled Python, `pypdf`, and `sys.stdout.reconfigure(encoding='utf-8')`.
- Availability notation is ambiguous: the course slide uses `A=(MTBF-MTTR)/MTBF`, while standard availability may use `MTBF/(MTBF+MTTR)`. Preserve the course convention but explicitly flag the discrepancy.
- Flow-line problem 2 is ambiguous about cycle time versus total through-time; ask whether the instructor wants time between finished parts or time for one part to traverse the line.

Reusable knowledge:
- Course formulas verified from the slide deck include `T_MLT = Σ(Ts + QTp + Tn)`, `Rp = Q/(Ts + QTp)`, `Ca = WSHRp`, `U = actual output/capacity`, `WIP = (CaU/F)T_MLT`, `Nm = WU(QTp)/(Ts+QTp)`, `WIPR = WIP/Nm`, and `TIPR = TMLT/(mTp)`.
- The user expects inline educational notes rather than a derivative file unless they explicitly request one.

References:
- `D:\học\manufactoring system\Assignments AIC.docx`
- `D:\học\manufactoring system\Chapter 1 Introduction.pdf`
- Formula pages: 34–59 of the slide deck.
- DOCX extraction workaround: open with `[IO.File]::Open(...,[IO.FileShare]::ReadWrite)` then create `[IO.Compression.ZipArchive]`.

## Task 2: Extract formulas and concepts from Assignment AIC 2.docx

Outcome: uncertain

Preference signals:
- The user said “làm điều y hệt” (“do exactly the same”), confirming that the prior problem-by-problem, formula-only, no-solution format should be reused by default.

Key steps:
- Extracted the second DOCX from XML and identified two main problems: lot-size/profit/utilization/production-rate analysis and preventive-maintenance availability/revenue analysis.
- Explained formulas without substituting values or calculating answers.
- For problem 1, used batch lead time `TMLT=m(Ts+QTp+Tn)`, line count `L=W/m`, weekly capacity `Cw=L(F/TMLT)Q`, profit `Bw=Cw(p-c)`, utilization `U=actual/capacity`, and production rate `Rp=Q/(Ts+QTp)`; compared original and changed lot sizes symbolically.
- For problem 2, used the course availability convention, inverted it for `MTBF=MTTR/(1-A)`, computed annual scheduled hours, downtime reduction, incremental revenue, and inverse machine-count formula.

Failures and how to do differently:
- The phrase “batches are produced separately” leaves unclear whether a new batch may start on machine 1 while the previous batch is still on later machines. State the scheduling assumption and ask the instructor before final numerical work.
- Keep availability convention consistent with the course slide; do not silently switch to the standard alternative formula.

Reusable knowledge:
- For lot-size comparisons, normalize profit and production rate per unit time: `b(Q)=(p-c)/[m(Tp+(Ts+Tn)/Q)]` and `Rfactory(Q)=L/[m(Tp+(Ts+Tn)/Q)]` under the no-overlap assumption.
- For maintenance revenue, `Fy=(hours/shift)(shifts/day)(days/week)(weeks/year)`, `D=N Fy (1-A)`, `RI=r N Fy (A2-A1)`, and `N=RI/[r Fy(A2-A1)]`.

References:
- `D:\học\manufactoring system\Assignment AIC 2.docx`
- User wording: “làm điều y hệt”
- Ambiguity trigger: “the batches are produced separately”
- Course availability formula: `A=(MTBF-MTTR)/MTBF`
