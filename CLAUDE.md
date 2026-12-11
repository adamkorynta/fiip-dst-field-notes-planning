# CLAUDE.md — FIIP DST Project Hub

## Project Purpose
This repository holds the **proposed** FIIP Decision Support Tool (DST) architecture documentation and interactive diagram portfolio, developed by GEI Consultants. It is an **architecture documentation project, not the DST application repository**. Everything here is proposed architecture under development.

## Required Diagramming Tool
- **Always use the installed `archify` skill** (`~/.claude/skills/archify`) to create, modify, validate or regenerate diagrams.
- Read the skill's current `SKILL.md` and the relevant schema (`schemas/<type>.schema.json`) and example before changing a diagram.
- Native Archify **JSON is the source of truth**. Use Archify's native `finalize` / `validate` / `deliver` / `check` / `browser-check` / `visual-check` workflow.
- Choose the native type: `architecture`, `dataflow`, `workflow`, `sequence`, `lifecycle` (others only if the installed skill supports them and the subject needs them).
- Use native semantic nodes, relationships, boundaries, icons and interactive features (Route/Lens, trace animation, Passport explanations). Keep `meta.visual_preset: "blueprint"`. Prefer `quality_profile: "showcase"`; `standard` is used for dense diagrams that fail showcase composition checks (see `validation/validation-report.md`).
- **Do not** substitute Mermaid, PlantUML, hand-authored SVG or custom renderers. **Do not** modify Archify's renderer. **Do not** hand-edit generated `.html` when the change can be made in the JSON.
- Preserve native interactivity. Never claim visual inspection was done unless you looked at the rendered output.

## Sources of Truth
| File | Role |
|---|---|
| `CLAUDE.md` | Agent instructions and maintenance conventions (this file) |
| `architecture-reference.md` | Terminology, relationships, responsibilities, established requirements (`C-`), proposed approaches (`P-`), unresolved decisions (`D-`) |
| `portfolio-manifest.json` | Authoritative diagram inventory and navigation metadata (including the `fieldNotes` landing-page section) |
| `feature-inventory.md` | Proposed feature inventory (IDs `F-nn`, `US-nn`, `CA-n` defined only here): catalog, user stories, traceability matrix. A proposal, **not** requirements; diagram 14 is its capability map and must be kept in step. `prioritization-worksheet.md` is the stakeholder worksheet for its notes-only features; stakeholder answers go into the inventory's phase column |
| `field-notes/` | Field-trip notes (2026-12-01 to 03). `processed-field-notes.md` is the editable merge; `raw/` is verbatim source and is never edited; `images-index.md` holds EXIF GPS per image. Observations, **not** requirements: promote to `architecture-reference.md` before using in a diagram |
| `diagrams/NN-slug/*.json` | Authoritative diagram definitions (Archify native) |
| `diagrams/NN-slug/*.html` (+ `*.delivery.json`) | Generated artifacts; never the editable source |
| `docs/decisions.html` (open decisions table) | **Generated** from manifest `decisions`, `decisionOwners` and each diagram's `unresolvedDecisions`; every decision needs a proposed responder in `decisionOwners` (the generator fails otherwise) |
| `index.html`, `diagrams.html`, `docs/**/*.html` (including `docs/compact-bluebook.html`) | **Generated** by `scripts/generate-portfolio.mjs` (landing page from the manifest; themed HTML renderings of every Markdown doc and diagram README); do not hand-edit. Edit the `.md` and regenerate |
| `reference/compact-bluebook/` | CSKT-Montana Water Compact booklet: original PDF as received (public repo, published) and `pages.json` (per-page text from `scripts/extract-compact.mjs`). Source for generated `docs/compact-bluebook.html` (`scripts/compact-reader.mjs`, settings in manifest `compactBook`). Reference material, **not** DST requirements; scanned tables are unreliable as text, so cite the original page. `pages/pNNN.jpg` are scans of table/scanned pages shown in the reader (a page without a file falls back to text). Never hand-edit `pages.json` text. `tables/*.json` are hand-transcribed structured tables (status `transcribed-unverified` until a person checks them against the original pages) rendered to `docs/compact-tables.html` by `scripts/compact-tables.mjs`; they are candidate DST configuration data, **not** requirements, and must not be treated as verified |
| `README.md` | Human-facing documentation |
| `validation/validation-report.md` | Validation results and known limitations |

On conflict, resolve against `architecture-reference.md` and confirmed stakeholder requirements — never guess.

## Architectural Invariants
Keep these consistent in every applicable diagram (details and IDs in `architecture-reference.md`):
- Aquatic Informatics develops and hosts AQUARIUS Cloud; CSKT contracts for it and manages measurement data and QA/QC (CSKT Water Measurement Team).
- The DST integrates with the AQUARIUS **Publish API, not WebPortal**. No native webhooks; optional modules not assumed. AQUARIUS internals are a reconstructed functional view.
- BIA develops and hosts Water Ticketing (ArcGIS + Python). A **proposed** demand-updated notification triggers subsequent demand **retrieval**; the queue is not the demand repository.
- Shared GIS is independently consumed by Water Ticketing and the DST; GIS ownership/hosting TBD.
- Weather is informational and **excluded from water balance**.
- Manual measurements and overrides stay separate from synchronized data; synchronization never overwrites active overrides.
- MEFs, RDAs, TIFs and regional water year classifications are administered in the DST; RDAs depend on water year classification.
- Water balance consumes locally resolved inputs and never queries external systems. Tabular, GIS and schematic views share operational state.
- Operational decisions need human review and **authorized finalization**; technical administration does not grant it.
- Finalized decisions preserve supporting data; later annotations and actual actions never overwrite the original snapshot.
- PDF instructions originate from finalized decisions. ISOs implement changes manually; the DST never controls gates, SCADA or infrastructure.
- Microsoft Entra ID / SSO is a **candidate**, not confirmed. Authorization is DST-specific; backend-enforced; RBAC is proposed. Interactive auth is separate from service credentials.
- GEI develops the DST and **proposes** hosting test servers. FIIP is the intended owner. **BIA production hosting is proposed and not approved.** Test and production are separate; production is independent of GEI test infrastructure; release artifacts are promoted.

## Visual and Naming Conventions
- Directories `diagrams/NN-slug/` numbered 01–16 (stable); files `<stem>.json` / `<stem>.html`; manifest `id` = slug.
- Reuse canonical labels and node IDs from `architecture-reference.md` §9 (diagram 02 IDs are the canonical set). Add new IDs there first.
- Archify blueprint preset and native semantic colors only. One boundary per organization/environment, labelled with the organization and any `PROPOSED` / `not approved` status.
- Solid = established/primary; dashed = proposed, asynchronous or informational. Arrows follow data/responsibility direction (diagram 13 uses initiating-connection direction, labelled).
- **Every diagram carries the same first two `cards`: `Scope` (cyan) then `Open items` (amber).** Open items cite `D-` IDs from `architecture-reference.md` §10.3 and must match the manifest `unresolvedDecisions` for that diagram. Other cards follow them; do not use other titles (`TBD`, `Unconfirmed`, ...) for open items.
- Mark proposed/TBD items in label, sublabel, tag or explanation. Do not silently promote proposed to established.

## Project Skills (`.claude/skills/`)
Procedures live in these skills; invoke them instead of re-deriving the steps. `archify` stays the only diagramming tool.
- `dst-diagram-change`: any change that touches a diagram, requirement, term, node ID or decision (reference first, impact analysis, finalize, capture, manifest, report; includes the decision lifecycle).
- `architecture-invariants-audit`: runs `check-structure.mjs` (card order, `D-` IDs vs manifest, profile, files) then the semantic invariants review. Run after any diagram, reference or manifest change.
- `docs-sync-check`: before ending a turn that changed files; maps the diff to docs and runs `generate-portfolio.mjs --check`.
- `field-notes-promote`: gates a field note into `architecture-reference.md` as `C-`, `P-` or `D-` before any diagram uses it.

## Diagram Maintenance Workflow
1. Review `architecture-reference.md` and the relevant diagrams.
2. Read the Archify skill and schema.
3. Edit the native JSON.
4. Finalize (validates, delivers, checks, browser-checks):
   `node ~/.claude/skills/archify/bin/archify.mjs finalize <type> <json> <html> --quality <showcase|standard> --out-dir validation/receipts/NN` (use a fresh `--out-dir` if evidence for an older artifact already exists there; delete or move aside the old one).
5. Capture and **look at** the render: `archify visual-check <html> --require-provenance --out-dir validation/captures/NN` (same fresh-directory rule).
6. Update `portfolio-manifest.json` (paths, validation status, unresolved decisions).
7. `node scripts/generate-portfolio.mjs` (syncs thumbnails from captures, rewrites `index.html`, verifies links).
8. Update `validation/validation-report.md`; check related diagrams and docs.

Schema validation alone does not establish presentation quality.

## Handling Architecture Changes / Adding Diagrams
- New requirement or decision: update `architecture-reference.md` **first**, find affected diagrams with `node scripts/generate-portfolio.mjs --impact "<term>"` (add `--ids` for node IDs; try each label variant) plus the manifest decision lists, update **all** of them, re-finalize, then update manifest, landing page, report.
- New diagram: pick the native type, reuse IDs/terminology, create `diagrams/NN-slug/`, add a manifest entry (and section if needed), regenerate `index.html`, update README and report.
- Do not invent technical, organizational, contractual or infrastructure details. Do not introduce frameworks, databases, brokers, identity providers or deployment technologies as decisions.

## Landing Page
Structure: the landing page (`index.html`, titled "Project Hub", brand `manifest.brand`) is a hero with a tile per area, then the areas defined by manifest `areas` (id, short nav label, title, blurb). The `diagrams` area is its own generated page, `diagrams.html` (filterable cards grouped by manifest `sections`, plus links to the side-by-side pages from manifest `comparisons`); the hub only links to it. A `comparisons` entry generates a page (two diagrams in iframes plus a step mapping), e.g. `docs/compare-daily-workflow.html` for diagrams 16 and 06; keep its `mapping` in step when either diagram changes. The sections on the hub are `requirements`, `engagement`, `field-notes` (first group shown, the rest in collapsible `<details>`), `reference`, `project`, in that order. Each `docs` entry in the manifest sets `area` (`requirements`, `engagement` or `project`) to choose where it appears; add new areas to `areas` and the generator. Framework-free, relative links, no CDN, works from `file://`. `index.html` and `docs/` are generated; fix problems in the script, `scripts/render-markdown.mjs` (minimal Markdown renderer; extend it if a doc needs unsupported syntax), `assets/styles.css` or the manifest. Landing-page doc links point at the rendered `docs/*.html`, not the raw `.md`. Do not modify generated Archify HTML to add back-links; diagrams open in new tabs. `node scripts/generate-portfolio.mjs --check` verifies links and that `index.html` and every `docs/` page are current.

## Deployment (GitHub Pages)
Pushing to `main` deploys via `.github/workflows/pages.yml` (runs `generate-portfolio.mjs --check`, stages the site into `_site/`, publishes; raw `validation/captures`/`receipts` are excluded). After any push that changes site content, verify: `gh run list -R adamkorynta/fiip-dst-field-notes-planning -L 1` shows `success` (use `gh run watch` / `gh run view --log-failed` otherwise). New linked top-level files or folders must be added to the workflow's "Stage site" step. Full procedure in `README.md` ("Publishing to GitHub Pages"). The repo is public.

## Keeping Docs and These Instructions Current (self-updating)
Treat documentation as part of every change, not a follow-up. Before ending any turn that changed the repository, walk this table and update whatever the change touched:

| If you changed… | Also update |
|---|---|
| A diagram's JSON | That diagram's `diagrams/NN-slug/README.md` (what it shows, status, reference IDs, open decisions); manifest entry; `validation/validation-report.md`; re-finalize and re-capture |
| A decision (add, resolve, re-scope) | Manifest `decisions`, `decisionOwners` and affected diagrams' `unresolvedDecisions` (feeds `docs/decisions.html`), plus `architecture-reference.md` §10.3 |
| A requirement, term, node ID or decision | `architecture-reference.md` first, then every diagram found by `--impact`, each affected diagram README, the manifest `decisions` / `unresolvedDecisions` |
| Added, removed or renumbered a diagram | Its directory README, manifest, `README.md` index and directory table, `architecture-reference.md` §11 diagram index, this file's numbering range (01–16), validation report |
| `scripts/`, `assets/`, `.github/workflows/` or a workflow/command | `README.md` (authoring commands, Pages publishing) and this file's workflow/landing-page/deployment sections |
| A convention, invariant, tool or process rule (including one the user states in chat) | This file, in the matching section, in the same turn |

Rules:
- When the user gives a new standing instruction or correction, or you find this file is wrong or stale, edit `CLAUDE.md` immediately and say so in the summary. Do not wait to be asked.
- Every `diagrams/NN-slug/` has a `README.md`; `generate-portfolio.mjs` fails if one is missing. A new diagram is not done until its README exists.
- Record only what is true now. Remove statements that are no longer accurate rather than appending contradictions. Dates are absolute.
- Do not copy reference content into this file; link to `architecture-reference.md`. Keep this file short.
- Before finishing, run `node scripts/generate-portfolio.mjs --check` and state which docs were updated and which were checked and found unchanged.

## Definition of Done
Native validation passes (or remaining issues are documented) · rendered output inspected · relationships accurate · cross-diagram checks pass · manifest current · landing page links resolve · all READMEs, the architecture reference, this file and the validation report updated per the table above. Do not claim a check passed unless it was run.

## Scope
Do not implement the DST application here. Keep this file short; link to `architecture-reference.md` rather than duplicating it.
