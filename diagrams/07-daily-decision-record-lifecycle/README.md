# 07 — FIIP DST: Daily Decision Record Lifecycle

Archify `lifecycle` diagram (schema v3, blueprint preset, `standard` profile, trace animation, Archify 3.3.4). **Proposed application design, not a confirmed implementation.**

- `daily-decision-record-lifecycle.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `daily-decision-record-lifecycle.html` — standalone interactive output

Validation: 0 errors, 0 warnings; visual-check passes.

Editable states (blue/orange, sublabel "editable"): Draft Created, Pre-Meeting Preparation, Under Meeting Review, Ready for Finalization. Preserved states (green/gray, sublabel "preserved"): Finalized, Instructions Generated, Historical Record.

Finalization snapshot contents and "independent of later source updates" are in the Finalized node's Explain panel. Report generation is not required for historical access. Formal amendment / reopening is TBD; no process is shown.

Notes
- Transition descriptions are shortened labels (the lifecycle layout widens with long labels); fuller wording is in node explanations.
- Only the first four states sit on the main rail; the rest run down the right side.
- "Finalized or Instructions Generated → Historical Record" is two annotate transitions.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
