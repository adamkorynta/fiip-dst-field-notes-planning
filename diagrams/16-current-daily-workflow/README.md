# 16 — FIIP Current Daily Workflow (as observed)

Archify `workflow` diagram (schema v2, blueprint preset, `showcase` quality profile, trace animation, Archify 3.3.4). It shows how FIIP runs the daily decision today, before the DST. It is an **observation** from the 2026-12 field trip, not a requirement and not a proposal. It is built to be shown beside diagram 06 (the proposed workflow).

- `current-daily-workflow.json` — canonical source
- `current-daily-workflow.html` — standalone interactive output (generated)

Validation: finalize passes at showcase; automated visual-check captures pass. The 2048×1320 light capture was looked at; the cards and part of the legend below the fold were not.

What it shows
- Lanes: CSKT AQUARIUS; FIIP meeting team; paper, spreadsheets and recordings; ISO field personnel; water orders.
- Main path: reconcile yesterday, reservoirs first (fill spreadsheet), instream flows (AQUARIUS red dots), estimate effects by experience, decide, handwritten ISO notes, ISOs implement by hand.
- Side inputs: manual readings phoned in or brought to the meeting; water orders and green sheets (the ISO fills the order and the ticket is updated from the green sheet); the meeting recording as the only record of the decision.
- Same as 06: people decide, ISOs implement manually, the DST does not exist yet. Different from 06: no draft, no water balance run, no finalization or authorization step, no decision snapshot, no history.

Comparing with 06
- A generated side-by-side page shows both diagrams with this mapping: `docs/compare-daily-workflow.html` (manifest `comparisons`).
- Meeting steps map to 06's Review + Revise and Acceptable?; "Decide Changes" maps to Finalize Schedule; "Handwritten ISO Notes" maps to Generate PDFs; "Meeting Recording" and the lack of a decision log map to Preserve Record and History.

Reference IDs: architecture-reference.md §5.1 (current workflow), D-37. Source notes: `field-notes/processed-field-notes.md` (A, B, D, E, F, G, H).

Notes
- The CSKT web portal node is the AQUARIUS display the team meets around, read as the web portal (the notes say "AQUARIUS screen"; unconfirmed, D-37). The DST will not integrate with the web portal but with the Publish API (C-04); that is not part of this diagram.
- Details not confirmed with FIIP (who prepares and attends, how demand is seen, who writes the ISO sheet, whether hand calculation is used) are marked in node explanations and tracked in D-37. The dashed demand link from Water Orders to Estimate Effects is labelled unconfirmed for that reason.
- The loop from AQUARIUS back to Reconcile Yesterday stands for "no change events are recorded; only resulting flows are seen" (sources F, G).
- Cards: `Scope` and `Open items` (D-37, matching the manifest) are first, then `Gaps the DST addresses`.
- Informal inputs (National Weather Service page, NRCS projections, CSKT flow estimation; source J) are drawn in the top lane as two boxes, Weather Forecast and NRCS/CSKT Hydrologic Outlooks (naming from Caleb DeChant, source K), both feeding Reservoirs First alongside the CSKT Web Portal. They deliberately do not feed Estimate Effects: that would imply flood forecasts, which FIIP does not have (source K). How and how often they are gathered is in D-37. Weather stays informational (C-06).
