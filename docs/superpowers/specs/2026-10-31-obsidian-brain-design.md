# Manufacturing System Obsidian Brain — Design

## Intent

Turn the existing course/site-visit material into a local, evidence-traceable research brain for an eight-person group. The main Canvas must show the important ideas and their relationships at a readable zoom. Detailed analysis remains searchable in Markdown. The final report language is English; the internal operating layer is Vietnamese.

## Evidence boundary

- The company visit has not supplied measurements or observations yet. H1–H6 remain hypotheses.
- The prior AQUA report is a method-comparison case, not data about the bag factory.
- The course outline and chapter PDFs are source documents; page-specific claims must retain citations.
- Deadline, chapter focus, group-size approval, and data/photograph permissions still need confirmation.

## Information architecture

- `raw/`: original PDFs, original pasted draft, and dated source records for Obsidian/Karpathy/plugin research. Originals are not rewritten.
- `processed/`: `SCHEMA.md`, `index.md`, `log.md`, source summaries, concept pages, workflow pages, report/defense pages, and an archive of the current detailed notes.
- The project-root `Manufacturing System - Ban trang lon.canvas` becomes the readable entry point. It holds a small set of synthesis cards and semantic arrows, not the full text of all source notes.
- Every processed claim records status and source. Use `verified-from-source`, `reported`, `observed`, `measured`, `inference`, `hypothesis`, or `needs-verification` as appropriate; never promote a hypothesis to an observation.

## Canvas reading contract

- At the overview zoom, a 1920×1080 desktop should show the main conceptual path with legible headings and one-line claims.
- Cards use one main idea each, generous spacing, large text, and a limited number of arrows. Edge labels explain relationships when needed.
- The concept path is scope → theory/H1–H6 → ask/observe → evidence/analysis → English report → defense/action. AQUA and open decisions sit as supporting branches.
- Full details are one optional click away in `processed/`; the map itself answers what connects to what without opening any note.

## Karpathy adaptation

Use the original gist's raw/wiki/schema layers and ingest/query/lint loop. Here `processed/` plays the wiki role. Maintain `index.md` (content map) and append-only `log.md` (changes). `SCHEMA.md` specifies source attribution, status labels, update steps, and contradiction checks. The original gist is an idea file, not a single prescribed prompt or plugin.

## Tooling

- Native Canvas and JSON Canvas remain the portable base.
- Advanced Canvas may add search/focus/collapsible groups and reading controls.
- Dataview may render current status/source tables from frontmatter; ordinary DQL only, no DataviewJS.
- Style Settings plus a narrowly scoped CSS snippet may expose font-size controls.
- Do not install an autonomous LLM wiki plugin that needs an external provider or duplicates the compilation workflow.

## Verification

Back up before migration. Verify source file hashes, all wiki links and Canvas file references, all node/edge IDs, no overlaps, graph connectivity, readable overview and detail in Obsidian, plugin compatibility and load. Preserve the previous Canvas as an archived local backup.
