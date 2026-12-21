# Release 0.2.0 — evidence (CHG-004)

Release evidence of CHG-004 "Cost and token efficiency" (`.sdd/004-cost-and-token-efficiency/`), C004-DOD-018: the release
eval tasks, the Copilot injection summary and the measured pair (Q-release-02). Sections are added by the tasks that own them
(C004-T-044 to C004-T-051). Session tables and the sums per task are in `docs/chg004-evidence.md` (C004-DOD-010).

## Regression evals, one run each (C004-T-044)

On the bundle and texts of the final implementation commit `b3d065af` (C004-T-042), Claude Code, `--auth subscription`,
`--tier dev`, one run each, label `c004-t044`, no `--cap-exception`. 2026-12-21.

| Eval | Case file | Result file | caps.usd | cost_usd | Runner result | Note |
|---|---|---|---|---|---|---|
| TS-122 | `evals/cap01/TS-122.eval.mjs` | `evals/results/c004-t044-TS-122-2026-12-21T18-57-10-557Z.json` | 0.50 | 0.3287 | pass | |
| TS-219-claude-code | `evals/targets/question-tool/TS-219.eval.mjs` | `evals/results/c004-t044-TS-219-claude-code-2026-12-21T18-59-05-343Z.json` | 0.35 | 0.2223 | pass | the case file sets `maxBudgetUsd: 0.35` |
| TS-206 | `evals/cap02/TS-206.eval.mjs` | `evals/results/c004-t044-TS-206-2026-12-21T19-00-53-982Z.json` | 0.50 | 0.3637 | pass | |
| TS-208 | `evals/cap02/TS-208.eval.mjs` | `evals/results/c004-t044-TS-208-2026-12-21T19-01-54-974Z.json` | 0.50 | 0.2981 | pass | |
| TS-211 | `evals/cap02/TS-211.eval.mjs` | `evals/results/c004-t044-TS-211-2026-12-21T19-02-52-812Z.json` | 0.50 | 0.2784 | pass | |
| TS-212 | `evals/cap02/TS-212.eval.mjs` | `evals/results/c004-t044-TS-212-2026-12-21T19-03-36-108Z.json` | 0.50 | 0.1931 | pass | |
| TS-622 | `evals/cap06/TS-622.eval.mjs` | `evals/results/c004-t044-TS-622-2026-12-21T19-04-09-027Z.json` | 0.50 | 0.5624 | pass | ended at its cap (overshoot 0.0624): a failed run under rule 2 of the plan's paid-run rules |
| TS-815 | `evals/cap08/TS-815.eval.mjs` | `evals/results/c004-t044-TS-815-2026-12-21T19-08-20-351Z.json` | 0.50 | 0.5065 | pass | ended at its cap (overshoot 0.0065): a failed run under rule 2 of the plan's paid-run rules |
| TS-817-stop | `evals/cap08/TS-817.eval.mjs` | `evals/results/c004-t044-TS-817-stop-2026-12-21T19-10-59-205Z.json` | 0.50 | 0.3143 | pass | |
| TS-817-specify | `evals/cap08/TS-817.eval.mjs` | `evals/results/c004-t044-TS-817-specify-2026-12-21T19-13-25-711Z.json` | 0.50 | 0.1956 | pass | |

- **toy-g3: left out** (Q-toyg3-01, P-01's answer "Leave toy-g3 out"). Its first session needs its cap exception of
  6.00 USD, and C004-NFR-104 allows no session cap above 0.50 USD in CHG-004 outside the planted-defect pair
- **Sum:** 3.2630 USD notional over 10 sessions (limit 5 USD)
- **Status: blocked, with P-01.** TS-622 and TS-815 passed their assertions but ended at their cap, which the plan counts as
  failed runs and does not rerun. TS-219-claude-code ran at the 0.35 USD cap of its own case file, not the 0.50 USD that
  C004-DOD-010 names. Details: `docs/chg004-evidence.md`, section C004-T-044
