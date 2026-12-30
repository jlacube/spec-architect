---
artifact: critic-report
change: CHG-021
phase: 20-plan
reviewed_ids: [C021-ADR-004, C021-RISK-015, C021-T-013, C021-TC-077, C021-TC-078, C021-TC-079, C021-ADR-002, C021-M-01, C021-RB-002, C021-RB-003, C021-RISK-005, C021-RISK-006, C021-RISK-011, C021-RISK-012, C021-T-001, C021-T-004, C021-T-005, C021-T-007, C021-T-008, C021-T-009, C021-T-010, C021-TC-058, C021-TC-060, C021-TC-061, C021-TC-064, C021-TC-069, C002-IF-009, C002-REQ-501, C002-REQ-502, C002-REQ-617, C002-REQ-618, C002-REQ-619, C002-REQ-621, C007-ADR-004, C007-TC-138, C021-AC-101.1, C021-AC-103.1, C021-AC-201.1, C021-AC-202.1, C021-AC-301.1, C021-AC-302.1, C021-AC-401.1, C021-AC-402.1, C021-AC-403.1, C021-AC-404.1, C021-AC-405.1, C021-AC-406.1, C021-ADR-001, C021-AS-02, C021-CAP-02, C021-CAP-03, C021-COMP-001, C021-COMP-002, C021-COMP-003, C021-COMP-004, C021-COMP-005, C021-COMP-006, C021-COMP-007, C021-CON-03, C021-CON-06, C021-CON-07, C021-CON-08, C021-DOD-001, C021-DOD-002, C021-DOD-004, C021-DOD-005, C021-DOD-006, C021-DOD-007, C021-DOD-008, C021-DOD-009, C021-DOD-010, C021-IF-001, C021-IF-002, C021-M-03, C021-M-04, C021-M-05, C021-M-06, C021-NFR-001, C021-OA-003, C021-RB-001, C021-RB-004, C021-REQ-103, C021-REQ-105, C021-REQ-201, C021-REQ-202, C021-REQ-301, C021-REQ-302, C021-REQ-401, C021-REQ-402, C021-REQ-403, C021-REQ-404, C021-REQ-405, C021-REQ-406, C021-RISK-001, C021-RISK-002, C021-RISK-003, C021-RISK-004, C021-RISK-007, C021-RISK-008, C021-RISK-009, C021-RISK-010, C021-RISK-013, C021-T-002, C021-T-003, C021-T-006, C021-T-011, C021-T-012, C021-TC-015, C021-TC-016, C021-TC-017, C021-TC-018, C021-TC-019, C021-TC-020, C021-TC-025, C021-TC-033, C021-TC-034, C021-TC-035, C021-TC-036, C021-TC-037, C021-TC-038, C021-TC-039, C021-TC-040, C021-TC-041, C021-TC-042, C021-TC-043, C021-TC-044, C021-TC-045, C021-TC-046, C021-TC-047, C021-TC-048, C021-TC-049, C021-TC-050, C021-TC-051, C021-TC-052, C021-TC-054, C021-TC-059, C021-TC-062, C021-TC-063, C021-TC-065, C021-TC-066, C021-TC-067, C021-TC-068, C021-TC-070, C021-TC-071, C021-TC-072, C021-TC-073, C021-TS-101, C021-TS-114, C021-TS-115, C021-TS-116, C021-TS-117, C021-TS-118, C021-TS-119, C021-TS-120, C021-TS-125, C021-TS-130, C021-TS-201, C021-TS-202, C021-TS-203, C021-TS-204, C021-TS-205, C021-TS-206, C021-TS-207, C021-TS-301, C021-TS-302, C021-TS-303, C021-TS-304, C021-TS-305, C021-TS-306, C021-TS-401, C021-TS-402, C021-TS-403, C021-TS-404, C021-TS-405, C021-TS-406, C021-TS-407, C021-TS-408]
---
# Critic report — CHG-021 20-plan

**Re-review 1, after fix round 1.** Input pack: `packs/20-plan-review-20261230-220359.md`. The first review covered the whole phase
(`reviewed_ids: all`). Before this report was written, `sdd lint 021 --phase 20-plan` (CLI 0.2.0) gave 0 findings, and `sdd trace 021` gave
every rule at 100 % and an acyclic task graph.

**Paths.** `20-plan/…` is relative to the change folder, every other path to the repository. The evidence lines of CR-1 to CR-9 are those of
the first version; each Status gives the present lines.

**Limits.** Every statement on what a script does is a reading of the code. No test, build or eval was run. The linked IDs of other changes
were checked only as this plan cites them.

## Summary

| | blocker | major | minor |
|---|---|---|---|
| Open now | 0 | 0 | 3 |
| First review, all resolved | 1 | 4 | 4 |

CR-1 to CR-9 are resolved. CR-10 to CR-12 are new and open; none of them stands in the way of G3.

## Findings

### CR-1 — The new test files push the test command over the Windows limit, so `npm run check` stops working in C021-T-002

- **Severity:** blocker
- **Refs:** C021-T-001, C021-T-002, C021-T-007, C021-TC-061, C021-DOD-001
- **Evidence:** "**One test file per scenario**, named by its TS ID" — `20-plan/10-strategy.md:22`; "`npm run check`: exit 0" — `20-plan/50-tasks/T-002-stop-and-revise.md:66`; "paths the list grows past the 32,767 characters that Windows allows" — `scripts/test.mjs:228`; "About 180 more files of this length fit; a later change that needs more has to run the files in batches" — `.sdd/_archive/007-earliest-testable-planning/20-plan/20-decisions/ADR-004-outline-rows.md:71`
- **Why it matters:** `scripts/test.mjs:282` puts every test file on one command line. I counted from the file names (`git ls-files`), without a run:
  - Today 652 files are on that line: about 32,250 characters, and about 60 for the Node path and `--test`. About 450 are free. The same count gives 15,970 for the 333 files for which C007-T-021 recorded "about 15,960".
  - The plan adds 43 files, 42 of them with 52 characters each: about 2,230 in all. The six files of C021-T-001 still fit. The eleven of C021-T-002 do not. At the release commit the line is about 1,770 too long.
  - Above the limit no test runs except the timing test, and the runner exits with 1 without printing the cause. From C021-T-002 on, no task can meet its Verification, and DOD-G-02 cannot be met. A filtered run such as `npm test -- chg021` still passes, which hides the cause.
  - No plan file names this: not the regression set, the blast radius, the hotspots or the risks.
- **Suggested fix:** Before the first new test file, let the parallel run of `scripts/test.mjs` work in batches, as its coverage mode does, and extend `tests/unit/check/test-runner.test.ts`. Give this a task of its own or the first step of C021-T-001, with Targets, a risk row and a row in the regression set, and check the readers of the runner's output. It has to come before C021-T-007, because a later edit under `scripts/` forces a new release commit. The scope list of ideation §5 does not name the file, so P-01 has to agree, as in Q-testrunner-01 of CHG-007. Grouping the scenarios into about eight files would also fit, but it gives up one file per scenario and leaves no room for CHG-010.
- **Status:** resolved — re-review 1. P-01 chose the batches (`20-plan/questions-log.md:53`). C021-T-013 comes before every new test file and is the first task of the list (`20-plan/handoff.md:73`); C021-T-001 depends on it. C021-ADR-004, C021-RISK-015, `20-plan/30-impact/regression-set.md:66` and `20-plan/60-test-plan.md:117-126` carry the rest. The design fits `scripts/test.mjs`; what was checked stands under "What was checked". C021-TC-079 adds a 44th file to the 43 of this count, which the batches take in.

### CR-2 — The set-up without which `npm run check` fails is not in the plan

- **Severity:** major
- **Refs:** C021-T-008, C021-T-001, C021-TC-061, C021-RISK-006
- **Evidence:** "In a clean checkout of the release commit outside this working tree, with its own `npm ci`, run `npm run check` on REF-WIN." — `20-plan/50-tasks/T-008-evidence-on-the-release-commit.md:41`; "`evals/node_modules` is not installed by the root `npm ci`" — `docs/chg006-evidence.md:56`; "a first `npm run check` without it failed on that test only" — `docs/chg020-evidence.md:18`; "Node v22.13.0; C001-NFR-502 is measured on Node 22.22.3" — `docs/chg006-evidence.md:55`; "C021-T-001 runs the full check first" — `20-plan/70-risks.md:29`
- **Why it matters:**
  - **Clean checkout:** step 1 of C021-T-008 fails as written. `tests/integration/cap06/claude-runner.test.ts:418` asserts that the Agent SDK is installed under `evals/node_modules`. Earlier changes ran `npm ci --prefix evals --omit=optional` for that; this plan names it nowhere.
  - **Node version:** `.sdd/_constitution/toolchain.md:20` records `v22.13.0` as the Node of this machine. With it the coverage step failed in every batch in CHG-006, and only Node 20 is skipped (`scripts/check/coverage.mjs:29`). The hand-off says "Node.js 20 or later" (`20-plan/handoff.md:80`). The right version stands only in two environment rows of the test plan, while each source task asks for a green check.
  - **First check:** C021-T-001 has no step that runs the full check before the first edit, although C021-RISK-006 relies on it.
  - The hand-off tells the implementer to stop at a step that cannot be done as written, so a set-up fault becomes a `blocked` task.
- **Suggested fix:** Add a set-up rule to `handoff.md` and name it in C021-T-008 step 1: `node --version` prints `v22.22.3`; `npm ci`; `npm ci --prefix evals --omit=optional`; the clean checkout at a short path. The test plan of CHG-007 (§3, "Set-up") has this text. Add a first step to C021-T-001: the full check on the unchanged tree.
- **Status:** resolved — re-review 1. The rule stands in `20-plan/handoff.md:33-37` and `20-plan/60-test-plan.md:106-115`, and step 1 of C021-T-008 names it with its three parts (`20-plan/50-tasks/T-008-evidence-on-the-release-commit.md:41-42`). The folder of Node.js 22.22.3 that the hand-off names exists. The full check on the unchanged tree is step 1 of the new first task (`20-plan/50-tasks/T-013-test-runner-batches.md:42`), and C021-RISK-006 points to it (`20-plan/70-risks.md:30`). One side effect of the rule in the shared tree is CR-12.

### CR-3 — C021-T-005 drops the status condition that the contract sets for the change being archived

- **Severity:** major
- **Refs:** C021-T-005, C021-REQ-201, C021-IF-002
- **Evidence:** "Archive side: the status of the own change is not judged, so an interrupted archive also gets its warning (C021-TS-207)." — `20-plan/50-tasks/T-005-overlap-warning-at-archive.md:50`; "| archive | active, or archived with its folder still directly under `.sdd/` | MODIFIED or REMOVED | MODIFIED, REMOVED or RENAMED |" — `10-spec/50-interfaces/gate-delta.md:26`
- **Why it matters:** The check is to run before `planArchive()` (`T-005:34`), and only `planArchive()` refuses a stopped or archived change (`src/archive/plan.ts:238`). Built as the task says, `sdd archive` on a stopped change first prints "is `replaced` by this archive" and then ERR-CLI-014. `sdd archive <NNN> --dry-run` on a change under `_archive/` does the same, because a read-only call finds that folder (`src/cli/commands.ts:296-300`). The contract has no overlap in either case. No scenario covers them, so only the DOD-G-04 review in C021-T-008 would find the deviation, after the release commit.
- **Suggested fix:** Write in step 3: archive side, own change `active`, or `archived` with its folder directly under `.sdd/`; any other status gives no overlap. Add a supporting case for a stopped change and for a dry run on an archived one.
- **Status:** resolved — re-review 1. Step 3 has the two states of the contract and names both refused cases (`20-plan/50-tasks/T-005-overlap-warning-at-archive.md:50-53`); the done-check is `:71`. C021-TC-079 tests three cases on a fixture that gives the warning while change 004 is active (`20-plan/60-test-plan.md:241`), so it can fail. ERR-CLI-014 comes from `src/archive/plan.ts:238` in all three.

### CR-4 — P-01 cannot accept other host versions: the release check refuses them

- **Severity:** major
- **Refs:** C021-T-009, C021-T-010, C021-ADR-002, C021-RISK-011, C021-TC-064
- **Evidence:** "C021-T-009 done, the host versions being those tested or accepted by P-01." — `20-plan/50-tasks/T-010-paid-release-checks.md:39`; "VS Code 1.145.2 and Copilot Chat 0.73.0, or versions that P-01 accepted" — `20-plan/60-test-plan.md:97`; "It has to print `released`." — `20-plan/50-tasks/T-010-paid-release-checks.md:61`
- **Why it matters:** `scripts/release/check.ts:135` takes the tested versions from `plugins/architect/targets/copilot.json`, and line 258 refuses a checklist record with any other version (ERR-REL-006). If P-01 accepts a newer VS Code, the implementer spends up to about 10 hours and about 7.64 USD on the checklist, and step 7 then cannot pass. The only ways out are to put the tested versions back or to change `targets/copilot.json`. That change needs a new release commit and new packages, and it is a sixth file against the five-file condition of C021-ADR-002. No task, risk or rollback row says so. The risk is rated medium and high, and nobody has checked the versions.
- **Suggested fix:** Replace "accepted by P-01" in C021-T-009, C021-T-010 and the test plan (lines 97 and 201) with the two real outcomes: the tested versions are installed again and updates stay off, or `targets/copilot.json` gets the installed versions in the release commit. Read the versions before C021-T-007, since it costs nothing then, and say in C021-ADR-002 what the sixth file means for the Claude Code evidence.
- **Status:** resolved — re-review 1. No file offers the acceptance any more. The two outcomes stand in `20-plan/20-decisions/ADR-002-release-checks-per-package.md:48-58` and `20-plan/75-rollout.md:25-30`, with the sixth file and the Claude Code results named. The versions are read before C021-T-007 (`T-007-release-commit.md:42-46`), in C021-T-009 (`:45-49`) and before the first chat turn (`T-010-paid-release-checks.md:58`). C021-TC-064, C021-RISK-011 and C021-RB-003 agree with that, and the ADR records that the tested versions were installed on 2026-12-30. The Copilot CLI part matches `scripts/release/check.ts:289-297` and the 1.0.98 of the spike record.

### CR-5 — The Gate log of the paid Stop session is deleted before anyone can read it

- **Severity:** major
- **Refs:** C021-T-010, C021-TC-069, C021-REQ-105, C021-ADR-002
- **Evidence:** "the log holds one Stop row, and the second command, when the conductor runs it, ends with exit code 0 and" — `20-plan/50-tasks/T-010-paid-release-checks.md:47`; "the transcript and the Gate log show, as step 1 asks" — `20-plan/50-tasks/T-010-paid-release-checks.md:73`; "ws.cleanup();" — `evals/harness/run.mjs:181`
- **Why it matters:** The runner removes the workspace, with its `change.md`, right after the grader (`evals/harness/fixtures.mjs:27`). For Claude Code there is no switch to keep it: `SDD_EVAL_KEEP_RUN` is read by the Copilot and OpenCode runners only. What stays is the transcript. So the single paid run cannot give what step 1, the Done-when item and C021-TC-069 ask for, and the run may not be repeated without P-01's consent.
- **Suggested fix:** Take the evidence from the transcript: the printed lines `recorded: CHG-005 00-ideation stop` and `already stopped: CHG-005, nothing recorded`; that a repeated Stop adds no row is proven by C021-TS-125. Remove the Gate log from step 1, line 73 and C021-TC-069. Or have the case write the Gate log into its result, in a step before the paid run, with a check of the grader that starts no session.
- **Status:** resolved — re-review 1. Step 1 and the done-check rest on the transcript (`20-plan/50-tasks/T-010-paid-release-checks.md:45-50`, `:83-84`), and so does C021-TC-069 (`20-plan/60-test-plan.md:231`), which leaves the single row to C021-TC-025. The two texts are those of `10-spec/50-interfaces/sdd-cli-delta.md:89-91`. The kept transcripts of this case, from 2026-10-11 to 2026-12-21, nearly all hold the output of both commands, so the quote can be had.

### CR-6 — C021-T-010 gives no runner calls, and its commit rule does not fit the run that it points to

- **Severity:** minor
- **Refs:** C021-T-010, C021-TC-069, C021-TC-070, C021-ADR-002
- **Evidence:** "Run the row `TS-817-stop` of `evals/cap08/TS-817.eval.mjs` once, on the release commit, capped at 0.50 USD." — `20-plan/50-tasks/T-010-paid-release-checks.md:45`; "(default: EVAL_AUTH, else api-key)" — `evals/harness/run.mjs:4`; "Commit each result file with its evidence row before the next paid run" — `20-plan/50-tasks/T-010-paid-release-checks.md:62`; "one call, exit 1" — `docs/release-0.2.0-evidence.md:200`
- **Why it matters:** Without `--auth subscription` the Stop session bills the prepaid API key. The test plan means P-01's subscription (`60-test-plan.md:95`), but no file of the plan names the option. For Copilot, step 3 points to the evidence of 0.2.0, where one call ran 23 sessions in a row. The implementer cannot commit between those sessions, as step 8 and `10-strategy.md:34` ask.
- **Suggested fix:** Give the calls: for the Stop session the form of `docs/chg004-evidence.md:1498`, with label and task of this change; for Copilot the call of 0.2.0 with its model substitution and the path of the side copy. Say "commit after each runner call", or ask for one call per row with `--only`.
- **Status:** resolved — re-review 1. The three calls stand in `20-plan/50-tasks/T-010-paid-release-checks.md:67-73`, the commit rule per call in `:64-65` and `20-plan/10-strategy.md:37`, and `--auth subscription` with its reason in `:45` and `20-plan/60-test-plan.md:98`. The calls were checked against `evals/harness/run.mjs`; see "What was checked".

### CR-7 — The changelog item on CHG-013 says more than P-01 agreed to

- **Severity:** minor
- **Refs:** C021-T-007, C021-TC-060, C021-TS-402
- **Evidence:** "the command filter was tightened. It gives no" — `20-plan/questions-log.md:39`; "The item says that the command filter was tightened:" — `20-plan/50-tasks/T-007-release-commit.md:52`
- **Why it matters:** The instruction and C021-TC-060 stop at that statement. C021-T-007 prescribes a further half-sentence on what the filter now does (lines 52 and 53, not repeated here). A public changelog cannot be called back, and the reviewer of step 6 gets two different measures for the same item. The reason that line 53 gives for naming the change by its number only also stands in a file that is pushed with `main`.
- **Suggested fix:** End the item after "the command filter was tightened", or have the conductor ask P-01 for the longer wording. Drop the reason after "by its number only".
- **Status:** resolved — re-review 1. "The item says that the command filter was tightened, and nothing more." (`20-plan/50-tasks/T-007-release-commit.md:57`). C021-TC-060 has the same limit (`20-plan/60-test-plan.md:222`), and the reason after "by its number only" is gone.

### CR-8 — The demo of C021-M-03 does not name the transcript folder of its fixture

- **Severity:** minor
- **Refs:** C021-M-03, C021-T-004, C021-TS-101
- **Evidence:** "1. in the correction fixture of C021-T-003, `sdd estimate 001 20-plan`" — `20-plan/10-strategy.md:83`
- **Why it matters:** The command finds the transcripts of the fixture only with `CLAUDE_CONFIG_DIR` set to its folder (`60-test-plan.md:88`). Run as written, it reports the missing folder with WARN-CLI-002 and gives no totals (`src/usage/index.ts:401-404`), so neither step 1 nor the comparison in step 2 gives the Expected result.
- **Suggested fix:** Begin steps 1 and 2 with "with `CLAUDE_CONFIG_DIR` set to the transcript folder of the fixture".
- **Status:** resolved — re-review 1. Both steps begin with the suggested words (`20-plan/10-strategy.md:87`).

### CR-9 — C021-T-008 leaves open in which tree the benchmark runs, and its result folder is ignored by git

- **Severity:** minor
- **Refs:** C021-T-008, C021-T-004, C021-DOD-007
- **Evidence:** "Run `node bench/suspended-window.mjs` with nothing else running, and keep the result file" — `20-plan/50-tasks/T-008-evidence-on-the-release-commit.md:45`; "bench/results/" — `.gitignore:14`
- **Why it matters:** Steps 1 and 2 work in the clean checkout, and step 3 names no tree. A result file written there is lost when the checkout is removed. In the repository a plain `git add` refuses the file, so the only evidence of C021-DOD-007 can be left out of the commit without notice.
- **Suggested fix:** Name the tree in step 3, and say in C021-T-004 and C021-T-008 that the result file is added with `git add -f`, as the earlier result files were.
- **Status:** resolved — re-review 1. Step 3 names the working tree of this repository and excludes the clean checkout (`20-plan/50-tasks/T-008-evidence-on-the-release-commit.md:46-47`). `git add -f` stands in `:53`, in C021-T-004 (`T-004-benchmark-suspended-window.md:33`, `:52`) and in `20-plan/60-test-plan.md:268`; C021-TC-058 names the same tree (`:220`).

### CR-10 — No test covers a batch that does not start, and the runner still does not say why

- **Severity:** minor
- **Refs:** C021-T-013, C021-TC-078, C021-RISK-015, C021-ADR-004
- **Evidence:** "batch that does not start has failed." — `20-plan/50-tasks/T-013-test-runner-batches.md:50`; "whose first file fails" — `20-plan/60-test-plan.md:240`; "no parallel test runs, the cause is not printed" — `20-plan/70-risks.md:22`
- **Why it matters:**
  - When a command cannot start, `spawnSync` gives the status `null`. Code that collects the results of the batches with a comparison such as `Math.max(status, r.status)` reads `null` as 0. A batch that never ran then counts as passed, and the full check is green without its tests. That is the second fault of C021-RISK-015. C021-TC-078 has a batch that runs and fails, so it does not find this.
  - The cause was invisible in CR-1 because the runner drops `r.error`. The task asks for one line per batch and not for the error, so another start failure is again an exit code 1 without a reason.
- **Suggested fix:** In step 4, add: a batch that does not start prints the code of its error, and a missing status counts as a failure, as in coverage mode (`(r.status ?? 1) !== 0`, `scripts/test.mjs:265`). Add that as a done-check by reading, or as a further case of C021-TC-078 on Windows: a flag of the caller so long that the runner itself starts and its batch does not.
- **Status:** open

### CR-11 — Nothing bounds the number of files in the two new runner tests

- **Severity:** minor
- **Refs:** C021-TC-077, C021-TC-078, C021-T-013
- **Evidence:** "runner-copy whose relative paths add up to between 61,000 and 64,000 characters with separators" — `20-plan/60-test-plan.md:239`; "the number of files and the length of their relative paths become parameters" — `20-plan/60-test-plan.md:53`
- **Why it matters:** Each file of the copy is a Node process of its own. The present test needs about 150 files, because it counts absolute paths under a root of 190 characters. By my count from the path lengths, the 61,000 characters of C021-TC-077 take about 2,000 files with the names of today, and still about 900 with the longest names that fit under that root and the path limit of 259. Under a short root and with relative paths of about 200 characters, about 310 are enough. C021-TC-078 needs about half as many. The full check runs the file twice, in the tests step and in the coverage step, and each task from here on runs the full check. The present test has a limit of 600 seconds (`tests/unit/check/test-runner.test.ts:72`). How long 2,000 files take was not measured.
- **Suggested fix:** Say in the row of the runner-copy or in C021-TC-077: a root as short as the temporary folder allows, and relative paths of 150 to 200 characters, so that C021-TC-077 has at most about 400 files.
- **Status:** open

### CR-12 — The set-up rule deletes `node_modules` in a tree that another session can be using

- **Severity:** minor
- **Refs:** C021-T-013, C021-RISK-005, C021-TC-061
- **Evidence:** "`npm ci`, then `npm ci --prefix evals --omit=optional`: a test asks for the packages of `evals/`" — `20-plan/handoff.md:36`; "in this working tree and in the clean checkout of C021-T-008" — `20-plan/handoff.md:33`; "another session can work in this directory and on this branch" — `20-plan/handoff.md:46`
- **Why it matters:** `npm ci` removes the installed packages before it installs them again. In the shared tree that breaks a build or a check that another session runs at that moment, and on Windows a file in use can stop the command half way. Both package folders are installed in this tree today, so the step brings nothing there. My suggested fix of CR-2 did not make this difference.
- **Suggested fix:** In the working tree, run the two commands only when the packages are missing or do not match the lock files, and only while no other session runs a build or a check. In the clean checkout they always run.
- **Status:** open

## Rubric

Applied to the reviewed IDs. A row that depends on the whole phase keeps the result of the first review.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass by trace: 16 of 16 |
| plan | P2 Targets, verification and done-checks | CR-10, CR-11, CR-12 (CR-1 to CR-3, CR-5 to CR-7 and CR-9 resolved) |
| plan | P3 Dependency graph acyclic, milestones coherent | pass: C021-T-013 is the only task without a predecessor |
| plan | P4 Every scenario maps to a planned test | pass by trace: 53 of 53; the counts of `60-test-plan.md` §1 match its rows |
| plan | P5 Risks cover the hotspots touched | pass: C021-RISK-015 (CR-1 resolved) |
| plan | P6 Rollout and rollback stated | pass (CR-4 resolved); C021-RB-002 says why C021-T-013 is fixed forward |
| plan | P7 ADRs for every remaining technical decision | pass: C021-ADR-004 (CR-1 resolved) |
| plan | P8 First milestone shows the thinnest end-to-end path | pass: C021-M-01 still shows D1; C021-T-013 stands before it because the six files of C021-T-001 leave only about 150 characters free |
| plan | P9 Each later milestone shows a new visible result | pass |
| plan | P10 Demos show new results and name only defined IDs | pass (CR-8 resolved) |
| plan | P11 Demo exceptions justified | n/a: the plan has no demo exception |
| plan | P12 Ordered task list, demo runs and archive demo | pass: C021-T-013 is first in the list, and C021-T-001 stays the last covered task of C021-M-01 and carries its demo run |

## What was checked

- **C021-T-013 against `scripts/test.mjs`.**
  - The parallel run is one call at `:282`, separate from coverage mode (`:247-281`) and from the timing files (`:283`), so it can be cut without touching either.
  - The log of the network check is removed once before the run (`:212`) and read once after it (`:284`). Several batches add to it.
  - `scripts/check.mjs` reads the exit status only. No test reads the totals but `test-runner.test.ts`, which adds up every `pass` line. The tests that start the runner, directly or through `scripts/check.mjs`, filter to a few files.
  - The numbers of C021-TC-077 tell the two limits apart: 61,000 characters do not fit into two commands of 30,000, and 64,000 fit into two of 32,767. Both new tests fail on the runner of today, by the number of summaries.
- **Runner calls against `evals/harness/run.mjs`.**
  - Every option is known (`:216`, `:237`), the case files and the row `TS-817-stop` exist, and the two Copilot rows are bound to that host.
  - `TS-817-stop` runs at 0.50 USD: its exception has a higher cap only with `--cap-exception`, which the call does not give.
  - The Copilot pool stands at 17.80 of 30 USD (`docs/release-0.2.0-evidence.md:260`), so the stop rule lets the 24 rows run, at about 2.46 USD in 0.2.0. The 23 rows of the second call stay under the default total of 5 USD.
  - `--only <case>` works for the replacement run, and the files that the task commits after a call are those that the runner writes.
- **Host-version rule.** Read against `scripts/release/check.ts:135`, `:258` and `:289-297`. The tested versions appear in the plugin's `README.md`, the checklist and `tests/integration/cap01/tables.test.ts`, as C021-ADR-002 says.
- **Known and no finding:** the link of C021-T-013 to C021-REQ-103, which only the trace needs.
