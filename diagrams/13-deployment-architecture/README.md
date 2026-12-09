# 13 — FIIP DST Test and Production Deployment Architecture

Archify `architecture` diagram (blueprint preset, `standard` profile). Native `region` and `security-group` boundaries.

- `test-production-deployment.json` — canonical source
- `test-production-deployment.html` — standalone interactive output (guided views: test, production, release, external dependencies)

Notes
- Test (GEI-hosted, proposed) and production (BIA-hosted, subject to approval) are drawn side by side, with shared external dependencies between them.
- Each environment has its own integration paths: test uses approved datasets, test interfaces, fixtures or simulators (dashed); production uses separately authorized access.
- The BIA Water Ticketing System is shown as a separate application, not part of the DST.
- No test-to-production database replication; release artifacts are the only GEI-to-production handoff.
- Unresolved considerations are listed in node explanations and the summary card.
- Automated gates pass; one visual pass of the 2048px capture found the layout readable (some long release/actor routes).
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
- AQUARIUS meeting (2026-12-09, source G): the first Open items line now reads D-01 / D-34 (production hosting approval; public vs restricted network exposure of the DST). Text only; no node or layout change.
- Phased delivery (added 2026-12-07): Scope states each regional phase is promoted through this path (P-18); no new open item.
