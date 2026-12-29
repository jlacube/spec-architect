---
id: C004-T-052
title: "Archive CHG-004 into the living specs"
change: CHG-004
phase: 20-plan
artifact: plan/task
archive_task: true
milestone: C004-M-10
status: blocked
depends_on: [C004-T-051]
implements: [C004-REQ-401, C004-REQ-206, C004-REQ-213, C004-REQ-312, C004-REQ-310, C004-REQ-311]
satisfies_ac: [C004-AC-401.1, C004-AC-206.1, C004-AC-213.1, C004-AC-312.1, C004-AC-310.1, C004-AC-311.1]
verified_by: [C004-TC-196]
components: [C004-COMP-008]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: "blocked: Archive undone: it added the lint error LINT-DELTA-001 for C020-REQ-113, which modifies C001-REQ-812 that the archive replaces by C004-REQ-310; defect D-009 open, decision of P-01 and the conductor needed" }
---

# C004-T-052 — Archive CHG-004 into the living specs

## Intent

Run `sdd archive 004` on P-01's go-ahead, when every other task is done and no defect is open (DOD-G-06, DOD-G-07). The marker
keeps this task's own status from blocking the archive.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `.sdd/_living/CAP-cost-and-token-efficiency.md` | written by `sdd archive` |
| modify | `.sdd/_living/CAP-workspace.md`, `CAP-quality.md`, `CAP-gates.md`, `.sdd/_constitution/glossary.md` | written by `sdd archive`: C001-REQ-109, C001-REQ-714, C001-REQ-715, C001-REQ-805, C001-REQ-812 and C001-REQ-813 replaced by their MODIFIED requirements, the ADDED ones added, the glossary delta merged |
| rename | `.sdd/004-cost-and-token-efficiency/` | to `.sdd/_archive/004-cost-and-token-efficiency/`, by `sdd archive` |
| modify | `docs/chg004-evidence.md` | entries DOD-G-03, DOD-G-06 and DOD-G-07 |

## Preconditions

- C004-T-051 done; no open defect; P-01's go-ahead for the archive; P-01's waiver of DOD-G-03 at G3 for the one expected
  finding of step 4 (D-009).

## Step outline (no production code)

1. Set this task `in-progress`; it keeps that status in the archive.
2. Run the stale check; run the archive with `--dry-run`, check the six replaced entries and the added ones; P-01 confirms the
   preview.
3. Commit the uncommitted state of the change folder with a message that starts with this task's ID.
4. Run `sdd archive 004`, then the lint of the workspace; compare its error findings with those before the archive.
   One new finding is expected (D-009): `LINT-DELTA-001` of C020-REQ-113, which cites C001-REQ-812, replaced by this archive.
   CHG-020 archives last (Q-archive-01 in `../../../020-scheduling-tools-in-the-conductor-s-tool/20-plan/questions-log.md`);
   the revision of its spec that C020-T-016 requires cites C004-REQ-310 instead and removes the finding.
5. With the expected finding and no other new one, write the DOD-G entries and commit the archive and the evidence in one
   commit; the DOD-G-03 entry names the finding, P-01's waiver at G3 and the CHG-020 revision that removes it. With any other
   new finding, undo the archive by git before any other `sdd` command, open a defect, set this task `blocked`.

## Verification

- `node plugins/architect/scripts/sdd.mjs stale check 004`
- `node plugins/architect/scripts/sdd.mjs archive 004 --dry-run` exits 0 before step 4
- `node plugins/architect/scripts/sdd.mjs status` lists CHG-004 as archived

## Done when

- [ ] `.sdd/_archive/004-cost-and-token-efficiency/` exists and the living files and the glossary hold the entries of DOD-G-06
- [ ] DOD-G-03, DOD-G-06 and DOD-G-07 have their evidence
- [ ] No archive was left uncommitted
