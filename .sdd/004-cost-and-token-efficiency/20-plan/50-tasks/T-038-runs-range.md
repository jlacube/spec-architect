---
id: C004-T-038
title: "Counted runs: range at the start of a phase and a correction, and the notice (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: done
depends_on: [C004-T-031, C004-T-027]
implements: [C004-REQ-114, C004-REQ-116, C004-REQ-121]
satisfies_ac: [C004-AC-114.1, C004-AC-116.1, C004-AC-121.1]
verified_by: [C004-TS-133, C004-TS-134, C004-TS-136, C004-TS-147]
components: [C004-COMP-010]
risk_refs: []
estimate: S
report: { commit: 11dc5414, completed_at: 2026-12-21, notes: "Counted runs: C004-TS-133, C004-TS-134 and C004-TS-136 3 of 3 each; C004-TS-147 6 of 6 graded runs; 3.4358 USD notional over 9 sessions" }
---

# C004-T-038 — Counted runs: range at the start of a phase and a correction, and the notice (cap 5 USD)

## Intent

Run the cases of C004-TS-133, C004-TS-134 and C004-TS-136 three times each, nine sessions, and grade C004-TS-147 on the
transcripts of the runs of the first two (C004-DOD-002). **Cap: 5 USD for the task, 0.50 USD per session.** The rules of
`10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | nine result files labelled `c004-t038` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010; per scenario its runs, result files and which count, C004-TS-147 included (C004-DOD-002) |

## Preconditions

- C004-T-031 done; C004-T-027 done after its step 11 (Q-notice-01); clean tree, bundle committed, texts unchanged since
  C004-T-029, `npm test` passing.

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t038 --task C004-T-038 --limit 5 --next-cap 0.50`.
2. Run each case three times; copy the table after each call. A failed run is recorded and the case's other runs go on; stop
   by rule 4 when a case can no longer reach 2 of 3. Pass no `--cap-exception` and run no row whose session cap in
   `evals/harness/caps.mjs` is above 0.50 USD (rule 2).
3. Grade C004-TS-147 on the six transcripts of C004-TS-133 and C004-TS-134; it has no session of its own.
4. Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs evals/chg004/<case file> --tier dev --runs <n> --auth subscription --label c004-t038 --task C004-T-038`
- `node evals/harness/task-spend.mjs --label c004-t038 --task C004-T-038 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] C004-TS-133, C004-TS-134 and C004-TS-136 passed 3 of 3 and C004-TS-147 passed on all six graded runs, or the result went to P-01 by rule 4
- [ ] Every session stands in the table with `caps.usd` 0.50 and the task sum is at most 5 USD
