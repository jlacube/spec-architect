---
id: C010-T-055
title: "Guard recheck, reserve for up to three 10-run checks, and the eval record (cap 5 USD per check)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-035, C010-T-042, C010-T-043, C010-T-044, C010-T-045, C010-T-046, C010-T-047, C010-T-048, C010-T-049, C010-T-050, C010-T-051, C010-T-052, C010-T-053, C010-T-054]
implements: [C010-REQ-108, C010-REQ-207, C010-REQ-211, C010-REQ-214, C010-REQ-217, C010-REQ-409, C010-REQ-503, C010-REQ-602]
satisfies_ac: [C010-AC-108.1, C010-AC-207.1, C010-AC-211.1, C010-AC-214.1, C010-AC-217.1, C010-AC-409.1, C010-AC-503.1, C010-AC-602.1]
verified_by: [C010-TS-102, C010-TS-103, C010-TS-129, C010-TS-220, C010-TS-239, C010-TS-247, C010-TS-261, C010-TS-434, C010-TS-435, C010-TS-436, C010-TS-512, C010-TS-513, C010-TS-607, C010-TS-608]
components: [C010-COMP-012, C010-COMP-015]
risk_refs: [C010-RISK-011, C010-RISK-022, C010-RISK-024, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-055 — Guard recheck, reserve for up to three 10-run checks, and the eval record (cap 5 USD per check)

## Intent

Show that the counted runs stand for the final guards, settle standard cases that ended at 2 of 3, and close the record of C010-DOD-007. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg010-evidence.md` | result of the recheck; the table of all sessions with sums per task and in all; a row per case with class, counted runs and result |
| add | `evals/results/` | at most ten result files per check, labels `c010-t055a` to `c010-t055c`, when a case needs one |

## Preconditions

- The tasks under `depends_on` done; the transcripts of the counted runs are on this machine (`evals/results/transcripts/`, not committed).

## Step outline (no production code)

1. Run `node evals/chg010/guard-recheck.mjs` over every counted run with the final bundle. A case with a changed decision is counted again: in its own task, reopened, within that task's limit, or with P-01's word.
2. Run a 10-run check for each case at 2 of 3, a critic case apart, up to three (`10-strategy.md` §1, rule 3): each a batch with its own label and a limit of 5 USD. A fourth such case stops for P-01.
3. Close the table. Compare the sum of CHG-010 with 75 USD and report it.
4. Check each class against C010-ADR-001 and each cap against rule 1 and rule 8.

## Verification

- `node evals/chg010/guard-recheck.mjs` names no case, or each named case has new counted runs
- `node evals/harness/task-spend.mjs --label c010-t055a --task C010-T-055 --limit 5 --next-cap 0.50`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-055/`

## Done when

- [ ] All 24 cases are at their floor, or P-01 has decided on the ones that are not
- [ ] Every session of CHG-010 up to here stands in the table with result file, scenario, task and cost
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
