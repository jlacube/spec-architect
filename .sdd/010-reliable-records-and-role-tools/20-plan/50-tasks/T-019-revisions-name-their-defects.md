---
id: C010-T-019
title: "Revisions name the defects that cause them"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-05
status: todo
depends_on: [C010-T-016]
implements: [C010-REQ-306, C010-REQ-307, C010-REQ-308]
satisfies_ac: [C010-AC-306.1, C010-AC-307.1, C010-AC-308.1]
verified_by: [C010-TS-316, C010-TS-317, C010-TS-318, C010-TS-319, C010-TS-320, C010-TS-321, C010-TS-322, C010-TS-323, C010-TS-324, C010-TS-325, C010-TS-326, C010-TS-327, C010-TS-330, C010-TS-332]
components: [C010-COMP-001, C010-COMP-006]
risk_refs: [C010-RISK-002, C010-RISK-004]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-019 — Revisions name the defects that cause them

## Intent

Build C010-IF-008 §4: a revision of `10-spec` or `20-plan` says which open defects cause it, and needs P-01's words when a cause is not confirmed.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `record()` | the checks on defects before every write of the event |
| modify | `src/cli/commands.ts`, `src/cli/errors.ts` | `--defect`, `--no-defect` on both revise commands; ERR-CLI-031, ERR-CLI-032; the end of the output line |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-016 done.

## Step outline (no production code)

1. Write the scenario tests. The counts of C010-TS-326 and C010-TS-327 use the function of CHG-004 for post-gate errors.
2. Build the checks in the order of C010-IF-009 §4, "Order": the parser's usage errors and the text files of the call (ERR-CLI-034) come first,
   then the pair `--defect` with `--no-defect` (ERR-CLI-003, C010-IF-008 §4) with the other required options and option pairs, then the text
   check of the front-end (ERR-CLI-037), then the defects, the sources and the log check. `--defect` and `--no-defect` take no text and are no
   marked rows.
3. Write the parts `Defects:` and `No defect causes it` into the row and the defects into the decision entry.
4. Build and commit.

## Verification

- `node scripts/test.mjs chg010 cap08 integration/gate chg004 unit/usage`
- `npm run check`

## Done when

- [ ] The scenarios above pass for both commands and both kinds
- [ ] A refusal writes nothing, the usage record included
