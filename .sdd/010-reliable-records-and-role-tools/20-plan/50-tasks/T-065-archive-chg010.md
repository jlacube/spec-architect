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
implements: [C010-REQ-101, C010-REQ-107, C010-REQ-201, C010-REQ-203, C010-REQ-205, C010-REQ-206, C010-REQ-208, C010-REQ-210, C010-REQ-214, C010-REQ-304, C010-REQ-405, C010-REQ-410, C010-REQ-411, C010-REQ-501]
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
| modify | `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-04-workspace/requirements.md` › `C010-REQ-405` | only when C020-REQ-104 stands in `.sdd/_living/`: Delta `MODIFIED C020-REQ-104` and the living entry as Evidence, statement unchanged, by a correction of `10-spec` that P-01 orders (C004-REQ-301; Open items of C010-REQ-405); the archive then replaces the living C020-REQ-104 by C010-REQ-405 and names it in the History of that living file (C001-REQ-915) |
| rename | `.sdd/010-reliable-records-and-role-tools/` | to `.sdd/_archive/010-reliable-records-and-role-tools/`, by `sdd archive` |
| modify | `docs/chg010-evidence.md` | DOD-G-03, DOD-G-06, DOD-G-07 |

## Preconditions

- C010-T-064 done; CHG-004 and CHG-013 are archived; P-01's go-ahead.
- Whether CHG-020 is archived decides the branch of step 2 (Open items of C010-REQ-405).

## Step outline (no production code)

1. Set this task `in-progress`; it keeps that status in the archive.
2. One living entry for the clock verb (Open items of C010-REQ-405). Look in `.sdd/_living/` for C020-REQ-104.
   - Found (CHG-020 archived first, the planned order): the conductor names the pair to P-01, and P-01 orders a correction of the approved
     `10-spec` (C004-REQ-301) that turns the Delta of C010-REQ-405 from ADDED into `MODIFIED C020-REQ-104`, with the living entry as
     Evidence and the statement unchanged word for word. The correction adds no ID and changes no behaviour. Its gate passes before step 3.
   - Not found (CHG-010 archived before CHG-020): the Delta stays ADDED, and this change folder is not edited for it. The step moves to the
     archive of CHG-020, where C020-REQ-104 takes it, and the conductor owns it from here: set this task `blocked` with the pair
     C010-REQ-405 and C020-REQ-104 in one line and hand it to the conductor (`handoff.md`, "Where the implementer stops for P-01", last
     paragraph). The conductor records the step as a dependency of the archive of CHG-020, in a note of its own for that archive, and raises it
     with P-01 there; once it says so, set this task `in-progress` again. Neither this task nor the conductor edits a file of CHG-020 for it. The note
     of this task's report names the pair and says that the conductor holds the step.
3. Run the stale check, then the archive with `--dry-run`. Check each replaced requirement against its delta (with the first branch of step 2,
   C020-REQ-104 among them, replaced by C010-REQ-405); P-01 confirms the preview.
4. Commit the open state of the change folder, so that git can undo a failed archive.
5. Run the archive and the lint of the workspace, and compare its errors with the baseline of C010-T-001.
6. With no new error write the three entries and commit archive and evidence together. With one, undo the archive by git, open a defect and set this task `blocked`.

## Verification

- `node plugins/architect/scripts/sdd.mjs stale check 010`
- `node plugins/architect/scripts/sdd.mjs archive 010 --dry-run`: exit 0 before step 4; with the first branch of step 2 the preview
  replaces C020-REQ-104 by C010-REQ-405
- `node plugins/architect/scripts/sdd.mjs status` lists CHG-010 as archived

## Done when

- [ ] The change folder stands below `.sdd/_archive/`, and the living files and the glossary hold the entries of DOD-G-06
- [ ] DOD-G-03, DOD-G-06 and DOD-G-07 have their evidence
- [ ] `.sdd/_living/` holds one entry of the clock verb, or, with CHG-020 not yet archived, the conductor has recorded the step of C010-REQ-405 as a dependency of the archive of CHG-020 and the report names it
- [ ] The archive is committed
