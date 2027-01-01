---
artifact: critic-report
change: CHG-022
phase: 10-spec
reviewed_ids: [C022-AC-105.1, C022-AC-109.1, C022-AC-110.1, C022-COMP-002, C022-IF-001, C022-IF-002, C022-IF-003, C022-NFR-001, C022-REQ-110, C022-TS-108, C022-TS-128, C022-TS-129, C022-CAP-01, C022-COMP-001, C022-COMP-003, C022-COMP-004, C022-COMP-005, C022-COMP-006, C022-DOD-003, C022-DOD-008, C022-DOD-010, C022-REQ-101, C022-REQ-104, C022-REQ-105, C022-REQ-106, C022-REQ-107, C022-REQ-108, C022-REQ-109, C022-TS-107, C022-TS-110, C022-TS-111, C022-TS-112, C022-TS-113, C022-TS-122, C022-TS-123, C022-TS-124, C022-TS-125, C022-TS-126, C022-TS-127, C022-US-101, C022-US-103]
---
# Critic report — CHG-022 10-spec

## Summary
Open findings after re-review 2. CR-1 to CR-16 are resolved.

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 0 |

**Limits.** Statements on code are readings of the working tree at commit `e43399a4`. No test, build or check was run. `sdd lint 022 --phase 10-spec` gave
no finding before this report. Statements marked "general knowledge" were not verified.

**Paths.** Paths without a folder are in `.sdd/022-cheaper-copilot-release-checks-and-stead/10-spec/`. Other paths start at the repository root. Line numbers
belong to the version that was read at the time:

| Part of this report | Version |
|---|---|
| Evidence of CR-1 to CR-13 | the one of the first critique |
| Status of CR-1 to CR-13, section "Re-review 1", evidence of CR-14 to CR-16 | the one of re-review 1 |
| Status of CR-14 to CR-16, section "Re-review 2", "Why no further findings" | the present one |

## Re-review 2, of fix round 2

**Set.** The modified and linked IDs of `packs/10-spec-review-20270101-180355.md`, as in `reviewed_ids`; nothing was added or removed. As the brief asks, the review
was limited to two questions: are CR-14 to CR-16 resolved, and does an edited passage hold a new blocker or major fault? The linked IDs were only held against
the edited passages. Minor points were not looked for.

**Result.** All three are resolved, and there is no new finding.

**For gate G2.** The conductor tells P-01 two things that the specification now states:

- One process that is left behind can cost the results of nearly all files of a batch (`spec.md:59-61`).
- The trials of `C001-TS-705` under load and against the mapped bundle are required in one case only: its series has shown the known failure, and the cause is to
  be recorded as "not found" (`spec.md:728-730`).

**For the plan, no finding.** C022-TS-128 is stricter than C022-IF-002 in two places, which is right for its simple case. It expects `left.test.ts` after `by`
(`spec.md:635`), where the interface also allows a file "that could not be identified" (`spec.md:922`). It expects exactly the files whose line the output lacks
(`spec.md:636`), where the interface also counts a file whose final line cannot be shown to be the final one (`spec.md:906`). If the checks of `spec.md:1239-1240`
show that either is impossible for the file that holds the output, this scenario has to change with the result.

## Re-review 1, of fix round 1

**Set.** The added, modified and linked IDs of `packs/10-spec-review-20270101-174936.md`. The removed C022-TS-109 and C022-TS-121 are no
longer referenced anywhere in the phase. C022-T-001 and C022-TC-001 are rows of the unfilled plan template and hold nothing to review. Also read: Round 2 of
`questions-log.md`, `measurements.md`, survey §5 and §6, `scripts/test.mjs`, `scripts/check.mjs` and the two unsteady tests.

**The rule "Output held open".**

- **Against C022-REQ-109 and C022-REQ-110:** no contradiction. A `node --test` is neither another test file nor from outside the run (`spec.md:187`), nothing else
  is ended (`spec.md:884`), and files that had not started still run (`spec.md:888`).
- **Results lost without a word:** the text forbids it, but no scenario would notice it, and the line does not show which file is the cause: CR-14.
- **A healthy run stopped:** possible in narrow cases only, and the run then fails visibly: CR-15.

**Terms and figures.** Consistent where I compared them: 27 scenarios, 23 of them automated and each in one DoD item; the output limit in Values, terms, C022-IF-002,
component, diagram and the paragraph on CHG-023; about 50 seconds and 19.9 minutes in Acceptance and C022-NFR-001; the loads of both tests in Values, C022-IF-003,
C022-TS-108 and the complete record.

## Findings

### CR-1 — The stated load decides the result for `C001-TS-705`, and its reason is wrong for this test
- **Severity:** blocker
- **Refs:** C022-REQ-105, C022-AC-105.1, C022-TS-108, C001-TS-705
- **Evidence:**
  - "The recorded failures came while the processors were shared: in the step `tests`, which started 7,305 processes within 13 minutes" — `spec.md:665`
  - "`C001-TS-705` runs alone after the other test files, with its limit of 800 ms." — `spec.md:50`
  - "Not the parallel batch: it runs alone afterwards." — `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/evidence/baseline-survey.md:171`
  - "spawned CLI's start-up time is bound by machine load, not by the code (C001-TS-705 measured 900–1200 ms" and "under load and 285 ms p95 alone)." — `scripts/test.mjs:221-222`
  - "In the coverage run the timing test TC-705 failed (median 1,011–1,098 ms) because it ran in parallel" — `docs/nfr-results.md:310`
  - "a second series under the same load has no known failure" — `spec.md:682`
- **Why it matters:** The processes of the step `tests` have ended when this test starts, so they explain none of its recorded failures. Under one computing process per logical processor, the test will very likely miss 800 ms in most runs, because the repository has already recorded that twice. The ending "not reproduced, open" can then hardly be reached. "Fixed" cannot be reached either: making tests faster is out of scope, and the limit stays. The record would say "reproduced, open" with the cause "load", and that load is the one the series itself put on. The failures seen while the test ran alone would stay unexplained, and every DoD item would still be met.
- **Suggested fix:** Set the load per test. For `output-caps`, keep one computing process per logical processor. For `C001-TS-705`, judge the ending on 100 runs under the condition of its recorded failures: alone, without planted load, with other work on the machine recorded. Runs under load and against the mapped bundle then serve only to find the cause. Adapt the row "Stated load", "Complete record", the rows of C022-TS-108 on load, C022-TS-113, and the trial rule and default of C022-IF-003.
- **Status:** resolved — re-review 1. P-01 chose "Without artificial load (Recommended)" (`questions-log.md:85`). Each test has a load of its own (`spec.md:707-708`), and the defaults, the trial rule (`spec.md:927-934`), the complete record (`spec.md:237`), C022-TS-108 (`spec.md:345`, `:355`) and C022-TS-113 (`spec.md:407`) follow it. What is left of the runs under load: CR-16.

### CR-2 — A process that keeps the output of a test file open can stop the whole run, and no rule covers it
- **Severity:** major
- **Refs:** C022-REQ-110, C022-REQ-109, C022-REQ-108, C022-TS-122, C022-IF-002
- **Evidence:**
  - "If `node --test` then waits, C022-REQ-110 needs a way past it" — `spec.md:1093`
  - "THE test runner SHALL end the processes of that test file and no other process." — `spec.md:183`
  - "And the run has come to its end although that process still runs" — `spec.md:528`
  - "No line when no test file runs at that moment, such as between two batches." — `spec.md:802`
  - "The time by the clock since the process of a test file started, without the standby gaps" — `spec.md:639`
- **Why it matters:** By general knowledge of its source, `node --test` waits for two things per file: the end of the process and the end of its standard output. The specification leaves an orphaned process running on purpose, and that process may hold this output. The run then never ends. The direct way past it is to end `node --test`, and C022-REQ-109 forbids that, because `node --test` is no process of the test file. The same happens without any limit: a test file ends normally, but a process that it started keeps the output open. No file counts as running, so there is no progress line and no file limit, and the run stands still without a sign. Goals G-6 and G-7 were set to prevent exactly that.
- **Suggested fix:** Add a rule to C022-IF-002, with a figure: when every file of a batch has ended and `node --test` has not ended after that time, the test runner ends this `node --test`, counts the batch as failed, prints a line that names the files whose output stayed open, and goes on with the next batch. Name this exception in C022-REQ-109, and say what happens to results not yet printed. Add a scenario for a file that ends by itself and leaves such a process. No eleventh requirement is needed.
- **Status:** resolved — re-review 1. C022-IF-002 has the rule "Output held open" with its limit of 30 s (`spec.md:879-897`, `:704`), both requirements fit it (`spec.md:187`, `:195`), lost results are covered by the text (`spec.md:886`), and C022-TS-128 plants a file that ends by itself (`spec.md:623-631`). Gaps of the new rule: CR-14 and CR-15.

### CR-3 — Goal G-7 is narrowed, and the known limits do not say so
- **Severity:** major
- **Refs:** C022-REQ-109, C022-TS-122, C022-DEC-003
- **Evidence:**
  - "A test file that runs longer than a limit is stopped with the processes it started" — `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/ideation.md:62`
  - "A process for which this cannot be shown does not count and is left running" — `spec.md:641`
  - "and so does the one whose parent has ended, because nothing shows any more that it belongs to the file" — `spec.md:527`
  - "The file limit ends test files only. A hang in another step of a check is not ended." — `spec.md:56`
- **Why it matters:** P-01 approved a stop of all processes that the file started. The rule itself is sound, because it never ends a process of another session. But a process whose parent has ended stays, possibly until the next restart. It can hold a folder or a processor, also while `C001-TS-705` is timed at the end of the run. P-01 finds this only in a definition and in one scenario line, and the output of the run does not mention it.
- **Suggested fix:** Add the exception to "Known limits" and name it to P-01 at gate G2. Let the line of an ended file say that processes whose parent had already ended were not looked for. For the plan: a module is already loaded into every Node process of a run (`spec.md:1062`). If it notes process ID, parent ID and start time, the chain can be shown even after a parent that was a Node process has ended.
- **Status:** resolved — re-review 1. "Known limits" says that C022-REQ-109 is narrower than G-7 (`spec.md:57-58`), the line of an ended file says it too (`spec.md:867`), C022-TS-122 checks that line (`spec.md:537`), and the plan gets the option with the preload (`spec.md:1213`). The conductor tells P-01 at the gate.

### CR-4 — The stability command cannot tell which processes started during the run
- **Severity:** major
- **Refs:** C022-IF-003, C022-REQ-106, C022-TS-111, C022-TS-115
- **Evidence:**
  - "processes, listed 850 ms after the failure (name, process ID, parent process ID): node.exe 4312 1200" — `spec.md:865`
  - "Of the line on processes, only those started since" and "the run began are listed" — `spec.md:890-891`
  - "The list is taken only when a file is ended and when the EBUSY failure comes up, never" — `spec.md:1071`
- **Why it matters:** The command has to split the list by start time, but the line that it reads holds no start time. It may not take a list of its own before each run either. The second row of C022-TS-111 expects exactly this split, so it cannot be met with the interface as written. The reader of a record has the same problem: by the term "Processes of a test file", a parent ID alone proves nothing.
- **Suggested fix:** Give each process in the line its age at the failure in seconds, or let the test print two parts: the processes started since the test began, and the number of the others. Adapt the form in C022-IF-003, the row in "Unsteady tests", C022-TS-111 and C022-TS-115.
- **Status:** resolved — re-review 1. Each process has its age at the failure (`spec.md:953`, `:964`, `:718`). The split now goes by belonging to the run, which the line can show with IDs, ages and the process of the test file in first place (`spec.md:994-997`). C022-TS-111 (`spec.md:384`) and C022-TS-115 (`spec.md:443-444`) match.

### CR-5 — The failure details of `output-caps` come too late to show the suspected holder
- **Severity:** major
- **Refs:** C022-REQ-106, C022-TS-115, C022-COMP-003, C022-COMP-007
- **Evidence:**
  - "An unsteady test prints what its cause can be found with" — `spec.md:153`
  - "the processes of a list begun directly after the failure" — `spec.md:674`
  - "one PowerShell start and one query: an estimated 1 to 2 s, more under load (not measured)" — `spec.md:1077`
  - "Guess: `taskkill`, or a process it has not yet ended, still holds the folder." — `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/evidence/baseline-survey.md:166`
  - "the working folder of a planted process that still runs" — `spec.md:422`
- **Why it matters:** `taskkill` normally ends within a fraction of a second (general knowledge), so it has gone when the list is complete. The record then shows no holder, or points at a process that had nothing to do with it. The ending "fixed" needs a cause with its evidence, and this evidence cannot confirm the one cause that the survey suspects. C022-TS-115 does not reveal the gap, because its planted holder never ends.
- **Suggested fix:** Print two more facts at the failure, before the list is taken. First: which of the processes that the server started, `taskkill` included, still run at that moment. The test already records these starts (`tests/integration/mcp/shell.test.ts:38-51`); the process ID has to be added, and the check needs no new process. Second: after how many milliseconds the folder could be removed, while the test still fails. Add a row to C022-TS-115 with a holder that ends shortly after the failure.
- **Status:** resolved — re-review 1. Both facts are printed (`spec.md:951-952`, rules `:962-963`), the wait is bounded at 5 s (`spec.md:706`), and C022-TS-115 has two rows with a holder that ends after 1 second (`spec.md:440-441`).

### CR-6 — A printed result can break the rules of the record that it is meant for
- **Severity:** major
- **Refs:** C022-REQ-105, C022-IF-003, C022-TS-107, C022-TS-111, C022-DOD-004
- **Evidence:**
  - "it holds no absolute path, because such a path can hold the user name." — `spec.md:232`
  - "run is listed under "Other failures" with the first line of its error" — `spec.md:892`
  - "Below the fields stand the results of its" and "series, as printed" — `spec.md:894-895`
  - "Of the processes, the record names those started since the run began and gives the number of the others, because the file is tracked" — `spec.md:644`
- **Why it matters:** The first line of a file error of Node holds the full path, as in `EPERM: operation not permitted, unlink '<path>'`. In the temporary folder that path holds the user name. One such failure in 100 runs makes the record incomplete, C022-TS-107 then fails in every check, and the only ways out are to edit a printed result or to repeat the series. Besides, "started since the run began" covers the whole machine. The names of programs that P-01 or another session starts during a series would get into a tracked file, and the reviewer of C022-DOD-004 has no rule to judge them by.
- **Suggested fix:** Replace the temporary folder, the home folder and the repository folder by fixed marks such as `<tmp>` in every line of the result block. Add a row to C022-TS-111 whose other failure names a path. Name in the record only processes shown to belong to the run, and give all others as a number; the full list stays in the output of the run.
- **Status:** resolved — re-review 1. Marks replace the folders in every line and every spelling (`spec.md:1000-1002`), and the first row of C022-TS-111 plants all three (`spec.md:383`). Only processes that belong to the run are named (`spec.md:683`, `:994-997`), and C022-DOD-004 says what private data means (`dod.md:19`).

### CR-7 — Automated scenarios with bounds of a few seconds can become new unsteady tests
- **Severity:** major
- **Refs:** C022-TS-111, C022-TS-119, C022-TS-122, C022-TS-124, C022-TS-126, C022-NFR-001
- **Evidence:**
  - "23 of the 27 scenarios are automated (`node:test`, no cost) and run in the step `tests`." — `spec.md:200`
  - "no sooner than 4 and no later than 15 seconds after its start" — `spec.md:526`
  - "of the 15 seconds, 5 are the time in which the test runner has to begin; the rest is for listing and ending" — `spec.md:531`
  - "there are as many of them as whole seconds in which a test file ran, give or take 2" — `spec.md:480`
  - "the runner copy with a file limit of 3 seconds, <hanging>, three test files that pass and the planted timing file" — `spec.md:576`
- **Why it matters:** These tests run beside up to six other test files, where the start of one CLI process alone took 900 to 1,200 ms (`scripts/test.mjs:221`). Four bounds depend on that load. A passing file has to start and end within 3 seconds. Two process lists and the ending have to fit into about 6 seconds, while one list is estimated at 1 to 2 seconds "more under load". The count of lines may differ by 2 only. In the second row of C022-TS-111, a single short run has to last longer than the interval of 1 second, or no progress line comes. In C022-TS-119 two files start together, but the line has to name them in one order. A change that settles two unsteady tests should not add others, and NG-3 forbids retries for them.
- **Suggested fix:** Choose bounds that hold on a busy machine: at least 10 seconds as limit wherever a file has to pass, 60 seconds as upper bound for ending, the clock times in the progress lines judged in place of their number, files that start together accepted in either order, and a planted wait in the second row of C022-TS-111. Prove the rule of 5 seconds with planted clock times. Or say that these tests run alone, and add their time to the reasoning of C022-NFR-001.
- **Status:** resolved — re-review 1. The file limit is 10 seconds wherever a file has to pass (`spec.md:374`, `:530`, `:561`, `:601`), ending has 60 seconds (`spec.md:534`), progress is judged by clock times and in either order (`spec.md:496-498`), the second row of C022-TS-111 waits 3 seconds (`spec.md:384`), and C022-TS-129 proves the exact limits with planted clock times (`spec.md:569-583`).

### CR-8 — The stability command "writes no tracked file", but it builds one
- **Severity:** minor
- **Refs:** C022-IF-003, C022-TS-111
- **Evidence:**
  - "The command builds the shipped bundles first, as `npm test` does." — `spec.md:846`
  - "The command writes no tracked file." — `spec.md:875`
  - "`plugins/architect/scripts/sdd.mjs`, which is tracked" — `spec.md:637`
- **Why it matters:** Both statements cannot hold when the committed bundle is out of date. C022-TS-111 does not show it, because its build script is planted. It is also open whether the line "Commit" is read before or after the build. Read before, it can name a clean commit for a bundle that differs from that commit.
- **Suggested fix:** "Apart from the build, the command writes no tracked file." Read the state of the working tree after the build.
- **Status:** resolved — re-review 1. Both parts are in the text (`spec.md:967-968`, `:991-992`), and the second row of C022-TS-111 checks them (`spec.md:380`, `:384`).

### CR-9 — For a coverage run in a copy, the leftovers and one scenario are unclear
- **Severity:** minor
- **Refs:** C022-REQ-107, C022-TS-116, C022-TS-117, C022-US-102
- **Evidence:**
  - "Coverage in a copy of the repository or by an override of the paths stays open for the plan" — `spec.md:78`
  - "Then every tracked file and both shipped bundles have the same bytes as before the run" — `spec.md:455`
  - "one test file starts the CLI and one reads both shipped bundles of the copy while the run goes on" — `spec.md:437`
- **Why it matters:** A killed run can leave a whole copy of the repository behind, and nothing says where it stands or when it goes. In the temporary folder, each killed run would add one. In C022-TS-116, "the copy" can mean the fixture or the copy that the coverage run makes. A planted test that finds its root as the real tests do (`tests/helpers.ts:6`) reads the measuring bundles in the second copy and fails, although the requirement is met. That would rule out one of the two ways by accident.
- **Suggested fix:** Add to C022-IF-002 or to the constraints: whatever a coverage run makes stands at one fixed place that git ignores, and the next run replaces it. In C022-TS-116 write "reads, by absolute path, both shipped bundles of the working tree in which the run was started".
- **Status:** resolved — re-review 1. C022-IF-002 has one fixed, ignored place that the next run replaces (`spec.md:899-902`; `.gitignore:5`, `:7` are right), and C022-TS-116 plants a leftover there and names the working tree by absolute path (`spec.md:449-450`).

### CR-10 — The reserve below 20 minutes is smaller than stated, and a miss has no way out
- **Severity:** minor
- **Refs:** C022-NFR-001, C022-DOD-010
- **Evidence:**
  - "The slower of them, 16.0 minutes for the steps of the daily check, plus another 16 % gives 18.6 minutes." — `spec.md:622`
  - "The time of the `tests` step differs by about 16 % between the two" — `measurements.md:30`
  - "this adds about half a minute to a daily check" — `spec.md:211`
  - "making single tests or steps faster" — `spec.md:68`
- **Why it matters:** The 16 % are a share of the slower run. Upwards, from 796.5 s to 946.0 s, the difference is 19 %. That gives 19.0 minutes, and 19.5 with the new tests of this change, before the tests that CHG-021 has added since the measurement. The target of P-01 is not in question. But if a run takes longer than 20 minutes at the final commit, the change may not speed anything up, and the specification does not say what happens then.
- **Suggested fix:** Correct the calculation and count the new tests. Let the plan measure the step `tests` once at the start of the implementation. Say that a miss goes to P-01 with the list of the slowest files.
- **Status:** resolved — re-review 1. The calculation has 19 % and the new tests (`spec.md:660`), a miss goes to P-01 with the slowest files (`spec.md:658`, `dod.md:25`), and the plan measures `tests` at the start (`spec.md:1214`). The conductor tells P-01 about the small reserve.

### CR-11 — The example output of C022-IF-001 contradicts its own rules
- **Severity:** minor
- **Refs:** C022-IF-001, C022-TS-127
- **Evidence:**
  - "946.0 s  tests" — `spec.md:724`
  - "265.5 s  tests/integration/cap06/injection-summary.test.ts" — `spec.md:732`
  - "ended at the file limit of 1200 s: tests/integration/mcp/shell.test.ts" — `spec.md:740`
  - "An ended file counts with its time until it was ended." — `spec.md:754`
- **Why it matters:** A file that was ended at 1,200 s has to head the list of slowest files, and the step `tests` cannot take less than that. An implementer or test author who works from the example would leave ended files out of the list.
- **Suggested fix:** Use a run without an ended file as the main example and show the line of an ended file separately, or correct the times and the list.
- **Status:** resolved — re-review 1. The main example is a run without an ended file (`spec.md:763-798`), and the line of an ended file stands apart, with its place in the list (`spec.md:810-815`).

### CR-12 — The process starts of the new tests are not counted, and CHG-023 has to win them back
- **Severity:** minor
- **Refs:** C022-TS-103, C022-TS-105, C022-TS-120, C023-DEC-003
- **Evidence:**
  - "The automated scenarios take an estimated 3 minutes of test time together." — `spec.md:210`
  - "`npm run check` starts at least 70 % fewer processes than at baseline A" — `.sdd/023-fewer-processes-and-temp-folders-on-wind/00-ideation/ideation.md:57`
  - "**The 70 % is at risk.**" — `.sdd/023-fewer-processes-and-temp-folders-on-wind/10-spec/questions-log.md:48`
- **Why it matters:** Baseline A was measured before this change. With one command per Examples row, the scenarios start about 45 commands, about 30 of them whole runs of the test runner with esbuild, `node --test` and planted files. My rough estimate is 300 to 400 process starts per suite run, twice in a full check. Each of them counts against the goal of CHG-023, and the paragraph on CHG-023 at the end of the specification does not mention it.
- **Suggested fix:** Let scenarios share runs where the state is the same: the two rows of C022-TS-105 are the first two of C022-TS-103. Check refused values and arguments as functions, with one real run each. Add the expected number of starts to the paragraph on CHG-023.
- **Status:** resolved — re-review 1. Scenarios share runs, and refused values go to the function with one real command each (`spec.md:214-215`, `:304`, `:392`, `:510`). The paragraph on CHG-023 gives about 600 starts in a full check (`spec.md:1240-1242`).

### CR-13 — No ending rule for a cause in the product that is found but not fixed
- **Severity:** minor
- **Refs:** C022-REQ-105, C022-COMP-007, C022-IF-003
- **Evidence:**
  - "Cause known and outside the test and the product: P-01's decision on the limit or the way of measuring, or that it is awaited. Cause not found: the limit stays (NG-3)" — `spec.md:683`
  - "`src/mcp/` would then be a third module, and P-01 is asked first" — `spec.md:993`
  - "`not needed`, `awaited`, or the decision with its date; when each applies: "Endings of an unsteady test"" — `spec.md:913`
- **Why it matters:** The survey suspects `src/mcp/tools/shell.ts` for the EBUSY failure. If that is confirmed and P-01 does not want the fix in this change, the record needs the decision of P-01. The table names no value for this case, so the check of C022-TS-107 could accept "not needed" and hide an open fault of the released server.
- **Suggested fix:** Add the case to the row "reproduced, open": cause known and inside the test or the product, not fixed — the decision of P-01 and where the fault is tracked. Add a row to C022-TS-108.
- **Status:** resolved — re-review 1. The case is in the table of endings (`spec.md:727`), the field "Fix" names what tracks the fault (`spec.md:1022`), C022-TS-108 has a complete and an incomplete row for it (`spec.md:343`, `:351`), and C022-DOD-004 has it reviewed (`dod.md:19`).

### CR-14 — No scenario checks that lost results are named, and the line does not show which file held the output
- **Severity:** major
- **Refs:** C022-REQ-110, C022-TS-128, C022-IF-002, C022-US-103
- **Evidence:**
  - "Results that `node --test` had not printed by then are lost, also those of files that passed." — `spec.md:886`
  - "The first names every test file that had started and whose results did not arrive, separated by a comma and a blank, and is never cut." — `spec.md:892`
  - "When "node scripts/test.mjs --test-concurrency=1" runs" — `spec.md:626`
  - "that names "tests/unit/left.test.ts", with the local time" — `spec.md:629`
  - "Note: `<n>` stands for the number of files that the line before names." — `spec.md:632`
  - "holds back the results of later files until then" — `spec.md:1211`
  - "one hanging file does not cost me the results of the others" — `spec.md:89`
- **Why it matters:** With `--test-concurrency=1` no other file has started when the output is held, so C022-TS-128 loses the results of one file only. In a real run up to seven files run side by side and results come in order. One held output near the start of a batch then costs the results of nearly the whole batch, and in the step `tests` a batch can hold several hundred files (653 files, cut at 30,000 characters, `scripts/test.mjs:300`). Three things follow:
  - A test runner that names only the file that held the output passes C022-TS-128. All other results, failed tests among them, would be missing without a word.
  - Where the line does name them all, nothing says which one left the process behind. C022-REQ-110 asks for the files concerned, and P-02 cannot find the cause among hundreds of names.
  - It is not said when results count as arrived. The single tests of the file that held the output may already be printed. A leftover process that holds only standard error may keep `node --test` running after everything was printed (both general knowledge). The line would then name no file at all.
- **Suggested fix:**
  - Make C022-TS-128 an outline and add a row with `--test-concurrency=3`: beside `left.test.ts`, one file passes and one fails, both after it in the order of the run. The line names exactly the files whose results the output does not hold.
  - Let the line name the cause first, as in `output held open for 30 s by tests/unit/left.test.ts; no results from: …`. By the order of the results it is the first file of the batch without results, if the check of `spec.md:1211` confirms that order.
  - Say when the results of a file count as arrived, and what the line says when none is missing.
  - Name the possible loss to P-01 at gate G2, because it limits the promise of C022-US-103.
- **Status:** resolved — re-review 2.
  - C022-TS-128 has a row with three files side by side, one of them failing, and expects exactly the files whose line the output lacks (`spec.md:636`, `:642`).
  - The line names the holder first (`spec.md:916`, `:922`), and both rows expect the right one (`spec.md:635`).
  - Arrived results are defined, with the doubtful case counted as missing (`spec.md:905-906`). The case without missing results has its own ending of the line (`spec.md:924`), which C022-TS-129 checks (`spec.md:587`).
  - "Known limits" states the possible loss (`spec.md:59-61`). The conductor tells P-01 at the gate.

### CR-15 — The output limit of 30 s can end a healthy `node --test`, and no check of the plan looks at the figure
- **Severity:** minor
- **Refs:** C022-IF-002, C022-TS-129, C022-REQ-110
- **Evidence:**
  - "`node --test` only has results left to print, which should take far less (not measured)" — `spec.md:704`
  - "a standby below 60 s uses up at most a twentieth of the file limit" — `spec.md:705`
  - "counted from the end of the last one without the standby gaps" — `spec.md:677`
  - "Note: a gap of exactly 60 s is no standby gap, so it counts." — `spec.md:584`
- **Why it matters:** The reason for the standby gap was written for the file limit. A standstill of 30 to 60 s uses up the whole output limit. If it falls between the end of the last file and the last result, a healthy `node --test` is ended after the wake-up. This is rare, but the limit applies at the end of every batch, and a coverage run has more than 40. The figure is also the only limit without a measurement, and "Checks that the plan has to make" has no row for it. If a test file of today leaves a process that holds its output for more than 30 s, every check fails, and this shows only when the change is nearly done.
- **Suggested fix:** Start the output limit again with each result that arrives, and do not count a span of more than 5 s in which the test runner itself did not run. Add one row for this to C022-TS-129 and correct the reason in "Values". Add a row to the checks of the plan: the time from the end of the last file to the end of `node --test`, for every batch of one full check.
- **Status:** resolved — re-review 2.
  - The limit starts again with each test result line, and a span of more than 5 s in which the test runner did not run is left out (`spec.md:690`, `:718`, `:902`). The clock is read often enough for that (`spec.md:1212`).
  - Four rows of C022-TS-129 check it, the exact 5 s among them (`spec.md:583-586`, `:590`). I recalculated them: 30, 35, 30 and 30 s count, and the judgements fit.
  - The plan measures every `node --test` of a full check before the limit is built in, with a way out when one takes longer (`spec.md:1241`).

### CR-16 — The runs under load that P-01's answer keeps for `C001-TS-705` are required nowhere
- **Severity:** minor
- **Refs:** C022-REQ-105, C022-IF-003, C001-TS-705
- **Evidence:**
  - "runs under load are still made, but only to" and "help find the cause." — `questions-log.md:78-79`
  - "Runs under another load than the stated one, and runs of `C001-TS-705` against the mapped bundle, only help to find a cause." — `spec.md:711`
  - "The command builds the shipped bundles first, as `npm test` does." — `spec.md:931`
- **Why it matters:** The option that P-01 chose says that these runs are still made. The specification says what they are worth, but not that they take place, when, or where their result stands. A plan can leave them out and still meet every DoD item, also when the failure came up and its cause is recorded as "not found". For the mapped bundle there is no way to run them: the command builds the shipped bundles, and after this change the mapped ones no longer stand at the shipped paths. One of the three recorded failures came in the coverage step (`.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/evidence/baseline-survey.md:155`).
- **Suggested fix:** One sentence under "Values": before the cause of `C001-TS-705` is recorded as "not found", a trial with `--load` and one against the mapped bundle have been made, and their results stand in the record under "Cause". Leave the way to run against the mapped bundle to the plan, as a row of its checks. If the runs are not wanted after a series without a known failure, say so.
- **Status:** resolved — re-review 2. "Values" says when both trials are required and that this is the only case (`spec.md:728-730`). Their results stand under "Cause" (`spec.md:745`, `:1039`, `:1048`), C022-TS-108 has a complete and an incomplete row for them (`spec.md:346`, `:355`), and the way to the mapped bundle is a check of the plan (`spec.md:1242`).

## Rubric
Applied to the IDs of `reviewed_ids`: in full to the edited passages, to the linked IDs only for contradictions with these.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona defined | pass |
| stories | S2 Value stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 At least one requirement | pass |
| stories | S5 Out of scope stated | pass |
| stories | S6 Traces to the ideation | pass: where C022-US-103 and G-7 are limited, "Known limits" says so |
| requirements | R1 Singular outcome | pass: the parts of C022-REQ-110 are verified together in one run |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass: "test result line", arrived results and the file after `by` are defined |
| requirements | R4 EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | pass: also for no missing results and for a holder that cannot be identified |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass: what is unproven stands under "Checks that the plan has to make" |
| requirements | R9 Necessary | pass |
| requirements | R10 Values with units and limits | pass |
| requirements | R11 Delta and evidence | pass: the reviewed requirements stay ADDED |
| requirements | R12 Priority | pass |
| NFRs | N1 Category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold | pass: 20 minutes, set by P-01 |
| NFRs | N4 Method and environment | pass: the new test time is in the calculation |
| NFRs | N5 DoD item | pass |
| acceptance | A1 Criteria and scenarios | pass |
| acceptance | A2 Observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | pass |
| acceptance | A5 n/a cells justified | pass |
| domain, interfaces, architecture | D1 Entities | n/a: no new entity |
| domain, interfaces, architecture | D2 Lifecycles | n/a: no state machine; the endings are final values |
| domain, interfaces, architecture | D3 Interfaces and errors | pass |
| domain, interfaces, architecture | D4 Components | pass |
| domain, interfaces, architecture | D5 Decisions recorded | pass: nothing edited here decides a question that was open for the plan |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit | pass |
| DoD and index | O3 Global items referenced | pass: not touched by this fix round |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

## Why no further findings

**Stories.** C022-US-103 promises that one hanging file does not cost the results of the others. The rule on the output held open can break that promise. The text says so and
gives the worst case (`spec.md:59-61`), so the story and the limit can be read together. C022-US-101 is touched by the calculation of the duration only.

**Requirements.** C022-REQ-110 names the files concerned at the output limit, and C022-IF-002 gives the same two groups: the holder and the files without results. The
further `node --test` starts only files that had not started, so it is no retry (NG-3). C022-REQ-109 still holds, because nothing but a `node --test` of
the run itself is ended.

**NFRs.** 5.2 minutes of test time give about 55 seconds at the ratio of the timing run (5,355 s in 946 s). 19.0 minutes and 55 seconds make 19.9 minutes, as C022-NFR-001 says.

**Acceptance.** In the first row of C022-TS-128 one file runs at a time, so `other.test.ts` is started by the further `node --test` and cannot be missing. In the second, both
other files have started and come later in the order, so both are missing. The bounds of 30 and 120 seconds fit the limit of 30 s, the 5 s until the ending, and a busy machine.
The rows of C022-TS-129 fit the figures under "Values". In C022-TS-108 the rows without a test name stand for `output-caps`, which needs no trials, so its row with
"not found" is rightly complete.

**Domain, interfaces, architecture.** The output limit reads the same in the terms, in "Values", in C022-IF-002, in the constraint on reading the clock and in the diagram. The two
spans, 60 s for the file limit and 5 s for the output limit, are kept apart everywhere. The stability command and the lines of the project check use the
lines of C022-IF-002 without a second definition.

**DoD.** C022-DOD-003 and C022-DOD-008 cover the changed scenarios, and C022-DOD-010 the duration. The trials need no item of their own, because C022-TS-107 judges the record with
them.
