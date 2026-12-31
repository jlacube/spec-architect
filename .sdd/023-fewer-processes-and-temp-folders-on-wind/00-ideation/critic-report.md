---
artifact: critic-report
change: CHG-023
phase: 00-ideation
reviewed_ids: [C023-DEC-002, C023-DEC-003, C007-TC-138, C021-T-013, C021-TC-077, C021-TC-078, C023-OA-002, C023-OA-003, C023-R-001]
---
# Critic report — CHG-023 00-ideation

## Re-review 2, of version 0.3.0

**Result:** CR-16 to CR-23 are resolved. Five findings are new, CR-24 to CR-28: two major, three minor, no blocker. All five lie in passages that this round added or changed. CR-25 goes back to a fix that I suggested myself.

**Set:** the changed and linked IDs of `packs/00-ideation-review-20261231-022807.md`. C023-DEC-002 and C023-DEC-003 changed; the other seven IDs are linked and unchanged. The ideation and the questions log carry no ID of the scheme; their changed passages and the text that refers to them were read. Code was read where a changed statement rests on it: `evals/harness/env.mjs`, `plugin-eval.mjs`, both other eval runners, `tests/fixtures/temp-dir.ts`, `tests/unit/check/test-runner.test.ts`, `.github/workflows/check.yml`.

**Limits.** Statements on code are readings; no test, build or check was run. `scripts/test.mjs` and `tests/unit/check/test-runner.test.ts` hold uncommitted work of C021-T-013; the second was read in that state. No external source and no file that may hold a login was opened. `sdd lint 023 --phase 00-ideation` gave no finding before this report.

**Paths.** Paths without a folder are in `00-ideation/`. The evidence lines of a finding are those of the version in which it was found (0.1.0 for CR-1 to CR-15, 0.2.0 for CR-16 to CR-23, 0.3.0 for CR-24 to CR-28); its Status gives the lines at the time it was resolved. "R1" to "R9" and "target" mean P-01's request (`questions-log.md:36-51`), "C1" to "C5" the additional constraints (`questions-log.md:181-189`).

## Summary
Open findings:

| blocker | major | minor |
|---|---|---|
| 0 | 2 | 3 |

Resolved in re-review 2: 4 major (CR-16 to CR-19), 4 minor (CR-20 to CR-23). Resolved in re-review 1: 1 blocker (CR-1), 8 major (CR-2 to CR-9), 6 minor (CR-10 to CR-15).

### P-01's additional constraints and round 4 against the text

| Input | Carried by | Result |
|---|---|---|
| C1 baseline first, acceptance compares | section 4 (baselines A and B), G-1 to G-3, section 8 | carried; the log names baseline B for the gate; the place of its record is CR-28 |
| C2 no test removed, skipped or weakened; reasons recorded | G-2, G-7, C023-DEC-003 | carried; G-2 now has a measure for "weakened" |
| C3 clean-up verified on a folder of its own, with a link to the outside | G-5, C023-DEC-002 item 5, the risk row on the clean-up | carried; one of the three kinds of link makes the test itself a danger: CR-25 |
| C4 no change of Defender, `.bashrc`, `~/.claude/settings.json` | NG-2 | carried in full |
| C5 three integrations | G-9, sections 5 and 8 | carried; the login check covers them unevenly: CR-24 |
| C5 Linux, `os.tmpdir()` | G-9, C023-DEC-002 item 1, section 8 | carried |
| Q-nested-02 yes, with proof kept | C023-DEC-003 item 2, G-2 | carried, in one wording |
| Q-linux-01 full check on the A7 | G-9 | carried; a second run happens only if the first fails, and the log names it for the gate |

### Checked and found right
- **Second pair of limits (390 and 125):** recalculated with C023-OA-001's formula, 653 files, 60 processes for groups, about 495 avoidable CLI and git starts, 150 starts left in the runner's tests: 393 and 125. The first pair gives 571 and 303 with 25 starts left.
- **Few files with long flags:** possible within C023-DEC-003. With a flag of about 29,000 characters, about 22 files with paths of 171 characters pass the Windows limit and need about five batches, so a limit of about 25 starts is right in size.
- **C023-DEC-003:** item 2 and the consequence say the same now. The table with one row per assertion covers the facts that I listed in CR-17.
- **Two login routes:** `evals/harness/env.mjs:33-47` has the two that section 8 names.
- **Copilot login identity:** `loginIdentity()` picks host, login and kind only (`evals/harness/runners/copilot-cli.mjs:329-333`), so "never a token" in G-6 is right for what our runner writes.
- **Linux workflow:** `.github/workflows/check.yml` has `workflow_dispatch` only and runs on Ubuntu with Node 20 and 22, as section 10 says.
- **From the earlier reviews, unchanged since:** the totals of the three option analyses, the 656 test files, the 785 starts of the runner's tests, the 67 `cmd.exe` starts, the definition of a run, the split into two baselines.

## Findings

### CR-1 — G-6 allows a copied login during the run and after a kill; R8 allows none
- **Severity:** blocker
- **Refs:** C023-DEC-002, C023-R-001
- **Evidence:**
  - "R8. Eval profiles (claude-eval) contain no copied credentials. Results worth keeping are saved outside %TEMP%." — `questions-log.md:45`
  - "**G-6** No temp folder of an eval holds a copied login after the run" — `ideation.md:51`
  - "After a forced kill the folder stays until the next start." — `decisions/DEC-002-run-folder-with-owner-record.md:32`
  - "The pages do not say whether a stored login is copied into the sandbox's `config`." — `research/R-001-fewer-processes-and-temp-folders.md:298`
- **Why it matters:** This is P-01's one requirement on credentials, and it is weaker in the goal than in the request. No question of the three rounds asked about it. A login may lie in `%TEMP%` for the whole run, and after a kill for days, until the next check or eval starts. In the killed case G-6 cannot hold beside C023-DEC-002. What `claude plugin eval` writes into its folder is unknown, but section 11 asks only about the folders that exist now, so nothing makes the specification find out.
- **Suggested fix:** Restore R8: no eval folder holds a copied login at any time. Name the check, for example a search by file name in the folder of a kept run, with no content read. Add the open question what `claude plugin eval` writes there when the login comes from the environment, as `evals/harness/env.mjs:47` already arranges. If P-01 is to accept the weaker form, ask first (Q-login-01 in the hand-back).
- **Status:** resolved — re-review 1. G-6 says "at any time (R8)" (`ideation.md:67`), a login found in the folder brings the case back to P-01 (`ideation.md:147`), and section 11 asks what the command writes (`ideation.md:187`). My suggested fix was wrong on one point: `env.mjs` takes the login from the environment in one of its two modes only. The text took this over: CR-16. The search by file name, also my suggestion, is too weak: CR-24.

### CR-2 — G-3 moves "today" for the duration, which P-01 was not asked
- **Severity:** major
- **Refs:** C023-DEC-003, C023-OA-003, C021-T-013
- **Evidence:**
  - "Same tests and coverage, and `npm run check` no slower than today." — `questions-log.md:51`
  - "Q-baseline-01 — Which state counts as "today" for the 70% target?" — `questions-log.md:140`
  - "**G-3** The check takes no longer than at the commit of G-1" — `ideation.md:47`
  - "The 70 % is measured against the commit of C021-T-013." — `decisions/DEC-003-runner-tests-reworked.md:22`
- **Why it matters:** The question, its options and the decision speak of the 70 % only. C021-T-013 adds about 1,250 starts per check, about 120 s of start time at P-01's 96 ms, spread over parallel processes. The later state is therefore the easier one for the duration too. For the 70 % this effect was disclosed and a second figure promised; for the duration neither was done.
- **Suggested fix:** Ask P-01 (Q-time-01 in the hand-back), or state G-3 against the state before C021-T-013. At the least, report the duration against both states, as G-1 does for the starts.
- **Status:** resolved — re-review 1. C1 puts the duration into the baseline, the log gives the conductor's reading of it (`questions-log.md:192-194`), and G-3 reports the duration against two more states (`ideation.md:61-62`). The weight of the 39 minutes is part of CR-23.

### CR-3 — The baseline commit lies twelve tasks and one change before the work it is to judge
- **Severity:** major
- **Refs:** C023-DEC-003, C021-T-013, C022-DEC-002
- **Evidence:**
  - "C021-T-013 comes first and starts with `npm run check` on the unchanged tree." — `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/handoff.md:43`
  - "implementation starts only on a separate go from P-01, after CHG-021 and CHG-022, which change `scripts/test.mjs` too." — `ideation.md:73`
  - "the same test names run, except where C023-DEC-003 reworks a test; no `src/` line that a test covers before" … "is uncovered after" — `ideation.md:45-46`
- **Why it matters:** C021-T-013 is the first of 13 tasks of CHG-021. The other twelve and all of CHG-022, which rebuilds the check and its coverage step, come between the baseline and the first commit of CHG-023. A comparison of the two ends mixes three changes: starts, minutes and test names gained or lost elsewhere count for or against CHG-023. G-2 does not say which commit "before" is.
- **Suggested fix:** Keep the commit of C021-T-013 for the 70 %, as P-01 chose. Add a second reference, the last commit before CHG-023 starts, for test names, coverage and duration, and repeat the count there. Say which goal uses which commit.
- **Status:** resolved — re-review 1. Section 4 defines baselines A and B with the reason for B (`ideation.md:46-48`), and G-1, G-2 and G-3 each name theirs (`ideation.md:56-62`). Who records B is CR-23.

### CR-4 — P-01 chose groups; the design makes them conditional again
- **Severity:** major
- **Refs:** C023-DEC-001, C023-OA-001
- **Evidence:**
  - "Only R1 and R4 first — Every file keeps its own process and groups come only if the figures demand it" — `questions-log.md:95`, the option P-01 did not choose
  - "**Answer:** Groups of test files (Recommended)" — `questions-log.md:101`
  - "It then settles whether groups are needed (C023-DEC-001)" — `ideation.md:91`
  - "The test runner puts several test files into one process." — `decisions/DEC-001-test-files-in-groups.md:18`
  - "That exception stays open until the measurement." — `decisions/DEC-001-test-files-in-groups.md:33`
- **Why it matters:** "Groups if the figures demand it" was option 2. The ideation and the consequences of the decision bring it back, and the exception was not part of the question. A specification writer cannot tell whether groups are a requirement or a fallback. The case is real: the rework of the runner's tests removes about 1,570 starts, which the condition in C023-OA-001 does not include.
- **Suggested fix:** Write in section 8 that groups are built, as P-01 decided. If the count shows that 70 % is reached without them, the specification asks P-01 whether to leave them out. Word the last consequence of C023-DEC-001 the same way.
- **Status:** resolved — re-review 1. "Test files share processes in groups, as P-01 decided." (`ideation.md:128`). Only P-01 can leave them out, in both places (`ideation.md:128-129`, `decisions/DEC-001-test-files-in-groups.md:33-34`).

### CR-5 — The clean-up goals contradict the decision they rest on
- **Severity:** major
- **Refs:** C023-DEC-002, C023-OA-002
- **Evidence:**
  - Whose folders: "No clean-up deletes a folder that our code did not make" — `ideation.md:50`; against "| Folder made by another program | missed | removed | removed | removed | missed |" — `options/OA-002-temp-folder-ownership.md:69`, where the chosen candidate C is the third value
  - How many signs: "Three signs must agree (C023-OA-002)" — `ideation.md:122`; against "The 24-hour rule stays as a second net for folders that have a record but look alive." — `options/OA-002-temp-folder-ownership.md:126`
  - When: "After a closed console or a forced kill it is gone when" … "the next check or eval has started" — `ideation.md:48-49`; against "the folder looks alive and goes at a later start, or after 24 h." — `options/OA-002-temp-folder-ownership.md:83`
- **Why it matters:** Removing the run folder removes what Serena, `claude plugin eval` and other programs put into it, and that is one of the reasons for the choice. Read literally, G-5 and NG-4 forbid it, and G-5 also forbids the one-time removal of old `claude-eval-*` folders. The 24-hour rule deletes with two signs, not three. G-4 has no room for a process number in use again or a folder that is still held. A tester would fail the design that P-01 approved.
- **Suggested fix:** Word G-5 by run folder: the clean-up deletes only run folders that our code made, with all they contain, and the folders on the list that P-01 confirmed. Adapt NG-4. State the 24-hour case in the risk row, or drop that rule for folders that look alive. Add to G-4: "or at a later start, when the folder is still in use or its process number is in use again".
- **Status:** resolved — re-review 1. G-5 is worded by run folder (`ideation.md:65-66`), NG-4 by "outside a run folder" (`ideation.md:84-85`), G-4 allows the later start after a kill (`ideation.md:63-64`), and the risk row states the 24-hour case (`ideation.md:165`). New points from these edits: CR-20 and CR-21.

### CR-6 — "A run" is not defined, so it is open which commands leave nothing behind
- **Severity:** major
- **Refs:** C023-DEC-002, C001-TS-1118
- **Evidence:**
  - "Each run of the check or of an eval makes one folder in `%TEMP%`" — `decisions/DEC-002-run-folder-with-owner-record.md:18`
  - "Cut the number of processes and temp folders our tests, evals and scripts create on Windows." — `questions-log.md:15`
  - "**In scope:** `scripts/check.mjs`, `scripts/test.mjs`, `scripts/check/`" — `ideation.md:66`
  - `"test": "node scripts/build.mjs && node scripts/test.mjs"` — `package.json:14`
  - `const tmp = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-smoke-npm-")));` — `scripts/smoke-npm.mjs:60`; a further call in `scripts/release/regeneration.ts:62`
  - `[join(root, "scripts", "check.mjs"), "--steps", "validate,fixtures,structure"]` — `tests/integration/cap11/TS-1118.test.ts:22`, a check started by a test
- **Why it matters:** Tests also run through `npm test`, with or without a filter, and through `npm run replay`. The benchmarks and two scripts outside `scripts/check/` make temp folders too. For none of these is it said who makes and removes the run folder, and the two scripts are neither in nor out of scope. A check inside a test raises the reverse question: does it make its own folder and sweep, or use the outer one?
- **Suggested fix:** Define "run" once, as a list of entry points: the check, `npm test`, a single test file, an eval, the replay, a benchmark, the release scripts. Say for each whether it makes a run folder, and that a run inside a run uses the outer folder and does not sweep. Put the two scripts in or out of scope by name.
- **Status:** resolved — re-review 1. Section 4 lists the entry points and settles the run inside a run (`ideation.md:50-52`), C023-DEC-002 points to it (`decisions/DEC-002-run-folder-with-owner-record.md:18`), and section 5 names both scripts, the replay and the benchmarks (`ideation.md:90-92`).

### CR-7 — Three different rules for "same coverage", one of them weaker than the target
- **Severity:** major
- **Refs:** C023-DEC-001, C023-R-001, C001-NFR-502
- **Evidence:**
  - "no `src/` line that a test covers before" … "is uncovered after; the thresholds of C001-NFR-502 hold." — `ideation.md:45-46`
  - "Groups are used only when a comparison shows the same test names and the same coverage per source file as before." — `decisions/DEC-001-test-files-in-groups.md:20`
  - "coverage of at least 85% lines and 75% branches over `src/`, Node 22" — `evidence/baseline-survey.md:203`
  - "Grouping files can therefore lower a reported figure with no test lost." — `research/R-001-fewer-processes-and-temp-folders.md:111`
- **Why it matters:** P-01 asks for the same coverage. Under G-2 branch coverage may fall to 75 % unnoticed. Under C023-DEC-001 any difference per file blocks the groups, while the research expects the figures to move although no test is lost. The specification has to choose, and either choice breaks one of the texts.
- **Suggested fix:** Use one rule in both places: per source file, no line and no branch that was covered becomes uncovered. A difference that comes only from the way of counting is listed with its cause, and P-01 accepts it or not.
- **Status:** resolved — re-review 1. G-2 holds the one rule, lines and branches per source file (`ideation.md:58-59`), and C023-DEC-001 points to it (`decisions/DEC-001-test-files-in-groups.md:20`).

### CR-8 — G-1 counts all processes, but the planned counter cannot see a known part of them
- **Severity:** major
- **Refs:** C023-R-001, C023-DEC-003, C022-DEC-002
- **Evidence:**
  - "All processes count, not only Node." — `ideation.md:44`
  - "| [ASSUMPTION: a counting module can see nearly all starts] | The gap is named; Windows' own process log is the second source |" — `ideation.md:132`
  - "**Hidden double start in git:** `<Git>\cmd\git.exe` is a wrapper that sets variables and starts the real program." — `research/R-001-fewer-processes-and-temp-folders.md:147`
  - "The timing run that CHG-022 needs also counts process starts and temp folders" — `ideation.md:90`
- **Why it matters:** A module loaded into Node sees what Node starts. It does not see what git, `cmd.exe` or Serena start. The research names two such cases for git: the wrapper, and the maintenance run after some commands. Each git start may be two for Defender and one in the count, so the 70 % could be met on paper only. The two remedies that the research gives, the real `git.exe` and maintenance turned off, are not in the design either. No source in the phase covers the "process log" of Windows. The approved text of CHG-022 describes a timing run only, and a counter loaded into every process changes the times that both changes need.
- **Suggested fix:** Name the method in section 8: a count from outside the process tree as the reference, with what it needs (rights, set-up), and the module for the breakdown by source. Count in a pass of its own, not in the timing run. Add both git remedies to the design direction. Say that CHG-023 orders the count and where its result is stored.
- **Status:** resolved — re-review 1. The count from outside is the reference, in a pass of its own, with a place for the result (`ideation.md:115-120`). The method is an assumption with a fallback (`ideation.md:176`), and both git remedies are in item 4 (`ideation.md:133-134`).

### CR-9 — R4 is carried by half, and R2 becomes softer, without a word to P-01
- **Severity:** major
- **Refs:** C023-OA-001, C023-DEC-001
- **Evidence:**
  - "Build each distinct git fixture repo once per run, then copy it per test. Cache or combine repeated git calls." — `questions-log.md:40`
  - "Each distinct git fixture is built once per run and copied (R4)." — `ideation.md:99`
  - "X must then fall too, by" … "combining git calls (R4) and removing shells (R3)." — `options/OA-001-fewer-process-starts.md:69-70`
  - "Any remaining Node child process uses process.execPath, never "node"." — `questions-log.md:38`
  - "starts `node` by name without need" — `ideation.md:52`
- **Why it matters:** The second sentence of R4 appears nowhere in the goals, the scope or the design. Q-product-01 takes the git calls of the CLI out, but not those of the tests, such as the two per state reading in `tests/integration/chg018/fixtures.ts:89`. C023-OA-001 needs this lever when other starts are many. For R2, "never" became "without need", and nobody says what a need is. The survey knows tests that start `node` by name through `.cmd` shims, one on purpose (`evidence/baseline-survey.md:132`, `:147`).
- **Suggested fix:** Add the repeated git calls of tests and helpers to item 4, and say that those of the CLI are out by Q-product-01. For R2, list the shim cases that stay by name, each with its reason, and show P-01 this list as the exception to "never".
- **Status:** resolved — re-review 1. Item 4 combines the repeated git calls of tests and helpers (`ideation.md:132-133`), section 5 leaves those of the CLI out (`ideation.md:93-94`), and G-7 says "never" with a list that P-01 confirms (`ideation.md:68-69`).

### CR-10 — G-7 adds lasting checks that P-01 did not ask for, and does not say so
- **Severity:** minor
- **Refs:** C023-DEC-001, C023-DEC-002
- **Evidence:**
  - "**G-7** The result lasts: the project's own checks fail when a test, eval or script starts `node` by name without need" — `ideation.md:52`
  - "| Which number of starts is the limit in the project's checks? | P-01 |" — `ideation.md:144`
  - "adds test files (one more process each per suite run)" — `evidence/baseline-survey.md:231`, on CHG-010
- **Why it matters:** The request has no such requirement, and the log has no question about it. The limit on starts binds every later change: CHG-010, already planned, adds test files and may reach it. It also needs a count in each check. The open question asks for the number, not whether P-01 wants the limit.
- **Suggested fix:** Mark G-7 as a proposal of the conductor. Separate the cheap text searches from the limit on starts, and ask P-01 about the limit as yes or no before the number.
- **Status:** resolved — re-review 1. The checks are marked "Proposed by the conductor, not part of P-01's request" (`ideation.md:75-77`), and the limit is a yes-or-no question to P-01 (`ideation.md:190`).

### CR-11 — The transcript test is to read its cuts "without writing the file", but the reader takes only a folder
- **Severity:** minor
- **Refs:** C023-R-001
- **Evidence:**
  - "It keeps every cut and reads the cuts without writing the file each time." — `ideation.md:112`
  - `export function readTranscripts(folder: string, o: ReadOptions): ReadFacts {` — `src/usage/reader.ts:384`
  - `const fd = openSync(file, "r");` — `src/usage/reader.ts:100`
  - "**Out of scope:** `src/` and the packages." — `ideation.md:71`
- **Why it matters:** The reader opens files itself, and `ReadOptions` has no place for a text in memory. With `src/` out of scope, a replaced file function in the test is one way left. Such a file changes state that a group shares, so it must stay alone. The design states the result as settled.
- **Suggested fix:** Name the way, or mark it as an assumption with a fallback, for example fewer writes per cut. Tell P-01 that R5 does not apply as worded, because the test cuts the file and does not append.
- **Status:** resolved — re-review 1. The way is an assumption with a fallback, every cut stays, and the text says that R5 does not apply as worded (`ideation.md:150-152`).

### CR-12 — Three known leftovers are not covered by the design
- **Severity:** minor
- **Refs:** C023-DEC-002
- **Evidence:**
  - `const dir = join(tmpdir(), "sdd-stub-exe", hash);` — `tests/integration/stub-exe.ts:28`; "**Caches that are never removed:**" — `evidence/baseline-survey.md:161`
  - `spawn(process.execPath, ["-e", script], { detached: true, stdio: "ignore", windowsHide: true, env }).unref();` — `tests/fixtures/temp-dir.ts:41`
  - "| [ASSUMPTION: `claude plugin eval` follows `TEMP` and `TMP`] | The wrapper removes the folder that the result names |" — `ideation.md:131`; `if (!run.tracePath || !existsSync(run.tracePath)) continue;` — `evals/harness/plugin-eval.mjs:112`
- **Why it matters:** First, the cache of compiled stubs: inside the run folder it is compiled again in each run, which adds starts; outside it is a folder that stays. C023-DEC-002 moves fixed names of eval code only. Second, the detached remover is one more process and outlives the run, so "no temp folder of the run is left" is not decided when the run ends. Third, the fallback for `claude-eval-*` fails in the case that matters, a run without a result, because then no folder is named.
- **Suggested fix:** Give each a line in section 8: where the stub cache lives, whether the run folder replaces the detached remover, and how the wrapper finds the folder of a run without a result. C023-R-001 says that the command prints the path with `--keep-temp`.
- **Status:** resolved — re-review 1. Each of the three has its line (`ideation.md:142-144`, `:148`). The answers to the first two open a new point: CR-20.

### CR-13 — No text adds the decisions up, although the figures for it exist
- **Severity:** minor
- **Refs:** C023-OA-001, C023-OA-003
- **Evidence:**
  - "| X | other starts per suite run: git started by the CLI, hooks, MCP servers, `cmd.exe`, scripts | to be measured |" — `options/OA-001-fewer-process-starts.md:32`
  - "about 1,186 of 1,306 known starts go" — `questions-log.md:93`
  - "The code shows about 3,500 Node starts per check" — `ideation.md:20-21`
- **Why it matters:** C023-OA-001 was written before the survey and has no term for the runner's own tests. The reader of the gate learns that 70 % may fail, but not how near it is. By my estimate from the survey's figures (about 270 CLI and 225 git starts that can be avoided, 25 starts left of the runner's tests), 70 % holds while all other starts stay below about 570 per suite run. Against the state before C021-T-013 the limit is about 300. Also, 3,500 is the figure with the uncommitted work; the committed code gives about 2,250.
- **Suggested fix:** Add this sum to section 8 or to the first risk row, marked as estimated. Say in section 2 which state the 3,500 belong to.
- **Status:** resolved — re-review 1. Section 8 gives both limits, marked as estimated (`ideation.md:122-123`), and section 2 gives both states (`ideation.md:22-23`). Q-nested-02 came after my estimate and can change it: CR-22.

### CR-14 — Gaps in the records: P-01's instructions, the profile, the class of open questions, one decision
- **Severity:** minor
- **Refs:** C023-DEC-001, C023-DEC-002
- **Evidence:**
  - "The request also asked for an inventory, a plan and tasks, and to stop there" — `questions-log.md:53`
  - `profile: "full"` — `change.md:5` in the change folder; the log has no entry on the profile or the kind
  - "| Question | Owner | Needed by |" — `ideation.md:139`
  - "**Blocking:** yes · **Material:** yes · **Candidates considered:** 2; no options analysis" — `questions-log.md:62`
- **Why it matters:** The log is authoritative for what P-01 said, but it sums up the part "DO NOW". Lost are the wishes for a count of each call during the check, highest first, and for a statement which temp prefixes are ours. The confirmation of the profile is not on record in this change. The open questions have no class "deferred", as those of CHG-022 have. Q-product-01 is material and has no decision file; NG-1 alone holds it.
- **Suggested fix:** Quote the three instructions word for word and point to where each is met (survey §2 and §8, the counting run). Log the answers on profile and kind. Add the class column. Name Q-product-01 in a decision, or say in section 7 that NG-1 records it.
- **Status:** resolved — re-review 1. The three instructions are quoted with the place where each is met (`questions-log.md:53-60`), profile and kind are logged (`questions-log.md:67-69`), section 11 has the class column (`ideation.md:184`), and section 7 points to NG-1 (`ideation.md:111`).

### CR-15 — After R1, the step `tests` no longer proves what CHG-022 relies on
- **Severity:** minor
- **Refs:** C023-OA-001, C022-DEC-002
- **Evidence:**
  - "The daily check tests the" … "shipped bundles, as the step `tests` does today" — `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/ideation.md:97-98`
  - "Without the step `tests`, the full" … "check no longer tests the shipped bundles" — `options/OA-001-fewer-process-starts.md:101-102`
  - "Every CLI command keeps at least one real start of the shipped bundle." — `ideation.md:98`
- **Why it matters:** Most of the 269 call sites that start the shipped bundle move to the source. Both suite runs then test nearly the same thing, and the reason for keeping two, which also ruled out candidate E, holds for the named list only. The daily check of CHG-022 loses the same proof. The risk table names the loss, but not the effect on the approved neighbour. P-01 should know it, because R1 and "both runs stay" are both P-01's choices.
- **Suggested fix:** Add the effect to the risk row on the shipped bundle, and name the daily check of CHG-022 there. Let the specification give the size of the named list, so that "small" in R1 can be checked.
- **Status:** resolved — re-review 1. The risk row names the effect on both suite runs and on the daily check of CHG-022 (`ideation.md:164`), and the specification gives the list, its size and each reason (`ideation.md:131`).

### CR-16 — The login rule is checked for one login route of one host; the default route and Copilot are left out
- **Severity:** major
- **Refs:** C023-DEC-002, C023-R-001
- **Evidence:**
  - "The login comes from the environment, as `evals/harness/env.mjs` already arranges." — `ideation.md:146`
  - "`api-key` (default): Claude Code's stored login, today the prepaid API key" — `evals/harness/env.mjs:8`; `if (resolveAuth(mode) === "api-key") return {};` — `evals/harness/env.mjs:34`
  - "What does `claude plugin eval` write into its folder when the login comes from the environment?" — `ideation.md:187`
  - "the runner copies the login identity, never a token" — `evals/harness/runners/copilot-cli.mjs:707`; the file is written into the run folder at line 720
  - "**G-6** No temp folder of an eval holds a copied login at any time (R8)." — `ideation.md:67`
- **Why it matters:** The first sentence is true for the mode `subscription` only. In the default mode the wrapper sets nothing, and Claude Code uses the stored login of P-01's profile. That is the route on which a copy into the eval folder is most likely, and the open question leaves it out. The answer could be "no login there" while the default route still copies one. The second gap comes with C5: the Copilot runner copies P-01's login name and host into its run folder on purpose, because the host needs them. By the words of G-6 that runner fails; by R8, which speaks of credentials, it may pass. The text does not say which.
- **Suggested fix:** Ask the open question for both modes, or decide that evals use the environment route only and say that this changes the default. Say that the answer needs one real run of the command, which costs a small amount. Word G-6 by what must not be there (token, key, password, credential file) and name the Copilot login identity as allowed or not; show P-01 that line at the gate.
- **Status:** resolved — re-review 2. Section 8 and section 11 name both routes and the paid runs (`ideation.md:156-158`, `:200`). G-6 says what must not be there and allows the Copilot account name and host (`ideation.md:72-73`), and the log lists that line for the gate (`questions-log.md:196-198`). How the question is to be answered is a new point: CR-24.

### CR-17 — C023-DEC-003 says that every assertion stays, that the assertions change, and that three things stay proven
- **Severity:** major
- **Refs:** C023-DEC-003, C007-TC-138, C021-TC-077, C021-TC-078
- **Evidence:**
  - "every assertion stays; one real run over the Windows length limit stays" … "A test that does not meet them stays as it is." — `decisions/DEC-003-runner-tests-reworked.md:21-22`
  - "The assertions of C007-TC-138, C021-TC-077 and C021-TC-078 change their form." — `decisions/DEC-003-runner-tests-reworked.md:35`
  - "The three things they prove today stay proven: a list too long for one command line runs in full, a failed batch fails the run, a batch that" … "does not start has failed." — `decisions/DEC-003-runner-tests-reworked.md:19-20`
  - "a failed batch fails the run and does not stop the later ones" — `tests/unit/check/test-runner.test.ts:184`
  - `assert.equal(counted(all.out, "pass"), copy.files.length, all.out.slice(-4000));` — `tests/unit/check/test-runner.test.ts:177`, over the real run of 362 files
- **Why it matters:** Read strictly, no big test can be reworked, because its assertions count the passes of a real run with hundreds of files. Then the old tests stay, and with them about 1,570 starts per check. Read loosely, only the three listed things must stay proven. That list leaves out what the tests check today: later batches still run after a failed one, the cut at 30,000 characters, the run with a filter and an output folder of its own, no path over 259 characters. Losing one of them is a weakened test under C2. P-01's answer rules out the loose reading, and P-01's choice of the rework rules out the strict one.
- **Suggested fix:** Define "stays" once: each fact that an assertion checks today is still checked, by the function check or by a smaller real run. Replace the list of three by a table in the specification, one row per present assertion, with its new place and the planted fault that proves it. Use the same words in item 2 and in the consequence.
- **Status:** resolved — re-review 2. Item 2 defines "stays" by the fact that is checked and orders the table (`decisions/DEC-003-runner-tests-reworked.md:20-23`). The list of three is gone, and the consequence points to item 2 (`decisions/DEC-003-runner-tests-reworked.md:36-37`).

### CR-18 — C2 forbids weaker tests, but G-2 can see that only for the three tests of the runner
- **Severity:** major
- **Refs:** C023-DEC-001, C023-DEC-003, C023-OA-001
- **Evidence:**
  - "No test may be removed, skipped or weakened to reach a target." — `questions-log.md:184`
  - "No test is removed, skipped or weakened (C2). Every test name of baseline B still runs, and in each source file no line and no branch that was" … "covered at baseline B is uncovered." — `ideation.md:58-59`
  - "each planted fault that fails an old test" … "fails the new one" — `decisions/DEC-003-runner-tests-reworked.md:21-22`, for the runner's tests only
  - "**269 `runBundled()` call sites** (grep), in about 140 files." — `evidence/baseline-survey.md:48`
  - "Equality of in-process and spawned behaviour per command (relative paths against `process.cwd()`, exit codes, output" … "buffering) was not tested." — `evidence/baseline-survey.md:252-253`
- **Why it matters:** Test names and coverage show that a test ran and which lines it touched. They do not show what it checked. A converted test that no longer compares the exit code or the error output keeps its name and its coverage, so it passes G-2. R1 changes most of the 269 call sites, and R4 changes the fixtures under many more tests. This is where a test is most likely to get weaker, and the text has no means to notice it. For the three runner tests P-01 was offered proof by planted faults; for the others nothing is said.
- **Suggested fix:** Add a measure to G-2 for each test that this change edits: every value it compares today is still compared, shown by a review of the edited tests against the old text. For the converted CLI calls add one proof per command, for example both forms run once with the same exit code and output, or a planted fault that fails the new test. The specification sets the form.
- **Status:** resolved — re-review 2. G-2 asks for both: a review of old against new text for every edited test, and one proof per CLI command that both forms give the same exit code and output (`ideation.md:61-63`).

### CR-19 — G-9 needs a passing check on Linux, but faults that are older than this change are not to be repaired
- **Severity:** major
- **Refs:** C023-DEC-002, C001-NFR-402
- **Evidence:**
  - "One full check passes on P-01's Linux machine before the change is archived" — `ideation.md:72`
  - "Run the check there once at baseline B, so that old faults are known; they are reported and not repaired here" — `ideation.md:169`, with the likelihood "High"
  - "macOS and Linux are **not measured here**" — `docs/nfr-results.md:211`
  - "One full check on your Linux machine before the change is archived" — `questions-log.md:214`; the option P-01 did not choose: "stricter, but needs two more long runs" — `questions-log.md:216`
- **Why it matters:** No full check on Linux is on record, so a first one will probably find faults. One old fault is enough: the check does not pass, the fault may not be repaired here, and the change cannot be archived. The text expects this case and gives no way out. The run at baseline B is sensible, but it is a second long run on P-01's machine. P-01 chose the option with one run, and neither the log nor the goals say that a second one was added.
- **Suggested fix:** Word G-9 like G-2: the check passes, except for faults that the run at baseline B already showed; each is listed, and P-01 accepts the list or has a fault repaired. Put the run at baseline B into G-9, and add the row to section 11 with P-01 as owner, so that P-01 sees both at the gate.
- **Status:** resolved — re-review 2. G-9 lets the check pass with listed older faults that P-01 accepts or has repaired, and the second run happens only if the first fails (`ideation.md:78-80`). The risk row agrees (`ideation.md:180`), section 11 has the row (`ideation.md:201`), and the log lists the second run for the gate (`questions-log.md:197-198`).

### CR-20 — Three cases leave something behind that G-4 does not allow
- **Severity:** minor
- **Refs:** C023-DEC-002
- **Evidence:**
  - "After a normal or a failed run, and after Ctrl+C, no temp folder of the run is left." — `ideation.md:63`; against "a folder that is still held open is left for a later start" — `decisions/DEC-002-run-folder-with-owner-record.md:21`
  - "It replaces the detached" … "process that today removes held folders later." — `ideation.md:142-143`; "a language server Serena started can outlive the" … "killed process tree, under load for longer than the test file" — `tests/fixtures/temp-dir.ts:4-5`
  - `if (!process.env.SDD_EVAL_KEEP_RUN) rmSync(runDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });` — `evals/harness/runners/copilot-cli.mjs:799`
  - "The cache of compiled stand-in programs (`sdd-stub-exe`) moves out of the temp folder to an ignored" … "folder of the repository" — `ideation.md:143-144`; the same folder takes a copy of `node.exe` per test process, "about 80 MB" — `tests/integration/stub-exe.ts:130-135`
- **Why it matters:** First, the detached remover exists for one known case, a language server that holds a folder after its test. It goes, and no other means takes its place, so a normal run can end with a folder left. The case is rare, because the end of a run is later than the end of a test file. Second, the switch that keeps a run folder on purpose is not mentioned. Third, when the whole folder `sdd-stub-exe` moves, the copies of `node.exe` move with it. After a kill they stay in the repository, where no clean-up looks.
- **Suggested fix:** Say what the end of a run does with a held folder: wait up to a stated time, end the processes that the run started, then report. Exclude a folder kept by the switch from G-4 by name. Move only the compiled stub; the copies of `node.exe` go through the helper into the run folder.
- **Status:** resolved — re-review 2. G-4 covers the held folder and names the switch (`ideation.md:66-68`), and the copies of `node.exe` go into the run folder (`ideation.md:153-154`). The specification still has to say how a run finds a process whose parent has ended. The sentence on the switch opens a new point: CR-26.

### CR-21 — Two safeguards of the clean-up rest on behaviour that is not established, and section 10 does not say so
- **Severity:** minor
- **Refs:** C023-DEC-002, C023-OA-002, C023-R-001
- **Evidence:**
  - "After 24 hours a folder with our name and record goes even when its process number is in use, unless it is held open." — `ideation.md:165`
  - "[ASSUMPTION: Windows refuses to rename a folder in which a file is open.]" — `options/OA-002-temp-folder-ownership.md:86`
  - "What `rm` then does is not established." — `research/R-001-fewer-processes-and-temp-folders.md:253`, on junctions to a volume path
- **Why it matters:** "Held open" is found out by renaming the folder. That is an assumption for Windows, and to my knowledge it is wrong for Linux, where a folder with open files can be renamed (not checked here). Since C5 the rule applies there too: after 24 hours the sweep could remove the folder of a run that is still alive, for example one that was paused with the laptop. The risk is small, because no run is planned to last that long. The kind of link that the research could not settle is not named for the test of C3 either.
- **Suggested fix:** Put both into section 10 with their fallback. Let the 24-hour rule wait until it is settled how a living run is recognised (last row of section 11); a pipe or a comparable sign makes the rule unnecessary. Name the kinds of link for the C3 test: symbolic link, junction, junction to a volume.
- **Status:** resolved — re-review 2. Both assumptions are in section 10 (`ideation.md:189-190`), the 24-hour rule waits (`ideation.md:176`, `decisions/DEC-002-run-folder-with-owner-record.md:20-21`), and the kinds of link are named (`ideation.md:176`). My third suggestion was careless: CR-25. When the wait ends is CR-27.

### CR-22 — The limits of 570 and 300 assume about 25 starts left in the runner's tests, and Q-nested-02 may leave more
- **Severity:** minor
- **Refs:** C023-DEC-003, C023-OA-003, C007-TC-138
- **Evidence:**
  - "With groups, in-process CLI calls, shared fixtures and the reworked runner tests, 70 %" … "against baseline A holds as long as all other starts stay below about 570 per suite run." — `ideation.md:122-123`
  - "one real run over the Windows length limit stays" — `decisions/DEC-003-runner-tests-reworked.md:21`
  - "One real run with few files and long flags can keep it; the specification settles it." — `options/OA-003-nested-runner-tests.md:54`
  - "generates files until their absolute paths exceed 32,767 characters (about 149, plus the timing file)" — `evidence/baseline-survey.md:265`
- **Why it matters:** Both limits come from my first review and assumed 25 starts per suite run for these tests. If the run over the length limit is made as today, with about 150 files, the limits fall to about 390 and 125 by the same formula. With few files and long flags they stay near 570 and 300. The way of building that run therefore decides much of the room for the 70 %, and the text does not say so.
- **Suggested fix:** State the assumption beside the limits, and give the second pair. Name "few files and long flags" as the intended form of the run, subject to the conditions of C023-DEC-003.
- **Status:** resolved — re-review 2. Section 8 states the assumption, gives the second pair and names the intended form (`ideation.md:131-132`). I recalculated both pairs.

### CR-23 — Baseline B is not in the reading that P-01 saw, nobody is named to record it, and one comparison figure is weak
- **Severity:** minor
- **Refs:** C023-DEC-003, C021-T-013, C022-DEC-002
- **Evidence:**
  - ""before any change" is the commit of C021-T-013, and the" … "baseline also records test count and coverage." — `questions-log.md:192-193`
  - "Every test name of baseline B still runs" — `ideation.md:58`
  - "the implementer's session runs it in the clone that serves the timing run of CHG-022" — `ideation.md:115`; that run "uses the commit of C021-T-013" — `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/ideation.md:91`
  - "against the 39 minutes on record for the time before" — `ideation.md:62`; "It is not known whether the 39 minutes were measured before or after" — `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/ideation.md:123`, on the scanner exclusions
- **Why it matters:** C1 says that acceptance compares against "this baseline". The log speaks of one, the ideation uses two, and test names and coverage are compared with the second. The split is right, but P-01 should learn of it. Section 8 plans the count for baseline A only, and describes the count of starts, not the other four things that C1 names. B has to be recorded after CHG-022 and before the first commit of CHG-023, and no text gives it an owner. The 39 minutes come from an older commit; P-01 has since changed the exclusions and the shell set-up, so the comparison says little.
- **Suggested fix:** Add one line to the log on the two baselines and show it at the gate. Say in section 8 who records B and when, and that both records hold all five things of C1. Mark the 39 minutes as not comparable, or leave them out.
- **Status:** resolved — re-review 2. The log names baseline B for the gate (`questions-log.md:196-197`). The first task of CHG-023 records it, and both records hold the five things of C1 (`ideation.md:47-49`). The 39 minutes are gone from G-3 (`ideation.md:64-65`). Where the record of B lies is CR-28.

### CR-24 — The login check goes by file names, and the stored key of the default route is a field inside a file
- **Severity:** major
- **Refs:** C023-R-001, C023-DEC-002
- **Evidence:**
  - "The specification finds out for both what `claude plugin eval` writes into its folder, by file names only" — `ideation.md:157`; "implementer's session, by file names" — `ideation.md:200`
  - "**G-6** No temp folder of an eval holds a copied login at any time (R8): no token, key, password or credential file." — `ideation.md:72`
  - "`api-key` (default): Claude Code's stored login, today the prepaid API key (`primaryApiKey`)" — `evals/harness/env.mjs:8`
  - "and no `.credentials.json` under any `claude-eval*`" — `.sdd/_notes/2026-12-31-process-and-temp-inventory.md:74`
  - "credential text found in the temporary Copilot home" — `evals/harness/runners/copilot-cli.mjs:789`, a check of the content that names no content
  - "of a paid session holds the host's isolated data folders, whose host files are not redacted" — `evals/harness/runners/opencode.mjs:481`
- **Why it matters:** On the default route the login is a key, and `primaryApiKey` is the name of a field. To my knowledge that field lies in `.claude.json`, a general settings file that each configuration folder of Claude Code has (not checked; I opened no such file). A list of file names shows that file in any case and says nothing about the key. The search for `.credentials.json` finds only the other kind of login. So the answer can be "no login there" while P-01's prepaid key lies in `%TEMP%`, and the specification would call R8 met. The first row of section 11, on the present folders, has the same gap, and G-8 deletes them on that answer. For OpenCode, G-6 forbids a key in the folder, and no text names a check. The search by file name was my own suggestion in CR-1.
- **Suggested fix:** Let a small program search the content of the folder for the known fields and forms of a key or token, and print only the file name and yes or no, never a value; `tokenFiles()` of the Copilot runner is a model. Use it for both routes of Claude Code, for the run folder of OpenCode and for the present `claude-eval-*` folders before G-8. Replace "by file names only" in section 8 and "by file names" in section 11.
- **Status:** open

### CR-25 — The C3 test is to use a junction to a volume, which by the research may be treated as a normal folder and emptied
- **Severity:** major
- **Refs:** C023-R-001, C023-DEC-002
- **Evidence:**
  - "Links are removed first; C3 test before use, on both systems, with a symbolic link, a junction and a junction to a volume" — `ideation.md:176`
  - "| [ASSUMPTION: removing a junction to a volume leaves the volume untouched] | The clean-up reports such a folder and leaves it |" — `ideation.md:190`
  - "Junctions to a volume path (`\??\Volume{...}`) and other reparse tags are not treated as links: `lstat` falls" … "back to the target. What `rm` then does is not established." — `research/R-001-fewer-processes-and-temp-folders.md:252-253`
  - "Cleanup code is verified on a dedicated folder first" … "That" … "directory must be untouched." — `questions-log.md:185-186`
- **Why it matters:** If `lstat` shows such a junction as a normal folder, the removal goes into it. The assumption in section 10 is then the less likely case, and the test would delete what the junction points to. An implementer who points it at the only volume of the laptop risks P-01's data, in the very test that C3 asks for as protection. The fallback has the same fault: the clean-up can report and leave such a folder only if it recognises it, and "links are removed first" needs the same. I suggested this kind of link in CR-21 without that warning.
- **Suggested fix:** Say in the risk row that the target of the volume junction is a folder made for the test and named by its volume path, or a small volume made for it, and never the root of a volume in use. Let the test first check, without deleting, whether the clean-up recognises the junction; if it does not, no removal is tried. Turn the row in section 10 round: assumed is that the clean-up can recognise such a junction; if not, the specification says so and P-01 decides. Junctions exist on Windows only, so Linux gets the symbolic link.
- **Status:** open

### CR-26 — A folder that is kept on purpose goes with the run folder, or at the next start
- **Severity:** minor
- **Refs:** C023-DEC-002
- **Evidence:**
  - "A folder that" … "someone keeps on purpose with a switch, such as `SDD_EVAL_KEEP_RUN`, is not a leftover. After a closed console or a forced kill it is gone when" … "the next run has started" — `ideation.md:67-69`
  - "It is removed when the run ends, with all it contains. The next start removes the folders of" … "runs that no longer exist" — `decisions/DEC-002-run-folder-with-owner-record.md:19-20`
  - `const runDir = mkdtempSync(join(tmpdir(), "sdd-eval-cp-run-"));` — `evals/harness/runners/copilot-cli.mjs:687`
- **Why it matters:** The kept folder is made below `os.tmpdir()`, which lies inside the run folder after this change. At the end of the run the whole run folder goes, and the kept folder with it. If the run folder stays instead, the next start finds a run that no longer exists and removes it. Either way the switch no longer does what it is for. Also, "it" in the next sentence now reads as the kept folder; it meant the folder of the run.
- **Suggested fix:** Say that a kept folder leaves the run folder before the removal, or that the record marks the run as kept, so that the next start reports it and leaves it. Start the next sentence with "After a closed console or a forced kill the folder of the run is gone when".
- **Status:** open

### CR-27 — The 24-hour rule waits for an answer that two texts place in different phases, and P-01 is not told that it may go
- **Severity:** minor
- **Refs:** C023-DEC-002, C023-OA-002
- **Evidence:**
  - "It is built only when it is settled how a living run is recognised; a sure sign makes it unnecessary." — `decisions/DEC-002-run-folder-with-owner-record.md:21`
  - "How the record proves that a run still exists is for the specification" — `decisions/DEC-002-run-folder-with-owner-record.md:39`; against "| How does the owner record prove that a run still exists? | deferred | conductor | `20-plan` |" — `ideation.md:206`
  - "At the start of `npm run check`, delete our own folders older than" … "24 h." — `questions-log.md:43-44`
  - "The conductor's additions, for P-01 to see at gate G1: a second baseline (B)" … "the" … "account name" … "a second check on Linux" — `questions-log.md:196-197`
- **Why it matters:** The specification has to say whether the 24-hour rule is a requirement. With the answer due in the plan it cannot. The rule is part of R7. P-01 agreed that folders of dead runs go earlier; that the rule may not be built at all is new, and the list for the gate does not name it.
- **Suggested fix:** Set "Needed by" in section 11 to `10-spec`. Add the 24-hour rule to the conductor's additions in the log: it is left out if a sure sign shows that a run has ended.
- **Status:** open

### CR-28 — The record of baseline B has no place, and the place named for the count lies in a phase that is approved by then
- **Severity:** minor
- **Refs:** C023-DEC-003
- **Evidence:**
  - "it exists because CHG-021 and CHG-022 change the check in between, and the first task of CHG-023 records it." — `ideation.md:48`
  - "The result goes into `10-spec/measurements.md` of this change." — `ideation.md:123`
- **Why it matters:** The second sentence fits baseline A, which is counted before the specification. Baseline B is recorded by a task, so after gates G2 and G3. A task that adds B to the same file changes an approved phase and makes it stale.
- **Suggested fix:** Say that the file in `10-spec` holds baseline A only. Give B a place outside the approved phases, for example the report of that task with a results file outside the phase folders.
- **Status:** open

## Rubric
Applied to the reviewed set and the changed passages; a row without a change keeps its result from re-review 1.

| Rubric | Item | Result |
|---|---|---|
| ideation readiness | I1 Problem stated and evidenced | pass; unchanged |
| ideation readiness | I2 Goals measurable | CR-24 (the check behind G-6), CR-26 (G-4); G-2, G-3 and G-9 pass |
| ideation readiness | I3 Non-goals and scope boundary explicit | pass; unchanged |
| ideation readiness | I4 Material decisions have a DEC with at least 2 presented options | pass; C023-DEC-002 and C023-DEC-003 still name the options that were presented |
| ideation readiness | I5 Open questions classified, with an owner | none blocks; CR-24 (how two rows are answered), CR-27 (when one row is due) |
| ideation readiness | I6 Key risks and assumptions | CR-25 |
| ideation readiness | I7 Baseline survey exists and is cited | pass; unchanged |
| ideation readiness | I8 Sources cited for external claims | pass; the new row on renaming is marked as an assumption |
| ideation readiness | I9 Answers logged verbatim, embedded instructions included | pass; the conductor's additions stand apart from P-01's words; one is missing (CR-27) |
| ideation readiness | I10 Profile confirmed by P-01 | pass; unchanged |

## Why no further findings
- **Goals (G-2, G-3, G-4, G-6, G-9):** each was read against C1 to C5, the decisions and section 8. G-2 and C023-DEC-003 now share one rule. G-3 agrees with item 4 of the decision. G-9 agrees with the risk row, section 11 and the answer to Q-linux-01.
- **Decisions:** the changed items were compared with P-01's logged answers. No item promises more or less than the option that P-01 chose, apart from CR-27.
- **Design direction, risks, assumptions:** the new figures were recalculated, and the statements on the login routes, the Copilot identity and the Linux workflow were checked in the files. What remains is in CR-24, CR-25 and CR-28.

## Verdict

**go**

- **No blocker is open, and no question blocks G1.** All 23 earlier findings are resolved.
- **Fix the two major findings before P-01 sees the gate.** Each is a change of wording in two or three rows: how the login is looked for (CR-24), and what the volume junction of the C3 test may point to (CR-25). Both protect something of P-01's, a paid key and the data on the laptop. No further review is needed if the text follows the suggested fixes.
- **The three minor findings** are single sentences and can go in with the same edit. CR-27 adds one line to what P-01 sees at the gate.
