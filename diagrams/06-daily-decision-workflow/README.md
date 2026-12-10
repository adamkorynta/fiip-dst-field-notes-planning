# 06 — FIIP Daily Operational Decision Workflow

Archify `workflow` diagram (schema v2, blueprint preset, `standard` profile, trace animation, Archify 3.3.4). Proposed process: people decide and act; the DST supports and records. No autonomous decisions or gate control.

- `daily-operational-decision-workflow.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `daily-operational-decision-workflow.html` — standalone interactive output

Validation: 4/4 checks passed, 0 errors; visual-check passes.

Human decision/approval points: "Values OK?" (program manager), "Acceptable?" (meeting participants), "Finalize Schedule" (authorized user). Technical administrators have their own lane and an explicit "no automatic authority" link to finalization.

Branches: data corrections (exception lane), scenario revision (return from "Acceptable?" to scenario preparation), decision acceptance. Step 15 (history informs planning) is a dashed link back to the draft step.

Notes
- Archify workflows allow only 6 columns, so steps share columns across lanes; read the numbered steps in each node's Explain panel.
- Distribution (step 12) is placed in the program manager lane as an assumption; who distributes is TBD.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).

- Field-trip report additions (2026-12-09, proposed, text only; no node or layout change): Prepopulate Draft mentions the 15-day reservoir marching order (P-25) and Review + Revise mentions reservoir teacup diagrams and operating-limit warnings (P-24, P-27).
- Field-trip addition (2026-12-06, proposed): the Review + Revise explanation mentions instream-flow status, fill projection and RDA burn-down views (P-12, P-13).
