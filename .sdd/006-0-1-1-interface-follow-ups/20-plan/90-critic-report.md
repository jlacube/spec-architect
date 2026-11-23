---
artifact: critic-report
change: CHG-006
phase: 20-plan
reviewed_ids: [C006-T-005, C006-T-007, C006-T-008, C006-T-009, C006-T-010, C006-TC-015, C006-TC-016, C006-TC-020, C006-TC-021, C006-TC-022, C006-TC-023, C006-TC-024, C006-TC-025, C006-TC-026, C006-TC-027, C006-TC-028, C006-TC-029, C006-RISK-001, C006-RISK-002, C006-RISK-004, C006-RISK-009, C006-RISK-010, C006-RISK-013, C006-RISK-014, C006-RISK-015, C006-RISK-016, C006-REQ-106, C006-REQ-108, C006-REQ-109, C006-REQ-110, C006-NFR-001, C006-AC-106.1, C006-AC-108.1, C006-AC-109.1, C006-AC-110.1, C006-TS-115, C006-TS-116, C006-TS-120, C006-TS-121, C006-TS-122, C006-TS-123, C006-TS-124, C006-TS-125, C006-TS-126, C006-TS-127, C006-TS-128, C006-TS-129, C006-DOD-001, C006-DOD-003, C006-DOD-004, DOD-G-03, DOD-G-06, DOD-G-07, C005-COMP-004, C005-COMP-005, C005-COMP-011]
---
# Critic report — CHG-006 20-plan

**Focused re-review of the revision for goal G-6 (step 7, 2026-11-23).** It covers the IDs that the revision added or
changed and the IDs linked to them (`reviewed_ids`), Strategy rules 1 to 7, the milestones, the work breakdown with the
critical path, rollout, observability, the notes under the Test mapping table, `handoff.md`, and `evidence/impact.md`
§ "Revision D-001". C006-T-001 to C006-T-004 and C006-T-006 were checked for one thing only: that their text is unchanged.

**Check of the fixes (step 7 run again, 2026-11-23).** Only CR-41 to CR-46 against the present text, and new problems that
those edits bring in: C006-T-005, C006-T-009, C006-T-010, C006-RISK-013 to C006-RISK-016, Strategy rule 2, Rollout,
`handoff.md`, and lines 415 to 460 of `evidence/impact.md`. The new findings are CR-47 and CR-48. Everything else is from
the first run; its line numbers are those of the text before the edits (in `plan.md` the same text now stands up to ten
lines further down). Line numbers in the Status lines of CR-41 to CR-46 and in CR-47 and CR-48 are of the present text.

**Read.** `git diff HEAD` of `20-plan/`, `change.md` and `ids.json`; `10-spec/spec.md` (Context, C006-REQ-106 to
C006-REQ-110, C006-TS-115, C006-TS-116, C006-TS-120 to C006-TS-129, coverage table, C006-NFR-001, Interfaces,
Architecture notes) and `10-spec/dod.md`; ideation §4 to §10; `20-plan/questions-log.md`; the constitution. Code and
tests, only to confirm claims: `src/cli/commands.ts`, `src/workspace/upgrade.ts`, `src/workspace/templates.ts`,
`src/workspace/change.ts`, `src/model/graph.ts`, `src/model/frontmatter.ts`, `src/io/paths.ts`, `src/tracking/task.ts`,
`src/gate/gate.ts`, `src/gate/critic-parse.ts`, `scripts/test.mjs`, `tsconfig.json`, the lite scaffold,
`tests/integration/cli/helpers.ts`, `template.test.ts` and `frontend.test.ts`, `tests/integration/cap01/TS-125.test.ts`,
`tests/integration/chg005/archived-fixture.ts` and `handoff-section.ts`, the untracked `C006-TS-115.test.ts` and
`C006-TS-116.test.ts`. Nothing was run but `sdd` and `git`.

**Tools.** `sdd lint 006 --phase 20-plan --json` and `sdd lint 006 --json`: 0 errors, 0 warnings, 0 info, with the plan
rules running (status `in-revision`). `sdd trace 006`: TR-01 to TR-05 100%, TR-06 10/10, TR-07 10/10, TR-08 28/28, TR-11
"yes", 4 open items (the ideation §10 markers). Both run again for the check of the fixes, with the same results.
`git diff --stat 148613d HEAD -- src plugins tests scripts` is empty.

**Numbering.** New findings start at CR-41, the next number that is free in all three reports of this change.

## Summary
Open findings, current state:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

| Finding | Severity | Status |
|---|---|---|
| CR-19 | major | resolved before the G3 approval of 2026-11-23 |
| CR-20, CR-21, CR-22, CR-23, CR-24, CR-25 | minor | resolved before the G3 approval of 2026-11-23 |
| CR-26 | blocker | resolved in the approved text (checked now) |
| CR-27, CR-28, CR-29, CR-30, CR-31 | minor | resolved in the approved text (checked now) |
| CR-41, CR-42, CR-43, CR-44, CR-45, CR-46 | minor | resolved in the present text (check of the fixes) |
| CR-47, CR-48 | minor | open |

**Result.** The plan implements C006-REQ-106 and C006-REQ-108 to C006-REQ-110 inside ideation §5 and can be executed as
written. No blocker or major finding is open. CR-41 to CR-46 are resolved; the failure routes of CR-42 can be executed,
and the note of CR-46 can be recorded as described, with one choice left open (CR-48). CR-47 and CR-48 are one clause
each; neither changes a requirement, a task cut, the code change or the scope, and neither needs an answer from P-01, so
neither stands in the way of G3.

## Findings

### CR-41 — C006-T-010 needs the two uncommitted files of C006-T-005, which depends on C006-T-010, but has no precondition on them and no route when one is missing
- **Severity:** minor
- **Refs:** C006-T-010, C006-T-005, C006-TC-015, C006-TC-016, C006-RISK-015
- **Evidence:** the need: "  3. Run `node scripts/test.mjs C006-TS-12` and then `node scripts/test.mjs C006-TS-116`, both on the unchanged code." — `20-plan/plan.md:437`; "and all 98 cases of R10 and the two rows of C006-TS-116 pass on the rebuilt bundle" — `:450`. The preconditions name only C006-T-009, a clean `src/cli/commands.ts` and bundle, and disk space: "- **Preconditions:** C006-T-009 done; `git status --porcelain -- src/cli/commands.ts plugins/architect/scripts/sdd.mjs` prints nothing" — `:433`. The order: "- **Depends on:** C006-T-001, C006-T-010" — `:320` (C006-T-005). The rule for a missing file stands only there: "when the files are in the working tree, read them against 1 and 2 and go to 3; a missing file is written again by them" — `:332`. The state: "?? tests/integration/chg006/C006-TS-115.test.ts" and "?? tests/integration/chg006/C006-TS-116.test.ts" (`git status --porcelain`). The runner stops only when no filter at all matches: "if (entries.length === 0) {" — `scripts/test.mjs:41`.
- **Why it matters:** C006-T-010 has a hidden dependency on untracked files of a task that comes after it. They are in the working tree today, but `git clean`, `git stash -u` or a worktree for the implementer removes them, and C006-RISK-015 covers only their being committed by another task. Then step 3 prints "no test files match" with exit code 1, which looks like the expected failure of both rows; R9 in step 4 runs without both files and reports nothing, because its other filters match; and the done-check cannot be met, while the steps that write the files again belong to a task that cannot start. This is the one place where a task can be blocked by its own order.
- **Suggested fix:** in the preconditions of C006-T-010: "`C006-TS-115.test.ts` and `C006-TS-116.test.ts` are in the working tree, uncommitted; a missing one is written first by steps 1 and 2 of C006-T-005 and stays uncommitted". In step 3, say that C006-TS-116 runs two cases and both fail, so an empty run does not count.
- **Status:** resolved: "a missing one is written first by steps 1 and 2 of C006-T-005, which need no result of C006-T-009 or of this task" (`20-plan/plan.md:438`; true, neither file imports the helper of C006-T-009), "a run that selects no file does not count as their failure" (`:442`), and the same rule in C006-T-009 (`:405`), C006-RISK-015 (`:618`) and `handoff.md:37-38`

### CR-42 — Step 4 of C006-T-010 calls every row that still fails "a departure of unchanged code": a fault in the new call, a stale bundle, D-001 itself and the workspace-lint test of R9 have no route
- **Severity:** minor
- **Refs:** C006-T-010, C006-RISK-013, C006-REQ-106, C006-REQ-108, C006-TS-116, C006-TS-120
- **Evidence:** "A row that still fails, with its workspace compared against the scenario text first, is a departure of unchanged code: restore the two files" and "C006-REQ-106 for C006-TS-116, C006-REQ-108 for an existing test of R9 or R5 that the fix breaks) and set this task `blocked`." — `20-plan/plan.md:438`. The code that C006-TS-116 and C006-TS-120 exercise is the call just changed: "  - modify `src/cli/commands.ts` › `changeProfile()`: its call of the upgrade (Strategy rule 6)" — `:430`. The open defect: "{ id: D-001, ref: C006-REQ-106, summary: "sdd change profile <NNN> full ignores .sdd/_templates/ overrides: both rows of C006-TS-116 fail" — `change.md:16`; the route of the ideation: "| the fix is larger than §5 allows; reopen D-001 with the test result |" — `00-ideation/ideation.md:192`. R9 runs "cap01/TS-125 cap01/TS-126 C005-TS-149 cli/frontend C006-TS-115 C006-TS-116" — `20-plan/plan.md:443`; that frontend file also lints the live workspace: "test("lint on a copy of this repository's workspace: every change whose current phase is approved has no error or warning that its gates did not waive"" — `tests/integration/cli/frontend.test.ts:172`.
- **Why it matters:** read by the word, a wrong folder in the one new call (for example the workspace root in place of its `.sdd` folder) or a forgotten `npm run build` is reported as a departure of unchanged code, reverted, and sent to P-01 as a scope question. For C006-TS-116 the step opens a second defect on the same requirement for the symptom of D-001, which is still open then; Strategy rule 7 and C006-T-007 speak of closing D-001 only. And the workspace-lint test fails when an approved phase of any change gets a finding (today `sdd lint 006` and `sdd lint 007` have none); that is no break by the fix, and the step does not say what to do, the gap that CR-30 closed for C006-T-007.
- **Suggested fix:** put the own edit first: "First check the edit against Strategy rule 6 and that the bundle was built after it; correct it and run step 4 again." Then the departure route as it stands, with two changes: for C006-TS-116 open no second defect (D-001 stays open and the output goes to the conductor, ideation §10), and an existing test that fails at HEAD too, or that names a finding in `.sdd/`, is reported to the conductor and fixed in no CHG-006 commit, as in C006-T-007 step 3.
- **Status:** resolved: four routes, the first that applies (`20-plan/plan.md:444-447`), own work first ("that is no departure, and no defect is opened", `:444`), no second defect for D-001 (`:446`; Strategy rule 2, `:41-42`), and one closing rule for the last three (`:448`). All can be executed: `sdd defect add` takes the defined ID C006-DOD-001 of an active change (`src/cli/commands.ts:279`), the restored files let a test run as at HEAD, the restart at step 1 meets its preconditions, and `blocked` to `in-progress` is allowed (`src/tracking/task.ts:18`). C006-RISK-013 and `handoff.md:34-36` agree

### CR-43 — `impact.md` tells the implementer that other first-run counts are a stale bundle or a changed fixture to report; C006-T-010 step 3 has a third case and goes on
- **Severity:** minor
- **Refs:** C006-T-010, C006-RISK-014
- **Evidence:** "An implementer who sees other counts on the first run before the fix has a stale bundle or a changed fixture, not a" / "result: report it. After the fix and `npm run build`, all 98 and the two rows of `C006-TS-116` must pass." — `20-plan/evidence/impact.md:420-421`. Against: "when the row and its workspace match the scenario text, the table was wrong for it: name the row and the cause in the commit message and go on to step 4, which decides." — `20-plan/plan.md:437`. The method of the table: "below is read from the code against the text of the scenario; it is inference unless an entry says it was run, and" / "none was." — `20-plan/evidence/impact.md:332-333`. The hand-off sends the implementer to that section first: "For C006-T-009, C006-T-010 and C006-T-005 read its section "Revision D-001" / "(2026-11-23)" first" — `20-plan/handoff.md:16-17`.
- **Why it matters:** two files of the same phase give two instructions for the same event, and the one read first is the stricter: it says that the table cannot be wrong, although it was read and not run. An implementer who follows it stops and reports where the task lets him go on.
- **Suggested fix:** end the sentence of `impact.md` with "or the table, which was not run, is wrong for that row: C006-T-010, step 3, says what to do".
- **Status:** resolved: "or the" / "table, which was not run, is wrong for that row: C006-T-010, step 3, says what to do" (`20-plan/evidence/impact.md:420-421`); step 3 now asks for the report before the edit of step 4 (`20-plan/plan.md:442`), as C006-RISK-014 and `handoff.md:39-41` do. One clause of step 3 was left behind: CR-47

### CR-44 — H17 shows the byte order mark itself (U+FEFF, invisible) where it asks for an escape, so the escape that three places of the plan point to is written nowhere
- **Severity:** minor
- **Refs:** C006-T-009, C006-T-010, C006-TC-024, C006-TS-124
- **Evidence:** "so the row joins with `"\r\n"` and prefixes" … "as an escape (the character itself must not stand in a source file; inference)" — `20-plan/evidence/impact.md:456`; between these two parts stands a pair of double quotes in backticks whose only content is the character U+FEFF (a search for that code point in the change folder finds this line only). The references: "a text given as lines and ending (LF, CRLF, after a byte order mark written as an escape; H17)" — `20-plan/plan.md:402`; "C006-TS-124 and C006-TS-125 hold the CRLF and byte-order-mark rows (H17" — `:436`; "row 13 after a byte order mark, written as an escape; H17" — `:553`.
- **Why it matters:** on screen the instruction reads as an empty string. An implementer who copies it gets either nothing, and then row 13 of C006-TS-124 is a shorter row 1, passes after the fix and tests no byte order mark, or the raw character in a test file, which the same sentence forbids. C006-RISK-014 names this fault ("a CRLF or byte order mark that the writer drops").
- **Suggested fix:** write the escape out in H17 (a backslash, `u`, `FEFF`), and in step 1 of C006-T-009 too. A check that costs one line: the row asserts that the first three bytes of the override it wrote are EF BB BF.
- **Status:** resolved: the six characters of the escape stand in H17 (`20-plan/evidence/impact.md:457`) and in step 1 of C006-T-009, with the assertion on the bytes EF BB BF (`20-plan/plan.md:407`); a search for the character itself in the change folder finds nothing

### CR-45 — C006-T-005 claims the committed bundle of C006-T-010 and blames that commit for a failure, but no step or command of it compares the bundle
- **Severity:** minor
- **Refs:** C006-T-005, C006-T-010, C006-RISK-001, C006-REQ-106
- **Evidence:** "- **Preconditions:** C006-T-001 and C006-T-010 done (this task runs on the committed bundle of C006-T-010)." — `20-plan/plan.md:331`; "passes on the committed bundle of C006-T-010" — `:343`; "A failing row of C006-TS-116 that passed in step 4 of C006-T-010 means that the commit of that task differs from what it tested: reopen C006-T-010" — `:335`; Verification has the two test files, R5 and the typecheck only — `:339-341`. C006-T-009 has the check: "`npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0, so the tests run the committed code." — `:400`.
- **Why it matters:** the tests run the bundle of the working tree. An interrupted coverage run or a build for another change in between (C006-RISK-001) gives a pass or a failure that says nothing about the commit, and step 3 then reopens the wrong task. The `done` report of this task is the signal to close D-001 (Strategy rule 7). R8 in a clean checkout catches it later, hence minor.
- **Suggested fix:** give C006-T-005 the precondition sentence of C006-T-009, and the same two commands as the first line of its Verification.
- **Status:** resolved: the build and the comparison are in the preconditions, with a route for each way they can fail (`20-plan/plan.md:335`), in step 3 before a failing row is read (`:339`) and first in Verification (`:343`); `handoff.md:79-80` says so too

### CR-46 — C006-RISK-016 is rated below the ideation rows it merges and leaves out their one medium case, and its release note has no one to carry it out of the archived plan
- **Severity:** minor
- **Refs:** C006-RISK-016, C006-T-010, C006-T-008
- **Evidence:** "installed 0.1.1 CLIs ignore overrides until the next release (ideation §9 rows 5 to 8) | medium | low |" — `20-plan/plan.md:609`. The rows: "An override of `stories.md` with another `id` or none can leave the capability undefined, and an `id` that is already defined gives a duplicate; the next lint reports them as TR-12 and TR-13 errors (E-123, E-127, E-128) | low | low, medium for the exception (the lint blocks the next gate until the file is corrected)" — `00-ideation/ideation.md:181`; "| Installed 0.1.1 CLIs ignore overrides at the upgrade until the next release (D-001) | high |" — `:184`. The mitigation: "the release note of the next release names the change (Rollout)" — `20-plan/plan.md:609`; "For that release's notes: a repository that overrides a full template which the upgrade reads" — `:145`. No artifact of CHG-003 or CHG-004 mentions CHG-006 (a search of both folders for `CHG-006` and `C006-` finds nothing), and the newest entry of `CHANGELOG.md` is "## 0.1.1" — `CHANGELOG.md:7`.
- **Why it matters:** P-01 accepted the rows at G1 with their ratings; the plan's register, which P-01 sees at G3, shows a lower one and drops the case that blocks a gate. The release note is the only mitigation that acts before a user meets the new refusal (ERR-CLI-016, "Internal error"), and after the archive it lies in a closed plan that the author of the next release has no pointer to. CHG-006 has no release of its own, so a CHANGELOG edit is outside ideation §5; a pointer is not.
- **Suggested fix:** rate C006-RISK-016 as the highest of its rows (likelihood high, impact medium) or keep row 5's exception as its own sentence with impact medium. For the note: name a carrier, for example "at the archive the conductor records it as an open item of the change that makes the next release", and in C006-T-008 step 6 a line that the final report names it.
- **Status:** resolved: rated high and medium, with the TR-12 and TR-13 case in the risk and in its trigger (`20-plan/plan.md:619`); the conductor carries the note (`:149-152`), and the final report of C006-T-008 names it and reminds the conductor (`handoff.md:95-97`). It can be executed: `00-ideation` is `not-started` in both changes (`change.md:9` of each), so no approval goes stale, and each ideation has the table "## 11. Open questions" with an owner column (`00-ideation/ideation.md:49-51` of each). Which of the two is left open: CR-48

### CR-47 — C006-T-010 step 3 still says that `impact.md` names two causes for other counts; since the CR-43 edit it names three
- **Severity:** minor
- **Refs:** C006-T-010, C006-RISK-014
- **Evidence:** "when the row and its workspace match the scenario text, the table was wrong for it, a third cause beside the two that `evidence/impact.md` names after the table." — `20-plan/plan.md:442`. Against: "An implementer who sees other counts on the first run before the fix has a stale bundle or a changed fixture, or the" / "table, which was not run, is wrong for that row" — `20-plan/evidence/impact.md:420-421`.
- **Why it matters:** the pointer does not match its target. The instruction is the same in both files, so nothing goes wrong; a reader who checks it looks for a fourth cause or takes one of the two files for the older one.
- **Suggested fix:** in step 3: "the table was wrong for it, the third cause that `evidence/impact.md` names after the table".
- **Status:** open

### CR-48 — The carrier of the release note is "the change that makes the next release", which no artifact settles, so at the archive the conductor cannot tell where to record it
- **Severity:** minor
- **Refs:** C006-RISK-016, C006-T-008
- **Evidence:** "when C006-T-008 reports the archive, the conductor records the note, with a link to this section in the archive, as an" / "open question in the `00-ideation` of the change that makes the next release, CHG-003 or CHG-004 (both not started at" — `20-plan/plan.md:150-151`. Open elsewhere: "it ships with the next planned release (CHG-003, CHG-004 or a joint one)" — `.sdd/007-earliest-testable-planning/00-ideation/decisions/DEC-005-release-and-proof.md:16`. The scope of CHG-004 names no release (`.sdd/004-cost-and-token-efficiency/change.md:29-37`). Where both changes keep such items today: "Carried from CHG-005 (P-01, 2026-11-17, Q-opencode-01" — `.sdd/003-opencode-release/change.md:32`, under "## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)" — `:29`.
- **Why it matters:** the step runs when C006-T-008 reports, and CHG-007 comes before either candidate, so the choice is likely still open then. A note recorded only in the change that releases second reaches users after they can meet the refusal, the case that the mitigation of C006-RISK-016 exists for. The other parts of the step can be executed (Status of CR-46).
- **Suggested fix:** one clause: "in both changes while it is not settled which releases first, as a deferred item owned by the conductor". The Inherited scope section of `change.md` serves as well: the ideation starts from it, and it stays outside every approval hash.
- **Status:** open

## Plan-specific checks of the brief
1. **No task blocked by its own order.** The Depends on fields, the work breakdown graph and the ordered list of the
   hand-off agree: C006-T-009, C006-T-010, C006-T-005, C006-T-007, C006-T-008 (TR-11 "yes"). Closing D-001 between
   C006-T-005 and C006-T-007 blocks neither: no precondition before C006-T-007 asks for it, and C006-T-007 and C006-T-008
   do. `blocked` to `in-progress` is an allowed transition (`src/tracking/task.ts:18`). The one conditional gap was CR-41,
   now resolved.
2. **No red-test commit on the branch.** The commit of C006-T-009 holds 31 cases that pass on the unchanged code; the
   commit of C006-T-010 holds the fix, the bundle and the eight files; the commit of C006-T-005 follows the fix; the
   failure route of C006-T-010 commits nothing. A revert of C006-T-010 is paired with one of C006-T-005, and the guard
   files then run with the helper of C006-T-009. A revert of C006-T-009 alone would leave the eight files without their
   helper, but git reports it as a conflict in `upgrade-fixture.ts`, which C006-T-010 changes.
3. **Report lines of C006-T-005.** Status, Completed at and Notes are context lines of the diff, unchanged; no Commit line
   was added.
4. **Done tasks.** The diff has no hunk inside C006-T-001, C006-T-002, C006-T-003, C006-T-004 or C006-T-006, nor in
   C006-TC-001 to C006-TC-014 and C006-TC-017 to C006-TC-019. `sdd gate show` lists those five tasks as modified since the
   G3 approval because of their report lines only (`git diff a6674d9 HEAD` of `plan.md`). `evidence/impact.md` has 288
   added lines and no deleted one.
5. **C006-TC-024 and C006-TC-025, split on line feeds only: sound.** The rule follows from the spec: the upgrade writes LF
   line endings (C006-REQ-109, Rationale; C001-NFR-404), and the rows of both scenarios list whole lines. A carriage
   return or a byte order mark left in the written file then fails the row, which is what rows 12 and 13 of C006-TS-124
   and row 2 of C006-TS-125 are for. By the code as read they pass: `toLines` removes both for the template and for the
   lite file (`src/model/frontmatter.ts:18`).
6. **C006-TC-028, "holds no" asserted before the run: sound.** Of the three facts of the Given this is the one whose
   failure would go unseen: if the change held the two new IDs of the scenario (`C001-REQ-909`, `C001-CAP-09`), rows 4 to
   6, 8 and 9 would be accepted for the reason of row 3. The other two facts, that the scaffold defines `C001-REQ-101` and
   only references `C001-CAP-01`, hold today (`plugins/architect/templates/lite/10-spec/spec.md:21`, `:27`), and the
   comparison treats a defined and a referenced ID alike (`src/workspace/upgrade.ts:170`), so a drift there would change
   the form of a row and no result.

## Rubric
Applied to the reviewed set only. The ideation, stories, requirements, NFR and acceptance rubrics do not apply to a plan.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 10/10; C006-REQ-106 by C006-T-005, C006-REQ-108 by C006-T-009 and C006-T-010, C006-REQ-109 and C006-REQ-110 by C006-T-010 |
| plan | P2 Each task has targets, verification and done-checks | CR-47 (a pointer in a step); CR-41, CR-42 and CR-45 resolved |
| plan | P3 Dependency graph acyclic, milestones coherent | pass: the stated graph is acyclic, and the exit criteria of the four milestones match their tasks; the hidden dependency of CR-41 is now a precondition with its route |
| plan | P4 Every scenario maps to a planned test | pass: TR-08 28/28; each row of C006-TC-020 to C006-TC-029 gives the Given, the Examples rows and the Then of its scenario |
| plan | P5 Risks cover the hotspots touched | pass: H13 to H22 have C006-RISK-001, -002, -004, -014, and the Refs of every changed risk equal the Risk refs of the tasks; CR-43, CR-44 and the rating part of CR-46 resolved |
| plan | P6 Rollout and rollback stated | CR-48 (which change carries the release note); rollback of the code change stated and consistent with rule 7 |
| plan | P7 ADRs for every remaining technical decision | pass: Strategy rule 6 decides who supplies the folder, with the rejected alternative and its reason; a lite plan has no ADR file |
| DoD (plan evidence steps) | O2 Evidence types fit the statements | pass: C006-T-007 step 4 names the new scenarios for C006-DOD-001 and DOD-G-07 |
| DoD (plan evidence steps) | O3 Global items referenced | pass: DOD-G-01 to DOD-G-07 in C006-T-007 and C006-T-008; DOD-G-06 with ten ADDED requirements, as `10-spec/dod.md:35-38` |

## Why no further findings
Two findings in the check of the fixes; by rubric section:

- **Plan.** Every edit was read against its finding, against the other places that state the same fact (Strategy rule 2,
  C006-RISK-013 to C006-RISK-016, `handoff.md` rules and reporting protocol, the Test mapping notes) and against the code
  that a route relies on. Apart from CR-47 they agree. The four routes of step 4 leave no failing case without one: the
  last is "Any other case", and a case that is D-001 cannot fall into it, since the first route that applies decides. The
  edits touch no target, dependency, estimate, count or Verified by field.
- **DoD.** No edit changes an evidence step. A defect opened by the second route of step 4 is against C006-DOD-001 and
  holds DOD-G-07 until it is closed, as C006-T-007 step 3 has it.

## Checked, not findings
- **Report before the fix (check of the fixes).** Step 3 of C006-T-010 asks for a report on every differing count, a
  corrected fixture included, and gives `blocked` as the channel. That stops the run each time and costs time only:
  `impact.md` asks for the same, the report needs no approval, and step 3 says who resumes the task.
- **Scope.** The code change is one call in `changeProfile` (Strategy rule 6), inside ideation §5; `ctx.root` is in scope,
  `changeNew` passes the same folder (`src/cli/commands.ts:413`), and `upgradeToFull` takes the option already
  (`src/workspace/upgrade.ts:175`). The folder equals the parent of the change folder for every branch that returns it, and
  an archived change is refused before the call. The component statuses follow the rule of the spec
  (`10-spec/spec.md:996-999`).
- **First-run table.** I worked the ten scenarios through the code: 15, 0, 0, 1, 13, 2, 1, 13, 9 and 1 rows fail first,
  55 of 98, and 43 pass. C006-TS-127 and C006-TS-129 fail because the run exits 0 today; row 7 of C006-TS-128 passes
  because the shipped file never holds the ID.
- **Figures.** 98 cases; 239 in all (140 + 98 + 1); 295 processes (97 × 3 + 4); critical path 5½ days (1 + 1 + 2 + ½ + ½ +
  ½), one implementer 8 days (one L, three M, six S), remaining chain 4½ days. All match their tasks.
- **Filters.** `C006-TS-12` selects C006-TS-120 to C006-TS-129 only; `cli/frontend` selects one file.
- **Impact facts spot-checked.** 24 files, 646 insertions and 9 deletions since `0be4891`; 14 commits; 20 files in
  `tests/integration/chg006/`; one caller of `upgradeToFull`; no test with files under `.sdd/_templates/full/` that runs the
  upgrade, C006-TS-116 apart.
- **Junction rows.** The confinement resolves links on both sides (`src/workspace/templates.ts:65-67`,
  `src/io/paths.ts:332-337`), and the test root is a real path (`tests/integration/cli/helpers.ts:48`), so row 15 of
  C006-TS-120 is used and row 3 of C006-TS-122 is not.
- **Final implementation commit.** With rule 7 the conductor's own `.sdd/` commits come between C006-T-005 and C006-T-007,
  so "the head commit" of C006-T-007 step 1 and "the commit of the last of" the tasks can differ. Either meets the Method
  of C006-NFR-001, as the first review found.

## Earlier findings
CR-19 to CR-25 are from the first review, CR-26 to CR-31 from the first re-review, both of 2026-11-23. Their full text, the
evidence of CR-19 to CR-25, the judgement on rules (a) and (b) and the earlier notes are in the report at commit `a6674d9`
(the G3 approval). Line numbers inside the evidence below are those of the text reviewed then; those in a Status line are
of the text before the CR-41 to CR-46 edits (the same text of `plan.md` now stands ten lines further down).

| Finding | Title (short) | Status |
|---|---|---|
| CR-19 | no type check before C006-T-007, and no route for a failed R8 | resolved |
| CR-20 | coverage figures need Node 22 | resolved |
| CR-21 | DOD-G-03 without a baseline | resolved |
| CR-22 | four figures not matching their sources | resolved |
| CR-23 | `impact.md` said that R1 and R2 fail first | resolved |
| CR-24 | reading order without E-46 to E-103 | resolved |
| CR-25 | plan linted while `20-plan` was `not-started` | resolved |

### CR-26 — Rule (a) of C006-T-008 narrows DOD-G-03: neither `dod.md` nor the constitution states it, so P-01 must adopt it
- **Severity:** blocker
- **Refs:** C006-T-008, C006-T-001, DOD-G-03
- **Evidence:** "a finding brought in by a commit of another change is listed with that commit and does not count." — `20-plan/plan.md:369`; "| DOD-G-03 | No new error-severity finding from `sdd lint` on this repository's `.sdd/` | command-output |" — `.sdd/_constitution/constitution.md:59`.
- **Why it matters:** the rule changed when a global DoD item passes; the plan could not decide that alone.
- **Suggested fix:** P-01 answers Q-dod-01; cite the answer in C006-T-008 step 5.
- **Status:** resolved (checked now): P-01 answered "Only CHG-006's findings (Recommended)" (`20-plan/questions-log.md:21`), and step 5 cites it, "read as P-01 answered Q-dod-01" (`20-plan/plan.md:509`); this revision does not touch the rule

### CR-27 — Rule (a)'s path list leaves out `registry.json` and `SDD.md`, and the commit test runs before C006-T-008 commits
- **Severity:** minor
- **Refs:** C006-T-008, DOD-G-03
- **Evidence:** "List every finding absent from the baseline with the commit that last changed its path (`git log -1 -- <path>`)." — `20-plan/plan.md:369`; "  ops.push({ file: ".sdd/registry.json, .sdd/SDD.md", op: "regenerate", id: change });" — `src/archive/plan.ts:407`.
- **Why it matters:** a finding that the archive caused in a root file would have been listed as another change's.
- **Suggested fix:** take the path set from the dry-run and apply the `git log` test to other paths only.
- **Status:** resolved (checked now): step 3 keeps "the archive path set of step 5, which includes `.sdd/registry.json`, `.sdd/SDD.md`" (`20-plan/plan.md:507`), and step 5 counts every finding in it whatever `git log` prints (`:510`)

### CR-28 — Rule (b) leaves an uncommitted archive in the working tree while P-01 decides, and does not say how CHG-006 ends under either option
- **Severity:** minor
- **Refs:** C006-T-008, DOD-G-03, DOD-G-07
- **Evidence:** "P-01 decides between undoing the uncommitted archive with git and a fix in a new change." — `20-plan/plan.md:369`.
- **Why it matters:** a gate commit of another change could have recorded CHG-006 as archived, and P-01's choice had no record.
- **Suggested fix:** undo at once, hold other gate commits, and state where P-01's choice is recorded.
- **Status:** resolved (checked now): the undo with its paths and checks (`20-plan/plan.md:512`), the record of P-01's choice (`:513`) and the hold on gate commits (`:507`)

### CR-29 — The rewritten order paragraph of `impact.md` says that only the marker rows fail first, but C006-TS-117 also fails until C006-T-006
- **Severity:** minor
- **Refs:** C006-TS-117, C006-T-006
- **Evidence:** "Every other new row passes before and after." — `20-plan/evidence/impact.md:95`.
- **Why it matters:** the paragraph sets the implementer's expectations.
- **Suggested fix:** name C006-TS-117 as the exception.
- **Status:** resolved (checked now): "The 21 are 20 marker rows and one skill-text scenario" (`20-plan/evidence/impact.md:93`)

### CR-30 — C006-T-007 step 3 has no route for an R8 failure that no CHG-006 task owns
- **Severity:** minor
- **Refs:** C006-T-007, C006-NFR-001, DOD-G-02
- **Evidence:** "Find the owning task, the CHG-006 task whose commit last changed the failing file (`git log -- <path>`)." — `20-plan/plan.md:334`.
- **Why it matters:** a fault of another change could have been fixed in a CHG-006 commit.
- **Suggested fix:** keep the task `blocked`, report to the conductor, fix nothing.
- **Status:** resolved (checked now): "When there is no owning task, because no CHG-006 commit changed the failing file" … "fix nothing in a CHG-006 commit." (`20-plan/plan.md:473`)

### CR-31 — C006-T-008 cites C005-REQ-112 for "no task or defect can be set on an archived change"; that rule is C005-REQ-117
- **Severity:** minor
- **Refs:** C006-T-008
- **Evidence:** "since no task or defect can be set on an archived change (C005-REQ-112)" — `20-plan/plan.md:369`.
- **Why it matters:** the reader found another rule at the cited ID.
- **Suggested fix:** cite C005-REQ-117 and C001-REQ-908.
- **Status:** resolved (checked now): "since a writing subcommand refuses an archived change (C005-REQ-117)" (`20-plan/plan.md:505`) and "(C005-REQ-117, C001-REQ-908)" (`:512`)

## Outside the reviewed set, for the conductor (no findings)
1. The Severity field of CR-26 held text after the word "blocker" in the last report. `sdd gate show` compares the whole
   value (`src/gate/critic-parse.ts:40`, `src/gate/gate.ts:142`), so it listed "0 blocker" while CR-26 was still open there.
   This report uses the plain word only.
2. CR-39 and CR-40 of the spec report are still `open` there, but the approved `10-spec/spec.md` has both edits (`:153`,
   `:269`).
