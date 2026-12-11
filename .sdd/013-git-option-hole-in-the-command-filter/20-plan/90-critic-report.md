---
artifact: critic-report
change: CHG-013
phase: 20-plan
reviewed_ids: [C013-T-002, C013-T-005, C013-T-006, C013-T-007, C013-TC-027, C013-TC-031, C013-TC-035, C013-TC-036, C013-TS-127, C013-TS-132, C013-REQ-107, C013-REQ-109, C013-NFR-001, C013-DOD-001, C013-DOD-004, C013-DOD-005, C013-DOD-006, C013-RISK-010]
---
# Critic report — CHG-013 20-plan

Revision 2, focused review of 2026-12-11: the plan lines for C013-REQ-109 and D-005 and what they touch.

**Earlier reviews.** The first review, re-review 1 and the three sections of Revision 1 stand in this file at commit `2ceb1b4` (there also the way to the older versions). CR-1 to CR-12 are shortened here to severity, refs and
status; their evidence, reason and suggested fix stand in the same commit.

**Line numbers** of CR-13 and of "Revision 2": the version now in revision.

`sdd lint 013`: 0 errors, 0 warnings. `sdd trace 013`: 100 % for TR-01 to TR-08, 32 of 32 scenarios with a test case, acyclic task graph. Everything was checked by reading; nothing was run.

## Summary
Open findings after the review of Revision 2. CR-1 to CR-12 (4 major, 8 minor) are resolved; CR-13 is new.

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 0 |

## Findings

### CR-13 — The rule on pushes is already met, so a push today would publish the new gap before its fix
- **Severity:** major
- **Refs:** C013-DOD-006, C013-T-002, C013-T-006, C013-RISK-010
- **Evidence:**
  - "**No push.** Nobody pushes before C013-T-002, C013-T-003 and C013-T-004 are committed on `main`" — `20-plan/handoff.md:49`; the same condition in `20-plan/plan.md:158-159`, and "Trigger: a push before C013-T-004 is committed" — `20-plan/plan.md:577`
  - all three have their commits: `7bde8a4`, `3588474`, `3588474` — `20-plan/plan.md:265`, `:316`, `:362`
  - "for each commit of C013-T-002 to C013-T-004 that the evidence file names" and "lists all three" — `20-plan/handoff.md:89-90`; four commits of CHG-013 change `src/hooks/guard-bash.ts` today (`7bde8a4`, `da6c61d`, `f1327c0`, `3588474`), and the new one will be the fifth
- **Why it matters:** The folder of the change describes the memory folder gap from the gate commit of this revision on, and the guard commit follows some hours later. In between every session that reads the rule finds its condition met. The repository is public, and the question that P-01 answered says that the text "must not be pushed before its gaps are closed"
  (`10-spec/questions-log.md:53`). C013-DOD-006 would show the fault only after the push. Today no remote branch known here holds a commit of the folder.
- **Suggested fix:** Write in the three places: "before the guard commit for C013-REQ-109 is on `main`". In "After the last task" take each commit of CHG-013 that changes `src/hooks/guard-bash.ts`, and "lists all of them" in place of "lists all three".
- **Status:** open

### CR-1 — The OpenCode replay runs the new refused spellings for real, against the safety rule of the hand-off
- **Severity:** major
- **Refs:** C013-T-002, C013-T-003, C013-T-004, C013-RISK-003
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-2 — A defect of letter D has no way from its decision to the built rule, and can block C013-T-003 and C013-T-004
- **Severity:** major
- **Refs:** C013-T-001, C013-T-003, C013-T-004, C013-T-006, C013-RISK-001, C013-REQ-105, C013-REQ-106
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-3 — The new tests pass the option `caller` two tasks before it exists, so C013-T-002 and C013-T-003 do not typecheck
- **Severity:** major
- **Refs:** C013-T-002, C013-T-003, C013-T-004, C013-TC-001, C013-IF-001
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-4 — The sample of the replay adapters is extended in C013-T-003 with cases that exist only from C013-T-004 on
- **Severity:** minor
- **Refs:** C013-T-003, C013-T-004, C013-IF-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-5 — The plan shows two of the JSON escapes as the invisible characters themselves
- **Severity:** minor
- **Refs:** C013-TC-006, C013-TC-010, C013-IF-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-6 — Nothing proves that the reports come from the committed bundle when the guard changes after the replays
- **Severity:** minor
- **Refs:** C013-DOD-005, C013-TC-033, C013-T-006
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-7 — The commands after the push prove only one half of C013-DOD-006
- **Severity:** minor
- **Refs:** C013-DOD-006, C013-T-006, C013-RISK-010
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-8 — The one run that is to prove "no tracked file, no pager" cannot fail
- **Severity:** minor
- **Refs:** C013-T-001, C013-RISK-003, C013-NFR-002
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-9 — The safety rule leaves out the bench that C013-T-003 orders, and its reason does not hold there
- **Severity:** minor
- **Refs:** C013-T-003, C013-RISK-003, C013-RISK-009
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-10 — The paragraph on the decided defects leaves out D-003, so the implementer has two orders for the same word
- **Severity:** major
- **Refs:** C013-T-004, C013-T-006, C013-REQ-103, C013-REQ-105, C013-RISK-001
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-11 — What list C of the record means for C013-T-004 after the revision is not said
- **Severity:** minor
- **Refs:** C013-T-004, C013-T-001, C013-TC-011, C013-DOD-001
- **Status:** resolved — full text at commit `2ceb1b4`

### CR-12 — Step 2 of C013-T-003 leaves the mark off two rows that need it
- **Severity:** minor
- **Refs:** C013-T-003, C013-TC-012, C013-RISK-009
- **Status:** resolved — full text at commit `2ceb1b4`

## Revision 2
Reviewed: the set in `reviewed_ids`. Result: new are 0 blocker, 1 major and 0 minor.

- **Order.** Right. C013-T-002 comes first, because statement 5 of `SAFETY.md` is true only once the guard refuses the script. C013-T-003 and C013-T-004 stay `done`: the new check stands in `sddCli()`, and nothing that they built has to change for it. The commit of C013-T-005 is then the last implementation commit, so step 2 of C013-T-006 (the clean checkout), the counts and the bench run on the final state.
- **C013-T-006.** Step 1 stays true: the new guard commit holds bundle, corpus and reports. The reviews may be limited to the changed parts, because the two commits touch neither the other statements of C013-TS-127 nor the behaviour behind them. With that C013-DOD-004 still holds for the final commit.
- **Numbers.** 323 rows is right: 317 in the approved version (C013-TS-112 has 27 since CR-21 of the spec report) and 6 of C013-TS-132, in thirteen outlines. 86 places is right: 9 + 36 + 18 + 4 + 2 + 2 + 12 + 3.
- **Green check at the edit of the spec.** By reading, the edit breaks no test of today. The files that read the spec take the scenarios they name, and none names C013-TS-132 or C013-TS-127 yet.
- **Replays.** The new cases have `node` as their first word, so "Check before the OpenCode replay" stays as it is. The native rules of OpenCode refuse the allowed row too, which adds one to the number of expected differences.
- **What the open findings of the spec report would change here.** CR-24: two more rows, so 325 (`plan.md:530`); the targets in `plan.md:75` and `:234`; one more folder in C013-TC-036. CR-25: the words in `plan.md:380`. CR-26: nothing.

For the implementer, no findings:

- `rows()` in `tests/guards/shell-forms.test.ts:31-55` reads a column `rule`; C013-TS-132 has a column `result` with "denied with rule …" and "allowed". The helper has to read that too, or rows 4 and 6 fail. The fixed number 84 in line 154 becomes 86.
- The bullet that "becomes statement 5" (`plan.md:375`) also says "and not a path built from variables or wildcards" (`SAFETY.md:56`). That part is still true and should stay.
- The comment above `sddCli()` names `.sdd/` as the one folder that agents can write (`src/hooks/guard-bash.ts:164`).

## Rubric
State after Revision 2.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: C013-REQ-109 by C013-T-002, the new sentence and statement 5 by C013-T-005 |
| plan | P2 Each task has targets, verification and done-checks | pass: both reopened tasks name their new targets; the "Done when" lists hold for them as they stand |
| plan | P3 Dependency graph acyclic, milestones coherent | pass |
| plan | P4 Every scenario maps to a planned test | pass: 32 of 32, C013-TS-132 by C013-TC-036 |
| plan | P5 Risks cover the hotspots touched | CR-13 (trigger of C013-RISK-010) |
| plan | P6 Rollout and rollback stated | CR-13 |
| plan | P7 ADRs for every remaining technical decision | n/a: the decision stands in C013-IF-001 and in round 3 of the questions log |
| dod | O1 Every REQ and NFR covered | pass: C013-DOD-001 covers C013-REQ-109 |
| dod | O2 Evidence types fit the statements | pass: C013-DOD-006 itself covers each commit that changes the guard |
| dod | O3 Global items referenced | pass: DOD-G-06 counts nine requirements |

## Why no further findings
**Plan.** Every line that names C013-REQ-109, C013-TS-132, C013-TC-036, statement 5, the exception for the skill, a row count or a range of requirements was read against the spec and against the code and the tests that the two commits change. The new check is one more condition in a function that has the same check for `.sdd/`, so it needs no task, file or
order of its own. C013-TC-036 tests what the rows cannot show (link, letter case, short name, a linked memory folder) with a script that only prints a word, and it plants that script in a temporary repository only. The closing steps cover bundle, corpus and reports in one commit.

**DoD.** The range in C013-DOD-001, count (c) of C013-DOD-002 and the number in DOD-G-06 follow the new requirement. C013-DOD-003 and C013-DOD-005 need no change: the record of the shells is not concerned, and the reports are written again with the guard commit.
