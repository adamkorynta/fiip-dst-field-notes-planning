# 09 — FIIP Operational Instruction Distribution and Implementation

Archify `workflow` diagram (blueprint preset, `showcase` quality profile, Archify 3.3.4). Proposed process, not a confirmed implementation.

- `operational-instruction-distribution.json` — canonical source
- `operational-instruction-distribution.html` — standalone interactive output (generated)

Validation: finalize passes at showcase; automated visual-check captures pass (not reviewed by eye).

Notes
- Starts from a finalized schedule: the decision record is retrieved, actions and filters are selected (PDF exports support subsets), and the PDF is generated. PDF instructions always originate from finalized decisions.
- Distribution is a decision point: electronic distribution (email) or physical printout. Automated email delivery from the DST is not a confirmed requirement (D-21); electronic vs physical is undecided (D-20); report grouping and contents are TBD (D-19).
- ISOs manually implement changes at canal headworks. The DST does not control gates, SCADA or physical infrastructure.
- Feedback: ISOs report actual actions and deviations, appended to the original decision record as notes/actuals. Physical changes may later show up in AQUARIUS observations, an indirect observational loop (hydrologic conditions, monitoring stations, AQUARIUS, future planning), not DST control.

Reference items: C-01, C-09, C-11, D-19, D-20, D-21. See `architecture-reference.md` §5.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
