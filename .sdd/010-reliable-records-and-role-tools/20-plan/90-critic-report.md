---
artifact: critic-report
change: CHG-010
phase: 20-plan
reviewed_ids: [C010-T-001, C010-T-002, C010-T-004, C010-T-005, C010-T-006, C010-T-015, C010-T-016, C010-T-018, C010-T-022, C010-T-023, C010-T-024, C010-T-025, C010-T-055, C010-T-062, C010-ADR-001, C010-ADR-003, C010-RISK-004, C010-RISK-009, C010-RISK-016, C010-RISK-018, C010-RISK-020, C010-RISK-022, C010-RISK-025, C010-RISK-028, C010-RISK-029, C010-RISK-032, C010-M-06, C010-M-09, C010-TC-096, C010-TC-206, C010-TC-207, C010-TC-210, C010-TC-211, C010-TC-236, C010-TC-260, C010-TC-269, C010-TC-293, C010-DOD-012, C010-DOD-013]
---
# Critic report — CHG-010 20-plan

First critique of the plan and re-review 1, both 2026-12-11. `sdd lint 010 --phase 20-plan` reports 0 errors, 0 warnings, 0 info on both texts; `sdd trace 010` gives every requirement a task, every scenario a test case
and an acyclic graph. The first critique covered the whole plan; the set of the re-review stands in the frontmatter.

**Paths.** A path without a root is below `.sdd/010-reliable-records-and-role-tools/20-plan/`; `T-nnn` stands for the file of that task in `50-tasks/`. `SPEC/` is `../10-spec/`, `C4/` is
`.sdd/004-cost-and-token-efficiency/`. IDs of earlier changes stand in backticks.

## Limitations
- Nothing was run but the lint, the trace and read verbs of git. Statements on tests and benches were read in the working tree.
- First critique, read in full: strategy, work breakdown, test plan, risks, rollout, observability, hand-off, questions log, the five ADRs, the three impact files, C010-T-001 to C010-T-042, C010-T-054 to C010-T-058,
  C010-T-061 to C010-T-065 and two of the six options analyses. Not opened: C010-T-043 to C010-T-053, C010-T-059 and C010-T-060.
- HEAD moved from `c5159ac` to `ee806cd` while the plan was written and reviewed (`C013-T-004` is done).
- The list of tests in CR-1 comes from a search for the forms that change. It is not claimed to be complete.
- The evidence of CR-1 to CR-8 quotes the text of the first critique; lines have moved since. The plan is not in git yet, so no diff was possible: what changed was taken from the brief and from the quotes of the findings.
- What newer versions of git do with hooks that are set in the configuration (CR-11) is general knowledge, not looked up.

## Summary
Open findings after re-review 1. CR-1 to CR-8 are resolved; CR-9 to CR-12 are new.

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

**For G3.** CR-9 needs a word of P-01 or two more reserve tasks, because the plan now lets one task pass the limit of 5 USD that he was told twice. CR-10 to CR-12 are one sentence or a few cells each and best go with it.

## Re-review 1

**Set.** CR-1 to CR-8 with their Refs and everything that the fixes touched (frontmatter). Read against C010-IF-010 §4, C010-TS-230, C010-TS-440, C010-TS-441, C010-TS-444, C010-TS-445, C010-TS-519, the schema of a state log entry,
`bench/faults.mjs`, `C004-ADR-005` and the scenarios of `C004-REQ-301` to `C004-REQ-312`.

**Result.** All eight fixes hold. They brought one major (CR-9) and three minors (CR-10 to CR-12).

| Point of the brief | Result |
|---|---|
| Five rows, "Changed forms", the rule in `handoff.md`, the step in C010-T-001 | Hold. The table was read against the scenarios that CHG-004 still has to build: their revisions name no open defect, so C010-REQ-306 changes none of them, and their pack tests stay by C010-T-020. One list still forbids what the rule allows: CR-12 |
| `bench/faults.mjs` in C010-T-016 | The files and the command are named, and C010-T-015 claims nothing any more. The rule by which the bench compares cannot pass the new files: CR-10 |
| Up to three 10-run checks | Enough for the case of CR-4. The limit: CR-9 |
| C010-T-025 for both answers | Holds. C010-M-06 and C010-RISK-020 say the same |
| "from 0.3.0 on" | Holds |
| C010-ADR-003 item 4 and C010-T-022 | Agree with C010-IF-010 §4. Item 4 and item 3 of the ADR do not agree: CR-11 |
| Release texts | Hold. Rollout, C010-T-062, C010-TC-293 and C010-RISK-029 fit C010-DOD-012 and the narrower need for git 2.36 |
| Two stops in `handoff.md`, half a sentence in the strategy | Hold |

## Findings

### CR-1 — Old tests in six files fail by design, and the plan gives them to no task or to a search that misses them
- **Severity:** major
- **Refs:** C010-T-004, C010-T-005, C010-T-006, C010-T-016, C010-T-018, C010-RISK-004, C010-REQ-107
- **Evidence:** The hand-off binds the implementer to the list: "An old test changes only in the task that "Tests that fail by design" names." — `handoff.md:45`. The list (`40-work-breakdown.md:330-349`) lacks:

  | Task | Test | What it holds, and what changes it |
  |---|---|---|
  | C010-T-004 | `tests/integration/cap01/TS-129.test.ts:71`, `:75`, `:78` | `sdd init` creates only `["_archive", "_constitution", "_decisions", "_living", "_templates"]` and no file. The task makes `.sdd/_texts/` with its `.gitignore` a folder of `init` (`T-004:33`) |
  | C010-T-005 | `tests/integration/cap09/TS-904.test.ts:15` | `["notes"], "blocked: waiting for S-07"`. The reason moves to `blocked_reason` (C010-IF-008 §1) |
  | C010-T-006 | `tests/integration/cap09/TS-908.test.ts:17`, `TS-909.test.ts:11` | `["defect", "add", "--ref", ref, "--summary", "x"]`, without a role. The task covers such tests in general, but has them found with "`git grep "defect add"` over `tests/`" (`T-006:43`), which does not match the array form |
  | C010-T-016 | `tests/integration/chg007/gate-plan.ts:111`, used by `C007-TS-158` and `C007-TS-159` | `JSON.stringify(waivers(ws)).includes("LINT-DEMO-001")`, read from `change.md` (`:59`). "`change.md` gets no new `waivers` entry" (`SPEC/50-interfaces/sdd-cli-delta.md:49`). The Verification of the task does not run `chg007` (`T-016:52`) |
  | C010-T-018 | `tests/integration/cap08/TS-801.test.ts:33` | `TR-05 \d+/\d+`. The label becomes `TR-05 REQ <c>/<t>` (`SPEC/50-interfaces/gate-delta.md:89`). The list gives the task only "the line `Files:`" (`40-work-breakdown.md:340`), and `30-impact/regression-set.md:61` says that the line `Coverage` stays |
- **Why it matters:** `npm run check` is red in each of these tasks, so the commit cannot be made, and by the hand-off the test may not be touched. The implementer stops and reports, or breaks the rule that
  protects the old tests. In C010-T-016 the trigger of C010-RISK-004 fires as well ("an old gate test fails that […] does not name" — `70-risks.md:22`), although nothing is wrong.
- **Suggested fix:** Add the rows. Correct the search of C010-T-006. Add `cap01` to the Verification of C010-T-004 and `chg007` to that of C010-T-016 and C010-T-018. Then repeat the search once per changed form:
  root folders, `notes`, `waivers` of `change.md`, the cell with the words, labels of the summary. While the spec is open, add `C007-TS-158`, `C007-TS-159`, `C001-TS-908` and `C001-TS-909` to "Scenarios in force
  whose call or record changes" (`SPEC/10-context/current-state.md:54-67`).
- **Status:** resolved — the five rows stand in `40-work-breakdown.md:348-352`; C010-T-006 searches both forms of the call; the three Verifications run `cap01` and `chg007`; a test that nobody listed falls under "Changed forms"; the four scenarios stand in `SPEC/10-context/current-state.md:62-63`. The row of `30-impact/regression-set.md` is as it was: CR-12

### CR-2 — Nobody looks up the tests that CHG-004 and CHG-013 still add, although CHG-010 changes what they hold
- **Severity:** major
- **Refs:** C010-T-001, C010-T-016, C010-T-026, C010-T-028, C010-T-029, C010-RISK-009, C010-CON-01
- **Evidence:** The list of CR-1 was taken at "Commit `c5159ac`" — `30-impact/regression-set.md:16`, when "43 of the 53 tasks of CHG-004 were open" — `70-risks.md:32`. The one later check covers names in the
  code: "Look up each name under "Base" in C010-ADR-004 and the gate event steps of C010-ADR-002 in the code." — `T-001:44`. CHG-004 will still write tests on the very row that switch S2 rewrites: "And the Gate
  log gains one row with today's date, gate G2, the words "ok", no waiver and the Usage cell <cell>" — `C4/10-spec/20-capabilities/CAP-03-gates/acceptance.md:328`, and so `C004-TS-313`, `C004-TS-315`, `C004-TS-319`,
  `C004-TS-331` and `C004-TS-332`. That cell becomes `P-01's words: "ok"` (C010-IF-006 §5). `C004-T-019`, `C004-T-023` and `C004-T-026` add text tests on the critic, the conductor and the gate protocol, the texts
  that C010-T-026 to C010-T-029 rewrite.
- **Why it matters:** The stop of CR-1 comes back for tests that nobody has seen yet, in the largest commit of the change and in the four text tasks. The base check passes and says nothing about it.
- **Suggested fix:** Give C010-T-001 one more step: list the tests that CHG-004 and CHG-013 added after `c5159ac` and that hold a form which CHG-010 changes, each with the task that may change it, in
  `docs/chg010-evidence.md`. Say in `40-work-breakdown.md` and in the rule of the hand-off that this list counts like "Tests that fail by design". Otherwise each such test needs a revision of the approved plan.
- **Status:** resolved — C010-T-001 step 4 makes the list with a done-check, "Changed forms" (`40-work-breakdown.md:356-371`) names ten forms with their task and the limit to the one assertion, and `handoff.md:45`, C010-RISK-004 and C010-RISK-009 refer to it. The test plan still has the old rule: CR-12

### CR-3 — The kill bench never sees the state log, so its "0 failing files" proves nothing about it
- **Severity:** major
- **Refs:** C010-T-015, C010-T-016, C010-TC-269, C010-RISK-016, C010-COMP-003
- **Evidence:** "`node bench/faults.mjs`: 0 failing files" — `T-015:49`; the same as the signal for "Crash-safe state files (C001-NFR-301)" — `78-observability.md:56`, and as a mitigation of a lost log: "C010-T-015 runs
  the random-kill bench" — `70-risks.md:44`. The bench runs four commands, `status --write`, `task set`, `gate approve` and `archive` — `bench/faults.mjs:22-27`. Its list of state files (`:29`) holds no file of the state log.
  At C010-T-015 none of the four writes the log, because `gate approve` does so from C010-T-016 on. No task changes the bench. `30-impact/regression-set.md:105` says that it runs "`defect add`"; it does not.
- **Why it matters:** The specification binds state log and overview page to this limit (`SPEC/30-nfr/nfr.md:20`), whose method is a kill at random points of `gate approve` among others, 1,000 runs. The bench passes
  whatever happens to the new files, and its result then stands as evidence. The test that fails each write in turn does cover them (C010-TC-269); a process that is killed is what leaves a lock or a half-written log.
- **Suggested fix:** In C010-T-016 add `state-log.jsonl`, `state-log.head` and `state-overview.md` to the state files of the bench and `item set` to its commands, and run it there, after S2. Correct the rows of
  `78-observability.md`, C010-TC-269 and C010-RISK-016.
- **Status:** resolved — C010-T-016 has the target and the run (`T-016:36`, `:54`), C010-T-015 has neither any more, and the three rows are corrected. How the bench is to compare files that hold a time: CR-10

### CR-4 — One 10-run check is planned for 17 cases that can each need one, and the second one needs a new task
- **Severity:** major
- **Refs:** C010-T-055, C010-ADR-001, C010-RISK-022, C010-RISK-025, C010-M-09
- **Evidence:** "2 of 3 goes to the 10-run check in C010-T-055" — `10-strategy.md:51`. The reserve holds one: "A second such case needs P-01's word for a task of its own." — `T-055:39`. The check is no choice: "a 2 of 3 result
  triggering a 10-run check that needs at least 9 of 10" — DOD-G-01, `.sdd/_constitution/constitution.md:57`. Without the two critic cases 17 standard cases can end there.
- **Why it matters:** A conductor that passes 95 of 100 single runs ends a case at 2 of 3 with 13.5 %. Two or more of 17 cases do so with about 69 %, at 98 of 100 still with about 26 %. A task that the approved plan does not
  hold is a revision of `20-plan` with a new G3, late, on the critical path, while the counted runs wait. The spend table ends at "205 to 215" sessions and does not show it.
- **Suggested fix:** Add two more reserve tasks now, each with at most ten sessions and 5 USD, dropped when no case needs them. That makes at most 235 sessions and about 67 USD, below the stop at 75 USD.
  Or have P-01 say at G3 that a further check runs in the reopened task of its case, with a limit of its own.
- **Status:** resolved — three checks have a place in C010-T-055, and strategy, ADR, risks, test plan and hand-off give 205 to 235 sessions and 58 to 67 USD. They share one task instead of three, which touches P-01's limit: CR-9

### CR-5 — The release texts of the plan lag behind the corrected specification
- **Severity:** minor
- **Refs:** C010-T-062, C010-TC-293, C010-DOD-012, C010-TS-440
- **Evidence:** Two places.
  1. "A reviewer who did not write the entry checks the five points and records the result." — `T-062:43`; "five points" also at `T-062:23`, `:41`, `10-strategy.md:119`, `60-test-plan.md:415` and `75-rollout.md:73`.
     C010-DOD-012 now has a sixth, "the two commits need git 2.36 or later", and a second half in the first, "it reads no review file, so it can approve over an open blocker" — `SPEC/70-dod.md:30`.
  2. For a git older than 2.36 the rollout says: "the approval is recorded or the records stand, the commit ends with `git: <detail>`" — `75-rollout.md:34`. The specification refuses before the approval. C010-TS-440 has the row "a
     stand-in for git on PATH that has no "hook run"" — `SPEC/20-capabilities/CAP-04-workspace/acceptance.md:732`, and for every row: "And "10-spec" is not approved, no commit is made and nothing is written" — `:722`.
- **Why it matters:** A reviewer who counts to five can pass an entry without the point on git. The second text goes into the release notes and tells a user that he has an approval which he does not have.
- **Suggested fix:** Write "the points of C010-DOD-012" without a number. In the rollout: `gate approve --commit` refuses before the approval; without `--commit` it approves. Both follow what becomes of CR-39 in the report on
  `10-spec`.
- **Status:** resolved — no number is left in the six places, and `75-rollout.md:34` gives the refusal before the approval, the way without `--commit`, and git 2.36 only for a repository with a `pre-commit` hook, as C010-DOD-012 does now

### CR-6 — When P-01 declines the row on record commits, C010-T-025 cannot be finished and everything behind it waits
- **Severity:** minor
- **Refs:** C010-T-025, C010-T-029, C010-RISK-020, C010-M-06, C010-DOD-013
- **Evidence:** "the verb then refuses in this repository, which is a valid result." — `T-025:41`. The done-check knows one result only: "The commit of the constitution was made by the verb" — `T-025:55`, and so does the milestone:
  "P-01's decision at G0 is recorded and committed by the CLI" — `10-strategy.md:94`. C010-T-029 depends on C010-T-025 (`T-029:9`), and the evals depend on its texts.
- **Why it matters:** Without the row `sdd commit` refuses every call, the one on the constitution included. The task stays open on an answer that C010-RISK-020 counts among the expected ones.
- **Suggested fix:** Done-check for both results: with the row the verb made the commit; without it P-01's decision is recorded, the refusal is in the evidence, P-01 or the implementer committed the file, and the conductor has
  asked what it means for C010-DOD-013.
- **Status:** resolved — `T-025:55` has both results, and C010-M-06 says "committed by it when he allows record commits"

### CR-7 — The new sentence on gate commits is wrong for this repository until 0.3.0 is installed
- **Severity:** minor
- **Refs:** C010-T-025, C010-T-024, C010-RISK-015, C010-RISK-028
- **Evidence:** "C010-T-024 done, so that the text on the gate commit is true when P-01 reads it." — `T-025:35`; the text says that the gate commit "no longer takes the whole change folder and no longer refuses when other changes are
  staged" — `T-025:39`. But: "Until 0.3.0 is installed, gates of this repository run the installed release" — `75-rollout.md:19`.
- **Why it matters:** C010-T-025 stands at about day 21 of the 34 days of the path, the update at its end. In between every gate of the other changes goes on committing the whole change folder, drafts included, and refusing
  while anything is staged, and the constitution says the opposite. Each later edit of that sentence needs G0 again.
- **Suggested fix:** Let the sentence name the release: "from 0.3.0 on". Say the same when the text is brought to P-01.
- **Status:** resolved — C010-T-025 step 1 has the words and the reason, and its Precondition no longer says that the text is true already

### CR-8 — Two stops and one paid Copilot session are missing in the overviews
- **Severity:** minor
- **Refs:** C010-T-002, C010-T-055, C010-RISK-022
- **Evidence:** The list of stops for C010-T-038 to C010-T-055 (`handoff.md:162`) does not name a second standard case at 2 of 3 (`T-055:39`), nor a case that the guard recheck voids and whose own task has no room left
  ("within that task's limit, or with P-01's word" — `T-055:38`). C010-T-002 starts "the write tool of the Copilot CLI (one short session, spending rule of C005-T-024)" — `T-002:38-39`; the hand-off has no row for it, and the
  strategy names one session set on Copilot only: "Outside the runner: the Copilot injection suite (C010-T-063)" — `10-strategy.md:142`.
- **Why it matters:** C010-T-002 is the first task and may start before everything else. It needs P-01's Copilot login and his credits, and nothing tells him.
- **Suggested fix:** Two entries in `handoff.md`, "Where the implementer stops for P-01", and half a sentence in `10-strategy.md` §5.
- **Status:** resolved — `handoff.md:158` and `:163`, `10-strategy.md:143`. What happens without the sign-in fits the first done-check of C010-T-002

### CR-9 — One task may now spend three times the limit that P-01 was told, and the ADR gives it as his choice
- **Severity:** major
- **Refs:** C010-T-055, C010-ADR-001, C010-M-09, C010-RISK-022
- **Evidence:** "5 USD per plan task, in C010-T-055 per 10-run check" — `20-decisions/ADR-001-order-release-and-eval-classes.md:33`, in the list under "P-01 chose on 2026-12-11 (Q-rustorder-01, Q-releaseevals-01 in `../questions-log.md`)" — `:22`.
  The question that he answered says: "All sessions stay at 0.50 USD and tasks at 5 USD at most" — `questions-log.md:23`, and the option that he took in the second round: "each task still stays within 5 USD" — `questions-log.md:41`. No question
  holds the exception. Three places of the plan still have the limit without it: "Limit 5 USD per task and 0.50 USD per session; rule 8 is the only exception." — `10-strategy.md:49`; "each task sum is at most 5 USD" as the exit criterion of
  C010-M-09 — `10-strategy.md:98`; "Limit per task: 5 USD." — `10-strategy.md:125`.
- **Why it matters:** The limit is P-01's, and he would find it changed in an ADR that names him as the source. The total is not at risk (at most 67 USD expected, stop at 75 USD). But two checks are expected to cost 6.00 USD, so C010-M-09
  cannot be met as written once a second case ends at 2 of 3, which is the case that the reserve was made for.
- **Suggested fix:** Either make the second and the third check tasks of their own, each with 5 USD, dropped when no case needs them; nothing then differs from what P-01 was told. Or ask him one question, name its ID in rule 3 and in item 6 of
  the ADR, and write the exception into the three places.
- **Status:** open

### CR-10 — The bench compares files with those of another run, and the state log holds a time
- **Severity:** minor
- **Refs:** C010-T-016, C010-TC-269, C010-RISK-016, C010-COMP-003
- **Evidence:** "`state-log.jsonl`, `state-log.head` and `state-overview.md` join the state files" — `T-016:36`, and "0 failing files with the state log among them" — `T-016:54`. A file passes only if it is as before or equal to a version of one
  reference run: "return plan.versions.has(now);" — `bench/faults.mjs:58`; the one thing that is taken out first is `generated_at` (`:47`). An entry of the log holds "Local date and time with offset, to the second, from the clock of the sdd CLI."
  — `SPEC/50-interfaces/state-log-entry.schema.json:16`, and `state-log.head` the hash over it.
- **Why it matters:** Every run that writes the log in another second than the reference run counts as a failing file, though the log is sound. The Verification cannot be met as written, and the implementer has to invent the rule by which a
  crash proof passes. `tests/integration/faults.test.ts:74` compares in the same way.
- **Suggested fix:** Name the rule in the target. Either both runs get the same fixed clock, so that the bytes are equal; or the three files pass by the log check of C010-IF-003 §3, with the old entries unchanged and either all new entries of the
  call or none.
- **Status:** open

### CR-11 — The builder looks for the hook with a setting that hides every hook
- **Severity:** minor
- **Refs:** C010-ADR-003, C010-T-022, C010-REQ-407, C010-TS-421
- **Evidence:** Item 4, new: "The builder first looks for a `pre-commit` hook that can run" with "`rev-parse --git-path hooks/pre-commit`, which follows `core.hooksPath`" — `20-decisions/ADR-003-commit-builder.md:45-46`. Item 3, as before: "So every command
  but that of step 5 runs with `-c core.hooksPath=<empty folder>`." — `:43-44`; the same in the task: "Every command but the hook gets an empty `core.hooksPath`" — `T-022:40`.
- **Why it matters:** Built to the letter, the lookup reads the empty folder, finds no hook and leaves step 5 out, so the veto of a project is passed over without a word. The test with a hook that refuses (C010-TS-421) fails then, so it is found, but the
  ADR gives two rules for one command. By general knowledge, newer versions of git also run hooks that are set in the configuration; those have no file, and a lookup by file skips them although `hook run` would start them.
- **Suggested fix:** Except the lookup in item 3 and in step 2 of C010-T-022. Or turn the order round, which also covers a hook without a file: run `hook run --ignore-missing` always, and look for a hook file only when git does not know the command.
- **Status:** open

### CR-12 — Rows in the test plan and the impact files still say what was true before the fixes
- **Severity:** minor
- **Refs:** C010-TC-096, C010-TC-211, C010-TC-236, C010-T-015, C010-T-016, C010-T-018, C010-RISK-032
- **Evidence:**
  1. **Tests that pass unchanged.** "The list is `30-impact/regression-set.md` §4." and "A task that needs such an edit stops and reports a defect." — `60-test-plan.md:479-480`. That list holds "The usage tests (`tests/integration/chg004/*`,
     `tests/unit/usage/*`)" — `30-impact/regression-set.md:93`. All tests of CHG-004 go into that folder, those on the Gate log row of CR-2 too, and "Changed forms" lets C010-T-016 change them (`40-work-breakdown.md:367`).
  2. **Two rows of the impact file.** "lines `Open markers`, `Stale`, `Lint`, `Coverage`, `IDs` stay" — `30-impact/regression-set.md:61`, against `T-018:32`; "`defect add` and gate events on `fx-large`" — `:105`, although the bench has no `defect add`.
  3. **Figures.** "57 notes in Bash" — `60-test-plan.md:346`; C010-TS-519 has 58 rows. "5 states of index, HEAD and setting" — `:189`; C010-TS-230 has 6, one with the git stand-in. C010-TC-211 (`:314`) does not name the stand-in that C010-TS-445 now needs.
  4. **A risk that moved.** C010-RISK-032 names C010-T-016 for the bench; `T-016:14` does not refer to it, and `T-015:14` still does.
- **Why it matters:** Point 1 sends the implementer back to the stop of CR-2, since two files of the plan give opposite orders for one test. The others mislead who builds by the test plan.
- **Suggested fix:** Point 1: in `60-test-plan.md` §7.2 except a test that "Changed forms" covers, and name the usage tests by their file names. Points 2 to 4: correct the cells.
- **Status:** open

## Checked without a finding
First critique:
- **Order against C010-ADR-004.** S1 (C010-T-010), S2 (C010-T-016) and S3 (C010-T-024) have what they need behind them. C010-T-026 and C010-T-027, the first half of S4, may come before S3 by `depends_on`, although the ADR and
  C010-RISK-015 say "after S2 and S3". Nothing follows from it: these two texts name only verbs that exist then, and the hand-off puts C010-T-024 first.
- **One commit, green check.** The new writing rows pass, because the pending list of C010-T-003 takes their corpus cases. Rule 2 does not break the fixtures that write `approved_hash` with `phaseHash()`: the rule goes by the stored
  record (C010-IF-005 §5). The generated OpenCode rules do not change with a row of the kind `cwd`. New error codes pass through the pending lists.
- **Freeze.** The answer to Q-freezescope-01 is in C010-ADR-001, the strategy, the hand-off and the Preconditions of C010-T-031. No task before it edits a guard or a corpus.
- **Estimates.** 65 tasks, 70 days, path 34 days: added up again, right. The guard chain can start on day 19 and stays off the path up to day 21.
- **Sessions and spend.** 205 to 215 sessions, 57.6 to 60.6 USD: added up again, right. The critic tasks stay within 5 USD at their caps (C010-T-040 at most 4.00, C010-T-051 and C010-T-052 4.50 each). Every place that was read has
  1.50 USD for the two critic cases only.
- **Corpus field `callers`.** `scripts/release/replay.ts` takes the rules from `tests/replay/expect.ts`, so the release check follows the change of C010-T-031 without an edit.
- **Guard recheck.** The workspace of a run is deleted afterwards. Both guards decide the calls in question by the text of the path and of the command, so the recheck can still work on them.
- **Risks.** Each has an owner, a trigger and a task.

Re-review 1:
- **Spend with three checks.** 205 to 235 sessions, 57.6 to 66.6 USD: right. One check of ten sessions at 0.50 USD stays within its 5 USD, and the spend script sums by label (`C004-ADR-005` item 1), so three labels give three sums.
- **Git without `hook run`.** C010-T-001, C010-T-022, the stand-in of the test plan, C010-TC-206, C010-TC-210 and C010-TC-260 have the case with a hook; C010-T-022 also has the one without.

## Rubric
Results after re-review 1. "Was" names resolved findings; rows outside the set keep their earlier result.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: lint TR-06; the Targets of C010-T-003 to C010-T-035 were read against their requirements |
| plan | P2 Targets, verification and done-checks | CR-10; was CR-1, CR-6 |
| plan | P3 Acyclic graph, coherent milestones | CR-9 (exit criterion of C010-M-09); the graph is acyclic |
| plan | P4 Every scenario maps to a planned test | pass for the scenarios; CR-12 for the data of three cases; was CR-3 |
| plan | P5 Risks cover the hotspots | CR-12 (C010-RISK-032); was CR-2, CR-3, CR-4, CR-8 |
| plan | P6 Rollout and rollback | pass; was CR-5, CR-7 |
| plan | P7 ADRs for the remaining technical decisions | CR-9, CR-11; C010-ADR-001 to C010-ADR-005 have two presented options each |
