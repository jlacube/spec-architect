---
id: C007-T-015
title: "Plan rubric items on demos, and the check that no scenario test is missing"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-06
status: done
depends_on: [C007-T-006, C007-T-007, C007-T-009, C007-T-010]
implements: [C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205]
satisfies_ac: [C007-AC-201.1, C007-AC-202.1, C007-AC-203.1, C007-AC-204.1, C007-AC-205.1]
verified_by: [C007-TS-201, C007-TS-203, C007-TS-205, C007-TS-207, C007-TS-209]
components: [C007-COMP-04]
risk_refs: [C007-RISK-005, C007-RISK-010, C007-RISK-011, C007-RISK-016]
estimate: M
report: { commit: 081fa65, completed_at: 2026-11-25, notes: "Reopened by the first round of the blind review (79 of 81 rows, both failed rows on P11): a program that a set-up adds for its smallest check does not count against the reason foundation; with a supporting test (first commit 6992bed); npm run check 9 of 10 in the run, the coverage step on its rerun on the same tree after the existing test C002-TS-695 row 6" }
---

# C007-T-015 — Plan rubric items on demos, and the check that no scenario test is missing

## Intent

Add the five self-contained items to the plan rubric, with the rules 6 to 9 of C007-ADR-007, so that a critic who has the rubric alone can
judge demos. As the last task that writes scenario tests, it also adds the test that every untagged scenario has its file.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/critique-rubrics/SKILL.md` | items P8 to P12 in the section "Rubric — plan" |
| modify | `tests/integration/chg007/text-rule.ts`, `tests/integration/chg007/text-rule.test.ts` | the rubric items of C007-ADR-003 item 5 |
| add | `tests/integration/chg007/C007-TS-201.test.ts`, `C007-TS-203.test.ts`, `C007-TS-205.test.ts`, `C007-TS-207.test.ts`, `C007-TS-209.test.ts` | the five scenarios |
| modify | `tests/integration/chg007/review-points.test.ts` | cases 6 to 9 of C007-ADR-007 |
| add | `tests/integration/chg007/completeness.test.ts` | one file per untagged scenario of the three capabilities (C007-ADR-004 item 5) |

## Preconditions

- C007-T-006, C007-T-007, C007-T-009 and C007-T-010 done: their 66 scenario files exist.

## Step outline (no production code)

1. Extend the helper by the rubric items, write the five tests and cases 6 to 9; run them: they fail.
2. Write P8 to P12 in the order of C007-REQ-201 to C007-REQ-205, each a list item that starts with its number, in the layout of C007-ADR-007:
   each meaning in the item that uses it, the five checks in the item of C007-REQ-203, no item that names another by number, no text
   without a number after P12, no word of the planning skill, the glossary or an interface contract. P1 to P7 stay.
3. Add the rules: the last covered task "which its After names", a finding for another one (6), the n/a without a row that has Steps
   (7), the archive task only for an archive demo, any other demo run in it a finding (8). Case 9 asks for a section that names no other text.
4. Read the 81 rows of the review scenarios once against the text: each needs only words that the section holds.
5. Write the completeness test; it finds 71 scenarios. Check the sizes and the pinned texts. Commit.

## Verification

- `npm test -- chg007`
- `npm test -- cap02`
- `npm test -- cap01`
- `node scripts/check/run.mjs`
- `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] The five scenarios and review points 6 to 9 pass
- [ ] The completeness test finds a file for each of the 71 untagged scenarios
- [ ] The skill body and the critic's preloaded skills are within the limits of C007-DOD-010, and `sdd-critic.md` is unchanged
- [ ] Progress reported
