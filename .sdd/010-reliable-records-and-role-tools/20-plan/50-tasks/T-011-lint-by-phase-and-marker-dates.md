---
id: C010-T-011
title: "Lint by the phase of the rule, new files outside the graph, dates of markers"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-03
status: todo
depends_on: [C010-T-008]
implements: [C010-REQ-205, C010-REQ-209]
satisfies_ac: [C010-AC-205.1, C010-AC-209.1]
verified_by: [C010-TS-215, C010-TS-216, C010-TS-259, C010-TS-233]
components: [C010-COMP-001, C010-COMP-011]
risk_refs: [C010-RISK-001, C010-RISK-007]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-011 — Lint by the phase of the rule, new files outside the graph, dates of markers

## Intent

Build C010-IF-006 §1 and C010-IF-005 §6, and keep the files of C010-IF-003 §1 out of graph, lint and trace, LINT-SEC-001 apart.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/lint/engine.ts` | with a phase, a rule that declares another phase is left out; LINT-SEC-001 reads review files, the change questions log and the state log from a second source |
| modify | `src/model/graph.ts` › `listMarkdown()` | leaves out `reviews/`, `state-overview.md` and the change questions log |
| modify | `src/trace/` | column `Since` of `85-open-items.md` |
| modify | `src/cli/check.ts` | ` — settled at G<n>` |
| modify | `tests/integration/cap07/TS-716.test.ts` | the new column |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-008 done.

## Step outline (no production code)

1. Write the scenario tests with the later-phase fixture. C010-TS-233 gets the rows on `85-open-items.md` at the level of the trace; C010-T-018 adds what `gate show` prints.
2. Change the engine. The phase of a review file comes from its name; the state log and the change questions log belong to every phase.
3. Add the date. The file as it stood before the run is read first.
4. Run the lint benches on `fx-large` and compare with the last results; build and commit.

## Verification

- `node scripts/test.mjs chg010 cap07 unit/lint unit/model cap08 integration/cli`
- `node bench/lint.mjs`, `node bench/lint-quick.mjs` print `pass`; the result files are not committed
- `npm run check`

## Done when

- [ ] The scenarios above pass, C010-TS-233 for the rows named in step 1
- [ ] A review file, the overview page and the change questions log give no node, no edge and no finding but one of LINT-SEC-001
- [ ] The lint of this repository reports no error that the baseline of C010-T-001 lacks
