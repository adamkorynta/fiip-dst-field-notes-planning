# 08 — FIIP DST: Historical Decision Data and Provenance

Archify `dataflow` diagram (blueprint preset, `standard` profile, trace animation, Archify 3.3.4). Proposed design; no physical schema or snapshot implementation is prescribed.

- `historical-decision-provenance.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `historical-decision-provenance.html` — standalone interactive output

Validation: 0 errors; visual-check passes. Guided views: live to working state, finalization, annotations + comparison.

Data domains are the stage columns (Archify dataflow has no separate boundary object): live synchronized data; editable daily working state; finalize/annotate transforms; preserved snapshot + annotations; historical consumers. Snapshot contents are grouped into six preserved stores (inputs, reference, weather, calculation, provenance, decision record); node Explain panels list the exact items. Annotations are a separate append-only store in the same column, fed only by Annotation Entry.

Nothing flows from live data or reference data into the preserved stores after finalization; source updates and administrator edits affect live/reference data only. PDF generation reads the decision record (exact revision); it is not a prerequisite for historical access.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
