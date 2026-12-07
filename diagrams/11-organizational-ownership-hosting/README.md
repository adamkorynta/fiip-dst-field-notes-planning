# 11 — FIIP DST Organizational Ownership and Hosting

Archify `architecture` diagram (blueprint preset, `showcase` quality profile, Archify 3.3.4). Proposed hosting; ownership of the DST is the intended arrangement.

- `organizational-ownership-and-hosting.json` — canonical source
- `organizational-ownership-and-hosting.html` — standalone interactive output (generated)

Validation: finalize passes at showcase; automated visual-check passes. Advisory: several long routes cross the centre of the canvas; this is the least easy diagram to read and has not had a re-layout pass.

Notes
- One boundary per organization: FIIP (intended owner, stakeholders, ISOs), CSKT (AQUARIUS contract holder; Water Measurement Team as data steward), Aquatic Informatics (develops and hosts AQUARIUS Cloud and its Publish API), BIA (Water Ticketing; potential production host), GEI (develops the DST; proposed test hosting).
- Relationship kinds are distinct: contractual (CSKT to AQUARIUS), ownership (FIIP to production DST), development (GEI; release package deployed to production), data stewardship, hosting (proposed GEI test, proposed BIA production), operational use.
- BIA production hosting is proposed and not approved (C-03, D-01). Test hosting at GEI is proposed (D-04). GIS ownership and hosting are TBD (D-12). Long-term DST maintenance is TBD (D-24).
- Release artifacts are promoted to production; test operational records are not copied.

Reference items: C-03, C-13, C-14, D-01, D-04, D-12, D-24. See `architecture-reference.md` §2 and §8.
- Cards: `Scope` and `Open items` (with `D-` IDs matching the manifest) are the first two cards, as in every diagram (added 2026-12-04).
- Phased delivery (added 2026-12-07): Scope states phase-by-phase delivery and maintenance (P-18); open item D-32.
