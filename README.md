# FIIP Decision Support Tool — Project Hub

Interactive architecture documentation for the Flathead Indian Irrigation Project (FIIP) Decision Support Tool (DST), being developed by GEI Consultants. The DST supports daily irrigation operations: hydrologic measurement and canal-demand integration, water balance calculations, evaluation of operational alternatives, the daily operational decision, instructions to ISO field personnel, and historical decision records.

**Status: proposed architecture under development.** Nothing here is a verified, approved or contractually established implementation. Unresolved decisions are listed in [architecture-reference.md](architecture-reference.md#103-unresolved-decisions-do-not-invent-answers).

This repository documents the architecture; it is not the DST application.

## Viewing the portfolio (no tools required)

Open **`index.html`** in any modern browser (double-click it; it works from the local filesystem). Each diagram opens in a new tab as a standalone interactive page. You do not need Archify, Node or Claude Code to view the portfolio, and no internet connection is needed.

Optional: serve it as a static site.

```powershell
python -m http.server 8080
```

Then browse to `http://localhost:8080/`. Any static web server works.

**Sharing:** zip or copy the whole project folder. All links are relative, so it keeps working wherever it is placed. For viewers, only `index.html`, `assets/`, `diagrams/`, `docs/`, `field-notes/` and the docs (`architecture-reference.md`, `README.md`, `validation/validation-report.md`) are needed.

## Diagram index

| # | Diagram | Archify type | Audience |
|---|---|---|---|
| **System Architecture** | | | |
| 01 | System Context | architecture | All stakeholders |
| 02 | Logical Application Architecture | architecture | Software engineers, technical stakeholders |
| 03 | AQUARIUS Functional Architecture (reconstructed) | architecture | Engineers, water measurement stakeholders |
| **Data Integration** | | | |
| 04 | Water Ticketing Integration | sequence | Engineers, BIA integration stakeholders |
| 05 | Water Balance Data Flow | dataflow | Engineers, water resources engineers |
| **Operational Workflows** | | | |
| 06 | Daily Decision Workflow | workflow | FIIP operational staff, stakeholders |
| 07 | Daily Decision Record Lifecycle | lifecycle | Engineers, program management |
| 08 | Historical Data and Provenance | dataflow | Program management, engineers |
| 09 | ISO Instructions and Physical Implementation | workflow | FIIP operations, leadership |
| 16 | Current Daily Workflow (as observed) | workflow | FIIP operational staff, stakeholders |
| **Security and Deployment** | | | |
| 10 | Identity and Access Management | architecture | IT, security, engineers |
| 11 | Organizational Ownership and Hosting | architecture | FIIP, CSKT, BIA, GEI, leadership |
| 12 | Development-to-Production Workflow | workflow | GEI developers, project management, BIA IT |
| 13 | Test and Production Deployment Architecture | architecture | GEI developers, BIA IT |
| 14 | Feature Capability Map | tree | FIIP, CSKT, BIA and DST project stakeholders |
| 15 | Phased Delivery Roadmap | waterfall (Gantt-style) | FIIP, BIA and DST project stakeholders |

Categories: *System Architecture* (boundaries and structure), *Data Integration* (how external data becomes calculation input), *Operational Workflows* (the daily decision, its record, and field implementation), *Security and Deployment* (identity, ownership, hosting, release path).

## Directory structure

```
index.html                  Project hub landing page (generated from the manifest)
diagrams.html               Diagram gallery with filters and search (generated)
docs/decisions.html         Open decisions table: ID, description, proposed responder, diagrams (generated from the manifest)
architecture-reference.md   Authoritative architecture reference
feature-inventory.md        Proposed DST feature inventory: catalog, user stories by role, traceability matrix (diagram 14 is its capability map)
prioritization-worksheet.md Printable worksheet for stakeholders to prioritize the 22 features first heard on the field trip
aquarius-meeting-agenda.md  Agenda and prioritized questions for the Aquatic Informatics (AQUARIUS) meeting
aquarius-meeting-agenda-part-2.md  Separate part two questions (AQ2-nn) for the follow-on Aquatic Informatics meeting
field-notes/                Field-trip notes behind the diagrams: processed-field-notes.md (merged), raw/ (unedited notes and handwritten PDF),
                            images/ + images-index.md (field photos, thumbnails, EXIF GPS where present), reference/ (capacity tables received); listed in the manifest `fieldNotes`
reference/compact-bluebook/ CSKT-Montana Water Compact booklet (original PDF as received, pages.json = per-page extracted text, pages/pNNN.jpg = scans of the table and scanned pages shown in the reader); drives docs/compact-bluebook.html
portfolio-manifest.json     Authoritative diagram inventory and navigation metadata
CLAUDE.md                   Maintenance instructions for Claude Code sessions
.claude/skills/             Project skills for Claude Code: dst-diagram-change, architecture-invariants-audit (with check-structure.mjs),
                            docs-sync-check, field-notes-promote
assets/styles.css           Landing page styles
assets/favicon.png          GEI Consultants favicon (from geiconsultants.com)
assets/thumbnails/          Previews (copied from Archify's own captures)
docs/                       Generated HTML renderings of the Markdown docs and diagram READMEs (themed, with contents list)
scripts/generate-portfolio.mjs   Generates index.html and docs/, syncs thumbnails, verifies links; also side-by-side comparison pages from manifest `comparisons` (docs/compare-daily-workflow.html)
scripts/render-markdown.mjs      Dependency-free Markdown renderer used for docs/
scripts/compact-tables.mjs       Builds the lookup-tables page (docs/compact-tables.html) from reference/compact-bluebook/tables/*.json and structure-checks the data
scripts/compact-reader.mjs       Builds the searchable booklet reader page (docs/compact-bluebook.html)
scripts/extract-compact.mjs      Re-extracts reference/compact-bluebook/pages.json from the PDF (needs poppler's pdftotext); not run by the generator
diagrams/NN-slug/           <stem>.json (editable Archify source), <stem>.html (generated, interactive),
                            <stem>.delivery.json (Archify delivery receipt), README.md (notes)
validation/validation-report.md  Results and known limitations
validation/receipts/NN/     Archify finalize receipts (latest)
validation/captures/NN/     Archify browser captures (latest)
```

The `.json` file is the source of truth for each diagram. The `.html` is generated; do not edit it by hand.

## Authoring and regenerating (requires tooling)

Requirements: Node.js, Google Chrome (used by Archify's browser checks), and the **Archify** skill installed at `~/.claude/skills/archify` (Archify 3.3.4 was used). Editing is normally done through Claude Code with the `archify` skill, following [CLAUDE.md](CLAUDE.md).

Set the Archify path once (PowerShell):

```powershell
$A = "$HOME\.claude\skills\archify\bin\archify.mjs"
```

Validate a diagram definition:

```powershell
node $A validate architecture diagrams/01-system-context/system-context.json --quality showcase
```

Regenerate, check and browser-check one diagram (type is `architecture`, `workflow`, `sequence`, `dataflow`, `lifecycle` or `waterfall`; quality is the profile recorded in `meta.quality_profile` and the manifest):

```powershell
node $A finalize architecture diagrams/01-system-context/system-context.json diagrams/01-system-context/system-context.html --quality showcase --out-dir validation/receipts/01
```

If an evidence directory already holds results for an older version of the artifact, Archify refuses to overwrite it; delete or move aside the old directory, or use a new `--out-dir`.

Capture screenshots (also the source of the thumbnails) and look at them:

```powershell
node $A visual-check diagrams/01-system-context/system-context.html --require-provenance --out-dir validation/captures/01
```

Regenerate the landing page and rendered documentation (copies thumbnails from `validation/captures/`, writes `index.html` and `docs/`, verifies links). Run this after editing any Markdown file or the manifest (decisions are listed on `docs/decisions.html`, with a proposed responder per decision in `decisionOwners`); the `.md` files are the source, `docs/*.html` is generated:

```powershell
node scripts/generate-portfolio.mjs
```

Check only (nothing is written; fails if `index.html` is stale or a link is broken):

```powershell
node scripts/generate-portfolio.mjs --check
```

Find every diagram that mentions a term (labels, explanations, card text) before changing it:

```powershell
node scripts/generate-portfolio.mjs --impact "Shared GIS"
```

Add `--ids` to also match node and edge IDs. Nothing is written.

To add or change a diagram's navigation metadata, edit `portfolio-manifest.json` and regenerate. The architecture reference is the place to record new terminology, requirements and decisions *before* changing diagrams.

## Publishing to GitHub Pages

Live site: https://adamkorynta.github.io/fiip-dst-field-notes-planning/ (repo `adamkorynta/fiip-dst-field-notes-planning`, Pages source = GitHub Actions).

Deployment is automatic: every push to `main` runs `.github/workflows/pages.yml`, which
1. runs `node scripts/generate-portfolio.mjs --check` (fails on broken links or stale generated pages),
2. stages `index.html`, `assets/`, `docs/`, `diagrams/`, `field-notes/`, `reference/`, the root `*.md` files and `validation/validation-report.md` into `_site/` (raw `validation/captures` and `receipts` are not published),
3. deploys `_site/` to Pages.

To redeploy after an update:
```
node scripts/generate-portfolio.mjs          # regenerate index.html and docs/
node scripts/generate-portfolio.mjs --check  # must pass; CI runs the same check
git add -A && git commit -m "<message>" && git push origin main
```
A manual redeploy without a new commit: `gh workflow run pages.yml -R adamkorynta/fiip-dst-field-notes-planning`.

To check the deployment:
```
gh run list -R adamkorynta/fiip-dst-field-notes-planning -L 3   # latest run should be "completed success"
gh run watch -R adamkorynta/fiip-dst-field-notes-planning       # follow a run in progress
gh run view --log-failed -R adamkorynta/fiip-dst-field-notes-planning   # why a run failed
```
Then open the live site and hard-refresh (Pages can cache for a few minutes). A failed `--check` step means regenerate locally and commit the result. If a new top-level file or folder is linked from the landing page, add it to the "Stage site" step in the workflow or it will 404 online. The repo is public, so everything staged (including `field-notes/`) is public.

## Compact booklet reader

The CSKT-Montana Water Compact booklet (the "blue book" FIIP and CSKT use to check MEFs, RDAs and related calculations) is published as a reference, not as architecture. The landing page links to `docs/compact-bluebook.html`, a generated, searchable reader (outline, phrase search with highlighting, per-page link to the original PDF page), and to the PDF itself. The PDF is partly scanned: running text extracts well, table pages can misread numbers, and some pages (most Appendix 3.2 River Diversion Allowance tables, Appendix 14) have no text layer; the reader shows those pages as images (`reference/compact-bluebook/pages/pNNN.jpg`, rendered from the PDF with PyMuPDF at 110 dpi; the OCR text sits in a collapsed block used only for search) and links to the original page. To re-render, regenerate the JPEGs for the table/scanned pages and keep the `pNNN.jpg` naming; the generator picks up whatever files exist. Settings live in `compactBook` in `portfolio-manifest.json` (including the outline's PDF page numbers). The structured tables (Appendix 3.1 MEFs/TIFs/minimum pools, 3.2 RDAs, 3.3 Historic Farm Deliveries, 3.7 wet/normal/dry thresholds and rankings, 13 interim flows) are in `reference/compact-bluebook/tables/*.json` and rendered to `docs/compact-tables.html` (filterable, each table linked to its PDF page). They were transcribed from the page images, cross-checked against the text layer where one exists (all of Appendix 3.2 has none), and are marked `transcribed-unverified`: a person must verify them against the original pages before they become DST configuration, then change `status` to record that. The generator fails if a series is not 12 numbers or an RDA area's incremental-inflow figure is below its administered figure. To refresh the text from a new PDF: replace the PDF, run `node scripts/extract-compact.mjs`, re-check the outline pages, then regenerate.

## Validation

All 16 diagrams pass Archify's `validate`, `deliver`, strict `check` and real-browser `browser-check` gates, and automated visual-check captures. 7 diagrams (01, 07, 09, 11, 14, 15, 16) also pass the stricter **showcase** profile; the other 9 are dense and are delivered at the **standard** profile. See [validation/validation-report.md](validation/validation-report.md).

## Field notes

The landing page is a project hub organized into areas (diagrams on their own page, `diagrams.html`; requirements and decisions, stakeholder engagement, field-trip notes, reference material, about) defined by `areas` in `portfolio-manifest.json`; each `docs` entry chooses its area with `area`.

The notes from the 2026-12-01 to 2026-12-03 field trip are linked from the landing page ("Field-trip notes"). They record what was heard and seen and are **not** confirmed requirements. To add or change an entry, edit `fieldNotes` in `portfolio-manifest.json` (Markdown entries are rendered to `docs/`; other files such as PDFs and images link directly), then regenerate. Raw files stay unedited; correct the processed notes instead.

## Known limitations

- Proposed architecture; unresolved decisions (D-01 … D-25) are not answered by these diagrams.
- Diagram 03 is a reconstruction of AQUARIUS functional architecture from public product descriptions, not verified proprietary architecture.
- Nine diagrams do not pass the showcase profile (dense canvases scaled to the desktop reading budget, or route/label spacing diagnostics); they remain legible when zoomed with the viewer controls.
- Diagrams open in new tabs; the generated Archify pages have no built-in link back to the landing page.
- Only some captures were reviewed by a person (see the validation report); the rest have automated checks only.
