---
id: C007-T-007
title: "Upgrade carries the checkpoint table"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-03
status: done
depends_on: [C007-T-005]
implements: [C007-REQ-301, C007-REQ-302]
satisfies_ac: [C007-AC-301.1, C007-AC-302.1]
verified_by: [C007-TS-301, C007-TS-302, C007-TS-303, C007-TS-304, C007-TS-305, C007-TS-306, C007-TS-307, C007-TS-308, C007-TS-309, C007-TS-310, C007-TS-311, C007-TS-312, C007-TS-313, C007-TS-314, C007-TS-315, C007-TS-316, C007-TS-317]
components: [C007-COMP-07, C007-COMP-06]
risk_refs: [C007-RISK-001, C007-RISK-017, C007-RISK-018, C007-RISK-021]
estimate: M
report: { commit: eeaa487, completed_at: 2026-11-25, notes: "17 scenarios pass, one case per Examples row, with src/workspace/upgrade.ts unchanged since the G3 commit; IDs found by trace are counted as C001-TS-125 does (defined or referenced); npm run check 10 of 10; demo run gave its Expected result" }
---

# C007-T-007 — Upgrade carries the checkpoint table

## Intent

Prove that `sdd change profile <NNN> full` moves the checkpoint table unchanged and that its rows are read as rows of the full plan's demo
table. The upgrade code is expected to stay as it is (C007-REQ-301).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/chg007/upgrade-plan.ts` | the upgrade fixture of C007-CAP-03 (rows R1 to R4) with named edits, scaffolded by the CLI |
| add | `tests/integration/chg007/C007-TS-301.test.ts` to `C007-TS-317.test.ts` | 17 files, one test per Examples row |
| modify | `src/workspace/upgrade.ts` | only under step 4 |
| modify | `plugins/architect/scripts/sdd.mjs` | only under step 4 |

## Preconditions

- C007-T-005 done: the lite template scaffolds `### Checkpoints`.

## Step outline (no production code)

1. Write the fixture from the head of C007-CAP-03 acceptance. Rows of one Given share a built workspace by copy. The guidance comment is the one
   that the scaffold writes.
2. Write the 17 files with the bundle; in C007-TS-306 and C007-TS-308 compare the sets of IDs of `sdd trace 001`.
3. Run them with `src/workspace/upgrade.ts` as at the G3 commit and the new rule and templates in place. Expected: all pass.
4. **Only if a row fails there:** check the row against the spec text first. If the row is right, record the run in
   `docs/chg007-evidence.md` (commit, command, TS ID, output, the Then step that fails; C007-DOD-013), then change the upgrade, rerun the
   upgrade tests of `cap01`, `chg005` and `chg006`, rebuild the bundle and commit both. A failure whose cause is another file is a defect.
5. Make the demo run, then commit with its evidence.

## Verification

- `npm test -- chg007`
- `npm test -- cap01`
- `npm test -- chg006`
- `npm run check`
- `git diff --stat HEAD -- src/workspace/upgrade.ts` prints nothing, or the record of step 4 stands in `docs/chg007-evidence.md`
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-007/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] The 17 scenarios pass, one case per Examples row
- [ ] `src/workspace/upgrade.ts` is unchanged, or the run that required its change is recorded
- [ ] `npm run check` passes
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-007/`
