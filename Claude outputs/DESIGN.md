# DESIGN.md: TBS report, "Factory Floor Editorial"

## Sources of the direction
- **ui-ux-pro-max-skill** (nextlevelbuilder, about 153k stars; the most-starred UI/UX skill found):
  - Style: Swiss Modernism 2.0 + Editorial Grid. Rules taken from it: one vibrant accent only, no gradients, a clear grid.
  - Palette: "Construction/Architecture: industrial grey + safety orange".
  - Typography: a serif + sans pairing for editorial reading.
- **impeccable** (pbakaus, about 115k stars; the most-starred anti-AI-slop skill), craft-floor bans that were applied:
  - No gradient text.
  - No kicker or eyebrow label above a heading.
  - No one-sided coloured bar on a box.
  - No Unicode glyph used as an icon (the cover "✦" was removed).
  - No monospace used as a "technical" costume (the line-board figure now uses the body sans).
  - No system or default face as the display voice (Times New Roman was replaced).
  - Contrast ≥ 4.5:1 for small text.
- **Corporate reports reviewed:**
  - McKinsey 2019 identity: high contrast between a deep brand colour and white; a characterful display face against a clean text face.
  - Annual-report practice: one palette, one type system and one chart style carried from cover to appendix; key figures pulled out; clear section breaks.

## Mode
Read: structure for comprehension first, then make the reading worth staying in.

## Colour (60 / 30 / 10)
| Role | Hex | Use | Contrast on white |
|---|---|---|---|
| Ink | #1A1D21 | Body text | 16.9 |
| Petrol | #0B4F5C | Structure: headings, table headers, cover band, primary data series | 9.2 |
| Signal orange | #E4572E | Single accent, non-text or large only: rules, section numbers, bottleneck and shortfall data | 3.7 (large text only) |
| Signal text | #B8401C | Small orange text (figure and table labels) | 5.5 |
| Sand | #F3EEE6 | Tinted panels, zebra rows, figure ground | — |
| Muted | #5E5852 | Captions, source notes, running header | 7.0 |
| Rule | #CFC8BF | Hairlines | — |

Why: petrol and safety orange come from the factory floor itself (floor epoxy, safety walkways), not from the SaaS indigo/navy default.

## Type
- **IBM Plex Sans:** headings, tables, captions, figures, running header.
- **IBM Plex Serif:** body, 10.5 pt, line spacing 1.35.
- Both fonts are OFL, cover Vietnamese, and are embedded in the .docx so Word shows them without installation.

## Components
- **H1:** orange section number + petrol title, 24 pt, starts a new page, with a thick orange rule above.
- **H2:** 13 pt petrol, number in signal text colour.
- **Tables:** horizontal rules only (no vertical lines), petrol header, sand zebra rows, bold total rows.
- **Captions:** a signal-coloured label ("Table 4") + petrol title above the table; muted source note below.
- **Figures:** same palette. Petrol = the main or better case; orange = bottleneck, shortfall or the documented defect route; stone = baseline.
- **Cover:** a full-bleed petrol band with the title, a thin orange strip, white area for the logo, institution and members. No page border.
- **Abstract:** a "Key findings" panel with a sand tint and a full hairline border (no side bar).
