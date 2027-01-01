---
id: C021-T-006
title: "Overlap line in the gate summary of the spec and of the plan"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-04
status: done
depends_on: [C021-T-005]
implements: [C021-REQ-106]
satisfies_ac: [C021-AC-106.1]
verified_by: [C021-TS-128, C021-TS-129, C021-TS-130, C021-TS-131, C021-TS-132]
components: [C021-COMP-002, C021-COMP-004]
risk_refs: [C021-RISK-001, C021-RISK-002, C021-RISK-004, C021-RISK-009]
estimate: M
report: { commit: 9f245aaf, completed_at: 2027-01-01, notes: "gate show prints one Overlap line per gate-side overlap at 10-spec and 20-plan; TS-128..132 pass; summary unchanged without an overlap; demo as expected; full check green" }
---

# C021-T-006 — Overlap line in the gate summary of the spec and of the plan

## Intent

P-01 should see at G2 and G3 that another active change cites the same living requirement, long before one of the two is archived. This task
prints one `Overlap` line per overlap in `sdd gate show`, from the module of C021-T-005. Contract: C021-IF-002 §1, gate side, and §2.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `gateSummary()` | the lines, for `10-spec` and `20-plan`, between the correction check and the usage lines |
| modify | `src/workspace/overlap.ts` | only if a gate-side row of C021-TS-128 to C021-TS-132 fails |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt |
| add | `tests/integration/chg021/` | `C021-TS-128.test.ts` to `C021-TS-132.test.ts`, with the overlap fixture of C021-CAP-01 |

## Preconditions

- C021-T-005 done.

## Step outline (no production code)

1. Write the overlap fixture of C021-CAP-01 beside that of C021-CAP-02. The two differ in their change numbers and living IDs.
2. Write C021-TS-128 and see it fail.
3. Call the module for the gate side and word the line as C021-IF-002 §2 gives it. Usage reading does not matter for it. `00-ideation` and a
   change that is not active get no line.
4. Write the other tests. C021-TS-129 also compares every other line of the summary with that of a workspace without the overlap, and
   checks that no file changes.
5. Rebuild, check, commit.

## Verification

- `npm run typecheck`
- `npm test -- chg021`
- `npm test -- cap08/TS-801 cap08/TS-805 chg005/C005-TS-146 chg004 chg007/C007-TS-160`: green without an edit
- `npm run check`: exit 0
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-006/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] C021-TS-128 to C021-TS-132 pass, each Examples row a case of its own
- [ ] Without an overlap the summary is the same as before
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-006/`
