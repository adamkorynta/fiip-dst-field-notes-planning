# 01 — FIIP DST System Context

Archify `architecture` diagram (blueprint preset, showcase quality). Proposed system, not a verified implementation.

- `system-context.json` — canonical Archify source
- `system-context.html` — standalone interactive output (guided views: data coming in, daily decision, decision to field)

Validated and delivered with `archify deliver --quality showcase` (9/9 checks, 0 errors, 0 warnings); `visual-check` passed.

Notes
- User-facing views are typed `frontend` (blue): Tabular + GIS Views, Daily Decision Mgmt (review + finalize view), PDF Instructions (export view) and Administration (configuration view). Backend logic (Data Integration, Water Balance) stays `backend`. Backend counterparts of these views (Daily Decisions, Reporting, ...) are shown in diagram 02.
- Finalized decisions flow only via PDF instructions to ISO field personnel, who adjust headworks manually. No automated gate control.
- The feedback loop (headworks → monitoring stations → AQUARIUS → DST) is indirect observation.
- Identity provider (Entra ID / SSO) is an unconfirmed candidate; its sign-in edge is labelled "all DST views" because every web view requires sign-in (drawn to Tabular + GIS Views and Administration only, to keep routes legible; the label and node explanation carry the full scope). Whether it is the same provider used by AQUARIUS and Water Ticketing is open (D-02); Water Ticketing's demand-updated notification is proposed (not drawn as a link).
- Responsibilities are carried by sublabels, tags, the Scope / Open items cards and (for the Identity Provider) a node explanation.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
- Phased delivery (added 2026-12-07): Scope also states region-by-region delivery (P-18, diagram 15).
