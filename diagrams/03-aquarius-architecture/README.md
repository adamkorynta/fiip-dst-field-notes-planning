# 03 — AQUARIUS Cloud: Functional Architecture and DST Integration

Archify `architecture` diagram (blueprint preset, `standard` profile, Archify 3.3.4). A **reconstructed functional view**, not a verified proprietary implementation or physical deployment.

- `aquarius-functional-architecture.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `aquarius-functional-architecture.html` — standalone interactive output

Node Explain panels tag each node as documented product capability, inferred functional relationship, or CSKT-specific unknown; DST nodes are tagged proposed design.

The "Quality + Approval" node (`qa_class`) references CSKT's 3-step QA/QC process, one more level of review than the USGS two-step process (C-16). The individual steps and role assignments are not defined and not assumed.

Manual field measurements are an input within the monthly QA/QC process (drawn as `fieldmeas` → Hydrologist Review, not via Field Data Ingestion), and missing data is backfilled from the logger. CSKT does not manually enter data into AQUARIUS for locations without telemetry, which is why the DST needs its own manual entry for water balance (C-17).

Corrections reach Managed Observations from the end of the QA/QC chain ("approved corrections" from Quality + Approval), not from Hydrologist Review alone; Hydrologist Review is one step in that process.

Not assumed: native AQUARIUS webhooks, HydroCorrect licensing/installation, proprietary schemas, internal service deployment, historical change retrieval via the Publish API. Correction reconciliation is a proposed capability (dashed).

Not drawn: the contracting relationship between CSKT and Aquatic Informatics (stated in the hosting boundary label and CSKT node explanation only); WebPortal stakeholders.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
- AQUARIUS meeting (2026-12-09, source G): Scope notes that CSKT's tenant documents the Publish v2, Provisioning v1 and Acquisition v2 APIs (C-18); Open items add D-33 (write-back through the Acquisition API; where calculation rules live). Text only; no node, edge or layout change. The Publish API is still the only integration drawn.
