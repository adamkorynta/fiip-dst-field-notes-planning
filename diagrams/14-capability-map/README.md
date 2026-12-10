# 14 — FIIP DST: Feature Capability Map

Archify `tree` diagram (blueprint preset, `showcase` profile, Archify 3.3.4). **Proposed** feature inventory, not approved requirements.

- `capability-map.json` — canonical source (generated once from the feature data in `../../feature-inventory.md`; edit the JSON going forward, and keep the two in step)
- `capability-map.html` — standalone interactive output (generated)

Validation: `finalize` passes at showcase (validate, deliver, check, browser-check); automated visual-check captures pass. Only the top of the 2048×1320 light capture was looked at (root, CA-1 and the start of CA-2 rendered correctly); the rest of the tall layout was not reviewed by eye.

How it reads
- One root, ten capability areas (CA-1 to CA-10) and 70 features (F-01 to F-70). Each feature has exactly one parent; links show containment, not data flow or calls.
- Added 2026-12-09 (source G): F-64 Phone entry of measurements by ISOs (CA-2, Later, notes only), recommended for regional Phase 3 or later; Open items add D-34. Counts were then CA-2 with 7 and 64 features in total.
- Added 2026-12-09 (draft field trip report): F-65 15-day reservoir marching order (CA-6, Initial), F-66 Water balance calibration (CA-4), F-67 Reservoir operating limits (CA-3), F-68 Reservoir status view and fill-sheet replacement (CA-5), F-69 Pump data path (CA-1) and F-70 Training and onboarding support (CA-10), all Unphased and notes only unless stated. Counts: CA-1 12, CA-3 11, CA-4 8, CA-5 8, CA-6 5, CA-10 5, 70 in total. Open items add D-35 and D-36.
- Sublabel = phase and evidence: *Initial / Year 2 / Later / Unphased* and *diagrams + notes / diagrams only / notes only*. Bold nodes are Initial and supported by both diagrams and field notes.
- Guided views: Initial scope, Heard in the field only, Designed but not yet heard, Year 2 and later.

Notes
- Feature IDs and story IDs are defined only in [feature-inventory.md](../../feature-inventory.md), which also holds the catalog, user stories by role and the traceability matrix.
- Phase is conservative: only the field notes set Year 2 or Later; priorities have not been set with FIIP or the CITT.
- Features seen only in the field notes (for example reservoir reference data, BiOp nodes, secretarial ditches) are not in diagrams 01–13 or the architecture reference yet.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram. The open items are the decisions that leave a feature's scope undefined; the full list per feature is in the inventory's Basis column.

Reference items: C-01, C-06, C-09, C-11, C-15, P-01, P-04, P-08 to P-13, P-24 to P-27, D-05, D-07, D-09, D-11 to D-15, D-17, D-19 to D-21, D-25, D-26, D-27, D-31, D-34, D-35, D-36. See `architecture-reference.md`.
- Phased delivery (added 2026-12-07): Scope distinguishes the Phase column (priority timing) from the regional phases of P-18; open item D-31 (mapping between them).
