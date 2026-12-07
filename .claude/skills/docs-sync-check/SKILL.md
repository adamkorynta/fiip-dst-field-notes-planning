---
name: docs-sync-check
description: Use before ending any turn that changed files in the FIIP DST architecture repo (or when asked to check docs are current). Maps the git diff to the docs and instructions that must also change, runs generate-portfolio.mjs --check, and reports which docs were updated and which were checked and found unchanged.
---

# Docs sync check

`CLAUDE.md` requires documentation to change with the repository. Do this before finishing any turn that modified files.

## Steps

1. See what changed: `git status --short` and `git diff --stat` (include untracked files).
2. For each changed area, the matching docs must also change or be consciously checked:

| Changed | Must also check or update |
|---|---|
| `diagrams/NN-slug/*.json` | that diagram's `README.md`; manifest entry; `validation/validation-report.md`; re-finalize and re-capture |
| A decision (`D-`) | manifest `decisions`, `decisionOwners`, affected diagrams' `unresolvedDecisions`; `architecture-reference.md` §10.3 |
| A requirement, term, node ID | `architecture-reference.md` first; every diagram from `--impact`; their READMEs and manifest lists |
| Added, removed, renumbered diagram | its README, manifest, `README.md` index and directory table, reference §11, `CLAUDE.md` numbering range, validation report |
| `scripts/`, `assets/`, `.github/workflows/`, a command or workflow | `README.md` (authoring, Pages publishing); `CLAUDE.md` workflow, landing-page and deployment sections |
| `feature-inventory.md` | diagram 14 (capability map) and the prioritization worksheet; stakeholder answers go in the phase column |
| `.claude/skills/` | `CLAUDE.md` skills list; `README.md` directory table |
| A convention, invariant, tool or process rule, including one the user stated in chat | `CLAUDE.md`, in the same turn |

3. Generated files: never hand-edit `index.html` or `docs/**/*.html`. Edit the Markdown, then run `node scripts/generate-portfolio.mjs`.
4. Run, and read the output:

```powershell
node scripts/generate-portfolio.mjs --check
node .claude/skills/architecture-invariants-audit/check-structure.mjs
```

5. If `CLAUDE.md` or a doc is wrong or stale, fix it now and say so. Record only what is true now; remove contradicted statements instead of appending. Dates are absolute.
6. If the site content changed and was pushed, verify the Pages deploy: `gh run list -R adamkorynta/fiip-dst-field-notes-planning -L 1` shows `success` (otherwise `gh run view --log-failed`). New linked top-level files or folders must be added to the workflow's "Stage site" step.

## Report

End the turn stating two lists: **docs updated** and **docs checked and found unchanged**, and which of the two commands passed or failed. Do not claim a check passed unless you ran it.
