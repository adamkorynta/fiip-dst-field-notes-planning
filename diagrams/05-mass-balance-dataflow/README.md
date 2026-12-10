# 05 — FIIP DST: Water Balance Inputs and Data Lineage

Archify `dataflow` diagram (blueprint preset, `standard` profile, trace animation, Archify 3.3.4). Proposed design.

- `mass-balance-data-lineage.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `mass-balance-data-lineage.html` — standalone interactive output

Validation: 9/9 checks, 0 errors; visual-check passes. Guided views: measurement lineage, demand lineage, compact requirements, weather path.

How it reads
- Stages: external sources, local stores, resolve, calculate, persist + consume.
- Precedence numbers (1, 2, 3) on flows into the Input Resolver follow the proposed measurement and demand precedence; the full order, including the missing-data warning, is in the resolver's Explain panel.
- The Water Balance Calculator only reads resolved inputs from local stores; nothing connects an external system or weather to it.
- Weather goes only to informational displays and, as a snapshot, to calculation records.

Modeling choices (Archify dataflow allows at most 5 stages and 5 rows, so some detail is in node text)
- Region + water year type + applicable period selects the applicable RDA: shown as flows into the Rule Resolver (water year classes, MEF, RDA, TIF) and in its Explain panel. Calculation dates are not a separate node.
- GIS geometry vs hydraulic connectivity: Shared GIS feeds feature IDs to Hydraulic Topology (logical connectivity); geometry is described as display-only in node text and is not drawn as a separate flow.
- Calculation outputs (flows, surpluses/deficits, constraint evaluations, warnings, scenario results) are flow labels and consumer text, not separate nodes. Topology reaches the Water Balance Calculator through Location Mapping.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).

- Field-trip additions (2026-12-06, proposed, text only): Manual Measurements, Rule Resolver and Water Balance Calculator explanations mention secretarial ditches, reservoir and BiOp reference data and fill/RDA projections (P-08 to P-12); Open items gained D-26 and D-27.
- Field-trip additions (2026-12-07, proposed, text only; source C): Manual Measurements, Input Resolver, Location Mapping and Rule Resolver explanations mention P-14 to P-16 (MEF natural-flow exemption, location aliases, data-quality and override flags). Open items gained D-28 and D-29; D-27 now includes the MEF18 trigger.
- Field-trip report additions (2026-12-09, proposed, text only; no node or layout change): Rule Resolver explanation mentions reservoir operating limits (P-24) and Water Balance Calculator mentions calibration (P-26).
- Phased delivery (added 2026-12-07): Scope states that regional rules and topology are added phase by phase (P-18); open item D-30.
