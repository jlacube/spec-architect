---
id: C007-T-020
title: "Archive CHG-007 into the living specs"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
archive_task: true
milestone: C007-M-07
status: in-progress
depends_on: [C007-T-019]
implements: [C007-REQ-101, C007-REQ-119]
satisfies_ac: [C007-AC-101.1, C007-AC-119.1]
verified_by: [C007-TS-101, C007-TS-134]
components: [C007-COMP-08]
risk_refs: [C007-RISK-019, C007-RISK-023, C007-RISK-024]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C007-T-020 — Archive CHG-007 into the living specs

## Intent

Run `sdd archive 007` on P-01's go-ahead, when every other task is done. The marker keeps this task's own status from blocking the archive.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `.sdd/_living/CAP-planning.md`, `.sdd/_living/CAP-quality.md`, `.sdd/_living/CAP-workspace.md`, `.sdd/_constitution/glossary.md` | written by `sdd archive`: the MODIFIED requirements C007-REQ-101 and C007-REQ-119 in place of their living entries, the ADDED ones, the glossary delta |
| rename | `.sdd/007-earliest-testable-planning/` | to `.sdd/_archive/007-earliest-testable-planning/`, by `sdd archive` |
| modify | `docs/chg007-evidence.md` | entries DOD-G-03 and DOD-G-06 |

## Preconditions

- C007-T-019 done; no open defect; P-01's go-ahead for the archive.

## Step outline (no production code)

1. Set this task `in-progress`; it keeps that status in the archive, since an archived change accepts no report.
2. Run the stale check; `20-plan` is approved. Run the archive with `--dry-run` and check that no task blocks it, that the replaced entries are the two of
   the Targets table and that the 32 other requirements are added; P-01 confirms the preview. Keep its list of paths.
3. Commit the uncommitted state of the change folder (reports, generated files) with a message that starts with this task's ID, and tell the
   conductor that no gate commit of another change runs until step 5 is done.
4. Run `sdd archive 007`, then the lint of the workspace. Compare its error-severity findings with the baseline of C007-T-001 by code, path
   and ID, and list each new one with its origin (`git log -1` of its path).
5. With no new finding, write DOD-G-03 and DOD-G-06 and commit the archive and the evidence in one commit. With one, undo the archive by git before any
   other `sdd` command (move the folder back, restore every path of the list of step 2 that exists at HEAD, then `sdd status --write` and
   `sdd trace 007 --write`), open a defect, set this task `blocked` and let the conductor take it to P-01; commit nothing.

## Verification

- `node plugins/architect/scripts/sdd.mjs stale check 007`
- `node plugins/architect/scripts/sdd.mjs archive 007 --dry-run` exits 0 before step 4
- `node plugins/architect/scripts/sdd.mjs lint --json` after the archive, compared with the baseline
- `node plugins/architect/scripts/sdd.mjs status` lists CHG-007 as archived

## Done when

- [ ] `.sdd/_archive/007-earliest-testable-planning/` exists, and the three living files and the glossary hold the entries of the DoD's item DOD-G-06
- [ ] DOD-G-03 and DOD-G-06 have their evidence in `docs/chg007-evidence.md`
- [ ] `docs/demos/007-earliest-testable-planning/` is unchanged by the archive
- [ ] No archive was left uncommitted in the working tree
