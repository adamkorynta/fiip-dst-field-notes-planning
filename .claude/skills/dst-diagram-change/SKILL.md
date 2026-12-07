---
name: dst-diagram-change
description: Use when changing the FIIP DST architecture portfolio in a way that touches diagrams: a new or changed requirement, term, node ID, decision, relationship or label; editing, adding, removing or regenerating any diagrams/NN-slug diagram. Runs the full reference-first, impact-analysis, Archify finalize, visual-check, manifest, regenerate and report loop.
---

# DST diagram change

Follow this in order. `CLAUDE.md` holds the rules and invariants; this skill is the procedure. Archify JSON is the only editable source. Never hand-edit generated `.html`, never substitute Mermaid or custom SVG, never modify Archify's renderer.

## 1. Reference first

If the change introduces or alters a requirement, term, node ID or decision, edit `architecture-reference.md` **before** any diagram:

- Requirement `C-nn` (§10.1), proposed approach `P-nn` (§10.2), unresolved decision `D-nn` (§10.3), canonical label or node ID (§9).
- Do not invent technical, organizational, contractual or infrastructure details. Do not promote proposed to established. When unsure, add a `D-` entry instead of guessing.
- For a decision change also follow the `decision-lifecycle` steps in [reference.md](reference.md).

## 2. Find every affected diagram

```powershell
node scripts/generate-portfolio.mjs --impact "<term>"          # text fields
node scripts/generate-portfolio.mjs --impact "<node-id>" --ids  # node and edge IDs
```

Try each label variant (see §9 "Notes / variants"). Also check manifest `decisions` and each diagram's `unresolvedDecisions`. Update **all** affected diagrams, not only the one you started from.

## 3. Edit the JSON

- Read `~/.claude/skills/archify/SKILL.md`, `schemas/<type>.schema.json` and the closest example before editing. Do not rely on memory of the schema.
- Keep `meta.visual_preset: "blueprint"`. Prefer `quality_profile: "showcase"`; use `standard` only if showcase composition checks fail, and record that in the validation report.
- Cards: first `Scope` (cyan), second `Open items` (amber). Open items cite `D-` IDs and must equal the manifest `unresolvedDecisions` for that diagram.
- Solid = established or primary; dashed = proposed, asynchronous or informational. Mark proposed or TBD items in label, sublabel, tag or explanation.
- Reuse canonical labels and node IDs (diagram 02 IDs are the canonical set). New IDs go into `architecture-reference.md` §9 first.

## 4. Finalize and look at the render

Use a fresh `--out-dir` each time evidence already exists (move or delete the old one first):

```powershell
node ~/.claude/skills/archify/bin/archify.mjs finalize <type> diagrams/NN-slug/<stem>.json diagrams/NN-slug/<stem>.html --quality <showcase|standard> --out-dir validation/receipts/NN
node ~/.claude/skills/archify/bin/archify.mjs visual-check diagrams/NN-slug/<stem>.html --require-provenance --out-dir validation/captures/NN
```

Open the captures and **look at them**. Schema validation alone does not establish presentation quality. Never claim visual inspection happened unless you looked at the rendered output; say which parts (for example cards below the fold) you did not see.

## 5. Update manifest, regenerate, document

1. `portfolio-manifest.json`: paths, `validation` block (declared profile must match the JSON), `unresolvedDecisions`, `decisions`, `decisionOwners`.
2. `node scripts/generate-portfolio.mjs` (syncs thumbnails, rewrites `index.html` and `docs/`).
3. The diagram's `README.md`: what it shows, status, reference IDs, open decisions.
4. `validation/validation-report.md`: results, any `standard` fallback, anything not inspected.
5. Run the `architecture-invariants-audit` skill, then the `docs-sync-check` skill, before ending the turn.

## New, removed or renumbered diagram

Pick the native Archify type, create `diagrams/NN-slug/` (stable numbering 01 to 15, manifest `id` = slug), add the manifest entry and section, and write its `README.md` (the generator fails without it). Also update `README.md` index and directory table, `architecture-reference.md` §11 and `CLAUDE.md`'s numbering range.

## Done means

Native validation passes (or issues are documented), rendered output inspected, relationships accurate, cross-diagram checks pass, manifest current, `node scripts/generate-portfolio.mjs --check` passes. Do not claim a check passed unless you ran it.
