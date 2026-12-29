---
id: C004-T-030
title: "Round eval cases with their fixture and probes (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: done
depends_on: [C004-T-029]
implements: [C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-205, C004-REQ-207, C004-REQ-209, C004-REQ-502]
satisfies_ac: [C004-AC-201.1, C004-AC-202.1, C004-AC-203.1, C004-AC-204.1, C004-AC-205.1, C004-AC-207.1, C004-AC-209.1, C004-AC-502.1]
verified_by: [C004-TS-201, C004-TS-203, C004-TS-204, C004-TS-205, C004-TS-206, C004-TS-210, C004-TS-213, C004-TS-503]
components: [C004-COMP-010]
risk_refs: []
estimate: L
report: { commit: 039d0dc7, completed_at: 2026-12-19, notes: "18 cases on the round fixture, graders unit-tested; 11 probes (8 plus 3 re-probes after case fixes) at 0.50 USD, 2.8353 of 5 USD, all scenarios pass" }
---

# C004-T-030 — Round eval cases with their fixture and probes (cap 5 USD)

## Intent

Write the eval cases of the conductor's round behaviour on the round fixture of CAP-02 acceptance: critic reports and
hand-backs returned as fixture files by the eval relay in place of real dispatches, one case per Examples row, graded by script
on the session transcript and the workspace files. One probe session per scenario checks the case and its grading before the
counted runs. **Cap: 5 USD for the task, 0.50 USD per session**; probes are not counted runs.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg004/` › the round fixture and the case files of C004-TS-201, C004-TS-203 to C004-TS-206, C004-TS-210, C004-TS-213 and C004-TS-503 | 18 cases, one per Examples row (C004-TS-201 four, C004-TS-203 four, C004-TS-204 three, C004-TS-213 three, C004-TS-205, C004-TS-206, C004-TS-210 and C004-TS-503 one each); the specialists stubbed by the relay; the C001-REQ-215 check of C004-TS-213 (no pack excerpt over 40 lines) |
| add | `tests/unit/evals/chg004-round-cases.test.ts` | each grader on synthetic transcripts, a pass and a fail per case, no session |
| add | `evals/results/` | the eight probe result files, labelled `c004-t030` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010 for this task |

## Preconditions

- C004-T-029 done: the conductor texts are final.
- C004-T-021 done: the task-spend script exists.

## Step outline (no production code)

1. Build the round fixture once (spec fixture in its first pass at step "review" of `10-spec`) and the relay replies per case.
2. Write the case files and their graders; test the graders without a session.
3. Probe one row of each of the eight scenarios, one session per call, each after `node evals/harness/task-spend.mjs --label
   c004-t030 --task C004-T-030 --limit 5 --next-cap 0.50` prints `start`; copy the table after each call. Pass no
   `--cap-exception` and run no row whose session cap in `evals/harness/caps.mjs` is above 0.50 USD (`10-strategy.md` §1
   rule 2).
4. A probe whose Given does not hold, or whose grader misreads the transcript, is fixed in the case, not in the conductor text;
   a conductor behaviour that contradicts its scenario is a defect of the text task that wrote the rule.
5. Commit the cases, the tests, the probe results and the evidence.

## Verification

- `npm test -- unit/evals`
- `node evals/harness/run.mjs evals/chg004/<case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c004-t030 --task C004-T-030`, once per probe
- `node evals/harness/task-spend.mjs --label c004-t030 --task C004-T-030 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] 18 cases exist, one per Examples row, and every grader passes its unit test
- [ ] Eight probes ran, each at `caps.usd` 0.50; the task sum is at most 5 USD and every session stands in the table
