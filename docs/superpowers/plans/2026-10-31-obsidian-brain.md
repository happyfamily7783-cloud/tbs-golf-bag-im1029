# Manufacturing System Obsidian Brain Implementation Plan

> **For agentic workers:** Use the design and execute each task with a checkable result.

**Goal:** Build a readable, evidence-traceable Obsidian brain with separate raw and processed layers.

**Architecture:** Preserve raw originals; compile a linked Markdown research layer; show only core synthesis on the main Canvas. Use native Obsidian formats and a small set of verified plugins.

**Tech Stack:** Markdown, JSON Canvas, Obsidian CSS snippets, Python validation, Obsidian community plugins.

**Spec:** `docs/superpowers/specs/2026-10-31-obsidian-brain-design.md`

## Global constraints

- Local vault: `C:\Users\Nguyen Thanh Khoi\Documents\Obsidian Vault\Manufacturing System - Site Visit 2026`.
- Keep all 10 course/AQUA PDFs byte-identical and the original pasted draft retrievable.
- The report stays English; internal navigation stays Vietnamese.
- H1–H6 are hypotheses until real visit evidence exists.
- No external AI service receives the group's notes.
- Back up the vault project and `.obsidian` settings before moves or plugin changes.

## Review focus

- Obsidian resolves links after moving the existing notes and PDFs.
- The overview is readable at normal desktop size and has fewer cards than the current 425-node board.
- Cards distinguish source facts, inferences, and open questions.
- AQUA numerical claims do not appear as facts about the bag factory.
- Plugins load on Obsidian 1.14.5 and the vault still opens without them.

## Tasks

### Task 1 — Inventory and backup

- [ ] Record source paths, hashes, existing links, Canvas nodes/edges, and enabled plugins.
- [ ] Copy the current project and relevant `.obsidian` configuration to a timestamped backup outside the vault.
- [ ] Verify backup hashes/counts before migration.

### Task 2 — Raw/processed migration

- [ ] Create `raw/` and `processed/`.
- [ ] Move `Nguon goc/` contents into `raw/` and the existing detailed Markdown notes into `processed/archive/` while preserving bytes.
- [ ] Rebase wiki links and Canvas file references to the new paths.
- [ ] Verify that all expected source files and links resolve.

### Task 3 — Karpathy research schema and compiled knowledge

- [ ] Write dated source records for the original gist, official Obsidian docs, JSON Canvas spec, and selected plugin repositories.
- [ ] Write `processed/SCHEMA.md`, `index.md`, `log.md` and concise concept/source/workflow notes with explicit status and citations.
- [ ] Run an ingest/query/lint pass over course sources and the AQUA comparison; record open contradictions and missing evidence.

### Task 4 — Readable brain Canvas

- [ ] Replace the giant transcript-style board with a compact semantic map using large, one-idea cards and labeled muted arrows.
- [ ] Keep only important claims inline; link to processed notes for full detail.
- [ ] Produce a visual preview and check card geometry, graph connectivity, link targets and content status.

### Task 5 — Plugins and typography

- [ ] Confirm community registry and release manifests for Advanced Canvas, Dataview and Style Settings.
- [ ] Install compatible release assets and enable only these three; retain a rollback copy of previous plugin settings.
- [ ] Add a scoped Canvas typography CSS snippet and verify it is loaded.

### Task 6 — End-to-end validation

- [ ] Run source-hash, Markdown-link, Canvas-schema, orphan/contradiction, and layout checks.
- [ ] Open the new Canvas and representative detailed notes in Obsidian; inspect overview and detail readability.
- [ ] Document what remains unverified because the company tour/rubric is absent.
