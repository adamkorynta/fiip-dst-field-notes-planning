# 10 — FIIP DST Identity and Access Management

Archify `architecture` diagram (blueprint preset, `standard` quality profile, Archify 3.3.4). Proposed design; nothing here is confirmed.

- `identity-and-access-management.json` — canonical source
- `identity-and-access-management.html` — standalone interactive output

Validation: validate, deliver, check and browser-check pass; visual-check captures reviewed at 2048x1320.

Notes
- The external identity provider is shown as unconfirmed: tenant arrangements, authentication protocol and BIA approval are open (D-02). No shared Microsoft tenant is assumed.
- Interactive path: users, federated assertion (proposed), web application, authenticated session, Application API, then DST-specific authorization (user identity mappings, roles and permissions, audit records).
- Authorization is enforced in the backend for every request; the web application is not an authority (P-02).
- Twelve permission groups are shown in three boundaries: operational, decision finalization (its own boundary), and administrative privileges. Administrative privileges do not confer decision finalization.
- Service path is separate: service authentication and background synchronization use no interactive session, and test and production credentials are separately authorized (P-03, D-04).
- The 8 operational and 3 administrative groups each receive a single "grants" edge from Roles and Permissions, drawn to one node per boundary for legibility; the boundary label states the scope.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
