---
artifact: critic-report
change: CHG-010
phase: 20-plan
reviewed_ids: [C010-T-001, C010-T-003, C010-T-004, C010-T-015, C010-T-016, C010-T-017, C010-T-019, C010-T-021, C010-T-023, C010-T-024, C010-T-027, C010-T-028, C010-T-029, C010-T-031, C010-T-033, C010-T-034, C010-T-035, C010-T-036, C010-T-064, C010-T-065, C010-RISK-009, C010-M-02, C010-M-04, C010-M-05, C010-M-06, C010-TC-087, C010-TC-096, C010-TC-106, C010-TC-133, C010-TC-169, C010-TC-181, C010-TC-182, C010-TC-235, C010-TC-262, C010-TC-268, C010-TC-298, C010-TC-299, C010-TC-300, C010-TC-301, C010-TC-302, C010-TC-303, C010-TC-304, C010-TC-305, C010-TC-306, C010-TC-307, C010-TC-308, C010-TC-309, C010-TC-310, C010-REQ-117, C010-REQ-208, C010-REQ-214, C010-REQ-405, C010-REQ-411, C010-REQ-505]
---
# Critic report — CHG-010 20-plan

First critique of the plan and re-review 1, both 2026-12-11; the re-review of the revision of 2026-12-14 on that day. `sdd lint 010 --phase 20-plan` reports 0 errors, 0 warnings, 0 info on all three texts; `sdd trace 010` gives every requirement a task, every scenario a test case
and an acyclic graph (on the revision: TR-06 66/66, TR-08 263/263). The first critique covered the whole plan; the set of re-review 1 stands in its section, that of the revision of 2026-12-14 in its section and in the frontmatter.

**Paths.** A path without a root is below `.sdd/010-reliable-records-and-role-tools/20-plan/`; `T-nnn` stands for the file of that task in `50-tasks/`. `SPEC/` is `../10-spec/`, `C4/` is
`.sdd/004-cost-and-token-efficiency/`, `C20/` is `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`. IDs of earlier changes stand in backticks.

## Limitations
- Nothing was run but the lint, the trace and read verbs of git. Statements on tests and benches were read in the working tree.
- First critique, read in full: strategy, work breakdown, test plan, risks, rollout, observability, hand-off, questions log, the five ADRs, the three impact files, C010-T-001 to C010-T-042, C010-T-054 to C010-T-058,
  C010-T-061 to C010-T-065 and two of the six options analyses. Not opened: C010-T-043 to C010-T-053, C010-T-059 and C010-T-060.
- HEAD moved from `c5159ac` to `ee806cd` while the plan was written and reviewed (`C013-T-004` is done).
- The list of tests in CR-1 comes from a search for the forms that change. It is not claimed to be complete.
- The evidence of CR-1 to CR-8 quotes the text of the first critique, that of CR-9 to CR-12 the text of re-review 1; lines have moved since. The plan was not in git at the first critique, so no diff was possible then: what changed was taken from the brief and from the quotes of the findings.
- What newer versions of git do with hooks that are set in the configuration (CR-11) is general knowledge, not looked up.
- Revision of 2026-12-14: the revision is not committed; it was read as `git diff` of the working tree against `997780ad`, against the spec as fixed for CR-45 to CR-50 of its report. The tests of CHG-020 were read in the working tree:
  `tests/integration/chg020/C020-TS-122.test.ts` to `C020-TS-126.test.ts` are untracked (`C020-T-006` is in progress), so their assertions may still change; the scenarios of `C20/` that they follow are approved. The results in CR-13
  were worked out from those tests and from C010-IF-009, not run.
- `30-impact/` was being refreshed by a cartographer during this review: `blast-radius.md`, `regression-set.md` and `hotspots.md` changed while they were read, and `blast-radius.md` cites E-281 onwards, which its section 5 does not hold yet.
  The three files were not reviewed and are not faulted.

## Summary
Open findings after the re-review of the revision of 2026-12-14. CR-1 to CR-12 are resolved (CR-9 to CR-12 were fixed before G3 and are marked so now); CR-13 to CR-16 are new.

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

## Re-review (revision of 2026-12-14)

**Reason.** The plan was reopened on 2026-12-14 with "D-002 to D-005 and the CHG-020 overlaps (P-01: Spec revision, gaps apart (Recommended)); plan follows the spec revision" (`../change.md`).

**Set.** The twenty tasks of the brief; in `10-strategy.md` the paragraph "Start", the block "Rules of CHG-018 and CHG-020 stand", the note on the mirror tests, the two new sequencing rows and the exit criteria of C010-M-02 and
C010-M-04 to C010-M-06; in `60-test-plan.md` C010-TC-298 to C010-TC-310, the changed rows C010-TC-087, C010-TC-096, C010-TC-106, C010-TC-133, C010-TC-169, C010-TC-181, C010-TC-182, C010-TC-235, C010-TC-262 and C010-TC-268, the
fixture row of the git stand-in, the counts of §1 and the DoD table; C010-RISK-009; in `handoff.md` the start condition and the stop row of C010-T-065. Linked: the three new rows of "Tests that fail by design" and the
two new rows of "Changed forms" in `40-work-breakdown.md`, and the requirements that the tasks now implement (frontmatter). Read against the spec as fixed, the archived spec of CHG-018, `C20/` and the tests of CHG-020.

**Result.** The revision carries D-002 to D-005 and the items of CHG-020 into the tasks that touch them, each with its base, a run of the tests of CHG-018 or CHG-020 and a done-check. The 13 new scenarios have test cases with
the right tasks and rows, the milestones count them, and C010-RISK-009 names the new reach. One major is new: two tests of CHG-020 fail by design in C010-T-004 and C010-T-016, while three places say that they pass unedited (CR-13).
Three minors follow (CR-14 to CR-16).

| Point of the brief | Result |
|---|---|
| "Rules of CHG-018 and CHG-020 stand" | Holds: each part names its tasks, and each of them names the part as its base in its Preconditions or Targets and runs `chg018` or `chg020`. The rule "unedited but for 'Tests that fail by design'" does not fit two tests, and three tasks of the block lack C010-RISK-009: CR-13 |
| D-002, D-003 (bash guard) | Hold. C010-T-033 builds the `Allowed:` part from `ALLOWED` of CHG-018 and keeps rows 1 to 15; C010-T-034 and C010-T-035 keep the reasons of CHG-018 before theirs; C010-TS-621 and the last step of C018-TS-121 have their task and, for the step, a row in "Tests that fail by design" |
| D-004, D-005 (gate commit) | Hold. C010-T-024 keeps `walkChange()` first and alone, builds check 3 in two parts and holds C010-TS-615 and C010-TS-618 to C010-TS-620, C010-TS-620 with a stand-in that records each start; C010-T-023 leaves the walk as it is. The done-check on `gate show` against `gate approve --commit` agrees with C010-IF-006 §3, "Check 3, two parts" |
| `sdd now` (C010-T-003, C010-T-064) | Holds. C010-T-003 builds no verb and writes C010-TS-415 and C010-TS-416 against the bundle; C010-TC-181 and C010-TC-182 say the same; `now` and ERR-CLI-037 are not pending in the mirror test |
| Text check (C010-T-004, C010-T-015, C010-T-016, C010-T-021) | The column "Mark" lands with the table, the marked rows with their verbs, the condition of ERR-CLI-037 moves in C010-T-021. The rows of C010-TS-609 to C010-TS-612 are split between C010-T-015 and C010-T-021 as their commands require (checked row by row). The sixth row of C010-TS-613 has no task, and C010-T-019 reads the order differently: CR-14, CR-15. Two tests of CHG-020: CR-13 |
| Row A0, conductor and wiring (C010-T-027 to C010-T-029) | Hold: three tables in their order, texts from those of CHG-020, the answer per host in the wiring sections only (C020-CON-06). C010-T-029 takes C010-TS-616 and C010-T-017 takes C010-TS-617, both as the fixed C010-REQ-214 asks |
| C010-T-036 | Holds: the stand-in `sdd` passes `guard-schedule` on; six hook commands agree with the pin of `cap11/TS-1122.test.ts` |
| C010-T-065 and its stop row | The first branch of step 2 fits the Open item of C010-REQ-405 and C004-REQ-301. The second hands its step to nobody: CR-16 |
| Sequencing rows, milestone exit criteria | Hold: C010-M-02 takes C010-TS-614, C010-M-04 the rows of `item set` and `decision add`, C010-M-05 leaves C010-TS-615 to C010-M-06; every new scenario falls into the milestone of its task |
| C010-TC-298 to C010-TC-310 | Each maps one new scenario, with fixture, rows and task; the counts of §1 (263 scenarios, 310 cases) and the DoD table add up. Three data cells lag behind the spec fixes, and a row of "Changed forms" is broken: CR-14 |
| C010-RISK-009 | Names the reach and a trigger that fits; CR-13 for the tasks that do not carry it |
| `handoff.md` | The start condition holds (`handoff.md:19`); the stop row of C010-T-065: CR-16 |
| `30-impact/` | Under refresh (Limitations); not reviewed. Its claim on the tests of CHG-020 in `regression-set.md` §4 follows CR-13 |
| CR-9 to CR-12 | Fixed before G3, marked resolved now: rule 3 with Q-reserve-01 (`10-strategy.md:66-67`), the rule of the bench in C010-T-016, items 3 and 4 of C010-ADR-003, and the cells of CR-12 |
| Lint, trace | 0 errors; graph acyclic |

**For G3.** CR-13 should be fixed in this revision, after the choice in CR-51 of the report on `10-spec`: left open, C010-T-004, on the critical path, stops at its first run of `chg020`, and the defect brings G2 and G3 back.
The tests of CHG-020 are not committed yet (`C020-T-006` is in progress), so a correction of C020-TS-126 in CHG-020 is the cheaper way for its half. CR-14 to CR-16 are a few cells or one sentence each.

**Checked without a finding.**
- **Order against the bases.** No task that edits `guard-bash.ts`, `commit.ts`, `checkOptions()`, row A0 or the conductor texts can start before the code of CHG-018 and CHG-020 is there: the start condition of
  `handoff.md:19` holds for C010-T-001, and every such task follows it through `depends_on`.
- **Marked rows by task.** `--note` and `--reason` of `item set` and `decision add` in C010-T-015; `--reason` of `gate approve` and `gate record`, `--note` of `change revise` and `change stop` and `--waive-note` in
  C010-T-016; `gate constitution` in C010-T-021. That is the column "Mark" of C010-IF-009 §4, and C010-TS-403 holds it from C010-T-021 on.
- **C020-TS-122 to C020-TS-124 under the new order.** Worked out from the scenarios of `C20/`: every row keeps its code, `gate record` without `--decision` included (ERR-CLI-003 before ERR-CLI-037), and the revise of
  `00-ideation` needs no defect option. Only C020-TS-125 and rows 3 and 4 of C020-TS-126 change (CR-13).
- **Rows that name a host.** C010-T-029 reads them in the wiring of that host, as the note below C010-TS-240 says; C010-TC-106 and C010-TC-133 say the same.
- **Release.** `sdd now` in step 4 of C010-T-064 is a check of the install only; the rollout needs no edit for this revision.

## Re-review 1

**Set.** CR-1 to CR-8 with their Refs and everything that the fixes touched: C010-T-001, C010-T-002, C010-T-004 to C010-T-006, C010-T-015, C010-T-016, C010-T-018, C010-T-022 to C010-T-025, C010-T-055, C010-T-062,
C010-ADR-001, C010-ADR-003, C010-RISK-004, C010-RISK-009, C010-RISK-016, C010-RISK-018, C010-RISK-020, C010-RISK-022, C010-RISK-025, C010-RISK-028, C010-RISK-029, C010-RISK-032, C010-M-06, C010-M-09, C010-TC-096,
C010-TC-206, C010-TC-207, C010-TC-210, C010-TC-211, C010-TC-236, C010-TC-260, C010-TC-269, C010-TC-293, C010-DOD-012, C010-DOD-013. Read against C010-IF-010 §4, C010-TS-230, C010-TS-440, C010-TS-441, C010-TS-444, C010-TS-445, C010-TS-519, the schema of a state log entry,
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

**For G3 (re-review 1).** CR-9 needs a word of P-01 or two more reserve tasks, because the plan now lets one task pass the limit of 5 USD that he was told twice. CR-10 to CR-12 are one sentence or a few cells each and best go with it.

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
- **Status:** resolved — checked in the re-review of 2026-12-14: P-01 answered Q-reserve-01 (`questions-log.md:62`); rule 3 gives each check its own label and limit of 5 USD with that ID (`10-strategy.md:66-67`), rule 1 names rule 3 as the exception (`:64`), the exit criterion of C010-M-09 says "in C010-T-055 the sum of each check", and C010-ADR-001 names the question (`20-decisions/ADR-001-order-release-and-eval-classes.md:22`, `:33`)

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
- **Status:** resolved — checked in the re-review of 2026-12-14: the target names the second rule ("they pass when the log check of C010-IF-003 §3 passes, the old entries stand unchanged, and either all new entries of the call are there or none" — `T-016:37`)

### CR-11 — The builder looks for the hook with a setting that hides every hook
- **Severity:** minor
- **Refs:** C010-ADR-003, C010-T-022, C010-REQ-407, C010-TS-421
- **Evidence:** Item 4, new: "The builder first looks for a `pre-commit` hook that can run" with "`rev-parse --git-path hooks/pre-commit`, which follows `core.hooksPath`" — `20-decisions/ADR-003-commit-builder.md:45-46`. Item 3, as before: "So every command
  but that of step 5 runs with `-c core.hooksPath=<empty folder>`." — `:43-44`; the same in the task: "Every command but the hook gets an empty `core.hooksPath`" — `T-022:40`.
- **Why it matters:** Built to the letter, the lookup reads the empty folder, finds no hook and leaves step 5 out, so the veto of a project is passed over without a word. The test with a hook that refuses (C010-TS-421) fails then, so it is found, but the
  ADR gives two rules for one command. By general knowledge, newer versions of git also run hooks that are set in the configuration; those have no file, and a lookup by file skips them although `hook run` would start them.
- **Suggested fix:** Except the lookup in item 3 and in step 2 of C010-T-022. Or turn the order round, which also covers a hook without a file: run `hook run --ignore-missing` always, and look for a hook file only when git does not know the command.
- **Status:** resolved — checked in the re-review of 2026-12-14: item 3 now reads "every command but that of step 5 and the lookup of item 4", and item 4 runs step 5 always where git knows `hook run` and calls the lookup "the one call besides step 5 that keeps the `core.hooksPath` of the repository" (`20-decisions/ADR-003-commit-builder.md:43-47`)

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
- **Status:** resolved — checked in the re-review of 2026-12-14: §7.2 lets every other test of the list change by "Changed forms" (`60-test-plan.md:494`); `30-impact/regression-set.md:61` gives `Coverage` its labels and `:105` names `gate approve` and `item set`; C010-TC-236 counts 58 notes, C010-TC-096 the states of C010-TS-230, C010-TC-211 the stand-in; C010-RISK-032 is in `T-016:14` and no longer in `T-015:14`

### CR-13 — Two tests of CHG-020 fail by design in C010-T-004 and C010-T-016, and three places say that they pass unedited
- **Severity:** major
- **Refs:** C010-T-004, C010-T-016, C010-RISK-009, C010-REQ-117, C010-IF-009
- **Evidence:**
  1. **The claims.** "The tests of C020-TS-122 to C020-TS-126 are reached and do not fail: rows 3 and 4 of C020-TS-126 run from the commit of C010-T-004 on" — `40-work-breakdown.md:359`; "The tests of C020-TS-122 to C020-TS-126 pass
     unedited, rows 3 and 4 of C020-TS-126 with the file form" — `T-004:67`; "The tests of C020-TS-122 to C020-TS-126 pass unedited, and C010-TS-403 shows the new options with their mark" — `T-016:63`. The rule: a task "keeps their
     tests unedited but for the rows of `40-work-breakdown.md`, "Tests that fail by design"" — `10-strategy.md:21`.
  2. **C020-TS-126, rows 3 and 4.** The test writes its text file into `mkdtempSync(join(tmpdir(), "sdd-c020-text-"))` and, once the four commands take a file form, asserts `r.stderr.startsWith("ERR-CLI-037:")` —
     `tests/integration/chg020/C020-TS-126.test.ts:29`, `:38`, as its scenario says ("a file "text.txt" outside the workspace" — `C20/:664`). C010-IF-009 refuses that file before the text check: "The path lies outside `.sdd/` of the
     workspace … "outside .sdd/"" — `SPEC/50-interfaces/free-text.md:30-31`, in the order "then the text files of the call (§2, ERR-CLI-034), then the required options and option pairs (ERR-CLI-003), then this check (ERR-CLI-037)" — `:97-98`.
  3. **C020-TS-125.** The test pins the cell of the words: `assert.equal(added.split(" | ")[3], JSON.stringify(at("text")), added);` — `tests/integration/chg020/C020-TS-125.test.ts:30`. C010-T-016 writes "the parts of C010-IF-006 §5"
     into `appendGateLog()` — `T-016:31`, so the cell becomes `P-01's words: "<text>"`; "Changed forms" lists that form for C010-T-016 — `40-work-breakdown.md:373`.
  4. **The risk.** C010-RISK-009 fires on "a test of CHG-018 or CHG-020 fails that the list does not name" — `70-risks.md:32`. C010-T-015, C010-T-016 and C010-T-023, which the strategy block names for the text check and for
     `commit.ts` (`10-strategy.md:25`, `:28`), do not carry it (`T-016:14`), and its mitigation does not name them.
- **Why it matters:** At the commit of C010-T-004, the second task of the code and on the critical path, rows 3 and 4 of C020-TS-126 end with ERR-CLI-034; at C010-T-016 every row of C020-TS-125 fails. Neither done-check can be met,
  and the strategy forbids the edit that would make the tests pass. For C020-TS-125 "Changed forms" allows it, so two files give opposite orders, the case of CR-12. The implementer stops and reports a defect, which brings G2 and G3
  back. The safety result is not at stake: a refused file records nothing either.
- **Suggested fix:** Follow the decision on CR-51 of the report on `10-spec`. Then add two rows to "Tests that fail by design": `chg020/C020-TS-126.test.ts`, the file of rows 3 and 4 below `.sdd/_texts/` of the fixture, for C010-T-004
  (no row if CHG-020 corrects its scenario first), and `chg020/C020-TS-125.test.ts`, the cell `P-01's words: "<text>"`, for C010-T-016. Correct `40-work-breakdown.md:359` and the two done-checks ("pass, edited only in the rows of
  'Tests that fail by design'"), and, once its refresh is done, the same claim in `30-impact/regression-set.md` §4. Give C010-T-015, C010-T-016 and C010-T-023 the risk C010-RISK-009 and name them in its mitigation.
- **Status:** open

### CR-14 — Three test cases lag behind the spec fixes, and one row of "Changed forms" swallows another
- **Severity:** minor
- **Refs:** C010-TC-302, C010-TC-087, C010-TC-305, C010-T-015, C010-T-029, C010-T-026
- **Evidence:**
  1. "5 texts without a mark at their start; entry or row read back | cli | C010-T-015 (rows 1, 2, 4), C010-T-021 (rows 3, 5)" — `60-test-plan.md:160`. C010-TS-613 has six rows since the fix of CR-48 of the spec report; the
     sixth, "plain words of the conductor in a decision", gives `--reason` to `decision add 001 --by conductor` — `SPEC/20-capabilities/CAP-01-quality/acceptance.md:1001`.
  2. "`gate-protocol`, source and packages; 8 rules, the entry of the walk of CHG-018 among them" — `60-test-plan.md:187`. C010-TS-221 has nine since the fix of CR-47; the ninth: "a file "HEAD" at the root of the change, which no
     approval covers, holds the gate question back as well" — `SPEC/20-capabilities/CAP-02-gates/acceptance.md:349`.
  3. "4 rules, and no `--reason` with P-01's answer" — `60-test-plan.md:236`. C010-TS-616 also asks "And no text of the package passes the text of the request as "--reason" of "sdd change revise"" —
     `SPEC/20-capabilities/CAP-02-gates/acceptance.md:804`; the done-check of C010-T-029 has both (`T-029:67`).
  4. "| text after `Allowed:` | the summary of C018-IF-001 for every caller | C010-IF-011 §5 per caller | C010-T-033, C010-T-034 || sentences of the critic, the conductor, the gate protocol and `sdd-conventions` | as in CHG-004 | the texts of CHG-010 | C010-T-026 to C010-T-029 |" — `40-work-breakdown.md:377`.
- **Why it matters:** Who builds by the test plan writes C010-TS-613 without the row of `decision add --by conductor --reason`, the one that CR-48 asked for, and leaves a row of C010-TS-221 and a step of C010-TS-616 out of the count.
  In point 4 a renderer drops the cells after the fourth, so the form "sentences of the critic, the conductor, the gate protocol and `sdd-conventions`" and its tasks C010-T-026 to C010-T-029 vanish from the table that lets them change a test.
- **Suggested fix:** C010-TC-302: "6 texts", C010-T-015 rows 1, 2, 4 and 6. C010-TC-087: "9 rules, the entry of the walk and a file `HEAD` at the change root among them". C010-TC-305: "and neither P-01's answer nor the text of the request
  as `--reason`". Point 4: a line break between the two rows.
- **Status:** open

### CR-15 — C010-T-019 puts the text check before a usage error that the contract places first
- **Severity:** minor
- **Refs:** C010-T-019, C010-REQ-308, C010-REQ-117, C010-IF-009
- **Evidence:** "Build the checks in the order: usage, defects, sources, log check. The text files and the text check of the front-end (ERR-CLI-037) come before all of them (C010-IF-009 §4, "Order")" — `T-019:40-41`. The contract: "The parser's
  usage errors (ERR-CLI-003), then the text files of the call (§2, ERR-CLI-034), then the required options and option pairs (ERR-CLI-003), then this check (ERR-CLI-037)" — `SPEC/50-interfaces/free-text.md:97-98`. The pair that the task
  builds: "`--no-defect` | accepted; with `--defect` together ERR-CLI-003" — `SPEC/50-interfaces/tracking-delta.md:69`.
- **Why it matters:** Read with "usage" as the pair of the task, `sdd change revise 001 10-spec --defect D-001 --no-defect --note '[sdd-scheduled] x' --source Q-x-01` ends with ERR-CLI-037 by the task and with ERR-CLI-003 by the
  contract. No scenario holds that pair beside a marked text, so the difference stays unseen, while C010-T-015 (step 3) and C010-TS-612 follow the contract for the other verbs.
- **Suggested fix:** "The text files come first, then the pair `--defect` with `--no-defect` and the other usage errors (ERR-CLI-003), then the text check (ERR-CLI-037), then defects, sources and the log check."
- **Status:** open

### CR-16 — The second branch of C010-T-065 hands its step to an archive that nobody tells
- **Severity:** minor
- **Refs:** C010-T-065, C010-REQ-405, C010-RISK-009
- **Evidence:** "Not found (CHG-010 archived before CHG-020): the Delta stays ADDED, and this change folder is not edited for it. The step moves to the archive of CHG-020, where C020-REQ-104 takes it: name the pair in the note of this
  task's report as a dependency of that archive, for the conductor to raise with P-01 there." — `T-065:47-49`. The Preconditions: "C010-T-064 done; CHG-004 and CHG-013 are archived; P-01's go-ahead." — `T-065:37`. The stop row
  covers the first branch only: "orders and approves the correction of `10-spec` that turns C010-REQ-405 into `MODIFIED C020-REQ-104` when C020-REQ-104 is living (task step 2); confirms the preview of the archive" — `handoff.md:168`.
- **Why it matters:** The note lands in a task report that the same task moves to `.sdd/_archive/`. Nothing in CHG-020 reads it, so the conductor that archives CHG-020 later has no pointer, and the living specification keeps the
  clock verb twice, the case of CR-49 of the spec report. The branch is unlikely, since the code of CHG-020 is a start condition of every task here, but it is planned as a way and not as a stop.
- **Suggested fix:** Add "CHG-020 is archived" to the Preconditions of C010-T-065 and drop the second branch; in the planned order that costs nothing. Or make the second branch a stop for P-01 in `handoff.md`, so that he decides
  where the step is recorded for the archive of CHG-020.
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

Re-review of the revision of 2026-12-14: in its own section, "Checked without a finding".

## Rubric
Results after the re-review of the revision of 2026-12-14. "Was" names resolved findings; rows outside the sets of the re-reviews keep their earlier result.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 66/66; C010-REQ-117 in C010-T-004, C010-T-015 and C010-T-021, C010-REQ-405 in C010-T-003 and C010-T-065, the revised C010-REQ-208, C010-REQ-214, C010-REQ-411 and C010-REQ-505 in the tasks that build them |
| plan | P2 Targets, verification and done-checks | CR-13, CR-15, CR-16; was CR-1, CR-6, CR-10 |
| plan | P3 Acyclic graph, coherent milestones | pass: TR-11; the exit criteria of C010-M-02 and C010-M-04 to C010-M-06 count the new scenarios with the rows of their tasks; was CR-9 |
| plan | P4 Every scenario maps to a planned test | pass for the scenarios (TR-08 263/263); CR-14 for the data of three cases; was CR-3, CR-12 |
| plan | P5 Risks cover the hotspots | CR-13 (C010-RISK-009 on C010-T-015, C010-T-016, C010-T-023); was CR-2, CR-3, CR-4, CR-8, CR-12 |
| plan | P6 Rollout and rollback | pass: unchanged by the revision; C010-T-064 runs `sdd now` as a check of the install only; was CR-5, CR-7 |
| plan | P7 ADRs for the remaining technical decisions | pass: the revision adds no technical choice; order, walk and text check follow C010-CON-01, C010-IF-010 §5 and C010-IF-009 §4; was CR-9, CR-11 |
