---
id: C007-T-009
title: "Phase-plan skill, steps 4 and 6"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-04
status: done
depends_on: [C007-T-008]
implements: [C007-REQ-107, C007-REQ-125]
satisfies_ac: [C007-AC-107.1, C007-AC-125.1]
verified_by: [C007-TS-112, C007-TS-163]
components: [C007-COMP-03]
risk_refs: [C007-RISK-005, C007-RISK-007, C007-RISK-015]
estimate: S
report: { commit: be68b19, completed_at: 2026-11-25, notes: "Both scenarios pass, one case per Examples row; eight step headings; the preloaded skills of the conductor have 47867 characters (46925 before); npm run check 10 of 10" }
---

# C007-T-009 — Phase-plan skill, steps 4 and 6

## Intent

Have the procedure of the planning phase decide the demos before the tasks are cut, and confirm or correct the demo runs when the
Ordered task list is written.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/phase-plan/SKILL.md` | text of steps 4 and 6 |
| add | `tests/integration/chg007/C007-TS-112.test.ts`, `tests/integration/chg007/C007-TS-163.test.ts` | one test per Examples row |

## Preconditions

- C007-T-008 done: the terms that this text uses stand in the planning skill.

## Step outline (no production code)

1. Count the characters of the bodies of the conductor's seven preloaded skills before the edit and write the number into the report note
   (`../30-impact/hotspots.md` §3, item 3).
2. Write the two test files; run them: they fail.
3. Extend step 4: the content of each demo, or of each demo exception without `After`, before the covered tasks. In a block that holds
   "before" and "covered tasks" the letters "after" stand only inside "other than After" (C007-ADR-003).
4. Extend step 6: the brief's outputs name the files that hold `After` and the demo runs, full and lite, and the planner confirms them
   and corrects those in another task.
5. Step 7 and the eight `## Step n — title` headings stay. Commit.

## Verification

- `npm test -- chg007`
- `npm test -- cap03`
- `npm test -- cap02`
- `node scripts/check/run.mjs`
- `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] Both scenarios pass, one case per Examples row
- [ ] The skill has exactly eight step headings, and the conductor's preloaded skills have at most 64,000 characters
- [ ] Progress reported
