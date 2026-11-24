---
id: C007-OA-005
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "Form of the planner eval cases, their checks and their calls"
---

# C007-OA-005 — Form of the planner eval cases, their checks and their calls

## Problem

Three paid runs (F, L, R) carry 25 pairs of `@eval` scenario and run: 11 on F, 9 on L and 5 on R
(`../../10-spec/20-capabilities/CAP-01-planning/acceptance.md`). The spec fixes workspaces, briefs, caps, runs and the stop rule
(C007-NFR-101, C007-DOD-002, C007-DOD-008, C007-DOD-009) and leaves to the plan the row IDs, the case files, the form of the
checks, how C007-TS-152 reaches one of them, and how the runs are called.

What binds the choice:

- The runner records `pass` and a list of failure texts per session and deletes the workspace after it
  (`evals/harness/run.mjs:130-180`). `evals/harness/regrade.mjs` rebuilds files from `Write` calls only, so a file that the
  planner edited later cannot be graded again from a transcript.
- A result below 3 of 3 stops the case until P-01 answers; a fault of a check looks like one. No model grades.
- The delta to C002-IF-010 §2.2 names three rows, one per case; a row matches on row ID, case file, host and auth mode
  (`evals/harness/caps.mjs:232-234`). The pinned list needs each case file to exist (E-236).
- No plan task runs two of the three cases; the first run of F is called alone.

## Criteria

| Criterion | Weight |
|---|---|
| Result per scenario | 25% |
| No paid rerun for a check fault | 25% |
| Checks proven before the first paid run | 20% |
| Fit with runner, caps and stop rule | 20% |
| Little code | 10% |

## Candidates

- **A — Shared typed checks, three case files, saved plans:** one check function per scenario in one module; one case file with
  one row per run; each session saves its plan files with the results; one session per runner call.
- **B — Checks in each case file:** the form of `evals/chg005/C005-TS-141.eval.mjs`, the checks inside `assert`.
- **C — One case file with three rows:** the checks of A, with an array export and `--only` in each call.
- **D — One case file per scenario:** the first one starts the session and saves the workspace, the others read it, as the toy
  chain hands a workspace on.
- **E — Cases that only save, graded later:** `assert` saves the plan and returns no failure; a script grades after the call.

## Scores

| Candidate | Result per scenario | No paid rerun for a check fault | Checks proven before the first paid run | Fit with runner, caps and stop rule | Little code | Weighted |
|---|---|---|---|---|---|---|
| A — Shared typed checks, three case files, saved plans | 5 | 5 | 5 | 5 | 3 | 4.80 |
| B — Checks in each case file | 3 | 1 | 2 | 5 | 4 | 2.80 |
| C — One case file with three rows | 5 | 5 | 5 | 3 | 4 | 4.50 |
| D — One case file per scenario | 5 | 4 | 3 | 1 | 1 | 3.15 |
| E — Cases that only save, graded later | 4 | 5 | 5 | 2 | 3 | 3.95 |

- **A:** *Result 5* — each failure text starts with its TS ID, as in `evals/cap06/impact.eval.mjs:28-38`. *Code 3* — a module, a
  fixture module, three thin files and a re-grade script.
- **B:** *Rerun 1* — the plan is gone after the session. *Proven 2* — a check inside `assert` needs a whole workspace.
- **C:** *Fit 3* — a call that forgets `--only` starts all three cases, against C007-DOD-009.
- **D:** *Fit 1* — 25 rows for three sessions; the delta to C002-IF-010 has three.
- **E:** *Fit 2* — the runner's record says passed for every session, so the stop rule and the pass floor would read another
  file than C007-DOD-002 names.

## Sensitivity

A and C differ in the fit and in code size only. C overtakes A when "Little code" weighs more than twice the fit, which would
value one file less above the rule that no task runs two cases. B stays last unless a lost plan is of no concern, which
the stop rule excludes.

## Presented

1. A — Shared typed checks, three case files, saved plans (Recommended)
2. C — One case file with three rows
3. E — Cases that only save, graded later

## Recommendation

**A.** Every scenario has a result of its own in the runner's record, the checks are proven free of charge, and a paid plan can be
graded again without a session. No near tie: A leads C by 0.30.

## Rejected

- B — Checks in each case file: a fault of a check costs a paid session and a question to P-01.
- D — One case file per scenario: needs cap rows that the approved delta does not have.
