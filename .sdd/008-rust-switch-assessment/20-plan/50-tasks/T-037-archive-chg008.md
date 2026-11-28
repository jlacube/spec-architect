---
id: "C008-T-037"
title: "Archive CHG-008 into the living specs"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
archive_task: true
milestone: "C008-M-11"
status: todo
depends_on: [C008-T-036]
implements: [C008-REQ-415]
satisfies_ac: [C008-AC-415.1]
verified_by: [C008-TC-423, C008-TC-910]
components: [C008-COMP-012]
risk_refs: [C008-RISK-021]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-037 — Archive CHG-008 into the living specs

## Intent

Run `sdd archive 008` on P-01's go-ahead, when every other task is done, the DoD evidence is complete and no defect is
open (DOD-G-06, DOD-G-07). The archive adds the ADDED requirements and the glossary delta to the living specs and moves
the change folder, the go/no-go record included, into `.sdd/_archive/`. The marker keeps this task's own status from
blocking the archive.

**Authoring:** the conductor runs the archive · **Hours bucket:** none

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `.sdd/_living/` | the living capability file or files that `sdd archive` writes for the ADDED requirements of CHG-008 |
| modify | `.sdd/_constitution/glossary.md` | the glossary delta merged by `sdd archive` |
| rename | `.sdd/008-rust-switch-assessment/` | to `.sdd/_archive/008-rust-switch-assessment/`, by `sdd archive` |
| modify | `spikes/c008/dod-evidence.md` | rows of DOD-G-03 and DOD-G-06 |

## Preconditions

- C008-T-036 done; no open defect; P-01's go-ahead for the archive (`10-strategy.md` §5).

## Step outline (no production code)

1. Set this task `in-progress`; it keeps that status in the archive.
2. Run the stale check and `sdd archive 008 --dry-run`; P-01 confirms the preview.
3. Commit the uncommitted state of the change folder by path with a message that starts with "CHG-008:" (for example
   `CHG-008: state before archive`), not with this task's ID, so that C008-T-036's last commit stays the final
   implementation commit (`10-spec/70-dod.md`; `10-strategy.md` §1 rule 6, Archive commits).
4. Run `sdd archive 008`, then `sdd lint`; compare its error findings with those before the archive.
5. With no new finding, fill the evidence rows and commit the archive and the evidence in one commit whose message
   starts with "CHG-008:" (`CHG-008: archive`). With one, undo the archive by git before any other `sdd` command, open
   a defect and set this task `blocked`.
6. Optionally remove the measurement worktree with `git worktree remove` to free its space (C008-ADR-001).

## Verification

- `node "C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/scripts/sdd.mjs" stale check 008`
- `node "C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/scripts/sdd.mjs" archive 008 --dry-run` exits 0 before step 4
- `node "C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/scripts/sdd.mjs" status` lists CHG-008 as archived

## Done when

- [ ] `.sdd/_archive/008-rust-switch-assessment/` exists, with `go-no-go.md`, and the living files hold the entries of DOD-G-06
- [ ] DOD-G-03 and DOD-G-06 have their evidence
- [ ] No archive was left uncommitted
- [ ] Progress reported
