---
id: C010-T-065
title: "Archive CHG-010 into the living specs"
change: CHG-010
phase: 20-plan
artifact: plan/task
archive_task: true
milestone: C010-M-12
status: todo
depends_on: [C010-T-064]
implements: [C010-REQ-101, C010-REQ-107, C010-REQ-201, C010-REQ-203, C010-REQ-205, C010-REQ-206, C010-REQ-208, C010-REQ-210, C010-REQ-214, C010-REQ-304, C010-REQ-410, C010-REQ-411, C010-REQ-501]
satisfies_ac: [C010-AC-203.1]
verified_by: [C010-TS-211]
components: [C010-COMP-011]
risk_refs: [C010-RISK-009, C010-RISK-031, C010-RISK-033]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-065 — Archive CHG-010 into the living specs

## Intent

Run `sdd archive 010` on P-01's go-ahead, when every other task is done and no defect is open (DOD-G-06, DOD-G-07). The marker keeps the status of this task from blocking the archive.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `.sdd/_living/CAP-quality.md`, `CAP-gates.md`, `CAP-tracking-archive.md`, `CAP-workspace.md`, `CAP-packaging-safety.md`, `CAP-conductor.md`, `.sdd/_constitution/glossary.md` | written by `sdd archive`: the requirements under `implements` that carry a MODIFIED delta replace the living ones, the others are added, the glossary delta is merged |
| rename | `.sdd/010-reliable-records-and-role-tools/` | to `.sdd/_archive/010-reliable-records-and-role-tools/`, by `sdd archive` |
| modify | `docs/chg010-evidence.md` | DOD-G-03, DOD-G-06, DOD-G-07 |

## Preconditions

- C010-T-064 done; CHG-004 and CHG-013 are archived; P-01's go-ahead.

## Step outline (no production code)

1. Set this task `in-progress`; it keeps that status in the archive.
2. Run the stale check, then the archive with `--dry-run`. Check each replaced requirement against its delta; P-01 confirms the preview.
3. Commit the open state of the change folder, so that git can undo a failed archive.
4. Run the archive and the lint of the workspace, and compare its errors with the baseline of C010-T-001.
5. With no new error write the three entries and commit archive and evidence together. With one, undo the archive by git, open a defect and set this task `blocked`.

## Verification

- `node plugins/architect/scripts/sdd.mjs stale check 010`
- `node plugins/architect/scripts/sdd.mjs archive 010 --dry-run`: exit 0 before step 3
- `node plugins/architect/scripts/sdd.mjs status` lists CHG-010 as archived

## Done when

- [ ] The change folder stands below `.sdd/_archive/`, and the living files and the glossary hold the entries of DOD-G-06
- [ ] DOD-G-03, DOD-G-06 and DOD-G-07 have their evidence
- [ ] The archive is committed
