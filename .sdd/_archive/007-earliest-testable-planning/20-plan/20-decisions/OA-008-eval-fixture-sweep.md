---
id: C007-OA-008
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "How the fixture of every eval case is built and linted"
---

# C007-OA-008 — How the fixture of every eval case is built and linted

## Problem

C007-DOD-011 asks for a record of the fixture of every eval case under `evals/`: built without a model session, linted without
`--phase`, with the result of the build, the `LINT-DEMO-001` findings and, for a finding in a file that the brief of its case has
the planner write, that file. The four known places of role (c) must build and give no finding; a further one that the record
shows counts with them (`../../10-spec/70-dod.md`). No tool for it exists.

What binds the choice:

- About 150 case files; an export is a row or an array of rows, and a row's `fixture` is a name, a folder, a function or
  `null`; `makeWorkspace()` builds each form (`evals/harness/fixtures.mjs:22-57`). Many rows share one function.
- A fixture that starts the CLI several times takes seconds; a refused `gate approve` throws (`evals/harness/workspaces.mjs:11-13`).
- The toy row reads a saved chain from a folder that `SDD_EVAL_TOY_STATE` names, and throws when that chain is complete
  (`evals/toy/toy-g3.eval.mjs:86`, `:253-261`).
- The options of the runner are the contract C002-IF-010; the approved spec changes its §2.2 only.
- No item needs a paid run beyond the nine of the planner cases.

## Criteria

| Criterion | Weight |
|---|---|
| Covers every case | 30% |
| No session possible | 20% |
| Result usable as the record | 20% |
| Little time in `npm run check` | 15% |
| Contracts of the harness kept | 15% |

## Candidates

- **A — Sweep script:** a script of the harness imports every case file, builds each distinct fixture, lints the workspace and prints
  the record; run by hand in a plan task. A test calls it on stub cases and on the four known ones.
- **B — Sweep in the test suite:** the same over all cases, as an integration test.
- **C — Runner option:** `run.mjs --fixtures-only`.
- **D — Runner with the session stub:** every case runs through `run.mjs` with the Agent SDK stub, and an `after` hook lints.
- **E — By reading:** the builders are read, the four known ones are built by hand.

## Scores

| Candidate | Covers every case | No session possible | Result usable as the record | Little time in `npm run check` | Contracts of the harness kept | Weighted |
|---|---|---|---|---|---|---|
| A — Sweep script | 5 | 5 | 5 | 5 | 4 | 4.85 |
| B — Sweep in the test suite | 5 | 5 | 3 | 1 | 5 | 4.00 |
| C — Runner option | 5 | 4 | 4 | 5 | 1 | 4.00 |
| D — Runner with the session stub | 4 | 4 | 3 | 4 | 3 | 3.65 |
| E — By reading | 2 | 5 | 2 | 5 | 5 | 3.50 |

- **A:** *Contracts 4* — a new file beside the runner, which keeps its text.
- **B:** *Time 1* — all builders on every check run, several minutes, also when nothing touched a plan. *Record 3* — pass or fail, not
  a table.
- **C:** *Contracts 1* — a delta to C002-IF-010 §1 that the approved spec does not state.
- **D:** *Covers 4* — rows of other hosts need their own stubs; the workspace is removed before a hook of the runner can read it.
- **E:** *Covers 2* — how the fourth place was missed at first (critic finding CR-12).

## Sensitivity

A leads B and C by 0.85. B scores higher than A on the contracts only, by one point, and overtakes it when that weight exceeds
twice the weight of the record plus four times that of the check time, for example with both at 5 % and the contracts above
30 %. What speaks for B, a drift of any fixture caught by every check run, A keeps for the four known places.

## Presented

1. A — Sweep script (Recommended)
2. B — Sweep in the test suite

## Recommendation

**A.** It reads every case, cannot start a session, prints the record that C007-DOD-011 asks for and costs the check run the four known
fixtures only. No near tie.

## Rejected

- C — Runner option: needs a spec revision for a contract that this change leaves alone.
- D — Runner with the session stub: more parts than the question needs, and the workspace is gone when the hook runs.
- E — By reading: leaves a place out, as it did before.
