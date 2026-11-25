---
id: C007-T-002
title: "Every form of a demo row in a full plan"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-02
status: done
depends_on: [C007-T-001]
implements: [C007-REQ-101, C007-REQ-102, C007-REQ-122]
satisfies_ac: [C007-AC-101.1, C007-AC-122.1]
verified_by: [C007-TS-101, C007-TS-142, C007-TS-143, C007-TS-145, C007-TS-146, C007-TS-156, C007-TS-157]
components: [C007-COMP-06]
risk_refs: [C007-RISK-001, C007-RISK-002, C007-RISK-022]
estimate: L
report: { commit: 9a9aea0, completed_at: 2026-11-25, notes: "Reader complete for a full plan (comments, fences, global items, wrapped reasons, cells and header of a table); 7 scenarios with 78 rows, each file compared with the spec; npm run check 10 of 10 PASS on the tree of the commit; one more build leaves the bundle unchanged" }
---

# C007-T-002 — Every form of a demo row in a full plan

## Intent

Make the reader of C007-T-001 complete for a full plan: comments, fences, global DoD items, wrapped reasons, every table form of
C007-IF-01 §2.4. The scenario tests get their helper, which compares the Examples rows with the spec (C007-ADR-004).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/chg007/outline.ts` | helper of C007-ADR-004 item 2 |
| add | `tests/integration/chg007/outline.test.ts` | supporting test of the helper: a missing row, an altered cell, an escaped pipe |
| add | `tests/integration/chg007/full-plan.ts` | the full plan fixture with named edits (C007-ADR-004 item 3) |
| add | `tests/integration/chg007/C007-TS-101.test.ts`, `C007-TS-142.test.ts`, `C007-TS-143.test.ts`, `C007-TS-145.test.ts`, `C007-TS-146.test.ts`, `C007-TS-156.test.ts`, `C007-TS-157.test.ts` | one test per Examples row (78 rows) |
| modify | `src/lint/demo-table.ts` | the pass of C007-ADR-001 item 2 and the two repetitions of item 3 |
| modify | `src/lint/rules/demo-001.ts` | the detail that names the first row and its absent parts |
| modify | `tests/unit/lint/demo-table.test.ts` | supporting tests of the pass |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt bundle |

## Preconditions

- C007-T-001 done.

## Step outline (no production code)

1. Write `outline.ts` and its test. It finds `acceptance.md` by `tests/helpers/spec-file.ts`, active or archived, and splits cells with the
   model's cell function.
2. Write the plan fixture and the seven test files; lint in process. Run them: the rows on comments, fences, global items and wrapped
   reasons fail.
3. Add the forward pass: a fence and a comment do not open inside each other; a line left without text is dropped with its number kept; a
   never-closed `<!--` is text; a fenced line and every other line without a leading pipe end the run, a comment line does not. Fence
   lines stay in place (trap of C007-ADR-001).
4. Add the global items of a `Scenarios` cell (`DOD-G-` with two or more digits, bounded as the model bounds an ID, with or without
   backticks; no change number) and the wrapper removal of `Reason` in any letter case.
5. Add the detail of C007-IF-01 §8, last row of its table: the parts are named in column order, those of the exception when one of
   `Reason` and `Why` is not empty, else those of the demo.
6. Run the rule's fixture pair and the whole suite, build, commit with the bundle.

## Verification

- `npm test -- chg007`
- `npm test -- unit/lint`
- `npm run check`
- `git status --porcelain plugins/architect/scripts` prints nothing after the commit and one more `npm run build`

## Done when

- [ ] The seven scenarios pass, one case per Examples row, and each file's rows equal those of the spec
- [ ] `src/lint/spec.ts`, `src/lint/engine.ts`, `src/lint/spec-facts.ts`, `src/lint/types.ts` and `src/model/` are unchanged
- [ ] The bundle is rebuilt and committed
- [ ] Progress reported
