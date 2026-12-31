---
id: C023-OA-002
artifact: ideation/option-analysis
change: CHG-023
phase: 00-ideation
status: draft
title: "Ownership and removal of temp folders"
---

# C023-OA-002 — Ownership and removal of temp folders

## Problem

Decide how a temp folder of our tests, evals and scripts is marked as ours, and what removes it after a normal, a failed and an interrupted run.
Today each caller makes its own folder in `%TEMP%` and cleans up itself, often in `finally` or when the process exits.

**What binds:** R6 (one helper, names `%TEMP%\sdd-<purpose>-<random>`), R7 (removal also after failure or interruption; at the start of the check our
own folders older than 24 h; links not followed; nothing that is not ours), R8, R9, the target "No temp folder left behind", and Q-agenttemp-01
(only folders our code made). Node 20 and 22. **Out of scope:** the content of eval profiles (R8), and the rule for agents' own scripts.

**Facts that shape the choice**

- After a forced kill no code of the killed process runs. Exit hooks run only when a process ends by itself or calls `process.exit()`
  ([process docs][proc]). So another process must do the cleaning: the next start, or a watcher.
- On Ctrl+C a Node process can clean up only if it listens for it. When the console window is closed, a listener has about 10 s ([process docs][proc]).
- `scripts/check.mjs` and `scripts/test.mjs` wait in `spawnSync`, which blocks all other code ([child process docs][cp]). For any cleaning at
  Ctrl+C they have to start their children without blocking. This holds for every candidate.
- `os.tmpdir()` follows `TEMP`, then `TMP` ([os docs][os]). A run can therefore move the temp folders of all its children, also those of programs
  that are not ours, as long as they use these variables.
- Some eval code keeps things in `%TEMP%` on purpose, with fixed `sdd-` names: the saved chain of the toy eval (`evals/toy/toy-g3.eval.mjs`), a
  Serena folder (`evals/harness/overlay.mjs`), helper programs (`evals/harness/machines.mjs`), rescued results (`evals/harness/plugin-eval.mjs`). A
  sweep by name and age would delete them. In every candidate they first move out of `%TEMP%`.

## Criteria

| Criterion | Weight |
|---|---|
| Nothing left behind | 30 % |
| Never deletes what is not ours | 30 % |
| Fits R6 and R7 as worded | 15 % |
| Small change | 15 % |
| Safe with two checks at once | 10 % |

**Nothing left behind** looks at five cases: normal end, failed test, Ctrl+C, closed console, forced kill. 5 = gone within seconds in all five,
4 = in most, the rest at the next start, 3 = some wait 24 h or are missed, 2 = many do.

## Candidates

**The same in every candidate:** one helper makes our folders and removes each after use, also when the test fails. Links are removed as links.

- **A — Folder per use:** folders lie directly in `%TEMP%`, as R6 says. Cleaning in `finally`, at exit and at Ctrl+C, and the 24-hour sweep by name.
- **B — One folder per run:** the run makes `%TEMP%\sdd-check-<random>` and points `TEMP` and `TMP` of its children to it. At the end the whole
  folder goes. The sweep removes run folders older than 24 h.
- **C — One folder per run, with an owner record:** B, and the run writes a small file into its folder with its process number, start time and kind of
  run. The next start of a check or an eval removes every run folder whose process no longer exists, without waiting 24 h.
- **D — One folder per run, with a watcher:** B, and a separate process that waits for the end of the run and then removes the folder.
- **E — Folder per use, with a list:** folders lie directly in `%TEMP%`, as in A. The helper writes each path into a list of the run. The next start
  removes the folders on the lists of runs whose process no longer exists.

**What happens in each case**

| Case | A | B | C | D | E |
|---|---|---|---|---|---|
| Failed test | removed after the test | same | same | same | same |
| Ctrl+C | each process cleans its own; what is missed waits 24 h | the run removes all | the run removes all | removed by run or watcher | as A, but missed ones go at the next start |
| Closed console | about 10 s, the rest waits 24 h | same | about 10 s, the rest at the next start | the watcher removes the rest | as C |
| Forced kill | waits 24 h | waits 24 h | next start | seconds; 24 h if the watcher was killed too | next start |
| Two checks at once | apart by random name | own folder each | own folder each, and the record shows a living run | own folder each | own list each |
| Folder made by another program | missed | removed | removed | removed | missed |

## Scores

| Candidate | Nothing left behind | Never deletes what is not ours | Fits R6 and R7 as worded | Small change | Safe with two checks at once | Weighted |
|---|---|---|---|---|---|---|
| A — Folder per use | 2 | 3 | 5 | 4 | 4 | 3.25 |
| B — One folder per run | 3 | 4 | 3 | 4 | 4 | 3.55 |
| C — One folder per run, with an owner record | 4 | 5 | 3 | 3 | 5 | 4.10 |
| D — One folder per run, with a watcher | 5 | 4 | 3 | 2 | 4 | 3.85 |
| E — Folder per use, with a list | 3 | 4 | 4 | 3 | 5 | 3.65 |

- **What is ours:** A and B know a folder only by name and age, and other tools may use names with `sdd-` too. C deletes only when three things agree:
  the name, a readable record, and a process that no longer exists. A folder without a record is reported, not deleted. E deletes only listed paths.
- **A process number used again by Windows** errs on the safe side: the folder looks alive and goes at a later start, or after 24 h. Asking whether a
  process exists needs no process start: signal 0 only tests ([process docs][proc]).
- **Children that outlive a killed run** may still use the folder. C renames a folder before it deletes it; if the rename fails, it leaves the folder
  for the next start. [ASSUMPTION: Windows refuses to rename a folder in which a file is open.]
- **Folders of other programs:** B, C and D also catch what Claude Code makes during evals (`claude-eval-*`), when the eval runner uses a run folder.
  [ASSUMPTION: Claude Code follows `TEMP` and `TMP`; the research checks it.] A and E need extra code for these.
- **D** adds a process start per run, the thing this change wants to reduce, and is itself one more process that can hang.
- **Links:** Node's documentation of `fs.rm` does not mention links or junctions ([fs docs][fs]), and Node's own test does not check that the target
  of a link survives ([test-fs-rm.js][rmt]). [ASSUMPTION: Node 20 and 22 remove a junction without touching its target.] The helper needs a test of
  its own for this, whichever candidate is chosen.

**Where C departs from the wording**

- **R6:** our folders keep the name `sdd-<purpose>-<random>`, but lie one level deeper, in `%TEMP%\sdd-check-<random>\`. Only run folders lie
  directly in `%TEMP%`. Folders of other programs inside keep their own names. B and D depart in the same way.
- **R7:** folders of dead runs go earlier than after 24 h. E departs in the same way.
- **Target "no folder after an interrupted run":** after a forced kill, a power cut or a slow end at a closed console, the folder stays until the next
  start. Only D comes closer.

**Side effects of a folder per run (B, C, D)**

- Defender already leaves `%TEMP%\sdd-*` out (P-01's request, ALREADY CHANGED). Everything in a run folder falls under that, also files of other
  programs that are scanned today. No setting changes (R9), but P-01 should know it.
- Paths grow by 17 characters. [ASSUMPTION: no test then passes the path length limit of Windows.]
- The git fixtures of R4, built once per run, get a natural place.

## Sensitivity

- **C and D** are 0.25 apart. D leads when "Nothing left behind" weighs more than 44 %. That is plausible if P-01 wants no folder to stay even after
  a forced kill. The watcher can be added to C later, without changing the rest.
- **C and E:** E leads when "Fits R6 and R7 as worded" weighs more than 41 %, for example if every folder must lie directly in `%TEMP%`.
- **If Claude Code does not follow `TEMP`,** C loses an advantage over E, and its first score falls to 3 (total 3.80). It still leads E (3.65), but
  falls below D only if D keeps its 5; D would lose the same advantage and fall to 3.55.

## Presented

1. **C — One folder per run, with an owner record** (4.10)
2. **D — One folder per run, with a watcher** (3.85)
3. **E — Folder per use, with a list** (3.65)

## Recommendation

**C — One folder per run, with an owner record**: one deletion clears a whole run, a killed run is cleared at the next start instead of after 24 h,
and three signs must agree before anything is deleted. The 24-hour rule stays as a second net for folders that have a record but look alive. No near
tie. P-01 should accept the departures from R6 and R7 above knowingly.

Old leftovers from before this change have no record, so no candidate that asks for proof removes them. The specification settles a one-time clean-up
with a list of names that the code survey shows to be ours.

## Rejected

- **A — Folder per use** — after a forced kill the folders stay for 24 h, folders of other programs are missed, and name and age are weak proof.
- **B — One folder per run** — C without the record: less work, but a killed run waits 24 h and only name and age show that a folder is ours.

Sources, opened 2026-12-31:

[proc]: https://nodejs.org/docs/latest-v22.x/api/process.html
[cp]: https://nodejs.org/docs/latest-v22.x/api/child_process.html
[os]: https://nodejs.org/docs/latest-v22.x/api/os.html
[fs]: https://nodejs.org/docs/latest-v22.x/api/fs.html
[rmt]: https://raw.githubusercontent.com/nodejs/node/v22.22.3/test/parallel/test-fs-rm.js

- Node.js 22: process, child process, os and fs, and the test of `fs.rm` of 22.22.3: the links above. The Node 20 pages of these four were not opened.
