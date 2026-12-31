---
id: "C023-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-023"
phase: 00-ideation
status: draft
---
# CHG-023 — Questions log

## P-01's request — 2026-12-31

Pasted by P-01 in the conductor's session, in P-01's words. The measurements are P-01's.

> GOAL
> Cut the number of processes and temp folders our tests, evals and scripts create on Windows. Every process start triggers Microsoft Defender, which
> was overheating the laptop. Behaviour and test coverage must not change.
>
> MEASURED (31/12)
> - Defender used 111% of one core during an SDD run (1,005 process starts in 82 s). After fixing the shell setup: 72% (585 starts in 64 s). Agents
>   paused: 7%.
> - Average Defender cost: about 80 ms of CPU per process start. File scans are only a small part of the load.
> - Starts in that 64 s sample: node->node 118, node->cmd.exe 67 (no visible child process), node->git 54.
> - `npm run check` is the largest source: 180 node processes sampled in 60 s.
> - "node" on PATH is an nvm shim that starts a second process: about 161 ms per start, against 96 ms for the real node.exe.
> - Many tests build a git fixture repo from scratch (git add, git commit).
> - The sdd-transcripts test touches sess-a.jsonl about 3,500 times in one minute.
> - %TEMP% held 95,920 folders and 41,751 files (4.2 GB). Top-level leftovers: claude-eval 732, sdd-eval-oc-run 241, sddlog 208, sddfx 197, sdd-eval
>   104, sddnone 90, sdd-cli 71, sddops 62, feat/gitbin/hl 52 each, sddr-log 36, dry223r 29, sdd-fx-pkg 23, sddr-probe 20.
>
> ALREADY CHANGED ON THIS LAPTOP
> - .bashrc no longer loads ~/.nvm, and puts the real node v22.22.3 first in PATH.
> - The Claude Code status line calls the real node.exe directly.
> - Defender no longer excludes all of %TEMP%. It still excludes C:\Sandbox, %TEMP%\sdd-* and ~/.claude/projects. Temp folders without the "sdd-"
>   prefix are now scanned.
>
> REQUIREMENTS
> R1. Tests call the CLI's functions in-process. Keep a small, named set of end-to-end tests that launch the real CLI.
> R2. Any remaining Node child process uses process.execPath, never "node".
> R3. No `shell: true` or exec() unless justified. Explain what the 67 cmd.exe starts do.
> R4. Build each distinct git fixture repo once per run, then copy it per test. Cache or combine repeated git calls.
> R5. The sdd-transcripts test writes sess-a.jsonl in one go, unless appending is what it tests.
> R6. One helper creates every temp folder, named %TEMP%\sdd-<purpose>-<random>.
> R7. Temp folders are deleted after use, including on failure or interruption. At the start of `npm run check`, delete our own folders older than
> 24 h. Remove links without following them, and never delete a folder that isn't ours.
> R8. Eval profiles (claude-eval) contain no copied credentials. Results worth keeping are saved outside %TEMP%.
> R9. Nothing adds or changes Defender exclusions.
>
> TARGETS
> - At least 70% fewer process starts during `npm run check`.
> - No temp folder left behind after a normal, failed or interrupted run.
> - Same tests and coverage, and `npm run check` no slower than today.

> DO NOW
> 1. Inventory every spawn, exec, execFile, fork and mkdtemp call, with its count during `npm run check`, highest first. Say which temp prefixes above
> are ours.
> 2. Write the plan and tasks, biggest reduction first.
> 3. Stop and show me both. Don't start implementation until I say go.

Where these are met: the inventory and the prefixes in `evidence/baseline-survey.md` §2 to §8, without counts at run time, which the counting run
gives; a draft plan was shown to P-01 in the conversation, and the plan phase of this change replaces it; implementation needs a separate go from P-01.

Later the same day P-01 added: "it's claude-eval-* folders, with files in it. do one more pass", and then: "yes, create the new change and start its
ideation".

## Round 0, creation of the change — 2026-12-31

- **Q-profile-01 — Which profile?** Options: Full (Recommended), about 4 stories, 12 to 15 requirements and 4 areas, above the lite limits of 3, 10 and
  2; Lite. **Answer:** Full (Recommended)
- **Q-kind-01 — Which kind?** Options: brownfield (Recommended), mixed, greenfield. **Answer:** brownfield (Recommended)

## Round 1 — 2026-12-31

The restatement was shown before this round; P-01 corrected nothing.

### Q-product-01 — Shall CHG-023 also reduce the processes that Architect itself starts in normal use?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 2; no options analysis, because the request's goal already names the scope
- **Why it matters:** Decides whether the hooks and the CLI of the released packages are in scope.
- **Options:**
  1. Only tests, evals, scripts (Recommended) — Keeps to the stated goal and leaves the released plugin alone; what the survey finds in the product
     becomes a note for a later change.
  2. Product too — Also lowers the load during normal SDD work, but changes hooks and the CLI in every package and needs a larger release check.
- **Sources:** P-01's request, GOAL
- **Answer:** Only tests, evals, scripts (Recommended)
- **Extracted instructions:** none

### Q-agenttemp-01 — How shall CHG-023 treat the temp folders of one-off scripts that agents wrote?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Several prefixes of P-01's list are not made by the current code; the answer sets the limit of the clean-up.
- **Options:**
  1. Rule for agents (Recommended) — A written rule in this repository tells agents to use the shared helper or their own scratch folder; the clean-up
     deletes only folders our code made.
  2. Leave them out — The change covers only folders made by our code; the one-off leftovers will keep appearing.
  3. Rule and clean-up — Also deletes the known old prefixes, but short names such as feat or hl could belong to another program.
- **Sources:** P-01's request, MEASURED and R7
- **Answer:** Rule for agents (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-31

Asked when the options analyst handed back, while the survey and the research were still running. P-01 was told that a contradiction found by them
brings the question back.

### Q-starts-01 — How shall the check get to 70% fewer process starts?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C023-OA-001)
- **Why it matters:** Decides whether several test files may share one process, which removes most known starts but separates the tests less strictly.
- **Options:**
  1. Groups of test files (Recommended) — About 16 files share a process and a named list stays alone: about 1,186 of 1,306 known starts go, but files
     are less separated, a crash ends its whole group, and the coverage script must be adapted first.
  2. Only R1 and R4 first — Every file keeps its own process and groups come only if the figures demand it; reaches 70% only if tests start the CLI
     and git more than about 2,500 times per suite run.
- **Rejected:** One process for all files — the files would run one after the other, so the check would very likely be slower, and one crash ends the
  run; Worker threads — needs a test runner of our own, changes what some tests see, and its coverage is not documented; One suite run in the full
  check — drops either the test of the shipped bundles or the coverage threshold, against P-01's target and the scope of CHG-022.
- **Sources:** C023-OA-001. P-01 was told that groups may miss 70% too when the tests start many other processes.
- **Answer:** Groups of test files (Recommended)
- **Extracted instructions:** none

### Q-tempowner-01 — How shall our temp folders be marked as ours and removed, also after an interrupted run?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C023-OA-002)
- **Why it matters:** Decides how long folders stay after a forced kill, and whether all folders lie directly in `%TEMP%` as R6 says.
- **Options:**
  1. Run folder, owner record (Recommended) — Removed at the end, or at the next start after a forced kill, without the 24-hour wait; folders lie one
     level deeper than R6 says, and other programs' files in it fall under the existing `sdd-*` Defender exclusion.
  2. Run folder with a watcher — A second process removes the folder within seconds even after a forced kill, but it is one more process per run and
     can itself hang or be killed; same depth and exclusion effect.
  3. Folder per use, with a list — Every folder lies directly in `%TEMP%` as R6 says and dead runs are cleared at the next start, but folders of
     other programs such as claude-eval need extra code.
- **Rejected:** Folder per use with the 24-hour sweep — after a forced kill folders stay for 24 h, folders of other programs are missed, and name and
  age are weak proof that a folder is ours; One folder per run without a record — less work, but a killed run waits 24 h and only name and age show
  that a folder is ours.
- **Sources:** C023-OA-002; settles Q-temp-01 of the researcher too (C023-R-001: a run folder, or every folder directly in `%TEMP%`), which arrived
  after the answer and was not asked again
- **Answer:** Run folder, owner record (Recommended)
- **Extracted instructions:** none. The answer changes R6 (folders lie one level deeper) and R7 (dead runs are cleared before 24 h), as the question said.

## Round 3 — 2026-12-31

Asked after the survey came back. Q-cleanup-01 of the cartographer (leftovers of a hard-killed run: next run or 24 hours) was already settled by
Q-tempowner-01 and was not asked again.

### Q-nested-01 — What shall we do with the tests of our own test runner, which start about 785 Node processes per suite run?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C023-OA-003)
- **Why it matters:** They are the largest single source of starts found in the code, and P-01's target says "same tests".
- **Options:**
  1. Rework them in CHG-023 (Recommended) — The splitting of long test lists is checked as a function with the same long lists, plus a few small real
     runs; removes nearly all 1,570 starts per check, and CHG-021 goes on undisturbed.
  2. Leave them as they are — These tests stay word for word, but one file remains the largest single source and the 70% becomes hard to reach.
  3. Rework them now in CHG-021 — Saves about 1,250 starts per check at once, but stops the implementer for a plan revision and a new gate.
- **Rejected:** Run them once per full check — halves the starts where the rework removes nearly all; Remove them — loses the proof.
- **Sources:** C023-OA-003; `evidence/baseline-survey.md` E-03, E-04
- **Answer:** Rework them in CHG-023 (Recommended)
- **Extracted instructions:** none

### Q-baseline-01 — Which state counts as "today" for the 70% target?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C021-T-013 raises the countable starts from about 2,250 to about 3,500 per check, which changes what 70% means.
- **Options:**
  1. After C021-T-013, measured (Recommended) — The state the timing run measures anyway, so nothing extra to run; but its extra starts make the 70%
     easier to reach, so we also report the figure against the state before.
  2. Before C021-T-013 — The stricter target, but it needs a second counting run of about 40 minutes on the older commit.
- **Sources:** `evidence/baseline-survey.md` §2
- **Answer:** After C021-T-013, measured (Recommended)
- **Extracted instructions:** none. As the option says, the result is also reported against the state before C021-T-013; that figure is derived from the
  code, not measured.

### Q-oldfolders-01 — How shall the old leftovers in `%TEMP%` go, which have no owner record?
- **Blocking:** no · **Material:** no
- **Why it matters:** The new clean-up deletes only what carries our record, so it never removes them.
- **Options:**
  1. One-time list you confirm (Recommended) — CHG-023 lists the old folders with names that our code made, you confirm, and they are deleted once;
     claude-eval-* only after the login check.
  2. You delete them yourself — No work in CHG-023 and you can do it any time, but you decide alone which names are ours.
- **Sources:** C023-OA-002, Recommendation
- **Answer:** One-time list you confirm (Recommended)
- **Extracted instructions:** none

## P-01's additional constraints — 2026-12-31

Pasted by P-01 after round 3, with the words "by the way, a missing part I forgot to drop on the specs :".

> Additional constraints for the spec:
> C1. Baseline first: before any change, record for `npm run check` the process starts by program, duration, test count, coverage, and temp folders
> left behind. Acceptance compares against this baseline.
> C2. No test may be removed, skipped or weakened to reach a target. A test that really needs a separate process stays, with the reason recorded.
> C3. Cleanup code is verified on a dedicated folder first, including a case where a temp folder contains a link to a directory outside it. That
> directory must be untouched.
> C4. Implementation doesn't change Defender settings, .bashrc or ~/.claude/settings.json.
> C5. The requirements apply to all three integrations (GitHub Copilot, Claude Code, OpenCode), and to Linux as well as Windows. Use os.tmpdir(), not
> a hard-coded %TEMP%.

The conductor's reading, shown to P-01: C5 means the tests, evals and scripts for the three integrations, because Q-product-01 leaves the product
itself out; `os.tmpdir()` takes the place of `%TEMP%` in R6, R7 and R8. C1 fits Q-baseline-01: "before any change" is the commit of C021-T-013, and the
baseline also records test count and coverage. The critic's Q-time-01 (which state is "today" for the duration) was not asked: C1 puts the duration into
the same baseline. The critic's Q-login-01 was not asked either: R8 was restored as P-01 wrote it.

The conductor's additions, for P-01 to see at gate G1: a second baseline (B), the last commit before CHG-023 starts, for test names and coverage; the
account name that the Copilot runner writes into its run folder is no copied login; a second check on Linux, at baseline B, only if the first one
fails.

## Round 4 — 2026-12-31

### Q-nested-02 — Does the rework of the runner's own tests (Q-nested-01) still hold under C2?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C023-OA-003, read again under C2)
- **Why it matters:** The rework replaces big real runs, which C2 could rule out as a weakened test.
- **Options:**
  1. Yes, with proof kept (Recommended) — Every assertion stays, one real run over the Windows length limit stays, and each planted fault must fail
     the new tests as it fails the old ones; otherwise the old test stays.
  2. No, leave them unchanged — C2 taken word for word: no risk of a weaker test, but about 1,570 starts per check remain and the 70% becomes hard to
     reach.
- **Sources:** C2; C023-OA-003
- **Answer:** Yes, with proof kept (Recommended)
- **Extracted instructions:** none

### Q-linux-01 — How shall CHG-023 prove that its result works on Linux?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C5 adds Linux; the reference machine is a Windows laptop.
- **Options:**
  1. Full check on your A7 (Recommended) — One full check on your Linux machine before the change is archived, with temp folders and process starts
     recorded; the 70% target stays a Windows figure. Needs Node, git and a clone there.
  2. Check with 70% there too — Also measures a baseline on Linux first and applies the 70% to it; stricter, but needs two more long runs.
  3. Portable code only — No Windows-only paths or commands and a review of the code, but no run on Linux, so faults there stay unseen.
- **Sources:** C5
- **Answer:** Full check on your A7 (Recommended)
- **Extracted instructions:** none
