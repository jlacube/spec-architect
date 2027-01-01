---
id: C022-ADR-002
artifact: plan/adr
change: CHG-022
phase: 20-plan
status: proposed
---
# C022-ADR-002 — Test files note their start and end, and a second reporter notes the results

## Context and problem

The test runner needs four facts that it does not have today: which files run, in which process, when a file has ended, and when its results are in the
output (C022-REQ-108 to C022-REQ-110). It waits in `spawnSync` and sees nothing until a batch is over (`scripts/test.mjs:336`). The form of the output
stays, and a normal run should start no further process, because CHG-023 wants 70 % fewer.

What this record says about Node and Windows is general knowledge unless a file is cited. The trials below check it.

## Considered options

Analysis: [C022-OA-003](OA-003-running-files-and-results.md).

1. Notes of the test files and a second reporter; standard output goes through the runner unchanged. **Chosen.**
2. Notes, and marks that one wrapping reporter writes into the output. **Fallback** for the results.

Events alone, a pool of our own and a regular process list were rejected there.

## Decision outcome

**Notes and a second reporter.** Both are short lines that processes append to one file beside the output folder, as the log of network calls is today.
The runner reads what is new once per second and passes it to the rules for interval and limits.

- **Start and end.** `tests/no-network.mjs` notes them, and only in the process of a test file: there `NODE_TEST_CONTEXT` is set and the started script
  lies in the output folder of the run. The start note holds path, process ID and start time; the end note holds the exit code. The code then removes the
  variable with the place of the notes, so that processes which the test starts do nothing but look for it.
- **An end without a note.** A killed process leaves no end note. So the runner also asks the system once per second whether each running process
  still exists, which starts no process.
- **Results.** The second reporter runs inside `node --test` and prints nothing. It notes every result with the path of its test file, and the
  completion of each whole file. The runner names Node's own reporter beside it: `spec` in a terminal, otherwise `tap`, as Node 20 and 22 choose.
  Coverage mode keeps `tap` (`scripts/test.mjs:264`), and a reporter that the caller names keeps its place.
- **Output.** The standard output of `node --test` comes to the runner through a pipe and is passed on byte for byte. A progress line goes out only
  between two complete lines. Standard error and input stay as today.
- **Start without waiting.** `spawn` takes the place of `spawnSync`. An error such as `ENAMETOOLONG` can be thrown at once or arrive as an event; both give
  the message of today.

**When the results of a file have arrived.** `node --test` is ended only after 30 s without a result, with its pipe read empty. By then the line of every
noted result is in the output. A file has all its results when one of these holds, and otherwise counts as one without results:

- A result of another file follows its own, because Node prints file by file.
- It has the last noted result and an end note, and its exit code is 0 or one of its noted results is a failure.

**Which file holds the output.** The first started file, in the order of the run, whose completion Node has not reported. If a Node version does not
report it, the file of the last noted result counts, unless a file without results has left no end note; then it "could not be identified".

**Ending a file (C022-COMP-003, Windows).**

- The first PowerShell call lists the processes. The runner then chooses those of the file, its own process first.
- A second call opens each chosen process, compares its start time once more, ends it, and lists again. It is repeated at most once, for processes that
  started meanwhile.
- The process of the file counts only if its start time fits the start note; otherwise the file has ended by itself.
- A call that takes longer than 15 s counts as "could not be listed". Then only the process of the file is ended, directly from Node.

**Process data of every Node process: not taken up.** The notes stand in `tests/no-network.mjs` and not in a preload of their own, because a second preload
is one more file to load in each of about 7,300 starts per suite run. They cover test files only. To note every process would also lengthen the five
timed starts of `C001-TS-705`, and C022-TS-122 and the line of an ended file would need a revision.

## Trials

One list for all decisions of this plan. The implementer makes them in a clone outside the repository and records them in
`docs/chg022-evidence.md` with date, commit and Node version. The clone gets the packages of `evals/` too; without them one test fails
(`../../10-spec/measurements.md` §2). Trial 1 opens the task of the daily check, before any code. Trials 2 to 7 form the task of the trials, before the
first change of the test runner; Trial 7 is the last of them. Trials 2 to 4 run on Node 20 and on Node 22. Trial 8 belongs to the task that changes the
test, Trial 9 is due before the task of the progress line, and Trial 10 waits for a Linux machine.

| Trial | What is run | The decision stands when | Otherwise |
|---|---|---|---|
| 1 — Time of the step `tests` today | After `npm run build`: `node scripts/check.mjs --steps tests` with unchanged scripts and nothing else running. The time counts only when the step passes, or when its only failure is the known one of an unsteady test | At most 950 s | Above 950 s a slow run, above 1,130 s every run can miss the 20 minutes: P-01 is told, and work goes on; P-01 judges the real times at the end. Above 1,380 s: P-01 decides before anything is built (C022-NFR-001; `../questions-log.md`, Q-limit-01) |
| 2 — Running files | Three test files: one hangs in a synchronous wait, one fails, one starts Node processes. The process of the hanging file is ended from outside | Each file has one start note with the right process ID; `node --test` and the started processes have none; the ended file is reported as failed, and the others run | Notes wrong: the runner puts the same code at the head of each built test file (`banner` of esbuild); no revision. `node --test` does not go on: C022-REQ-110 needs a pool of our own, which changes the output: **revision** |
| 3 — Output held open | A file that leaves a process with the same output, beside one that passes and one that fails: three files at a time, then one at a time; once more with a process that holds standard error only. `node --test` is ended after 30 s without a result | Every noted result is in the output; both rules above name the right files | A noted result is missing: option 2; no revision. Completion of files is not reported: the second rule; no revision. Neither way shows the arrived results: C022-TS-128, first row, and C022-IF-002, "Output held open": **revision**. `node --test` does not wait at all: the output limit has no case: **revision** |
| 4 — Form of the output | The same files before and after, into a pipe, into a file and in a terminal window; with `--test-reporter=dot`; a file that prints 50,000 lines at an interval of 1 s; `tests/unit/check/test-runner.test.ts` with only its list of copied files extended. The project check reads the result file of C022-ADR-003 after a green, a red and a refused run | Same bytes except for times; each progress line on a line of its own; the existing test passes; the figures are read | Colours missing: `FORCE_COLOR` for `node --test`, removed again in the test files; no revision. Form in a terminal still differs: there `node --test` writes directly, and a progress line can fall into an open line: **revision** of C022-IF-002, "Progress line". Result file not readable: messages (C022-OA-004, E); no revision |
| 5 — Process list on Windows | Ten lists idle and ten with one computing process per logical processor, called from the runner; then a parent with two generations is ended | Each list is complete within 15 s; start times are finer than 100 ms and fit the start notes; only the planted processes have ended | Too slow or incomplete: the same PowerShell call reads the list from the Windows process snapshot in place of `Win32_Process`; no revision. That fails too: C022-REQ-109 can only end the process of the file: **revision** |
| 5b — Process IDs | Microsoft's documentation on process IDs and open handles; then an ended process is held open while 5,000 short ones start | The held ID does not come again | Node ends the process directly after the comparison; no revision |
| 6 — Map added afterwards | Both bundles are built with and without a map. One `lint` call and one session of the MCP server, each with the mapped and with the shipped bundle; the shipped one also from a copy in a temporary folder. Both ways are summarised | The texts are equal apart from the map; the first range gives the length of the text; the lines and branches are the same | Texts differ: the build options of `scripts/build.mjs` are used unchanged, and the trial is repeated. Lines differ: copy of the repository (C022-ADR-001); no revision |
| 7 — One full check with the notes | `npm run check` with notes, second reporter and C022-ADR-001, without any limit. For each `node --test`: the time from the end of its last file to its own end, and the longest time without a result in it. During the step `coverage`: `git status --porcelain` and the hashes of both bundles once per minute | Both times stay at or below 30 s; no tracked file and no bundle changes; lines and branches stay within 2 points of 96.80 % and 84.85 % | Above 30 s: the cause is removed, or the figure is set anew: **revision** ("Values", C022-TS-129). A test writes a tracked file: that test writes into a copy. Coverage further off: cause found first, else copy of the repository |
| 8 — `C001-TS-705` against the mapped bundle | One run with `SDD_TEST_TIMED_BUNDLE` (C022-ADR-001) | The test prints the path of the mapped bundle | The mapped bundle is put at the shipped path in a clone, and the test runs there without the stability command; no revision |
| 9 — Standby | A small logger notes both clocks of Node once per second, from Trial 1 on, until the laptop has been in standby once, for more than 60 s and for whatever reason | The gap shows in the clock time, and the lines go on after it | The gap is read from the other clock of Node; no revision. Neither shows it: **revision** ("Standby gap") |
| 10 — Process list on Linux | The manual page of `/proc/<pid>/stat`; then the list held against `ps` | The fields and the steps of 10 ms are as the specification says | `ps` gives the list there; no revision |

Where the limits of Trial 1 come from: of 1,200 s, the other steps took 15 s (`../../10-spec/measurements.md` §1) and the tests of this change add about
55 s, which leaves 1,130 s. The slower of the two measured runs took 19 % longer than the other, and 1,130 s divided by 1.19 is 950 s.

## Consequences

- Good: a normal run starts no further process. It costs two short writes per test file and one per result; their share of the time was not measured.
- Good: running times, process IDs and ends are first-hand, and Node's own reporter prints the results.
- Bad: when a caller names a reporter in a way that the runner cannot complete, no results are noted. Then any output restarts the output limit, and all
  started files count as without results.
- Bad: all output passes through the runner, so a fault there is seen in every run. The runner ends only when everything has been written.
- A new process that gets the ID of a killed test file within the same second would count as that file. It is not ended, because its start time
  does not fit the start note. This protection is missing only when the processes cannot be listed.
- The two new options count towards the length of a batch (C021-ADR-004); `cutBatches()` adds them to its base.
- CHG-023 puts several files into one process. It has to note start and end per file inside a group, and its changes stay in the code of the notes.
- Components: C022-COMP-002, C022-COMP-003, and `tests/no-network.mjs`, whose head comment names its second task.
