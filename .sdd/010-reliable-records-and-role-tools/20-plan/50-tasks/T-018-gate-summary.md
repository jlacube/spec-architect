---
id: C010-T-018
title: "Gate summary with changes, open items, reviews and proposals"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-05
status: todo
depends_on: [C010-T-010, C010-T-011, C010-T-016]
implements: [C010-REQ-105, C010-REQ-114, C010-REQ-116, C010-REQ-208, C010-REQ-209]
satisfies_ac: [C010-AC-105.1, C010-AC-114.1, C010-AC-116.1, C010-AC-208.1, C010-AC-209.1]
verified_by: [C010-TS-115, C010-TS-116, C010-TS-146, C010-TS-147, C010-TS-148, C010-TS-149, C010-TS-150, C010-TS-151, C010-TS-159, C010-TS-222, C010-TS-223, C010-TS-224, C010-TS-225, C010-TS-226, C010-TS-227, C010-TS-228, C010-TS-229, C010-TS-231, C010-TS-232, C010-TS-233, C010-TS-266, C010-TS-403]
components: [C010-COMP-001, C010-COMP-005, C010-COMP-006]
risk_refs: [C010-RISK-002, C010-RISK-004, C010-RISK-021]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-018 — Gate summary with changes, open items, reviews and proposals

## Intent

Print the summary of C010-IF-006 §4: what changed since the approval, real figures per label, reviews and earlier phases, open items with their dates, proposed waivers, and what the old reader cannot read.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `gateSummary()` | the lines of §4 in their order; the lines of CHG-004 stay |
| modify | `src/gate/critic-parse.ts` | a new function for the entries not read and for tables (C010-IF-004 §7) |
| modify | `src/cli/commands.ts` › row `gate show` | `--propose` with `--propose-reason` |
| modify | `tests/integration/cap08/TS-801.test.ts` | the line `Files:` and the label `TR-05` of the line `Coverage` |
| add | `tests/integration/chg010/` | the scenarios above, with the rebuilt reports of `C-02` and `C-03` |

## Preconditions

- C010-T-010, C010-T-011 and C010-T-016 done.

## Step outline (no production code)

1. Write the scenario tests. Dates come from the test clock and from `85-open-items.md`.
2. Build the new reader function without a change of `criticFindings()`.
3. Build the lines. `gate show` writes nothing, also when it first sees a marker.
4. Compare the output of one fixture with the example of §4, line by line. Add both options to C010-TS-403.
5. Build and commit.

## Verification

- `node scripts/test.mjs chg010 cap08 chg004 chg005 chg007`
- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-018/`

## Done when

- [ ] The scenarios above pass
- [ ] Every cause that `gate show` names for a fixture is the one that `gate approve` refuses with, and the reverse
- [ ] No two figures share a label
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
