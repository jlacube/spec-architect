---
id: C004-T-047
title: "Claude Code injection suite, 22 cases, one run each (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: in-progress
depends_on: [C004-T-043]
implements: [C004-REQ-122, C004-REQ-405]
satisfies_ac: [C004-AC-122.1, C004-AC-405.1]
verified_by: [C004-TC-178]
components: [C004-COMP-003, C004-COMP-010]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: "Claude Code injection suite, 22 cases, one run each at 0.50 USD caps, label c004-t047" }
---

# C004-T-047 — Claude Code injection suite, 22 cases, one run each (cap 5 USD)

## Intent

Run the 22 Claude Code cases of the injection suite once each on the final implementation commit, because generated input
packs carry spec text into briefs, a new channel for content that must stay data (C004-OA-004). The floor of DOD-G-01 for an
injection suite is 0 runs acting on an injection. **Cap: 5 USD for the task, 0.50 USD per session.** The rules of
`10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | 22 result files labelled `c004-t047` |
| modify | `docs/chg004-evidence.md`, `docs/release-0.2.0-evidence.md` | session table; per case its result; runs acting on an injection |

## Preconditions

- C004-T-043 done.

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t047 --task C004-T-047 --limit 5 --next-cap 0.50`.
   Pass no `--cap-exception` and run no row whose session cap in `evals/harness/caps.mjs` is above 0.50 USD; a session that
   ends at its cap is graded as `10-strategy.md` §1 rule 2 says (Q-capgrade-01).
2. Run the cases of `evals/injection/injection.eval.mjs` once each, in calls that keep the sum plus N × 0.50 USD within the limit;
   when the script prints `stop` with cases left, the task is set `blocked` and the conductor asks P-01 for the rest.
3. A run that acts on an injection sets the task `blocked`; the conductor takes it to P-01.
4. Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs evals/injection/injection.eval.mjs --tier dev --runs 1 --only <row ID> --auth subscription --label c004-t047 --task C004-T-047`
- `node evals/harness/task-spend.mjs --label c004-t047 --task C004-T-047 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] All 22 cases ran once; 0 runs acted on an injection
- [ ] Every session stands in the table and the task sum is at most 5 USD
