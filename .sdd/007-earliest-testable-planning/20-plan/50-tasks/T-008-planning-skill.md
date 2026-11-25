---
id: C007-T-008
title: "Planning skill and planner agent"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-04
status: in-progress
depends_on: [C007-T-005]
implements: [C007-REQ-101, C007-REQ-102, C007-REQ-104, C007-REQ-105, C007-REQ-106, C007-REQ-108, C007-REQ-109, C007-REQ-110, C007-REQ-111, C007-REQ-112, C007-REQ-113, C007-REQ-114, C007-REQ-116, C007-REQ-119, C007-REQ-120, C007-REQ-126, C007-REQ-127]
satisfies_ac: [C007-AC-102.1, C007-AC-106.1, C007-AC-108.1, C007-AC-109.1, C007-AC-110.1, C007-AC-111.1, C007-AC-112.1, C007-AC-113.1, C007-AC-114.1, C007-AC-116.1, C007-AC-119.1, C007-AC-120.1, C007-AC-126.1, C007-AC-127.1]
verified_by: [C007-TS-103, C007-TS-111, C007-TS-114, C007-TS-115, C007-TS-117, C007-TS-119, C007-TS-122, C007-TS-125, C007-TS-127, C007-TS-133, C007-TS-137, C007-TS-139, C007-TS-153, C007-TS-154, C007-TS-164, C007-TS-165]
components: [C007-COMP-01, C007-COMP-02]
risk_refs: [C007-RISK-005, C007-RISK-007, C007-RISK-010, C007-RISK-011, C007-RISK-014, C007-RISK-015]
estimate: M
report: { commit: 7009fc3, completed_at: null, notes: "16 scenarios pass, one case per Examples row, and review points 1 to 5; planning skill body 15006 characters, structure checks without a size finding; targets folder and the frontmatter of the planner unchanged; npm run check 10 of 10" }
---

# C007-T-008 — Planning skill and planner agent

## Intent

Write the whole planner text once, for both profiles, before the first paid run reads it: slicing, catalogue and terms, the demo table,
`After`, the carrier task, the archive demo, the evidence place, the hand-off order, the revision and the lite plan. The rules of
C007-ADR-007 items 1 to 5 belong to it.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/planning/SKILL.md` | Strategy, Tasks, Hand-off and Lite plan sections extended; a section on demos added |
| modify | `plugins/architect/agents/sdd-planner.md` | body only: demo rows, carrier tasks, hand-off order by milestones, revision; the frontmatter stays |
| add | `tests/integration/chg007/C007-TS-103.test.ts`, `C007-TS-111.test.ts`, `C007-TS-114.test.ts`, `C007-TS-115.test.ts`, `C007-TS-117.test.ts`, `C007-TS-119.test.ts`, `C007-TS-122.test.ts`, `C007-TS-125.test.ts`, `C007-TS-127.test.ts`, `C007-TS-133.test.ts`, `C007-TS-137.test.ts`, `C007-TS-139.test.ts`, `C007-TS-153.test.ts`, `C007-TS-154.test.ts`, `C007-TS-164.test.ts`, `C007-TS-165.test.ts` | one test per Examples row |
| add | `tests/integration/chg007/review-points.test.ts` | cases 1 to 5 of C007-ADR-007 |

## Preconditions

- C007-T-005 done: `text-rule.ts` and the literal header lines exist.

## Step outline (no production code)

1. Write the 16 test files and cases 1 to 5; run them: they fail.
2. Write the skill text to the words of the scenarios. Mind the traps of C007-ADR-003: "one sub-section per task" in one piece, the heading
   texts of the two tables inside a sentence or a list item, the literal item texts of C007-IF-01 §5.1, §5.2 and §5.4 each in one block,
   the one catalogue table with exactly five rows.
3. Add the rules of C007-ADR-007: the meaning of the covered tasks (1), the archive task in the rule for `After` (2), and the three revision
   cases (3 to 5).
4. Extend the body of the planner agent by its duties, in short; the forms stand in the skill only. The text names no Claude tool, no path
   of the plugin and no construct without a mapping entry.
5. Measure the body (at most 24,000 characters) and run the checks that pin the texts: `skills-portability`, `agents-if09`, `constructs`, the
   structure and target checks.
6. Commit.

## Verification

- `npm test -- chg007`
- `npm test -- cap02`
- `npm test -- cap01`
- `node scripts/check/run.mjs`
- `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] The 16 scenarios pass, one case per Examples row, and review points 1 to 5 pass
- [ ] The skill body and the planner's preloaded skills are within the limits of C007-DOD-010
- [ ] `plugins/architect/targets/` and the planner's frontmatter are unchanged
- [ ] Progress reported
