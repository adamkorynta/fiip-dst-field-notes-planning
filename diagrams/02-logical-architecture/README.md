# 02 — FIIP DST Logical Application Architecture

Archify `architecture` diagram (blueprint preset, `standard` quality profile, Archify 3.3.4). Proposed logical architecture; boundaries are logical groupings, not deployed services.

- `logical-application-architecture.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `logical-application-architecture.html` — standalone interactive output

Why `standard`, not `showcase`: ~38 nodes with the required external detail exceed showcase's node-readability budget. Validation: 9/9 checks, 0 errors; visual-check passes.

Guided views: measurement ingestion, demand refresh, water balance execution, decision finalization. Open a node's Explain panel for supporting detail (the full list of database contents, view lists, etc. lives there).

Notes
- Boundaries: AQUARIUS Cloud, Water Ticketing (external); DST integration components; one logical DST database; business logic; Application API; web application.
- DST integrates with the AQUARIUS Publish API, not the WebPortal (WebPortal shown unconnected to the DST).
- Message queue and Entra ID/SSO are proposed/unconfirmed (dashed).
- Weather feeds informational views and historical snapshots, not water balance.
- Shared GIS is consumed independently by Water Ticketing and the DST; the Ticketing-side GIS consumption is not drawn.
- Shared application state across views is stated in the web-application boundary label, not as a node.
- Database tables are grouped into seven data nodes inside one logical database boundary.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).

- Field-trip additions (2026-12-06, proposed, text only; no node or layout change): Rules + Water Year, Rule Resolver, Water Balance Calculator, Data Views and Manual + Overrides explanations mention P-08 to P-13; Open items gained D-26 and D-27. See `feature-inventory.md`.
- Field-trip additions (2026-12-07, proposed, text only; source C): Location Mapping, Topology + Mappings, Manual + Overrides, Input Resolver, Rule Resolver and Rules + Water Year explanations mention P-14 to P-17 (MEF natural-flow exemption, location aliases, data-quality and override flags, wider network extent) and Tabor guide and leakage curves under P-08. Open items gained D-28 to D-30; D-27 now includes the MEF18 trigger.
- Field-trip report additions (2026-12-09, proposed, text only; no node or layout change): Rules + Water Year and Rule Resolver explanations mention reservoir operating limits (P-24), Water Balance Calculator mentions calibration (P-26), Data Views mentions reservoir teacup diagrams (P-27) and Daily Decisions mentions the 15-day marching order (P-25).
- Phased delivery (added 2026-12-07): Scope states region-by-region delivery (P-18); open item D-31 (feature allocation to phases).
- AQUARIUS meeting (2026-12-09, source G): Open items add D-33 (write-back of DST manual data to AQUARIUS; where calculation rules live). The diagram keeps showing read-only synchronization through the Publish API; write-back is an open decision, not a drawn flow. P-19 to P-22 (zoned test series, machine-to-machine credential, BIA-based user sign-in, raw and corrected versions only) are in the reference and are not drawn yet.
