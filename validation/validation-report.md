# Validation Report — FIIP DST Project Hub

Date: 2026-12-04 · Archify 3.3.4 (`~/.claude/skills/archify`) · Chrome (Archify's browser checks) · Node v26.

This report states only what was actually run. "Reviewed" means the authoring agent looked at the rendered capture image; it is not a review by a project stakeholder.

## 1. Summary

| Result | Count |
|---|---|
| Native Archify JSON source + rendered HTML | 16 / 16 |
| `finalize` (validate → deliver → strict check → real-browser check) passes at the declared profile | 16 / 16 |
| Strict `check --require-provenance` on the final HTML (13 re-run after last edits; 14 checked at delivery) | 16 / 16 pass, provenance `current` (01, 02, 05, 11, 12, 13, 14 and 15 re-run on 2026-12-07; 16 on 2026-12-11; the rest earlier) |
| Automated `visual-check` captures (1440×900 and 2048×1320, light and dark) | 16 / 16 pass |
| Also pass the stricter **showcase** profile | 6 / 16 (01, 07, 09, 11, 14, 16) |
| Captures reviewed by the agent | 6 / 16 (02, 04, 08, 11, 13, 16) |

## 2. Diagram-by-diagram results

Profile = `meta.quality_profile` in the JSON. All use `visual_preset: blueprint`. "Showcase" = result of validating the same JSON at `--quality showcase`.

| # | Archify type | Profile | finalize gates | Showcase | Showcase finding (limitation) |
|---|---|---|---|---|---|
| 01 System Context | architecture | showcase | pass | pass | — |
| 02 Logical Application Architecture | architecture | standard | pass | fail | `composition/desktop-readability`: 1620px canvas projects 8.1px text to 4.6px at the 1440px desktop budget |
| 03 AQUARIUS Functional Architecture | architecture | standard | pass | fail | `composition/desktop-readability`: 1680px canvas, 8.8px → 4.9px |
| 04 Water Ticketing Integration | sequence | standard | pass | fail | `composition/desktop-readability`: 7px edge text below the desktop budget |
| 05 Water Balance Data Flow | dataflow | standard | pass | fail | 17 `composition/label-route-clearance` (numbered labels share route segments) |
| 06 Daily Decision Workflow | workflow | standard | pass | fail | 3: two `proper-crossing`, one `arrowhead-collision` |
| 07 Daily Decision Record Lifecycle | lifecycle | showcase | pass | pass | Advisory: 3 long self-loop detours (`inspect-route-readability`); loops are `revise`, `more`, `append` |
| 08 Historical Data and Provenance | dataflow | standard | pass | fail | 47 `ambiguous-corridor` / `label-route-clearance` (28-node, 5-column flow) |
| 09 ISO Instructions and Physical Implementation | workflow | showcase | pass | pass | — |
| 10 Identity and Access Management | architecture | standard | pass | fail | `composition/desktop-readability` (wide canvas) |
| 11 Organizational Ownership and Hosting | architecture | showcase | pass | pass | Advisory: 6 resolved crossovers and 4 detours flagged for perceptual review; the capture is busy (see §4) |
| 12 Development-to-Production Workflow | workflow | standard | pass | fail | `composition/proper-crossing`: two return edges into Development cross |
| 13 Test and Production Deployment Architecture | architecture | standard | pass | fail | `composition/desktop-readability`: 1740px canvas, 7.8px → 4.2px |
| 14 Feature Capability Map (added 2026-12-06) | tree | showcase | pass | pass | — (a tall single-column layout of 74 nodes; only its top was inspected) |
| 15 Phased Delivery Roadmap (added 2026-12-07; redone as Gantt 2026-12-07) | waterfall | standard | pass | pass | — |
| 16 Current Daily Workflow (as observed; added 2026-12-11) | workflow | showcase | pass | pass | — (first run failed on one crossing and a return edge crossing the order loop; fixed by reordering lanes and replacing the long return edge with AQUARIUS to Reconcile) |

The standard-profile diagrams are deliberately dense (up to 36 nodes) and were not re-laid-out to satisfy the showcase width budget; doing so would have meant dropping content or restructuring them. They remain readable through the viewer's zoom and Route/Lens controls.

Receipts: `validation/receipts/NN/<stem>.finalize-summary.json`. Captures: `validation/captures/NN/`.

## 3. Corrections made during finalization

- **Directory numbering.** Four directories were all numbered `09`; renumbered 09–13 per the planned inventory, and shortened other directory names to the planned scheme. Sources and `meta.output` paths were made relative to their own directory.
- **04 Water Ticketing sequence.** Failed the browser gate (page overflowed vertically at every viewport). Compressed message spacing to the 28px minimum, set the canvas to 1500×800, and removed one clipped message note ("ArcGIS/Python processing"; the same information is in the participant sublabel). All 8 other messages' notes kept. Now passes all four gates.
- **10 IAM.** Offset the "allow or deny" label (`labelDx`) so it no longer sits on the opposite connection's route.
- **11 and 12.** Added `visual_preset: blueprint`; they previously rendered in the Classic preset, unlike the other 11 diagrams.
- **Label consistency.** The shared GIS source was labelled "Shared GIS" (02, 05), "GIS Source" (10) and "Shared GIS Source" (13); all are now "Shared GIS Data" (as in 01, 11). 13's "Org Identity Provider" is now "Identity Provider" (as in 01, 02). 11's "Measurement Team" is now "Water Measurement Team" (CSKT boundary and tag) with a widened box.
- **01 node types (2026-12-04).** Daily Decision Mgmt, PDF Instructions and Administration are user-facing views but were typed `backend`; now `frontend` (sublabels "review + finalize view", "export view", "configuration view"). Re-finalized (showcase, all four gates pass) and re-captured; the 1440×900 dark capture was inspected and shows the three nodes in frontend blue.
- **01 identity provider (2026-12-04).** Sign-in was drawn only to Administration. Edge relabelled "sign-in, all DST views (TBD)" and drawn to Tabular + GIS Views and Administration; the Identity Provider node moved above the DST boundary and gained an explanation (applies to every view; D-02 open: same provider as AQUARIUS / Water Ticketing?). Open-items card updated. A first attempt with four separate edges tangled the layout and was rejected. Re-finalized and re-captured (1440×900 dark inspected). D-02 wording extended in the architecture reference and manifest.
- **Scope / Open items cards (2026-12-04).** Only 01 and 11 had both cards; 02, 03 and 05 had no cards and the rest used ad-hoc titles (`TBD`, `Unconfirmed`, `Unresolved considerations`). All 13 now start with `Scope` (cyan) and `Open items` (amber, `D-` IDs); superseded cards were merged into them and other cards kept. Manifest `unresolvedDecisions` for 12 and 13 extended to match. All 13 re-finalized (all four gates pass at the declared profile) and re-captured (automated `visual-check` pass); the 2048x1320 light captures of 02 and 13 were inspected and show both cards under the canvas (the capture fold crops most card text; the other 11 were not inspected).
- **Open decisions page (2026-12-04).** New generated `docs/decisions.html` (linked from the landing page hero and Documentation list) tabulates all 25 D- decisions with description, proposed responder and the diagrams that cite each. `decisionOwners` was added to the manifest; the responders are inferred from C-13 organizational responsibilities, not confirmed. `generate-portfolio.mjs` fails if a decision lacks a responder or a diagram cites an unknown D-ID. Page structure checked from the generated HTML; its styled rendering was not viewed (the browser preview loaded it without the stylesheet).
- **Phased delivery (2026-12-07).** New diagram 15 (workflow: phases as columns; development, production-ready target and maintenance as rows) first failed validation because a node label was wider than its node ("Little Bitterroot production ready"); shortened the label and widened the node. Its default legend labels were replaced with specific ones. Region names are Mission South (Phase 2) and Mission North (Phase 3), as the project team stated. Scope and Open items cards updated in 01, 02, 05, 11, 12, 13 and 14, and the manifest `unresolvedDecisions` for 02, 05, 11, 12 and 14. D-30 re-scoped; D-31 and D-32 added. All eight were re-finalized (all four gates pass at the declared profile) and re-captured (automated visual-check pass). Looked at: 15 at 1440x900 dark and 2048x1320 light (nodes, edges and legend legible; the Mission South development-to-target edge takes a detour around the Mission North column). Not looked at: the changed cards in 01, 02, 05, 11, 12, 13 and 14, which sit below the capture fold. Unchanged and not re-run: 03, 04, 06, 07, 08, 09, 10 (not region-specific).
- All affected diagrams were re-finalized after these edits.

## 4. Rendered output inspection

Reviewed by the agent from captures: 01 (1440×900 dark, after the 2026-12-04 node-type change), 02, 04, 08, 11, 13 (2048×1320 light). Findings:
- 02, 08, 13: dense but readable; no overlapping nodes or truncated labels seen at 2048px.
- 04: one note clipped under a message label (fixed, §3); a large empty band below the header remains.
- 11: all labels legible, but many long routes cross the centre of the canvas; it is the least easy to read diagram. Reducing it would need a re-layout round that was not performed.

- 03 (2026-12-04): re-finalized and re-captured after the `qa_class` "Quality + Approval" node was updated to reference the 3-step QA/QC process (C-16); finalize gates pass and the new sublabel "3-step QA/QC review" was inspected in the 2048x1320 light capture. Known `standard`-profile limitation unchanged.
- 03 (2026-12-04, second pass): `fieldmeas` sublabel changed to "monthly review input" and the `fieldmeas`, `intake_field` and `qa_review` explanations updated for the monthly review / logger backfill / no manual entry for non-telemetry locations context (C-17); re-finalized and re-captured.
- 03 (2026-12-04, fourth pass): `fieldmeas` sublabel is now "QA/QC input" and its edge goes to `qa_review` ("QA/QC input") instead of `intake_field`; `intake_field` remains as a documented capability with no CSKT source; re-finalized and re-captured, render inspected. The new edge shares a short stretch with the Automated Screening → Hydrologist Review edge.
- 03 (2026-12-04, third pass): the "corrections" edge now runs from `qa_class` (Quality + Approval) to `managed`, labelled "approved corrections", instead of from `qa_review`; re-finalized and re-captured, render inspected (dark 1440x900).

Not reviewed by the agent (automated gates only): 03, 05, 06, 07, 09, 10, 12. Automated visual-check evidence covers containment, text readability floor, viewer chrome, theme states and capture success; it does not judge semantic clarity.

## 5. Cross-diagram consistency checks

Method: extracted all labels, sublabels, explanations and relationship endpoints from the 13 JSON files; searched for invariant-sensitive terms (webhook, WebPortal, SCADA/gate control, email, Entra/SSO/tenant, overwrite, weather, approved, contract, licence/module); listed all edges touching weather, mass balance, PDF/instruction and gate/headworks nodes; compared labels for each shared entity across diagrams.

| Invariant | Result |
|---|---|
| DST uses AQUARIUS Publish API, not WebPortal; no webhooks; optional modules not assumed; AQUARIUS internals reconstructed | Consistent (02, 03, 10, 13). WebPortal appears only as "not integrated" |
| CSKT contracts for AQUARIUS; Aquatic Informatics develops/hosts; CSKT team does QA/QC | Consistent (01, 03, 11) |
| BIA develops/hosts Water Ticketing (ArcGIS + Python); demand notification (proposed) → retrieval; queue not authoritative | Consistent (02, 04, 11, 13) |
| Shared GIS independently consumed; ownership TBD | Consistent (01, 02, 11, 13) |
| Weather informational, excluded from water balance | No edge from weather to Water Balance Calculator/resolvers in any diagram (05 states this explicitly) |
| Overrides separate from synchronized data, never overwritten | Consistent (02, 04, 05, 08) |
| PDF instructions from finalized decisions | 01 (edge "finalized"), 06, 07, 08, 09 |
| ISOs implement manually; no direct control of gates/SCADA | 01, 06, 09 state it; no DST→gate edge exists |
| Email delivery not confirmed | 09 |
| Entra ID / SSO candidate only; no shared tenant | 01, 02, 10, 13 |
| BIA production hosting not approved; test hosting proposed; separation of environments | 01, 11, 12, 13 |

Not found as contradictions. Items that are variance, not contradiction:
- **Arrow direction convention.** 02/03/05 draw arrows in data direction (Publish API → AQUARIUS Sync); 13 draws arrows in initiating-connection direction (Integration Workers → Publish API, labelled "authorized"). Documented in `architecture-reference.md` §12; not changed.
- **Short names.** 01 uses "CSKT Water Meas. Team" (width); 05, 09 use "AQUARIUS"; 04, 13 use "BIA Water Ticketing".
- **Diagram 10 context claim.** Its identity-provider explanation says stakeholders use Microsoft Teams and that AQUARIUS WebPortal appears to support Microsoft SSO. That statement predates this review and is not in the architecture reference; it is stated as unconfirmed but should be confirmed with stakeholders or removed.

Not systematically checked: the full wording of every explanation text against `architecture-reference.md` (term search plus edge listing only); the twelve P-01 permission groups' names across 02 and 10.

## 6. Landing page and link verification

Run: `node scripts/generate-portfolio.mjs --check`.
- All 13 source JSON, 13 HTML, 13 thumbnail and 13 receipt paths exist; all documentation links exist; every `href`/`src` in `index.html` is relative and resolves to an existing file; `index.html` is byte-identical to what the manifest generates.
- Rendered with headless Chrome from `file://` at 1280px (light and dark) and 390px-window: layout, cards, thumbnails, badges, filters present; no horizontal overflow measured at 324px in the Browser pane.
- Search and category filter: present; **not exercised interactively** beyond confirming the DOM (13 cards).
- Relocation: the project was copied to a different directory and `--check` passed there, confirming all links are relative and portable.
- Markdown docs and the 13 diagram READMEs are rendered to themed pages under `docs/` (17 pages); the landing page links to these. `--check` verifies they are current and that their links, including rewritten `.md` cross-links and heading anchors, resolve. Looked at: the rendered validation report at 1300px (tables, code, contents list); other pages not visually reviewed.
- Each of the 13 diagram directories has a `README.md`; `--check` now fails if one is missing. `--impact "<term>"` was tested ("Shared GIS": 9 matches in 6 diagrams; a nonsense term: 0).
- External dependencies: `index.html` and `assets/styles.css` reference no external resources. The generated Archify pages contain only two outbound hyperlinks (to the Archify GitHub repository, in the viewer footer); they load no external scripts, styles or fonts (grep of `src`/`href`/`url()`/`@import`), so offline viewing is unaffected. Offline rendering was not tested by disconnecting the network.

- Field notes (added 2026-12-06): the manifest `fieldNotes` section adds a landing-page "Field-trip notes" section (processed notes, raw notes, image index and image, reference PDFs). `--check` passed (22 doc pages). The section was loaded in the Browser pane only at a very small size; its layout was not visually reviewed. Thumbnail and links not clicked through by hand.

- Feature inventory and diagram 14 (added 2026-12-06): `feature-inventory.md` is generated from one data set (63 features, 33 user stories, 10 areas) and rendered to `docs/feature-inventory.html`; diagram 14 was finalized at showcase and its README written. The landing page now lists 14 diagrams. The inventory's phase and evidence labels are the author's reading of the diagrams and notes and have not been reviewed by the team.

- Notes-only features promoted (2026-12-06): proposed approaches P-08 to P-13 and decisions D-26, D-27 were added to the reference and manifest; diagrams 02, 04, 05 and 06 gained explanation or message-note text only (no node or layout change) and were re-finalized at standard with fresh receipts and captures; diagram 14 was regenerated and re-finalized at showcase. Only the 02 capture was looked at (2048×1320 light); 04, 05, 06 and 14 have automated checks only. `prioritization-worksheet.md` was added for the 22 originally notes-only features; no stakeholder has completed it.

- Source C promotion (2026-12-07): proposed approaches P-14 to P-17 and decisions D-28 to D-30 were added to the reference and manifest; diagrams 02 and 05 gained explanation text and Open items only (no node or layout change) and were re-finalized at standard (validate, deliver, check and browser-check pass; fresh receipts in `validation/receipts/02` and `05`, captures in `validation/captures/02` and `05`). The 2048×1320 light captures of 02 and 05 were looked at: layout unchanged, no overflow in the diagram area; the Open items cards sit below the fold of those captures and were not visually inspected. Diagram 14 was not regenerated. Perceptual review remains pending.

- AQUARIUS meeting promotion (2026-12-09): C-18, P-19 to P-22 and decision D-33 were added to the reference and manifest (D-02, D-03 and D-06 reworded). Diagrams 02 and 03 gained Open items (D-33) and, for 03, a Scope line (C-18); text only. Both were re-finalized at `--quality standard` (validate, deliver, check, browser-check pass) and re-captured. Inspected: the 2048x1320 light capture of 03 including both cards; for 02 only the diagram body was seen, the Open items card was below that capture's fold. Diagrams 01, 10 and 13 (identity and test/production text) were reviewed and left unchanged because P-19 to P-21 are proposed and D-02 and D-06 stay open.

- D-34 and F-64 (2026-12-09): decision D-34 (network exposure of the DST) was added to the reference and manifest, and feature F-64 (phone entry of measurements by ISOs) to the feature inventory. Diagram 13 (first Open items line) and diagram 14 (new node F-64, counts 64 and 7, views, Open items D-34) were re-finalized, 13 at `standard` and 14 at `showcase` (validate, deliver, check, browser-check pass) and re-captured. Inspected: the 2048x1320 light captures. For 13 both cards were visible; for 14 only the top of the tree and the counts were visible, so the F-64 node itself, the Open items card and the filtered views were not seen.

- Draft field trip report comparison (2026-12-09): P-24 to P-27 and decisions D-35 and D-36 were added to the reference and manifest (P-07, P-16 and D-26 extended), and F-65 to F-70 and US-35 to US-39 to the feature inventory. Only diagram 14 changed (six new nodes, counts 70, 12, 11, 8, 8, 5 and 5, views, Scope line, Open items D-35 and D-36); it was re-finalized at `showcase` (validate, deliver, check, browser-check pass; fresh receipts in `validation/receipts/14`, captures in `validation/captures/14`). Only the top of the 2048x1320 light capture was looked at (root, CA-1 with F-69 rendered correctly); the rest of the tall layout was not reviewed by eye. Diagrams 02, 05 and 06 were given explanation text for P-24 to P-27 later the same day (see the next entry).

- P-24 to P-27 explanation text (2026-12-09): diagrams 02, 05 and 06 gained explanation text only (no node, edge, card or layout change) and were re-finalized at `--quality standard` (validate, deliver, check, browser-check pass; fresh receipts and captures in `validation/receipts` and `validation/captures` 02, 05, 06). Only the 1440x900 light capture of 06 was looked at (layout unchanged); 02 and 05 captures were not reviewed by eye.

- Diagram 07 profile correction (2026-12-07): the JSON and receipt declared `standard` while this report and the manifest listed 07 as showcase. `quality_profile` was set to `showcase` and 07 was re-finalized at `--quality showcase` (validate, deliver, check and browser-check pass; fresh receipts in `validation/receipts/07`, captures in `validation/captures/07`). The 2048×1320 light capture was looked at: layout unchanged, no overflow, cards visible. The Open items card text was not changed. Perceptual review remains pending.

## 7. Documentation verification

- `CLAUDE.md`, `README.md`, `architecture-reference.md`, `portfolio-manifest.json`, `index.html` exist and cross-reference each other with relative links.
- README commands use only Archify CLI verbs present in the installed `archify --help` output (`validate`, `finalize`, `visual-check`); Chrome-based commands were run in this session.
- No generated artifact is described as an editable source.
- Not verified: that a clean machine can follow README setup (Archify installed elsewhere).

## 8. Checks not performed or only partly performed

- Manual exercise of native interactions (node focus, Route/Lens, guided views, trace animation) in a visible browser. The `browser-check` gate loads each page in real Chrome and checks the viewer, but guided/trace behaviour was not clicked through by hand.
- Perceptual review of 8 of 13 captures (§4); no stakeholder review.
- True mobile-device testing; the 390px result is a headless-Chrome capture (Chrome clamps minimum window width, so the screenshot was cropped) plus a 324px Browser-pane overflow measurement.
- Showcase re-layout for the 9 diagrams that fail it (§2).
- Accessibility audit of the landing page beyond semantic HTML, visible focus styles and ARIA labels.

- Field notes: Bryan Thoreson's notes exist only as the reMarkable's garbled text conversion plus a handwritten PDF; the PDF (a single 680 × 20,092 px page) was not read in full, so B-only details in the processed notes are unverified. Adam's Teams capture may have gaps (see its header). The image index covers 40 images: Adam's 39 field photos carry no EXIF at all (Teams stripped it), so none is georeferenced; Bryan's roster photo has GPS but it is not a field site. Photo captions were written from contact sheets and not checked against locations. Repository copies of the 39 photos are downsized (2,000 px), not originals. `render-markdown.mjs` gained `![alt](src)` image support for the index page.

## 9. Housekeeping

Earlier iteration evidence (old captures, receipts, a scaffold script and the partial earlier reference draft) was deleted at the user's request on 2026-12-04; its reference content had been merged into the root `architecture-reference.md`.

## 2026-12-07 — Rename: "Mass Balance API" → "Water Balance Calculator"

Display terminology changed across the reference, feature inventory (F-28), manifest and 10 diagrams (01, 02, 03, 05, 06, 08, 10, 12, 13, 14). Node IDs and the diagram 05 slug are unchanged. Nodes `mb` (02, 05) and `t_mb`/`p_mb` (13) were widened to fit the longer label. All 10 re-finalized (same profiles) and re-captured; native gates passed. Captures for 02, 05 and 13 were viewed (dark, 1440x900, above the fold only); the others were not re-inspected visually.

- **Phased delivery Gantt (2026-12-07).** Diagram 15 was rebuilt from a workflow into a native `waterfall` (Gantt-style) after feedback that maintenance is ongoing and only its budget follows the region. It now uses the `standard` profile and passes all four gates; it was not tried at `showcase`. Archify waterfall axes are labelled in seconds only, so 1 s = 1 month is stated in the subtitle and Scope card. Looked at: 2048x1320 light (bars, axis, cards, legend legible). Not looked at: dark and 1440x900 captures, and the node index below the fold.

- **Current daily workflow added (2026-12-11).** Diagram 16 shows the as-observed process (architecture-reference §5.1, open details D-37) for side-by-side use with 06. Finalize passes at showcase; the 2048x1320 light capture was looked at, cards and part of the legend below the fold were not. A generated side-by-side page (`docs/compare-daily-workflow.html`, diagrams 16 and 06 in iframes) passes the link check but was not viewed rendered: the preview server was blocked, so the iframe layout is unverified. One long dashed link (Water Orders to Estimate Effects, labelled unconfirmed) runs below the lanes; it is readable but not elegant.
