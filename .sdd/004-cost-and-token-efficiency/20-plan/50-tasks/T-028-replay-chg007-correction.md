---
id: C004-T-028
title: "Replay of the CHG-007 correction on the correction path"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-06
status: done
depends_on: [C004-T-026]
implements: [C004-REQ-301, C004-REQ-303, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309]
satisfies_ac: [C004-AC-301.1, C004-AC-303.1, C004-AC-304.1, C004-AC-305.1, C004-AC-306.1, C004-AC-307.1, C004-AC-308.1, C004-AC-309.1]
verified_by: [C004-TC-183]
components: [C004-COMP-002, C004-COMP-011]
risk_refs: []
estimate: M
report: { commit: 275f0c11, completed_at: 2026-12-19, notes: "Replay of the CHG-007 correction on the correction path passed (second run), Correction check pass, signed by an independent review agent; first run failed its review and is recorded" }
---

# C004-T-028 — Replay of the CHG-007 correction on the correction path

## Intent

Produce the review record of C004-DOD-020: replay the CHG-007 correction that C004-GOAL-02 names (E-130) on the correction path
as written by C004-T-026, with the built CLI, in a clone at the commit before that correction, and record each step. No paid
session.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg004-evidence.md` | the replay record: reviewer, date, commit of the replayed rules, each step with its command output, result `passed` or `failed` |

## Preconditions

- C004-T-026 done; the commit of the replayed rules is the one that completes it.
- A reviewer who did not write the replayed rules, named by the conductor.

## Step outline (no production code)

1. Clone this repository outside the working tree at the commit before the CHG-007 correction; restore the change folder at
   its active path; use the bundle of the working tree.
2. Run `sdd change revise 007 <earliest phase> --kind correction --reason "<old values>"`; one author replaces the old values in
   every artifact that states them, questions logs and critic reports excepted; no critic is dispatched.
3. Show the remaining places of the old values, run `sdd check 007` and `sdd gate show` for each affected phase: the
   correction check prints `pass`.
4. Approve every affected phase in phase order with one answer as the words of each row.
5. Record each step; state `passed` when every step holds; the reviewer signs it. A step that fails is a defect of the
   correction path: open it, set this task `blocked`.

## Verification

- `node <repository>/plugins/architect/scripts/sdd.mjs gate show 007 <phase>` in the clone shows `Correction check: pass` before the gate
- The record names the reviewer, the date and the commit, and states `passed`

## Done when

- [ ] Every step of C004-DOD-020 is recorded with its output
- [ ] The record states `passed` and is signed
- [ ] The clone lies outside the repository and is not committed
