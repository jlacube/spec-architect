---
id: C010-T-040
title: "Eval cases of the critic and of written dates, with four trial runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-030, C010-T-036]
implements: [C010-REQ-101, C010-REQ-102, C010-REQ-602]
satisfies_ac: [C010-AC-101.1, C010-AC-102.1, C010-AC-602.1]
verified_by: [C010-TS-102, C010-TS-103, C010-TS-608]
components: [C010-COMP-015, C010-COMP-016, C010-COMP-017]
risk_refs: [C010-RISK-022, C010-RISK-023, C010-RISK-025]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-040 — Eval cases of the critic and of written dates, with four trial runs (cap 5 USD)

## Intent

Write the two cases of the real critic and the two on dates in files, and try each once. The rules of `10-strategy.md` §1, "Paid runs", bind the task; rule 8 gives the critic cases a cap of 1.50 USD, the date cases keep 0.50 USD.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg010/` | C010-TS-102 (2 cases) with the checks of C010-TS-103, C010-TS-608 (2) |
| modify | `evals/harness/caps.mjs`, `tests/integration/cap06/cap-exceptions.test.ts` | two rows for the cases of C010-TS-102 with the session cap 1.50 USD and no rerun cap, modelled on `C007-run-F`; the literal and the counts of the test; no other new row (C010-DOD-007) |
| add | `tests/unit/evals/chg010-critic-cases.test.ts` | each grader, a pass and a fail |
| add | `evals/results/`; modify `docs/chg010-evidence.md` | four result files, label `c010-t040`; the session table |

## Preconditions

- C010-T-030 and C010-T-036 done.

## Step outline (no production code)

1. Write the spec fixture as small as C010-TS-102 allows: few files, the four planted faults. The critic is started directly, with the brief that the conductor writes.
2. The grader looks up each quote at its file and line and reads the state log and the order of writes and registrations.
3. Add the two rows of `caps.mjs` before any session. Try the two critic cases first, each after the spend check with `--next-cap 1.50`. When a session ends at its cap, stop for P-01 before any counted run.
4. Try the two date cases after the spend check with `--next-cap 0.50`, then commit.

## Verification

- `node scripts/test.mjs unit/evals cap06/cap-exceptions`
- `node evals/harness/run.mjs evals/chg010/<case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t040 --task C010-T-040`

## Done when

- [ ] Four cases exist, each with a tested grader and one trial run that ended by itself
- [ ] Both critic sessions ran with `caps.usd` 1.50, the date sessions with 0.50; their cost stands in the table, and the task sum is at most 5 USD
