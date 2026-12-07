---
name: field-notes-promote
description: Use when an observation from the FIIP field-trip notes (field-notes/processed-field-notes.md) or a stakeholder answer should become part of the architecture, or when the user says to promote, adopt or act on a field note. Gates notes into architecture-reference.md as a C-, P- or D- entry before any diagram changes.
---

# Field notes promote

Field notes are **observations, not requirements**. Nothing reaches a diagram until it is promoted into `architecture-reference.md`.

## Rules

- `field-notes/raw/` is verbatim source. **Never edit it.** Corrections and merges go in `field-notes/processed-field-notes.md`.
- Source tags: A (Adam), B (Bryan, machine-converted handwriting, heavily garbled), C (Caleb), D (chat outcomes). Prefer items corroborated by more than one tag. Use a B-only number or unit only after checking the handwritten PDF; otherwise keep it marked *(unit unclear)* or leave it out.
- Photos: use `field-notes/images-index.md` (EXIF GPS per image); do not guess locations.

## Steps

1. **Quote the source item** and its tags. Decide the status, asking the user if it is ambiguous:
   - **`C-` established**: confirmed by a stakeholder, or a documented fact. Needs a confirming source, not only a note-taker's inference.
   - **`P-` proposed**: a sensible approach that follows from the notes but is not agreed.
   - **`D-` unresolved**: a question, conflict or missing detail. Default to this when unsure. Do not invent the answer.
2. Add the entry to `architecture-reference.md` (§10.1, §10.2 or §10.3), plus any new term or node ID in §9. Reuse existing wording and terminology.
3. For a new or changed `D-`: set manifest `decisions` and `decisionOwners` (a proposed responder is required). See `.claude/skills/dst-diagram-change/reference.md`.
4. Mark the note in `processed-field-notes.md` as promoted, with the new ID, so the link between observation and reference is traceable. Update the "not in the reference" flag if the note had one.
5. If a feature is involved, update `feature-inventory.md` (`F-nn`, `US-nn`, `CA-n` are defined only there; stakeholder priorities go in its phase column) and `prioritization-worksheet.md` status. Diagram 14 must stay in step.
6. List affected diagrams with `node scripts/generate-portfolio.mjs --impact "<term>"` and hand off to the `dst-diagram-change` skill for the diagram edits, then `docs-sync-check`.

## Report

State what was promoted and as which ID, what was left as an observation and why, and which diagrams and docs now need or received changes.
