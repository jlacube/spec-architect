---
id: C010-T-037
title: "Existing eval cases carried over to the new forms"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-029, C010-T-036]
implements: [C010-REQ-101, C010-REQ-214]
satisfies_ac: [C010-AC-101.1, C010-AC-214.1]
verified_by: [C010-TS-101, C010-TS-248]
components: [C010-COMP-015, C010-COMP-016]
risk_refs: [C010-RISK-026]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-037 — Existing eval cases carried over to the new forms

## Intent

Keep the eval cases of earlier changes usable: graders that open `90-critic-report.md` or match `--note` read the new forms, and a fixture with an old report stays an old-report change on purpose. No paid session runs here.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `evals/cap07/`, `evals/cap08/`, `evals/targets/gate/`, `evals/injection/`, `evals/harness/fixtures.mjs` | the graders and fixtures of `30-impact/regression-set.md` §6 |
| modify | `evals/cap02/`, `evals/cap03/`, `evals/cap06/`, `evals/chg005/`, `evals/chg007/` | only where a fixture or a grader names a changed form |
| add | `tests/unit/evals/` | each changed grader on synthetic transcripts, a pass and a fail |

## Preconditions

- C010-T-029 and C010-T-036 done.

## Step outline (no production code)

1. List every case of regression set §6 with what it reads and what it needs: new form, old-report fixture, or nothing.
2. Change the ten sessions of the release set and the injection suite first, then the others. A grader accepts a gate answer by text and by file.
3. Change no expected behaviour: a case whose expectation would change goes to the conductor.
4. Test the graders and commit; the list goes into `docs/chg010-evidence.md`.

## Verification

- `node scripts/test.mjs unit/evals cap06/cap-exceptions`
- `npm run check`

## Done when

- [ ] Every case of the list is changed or marked as unaffected with its reason
- [ ] The graders of the release set and of the injection suite pass their unit tests
