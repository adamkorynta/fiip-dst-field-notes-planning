---
name: architecture-invariants-audit
description: Use to audit the FIIP DST diagram portfolio against the Architectural Invariants in CLAUDE.md and the cross-diagram conventions (card order, D- IDs vs manifest, canonical labels, proposed vs established styling). Run after changing any diagram, reference or manifest, or when asked to check consistency.
---

# Architecture invariants audit

Two layers: a mechanical script, then a semantic read. Read-only; report findings, fix only if asked (or as part of the change that triggered the audit).

## 1. Mechanical structure

```powershell
node .claude/skills/architecture-invariants-audit/check-structure.mjs
```

Checks every manifest diagram: `blueprint` preset, declared quality profile matches the JSON, diagram type matches, first two cards are `Scope` (cyan) then `Open items` (amber), Open items `D-` IDs equal manifest `unresolvedDecisions`, all IDs exist in `architecture-reference.md` §10.3 and manifest `decisions`, every decision has a `decisionOwners` entry, and each diagram has its HTML, delivery receipt and README.

## 2. Semantic invariants

Search the diagram JSON (labels, sublabels, tags, explanations, edge labels) with `node scripts/generate-portfolio.mjs --impact "<term>"` and read the hits against `architecture-reference.md`. Check each, in every diagram where it applies:

- AQUARIUS integration is the **Publish API**, never WebPortal; no native webhooks assumed; internals shown as a reconstructed view. Aquatic Informatics develops and hosts it; CSKT contracts for it and manages measurement data and QA/QC.
- Water Ticketing: BIA develops and hosts (ArcGIS + Python); the demand-updated notification is **proposed** and triggers retrieval; the queue is not the demand repository.
- Shared GIS is consumed independently by Water Ticketing and the DST; ownership and hosting TBD.
- Weather is informational and **excluded from water balance**. Water balance uses locally resolved inputs and never queries external systems.
- Manual measurements and overrides stay separate from synchronized data; synchronization never overwrites active overrides.
- MEFs, RDAs, TIFs and regional water year classifications are administered in the DST; RDAs depend on water year classification.
- Tabular, GIS and schematic views share operational state.
- Decisions need human review and **authorized finalization**; technical administration does not grant it.
- Finalized decisions preserve supporting data; later annotations and actual actions never overwrite the original snapshot.
- PDF instructions originate from finalized decisions; ISOs implement manually; the DST never controls gates, SCADA or infrastructure.
- Microsoft Entra ID / SSO is a **candidate**; authorization is DST-specific, backend-enforced, RBAC proposed; interactive auth is separate from service credentials.
- Hosting: GEI develops and **proposes** test servers; FIIP is intended owner; **BIA production hosting is proposed and not approved**; test and production are separate; release artifacts are promoted.
- Boundaries: one per organization or environment, labelled with the organization and any `PROPOSED` / `not approved` status.
- Styling: solid = established or primary; dashed = proposed, asynchronous or informational. Proposed or TBD items are marked in text; nothing proposed is silently promoted.
- Labels and node IDs match `architecture-reference.md` §9 (diagram 02 is canonical).

## 3. Report

Group findings by severity: **contradicts an invariant**, **inconsistent across diagrams**, **style or wording**. For each give the diagram number, JSON path or label, the reference ID it conflicts with, and a proposed fix. State which checks you ran and which you did not. Do not claim a render was inspected unless you looked at it.
