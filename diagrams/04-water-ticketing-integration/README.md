# 04 — Water Ticketing: Event-Triggered Demand Synchronization

Archify `sequence` diagram (blueprint preset, `standard` profile, trace animation, Archify 3.3.4). Proposed design: the event mechanism and retrieval interface are TBD. No broker technology, event schema, endpoint or delivery guarantee is assumed.

- `event-triggered-demand-synchronization.json` — canonical source (generated from a scratch script; edit the JSON going forward)
- `event-triggered-demand-synchronization.html` — standalone interactive output

Bands: event-triggered sync (steps 1-9), planning use (10), manual refresh, other triggers (initial population / periodic reconciliation, same retrieval, scheduling TBD).

Rules shown: the queue signals change only and is not the demand repository; active overrides stay separate and are never overwritten by synchronization; all triggers use the same synchronization capability.

Status: `deliver` passes (9/9 checks, 0 errors; 2 warnings: small note text readability, tall canvas). `visual-check` reports page overflow at 1440x900 because a 20-message sequence is taller than the viewport; the page scrolls.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).

- Field-trip addition (2026-12-06, proposed): the message "7 canal demand records" has a note that demand carries requested, active and completed states (P-10); a scheduled state is deferred to year 2.
