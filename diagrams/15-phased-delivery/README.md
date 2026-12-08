# 15 — FIIP DST Phased Delivery Roadmap

Archify `waterfall` diagram used as a Gantt chart (blueprint preset, `standard` profile, trace animation, Archify 3.3.4). **Proposed** delivery approach (P-18), planned by GEI and not yet agreed with FIIP. Timing is **illustrative**, not a schedule.

- `phased-delivery-roadmap.json` — canonical source (edit the JSON)
- `phased-delivery-roadmap.html` — standalone interactive output (generated)

What it shows
- One bar group per budget phase, in order: Phase 1 proposal, Phase 2 Mission South, Phase 3 Mission North, Phase 4 Jocko, Phase 5 Little Bitterroot. Each phase is a budget period.
- Inside each region phase: development of that region, its April 15 production-ready target, and maintenance. Maintenance is ongoing and covers every region delivered so far; it is not region-specific. Only its budget is coupled to the region being developed.
- Phase 1 is a single proposal bar; whether it also has maintenance is not stated.
- Region names are Mission South and Mission North (not Lower and Upper Mission), as the project team confirmed.

Notes
- Archify's waterfall type only supports time units of seconds or milliseconds, so the axis reads "s" while 1 s here means 1 month; the subtitle and Scope card say so. Bar lengths (12-month periods, development ending at the April 15 target) are illustrative.
- The calendar year of each April 15 target, what production ready requires, and the maintenance terms are open (D-32). Which features each phase delivers is open (D-31); the modeled network extent per region is open (D-30).
- Production-ready follows the readiness criteria of diagram 12. BIA production hosting is not approved (C-03, D-01).
- Declared at the `standard` profile; it passes all four gates and was not tried at `showcase`.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram.

Reference items: C-03, C-14, P-18, D-01, D-24, D-30, D-31, D-32. See `architecture-reference.md`.
