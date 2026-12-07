# Decision lifecycle (add, resolve, re-scope a `D-` decision)

A decision lives in four places that must agree. `generate-portfolio.mjs` fails if a decision has no responder.

| Place | Field |
|---|---|
| `architecture-reference.md` §10.3 | row `\| D-nn \| text \|` |
| `portfolio-manifest.json` | `decisions["D-nn"]` (short title) |
| `portfolio-manifest.json` | `decisionOwners["D-nn"]` (proposed responder; required) |
| each affected diagram | `unresolvedDecisions` in the manifest **and** an Open items card line in the JSON |

**Add:** next free number in §10.3; add manifest `decisions` and `decisionOwners`; find affected diagrams with `--impact`; add the ID to each one's card and `unresolvedDecisions`. Update `feature-inventory.md` if features cite it.

**Resolve:** move the outcome into §10.1 as a `C-` requirement (confirmed by stakeholders) or §10.2 as a `P-` approach (only proposed). Remove the `D-` from the manifest, owners, every diagram card and `unresolvedDecisions`, and update the diagram content the answer changes. Do not renumber other decisions.

**Re-scope:** change the §10.3 text and manifest title together; re-check every diagram that cites it still describes the same question.

Verify with `node .claude/skills/architecture-invariants-audit/check-structure.mjs`.
