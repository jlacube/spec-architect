---
id: C007-T-012
title: "Planner eval case F, three runs"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-04
status: in-progress
depends_on: [C007-T-004, C007-T-007, C007-T-009, C007-T-011]
implements: [C007-NFR-101, C007-NFR-601, C007-REQ-101, C007-REQ-102, C007-REQ-104, C007-REQ-105, C007-REQ-108, C007-REQ-112, C007-REQ-113, C007-REQ-116]
satisfies_ac: [C007-AC-101.1, C007-AC-102.1, C007-AC-104.1, C007-AC-105.1, C007-AC-108.1, C007-AC-109.1, C007-AC-110.1, C007-AC-112.1, C007-AC-113.1, C007-AC-116.1]
verified_by: [C007-TS-102, C007-TS-104, C007-TS-107, C007-TS-108, C007-TS-110, C007-TS-113, C007-TS-116, C007-TS-118, C007-TS-120, C007-TS-124, C007-TS-132]
components: [C007-COMP-09, C007-COMP-01, C007-COMP-02]
risk_refs: [C007-RISK-001, C007-RISK-004, C007-RISK-006, C007-RISK-007, C007-RISK-008, C007-RISK-009, C007-RISK-011, C007-RISK-015, C007-RISK-021]
estimate: S
report: { commit: null, completed_at: null, notes: "blocked: Second stop of case F (C007-NFR-101 rule 1): session 3 failed C007-TS-108 (3 of 8 entries before the first entry-point demo), session 2 passed; sum 3.2966 of 5.00 USD; saved plan evals/results/C007-run-F-2026-11-25T13-45-26-295Z-plan.json; evidence commit df24d9d; P-01 decides the next step" }
---

# C007-T-012 — Planner eval case F, three runs

## Intent

Run the planner on the full fixture change three times and record whether its plans put the first entry-point demo within the first third
of their tasks. This task runs no other case; the rules of `../10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result file and the saved plan of each session of `C007-run-F` |
| modify | `docs/chg007-evidence.md` | session table of C007-DOD-009, runs of C007-DOD-002, table of C007-DOD-008 for case F |

## Preconditions

- C007-T-004, C007-T-007, C007-T-009 and C007-T-011 done; the bundle and the texts that the run reads are committed and the working tree is clean.
- `npm test -- chg007`, `npm test -- unit/evals`, `npm test -- unit/lint` and `npm test -- cap-exceptions` pass on that commit, before the first call
  (C007-TS-152, C007-TC-102 to C007-TC-105 and C007-TC-129 among them).
- The eval environment of `evals/README.md`; Claude Code with subscription access.

## Step outline (no production code)

1. Note the commit of the run in `docs/chg007-evidence.md`.
2. Call the first run alone (the probe of Q-runf-01) and read its result file and cost. Extend the session table: result file or ledger
   entry, case, task, auth mode, `caps.usd`, `cost_usd` with the overshoot above the cap, sums per case and per task.
3. Stop by the rules of the strategy when the run failed, when its cost is above 1.00 USD, or when the sum has reached 3.00 USD. Else call the
   second and then the third run, each followed by step 2's record. The rules are read also after the last session: a failed run, or a sum that has
   reached 3.00 USD then, sets the task `blocked` in the same way.
4. For a session without a result record, take the cost that the runner booked in `evals/results/spend-chg002.json`.
5. After a stop: set this task `blocked` with the facts; after P-01's answer, record it with its date and do what it names. A corrected
   text is committed by its own task, reopened, and the runs on it are the counted ones.
6. Record per run which count and why, and the data of C007-DOD-008 from the saved plan, the kind of the first milestone's row included.
7. Make the demo run. Commit the result files, the saved plans, the evidence document and the demo evidence; the session transcripts stay untracked. Report
   that commit; the commits of earlier stops are named in the note.

## Verification

- `node evals/harness/run.mjs evals/chg007/C007-run-F.eval.mjs --tier dev --runs 1 --auth subscription --label c007-t012`, once per run, three runs
- `node evals/chg007/regrade.mjs` with each saved plan gives the results that the runner recorded
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-012/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] 3 of 3 counted runs pass the eleven scenarios, or the rule of P-01's recorded answer is met
- [ ] Every session of the case stands in the table, has the auth mode `subscription` and the cap 1.00 USD, and none started between a stop and its answer
- [ ] The sums of the case and of this task are within C007-NFR-101, or within the limit that P-01's recorded answer sets in its place
- [ ] The data of C007-DOD-008 stands for each run
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-012/`
