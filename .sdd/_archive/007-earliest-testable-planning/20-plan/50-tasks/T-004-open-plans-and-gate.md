---
id: C007-T-004
title: "Open plan statuses, stale plans and the gate"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-02
status: done
depends_on: [C007-T-003]
implements: [C007-REQ-124]
satisfies_ac: [C007-AC-124.1]
verified_by: [C007-TS-149, C007-TS-150, C007-TS-151, C007-TS-158, C007-TS-159, C007-TS-160]
components: [C007-COMP-06, C007-COMP-08]
risk_refs: [C007-RISK-001, C007-RISK-012, C007-RISK-017, C007-RISK-018, C007-RISK-021, C007-RISK-023]
estimate: M
report: { commit: "459e537", completed_at: 2026-11-25, notes: "Open plans and the plan gate: six scenarios, 42 cases pass; the rule is unchanged, src/gate and src/model too; npm run check 10 of 10; bundle of one more build equal; demo run gave its Expected result" }
---

# C007-T-004 — Open plan statuses, stale plans and the gate

## Intent

Prove when the rule speaks: in the four open statuses of both profiles, not in an approved, stopped or archived change, and the same in
`sdd lint`, the gate summary and both paths of an approval. `src/gate/` stays unchanged.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/chg007/gate-plan.ts` | builders of a gate-ready change per profile: approved plan, reopened plan, stale plan; a built workspace is shared by copy |
| add | `tests/integration/chg007/C007-TS-149.test.ts`, `C007-TS-150.test.ts`, `C007-TS-151.test.ts`, `C007-TS-158.test.ts`, `C007-TS-159.test.ts`, `C007-TS-160.test.ts` | one test per Examples row (42 cases) |
| modify | `src/lint/rules/demo-001.ts` | only where a row shows that the conditions of C007-T-001 step 4 are incomplete |
| modify | `plugins/architect/scripts/sdd.mjs` | only with a change of the rule |

## Preconditions

- C007-T-003 done.

## Step outline (no production code)

1. Write C007-TS-149 to C007-TS-151 on the plan fixtures of C007-T-002 and C007-T-003, in process; C007-TS-151 uses the copy that
   `workedExample()` of `plan-fixture.ts` makes, with the phase approved.
2. Write the gate builders: the approvals run through the bundle, never by an edited hash. Reuse the patterns of `cap08/gate-fixture.ts` and
   `chg005/lite-fixture.ts` without editing them.
3. Write C007-TS-158 to C007-TS-160 with the bundle: exit code, status in `change.md`, standard error, Gate log row and waivers.
4. A row that fails for a reason in `src/gate/` is a defect against C007-REQ-124, not an edit there.
5. Make the demo run, then commit with its evidence; with a change of the rule, the rebuilt bundle goes into the same commit. The check after the
   commit follows (`../handoff.md`, Rules, "Order").

## Verification

- `npm test -- chg007`
- `npm test -- cap08`
- `npm run check`
- `git status --porcelain plugins/architect/scripts` prints nothing after the commit and one more `npm run build`
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-004/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] The six scenarios pass, one case per Examples row
- [ ] `src/gate/` and `src/model/` are unchanged
- [ ] `npm run check` passes
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-004/`
