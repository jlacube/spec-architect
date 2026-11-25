---
id: C007-T-005
title: "Plan templates with the demo table and the Try it line"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-03
status: done
depends_on: [C007-T-003]
implements: [C007-REQ-103, C007-REQ-117, C007-REQ-118, C007-REQ-121]
satisfies_ac: [C007-AC-103.1, C007-AC-117.1, C007-AC-118.1, C007-AC-121.1]
verified_by: [C007-TS-105, C007-TS-106, C007-TS-135, C007-TS-136, C007-TS-140, C007-TS-141]
components: [C007-COMP-05, C007-COMP-06]
risk_refs: [C007-RISK-013]
estimate: M
report: { commit: 3708b21, completed_at: 2026-11-25, notes: "Three templates and test files only; six scenarios pass, one case per Examples row; lite-architecture.test.ts unedited. npm run check 9 of 10 in the run, the test step on its rerun on the same tree: the existing test output caps and timeout (shell.test.ts) failed once while its temp folder was removed (EBUSY on rmdir)" }
---

# C007-T-005 — Plan templates with the demo table and the Try it line

## Intent

Put the place of the demos into the three plan templates, with no ID in plain text. The comparison helper for shipped texts
(C007-ADR-003) is built here, where the first text scenarios need it.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/templates/full/20-plan/10-strategy.md` | section `## 4. Demos` of C007-IF-01 §10, directly after the milestones |
| modify | `plugins/architect/templates/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md` | the `Try it` line as the last line of Intent |
| modify | `plugins/architect/templates/lite/20-plan/plan.md` | `### Checkpoints` in Strategy; the `Try it` line as the last field of the task |
| add | `tests/integration/chg007/text-rule.ts`, `tests/integration/chg007/text-rule.test.ts` | helper of C007-ADR-003 with its own tests |
| add | `tests/integration/chg007/C007-TS-105.test.ts`, `C007-TS-106.test.ts`, `C007-TS-135.test.ts`, `C007-TS-136.test.ts`, `C007-TS-140.test.ts`, `C007-TS-141.test.ts` | one test per Examples row |

## Preconditions

- C007-T-003 done (C007-TS-141 needs the lite rule).

## Step outline (no production code)

1. Write `text-rule.ts` by items 1 to 4 of C007-ADR-003 with the tests of item 6. The rubric items of item 5 follow in C007-T-015.
2. Write the six scenario tests and run them: those on the templates fail.
3. Edit the three templates. The comments and header lines are the literal ones of C007-IF-01 §10; the comment stands below the heading, a
   blank line before the table, no row. The Milestones table, the four level-2 sections of the lite plan, the task headings and the task
   fields stay. No other template file changes, the hand-off ones included.
4. Run the tests that pin templates: `unit/workspace`, `lite-architecture`, `chg006` (one `status: draft` line, one title line, `## Strategy`),
   `cli/template`, `npm-build`, `cap11`. None of them is edited.
5. Build, so that the staged copies follow; commit.

## Verification

- `npm test -- chg007`
- `npm test -- unit/workspace`
- `npm test -- lite-architecture`
- `npm test -- chg006`
- `npm test -- npm-build`
- `npm run check`

## Done when

- [ ] The six scenarios pass, one case per Examples row
- [ ] No template text holds an ID of the workspace model outside backticks, and `lite-architecture.test.ts` passes unedited
- [ ] `git diff --stat` of the commit lists the three templates and test files only
- [ ] Progress reported
