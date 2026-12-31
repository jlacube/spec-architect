# Process starts and temp folders: inventory and draft plan

> **Replaced by CHG-023** (`.sdd/023-fewer-processes-and-temp-folders-on-wind/00-ideation/`). Two statements below are wrong: the 67 `cmd.exe` starts
> come most likely from the `host-version` tests, not from `shortPath()`; and the table misses the largest single source, the tests of the test
> runner (about 785 starts per suite run with C021-T-013).

Note for P-01, 2026-12-31, by the conductor. It answers P-01's request of the same day (requirements R1 to R9). It is no artifact of any change.
Read from the working tree on commit c8a925b8, with the implementer's uncommitted `scripts/test.mjs`. **Nothing was run:** counts per run are
marked as derived or not known. Task P-1 measures them.

## 1. Process starts during `npm run check`, highest first

| # | Source | Where | Starts per full check | Basis |
|---|---|---|---|---|
| 1 | One Node process per test file | `scripts/test.mjs`, `node --test` | about 1,306: 653 files, in `tests` and again in `coverage` | derived from the file count |
| 2 | The bundled CLI started by tests | `runBundled()` in `tests/integration/cli/helpers.ts`: 270 mentions in 141 files, many in loops | not known; twice per check. Probably the largest or second largest group | needs P-1 |
| 3 | git started by fixtures | `tests/fixtures/fixtures.ts`: 9 per `fxBrownfieldTs()`; `chg004/fixtures.ts`: 5 or more per `scenario()`; `chg004/baseline-fixture.ts`: 7 with the default rows; `cap08/git-fixture.ts`: 5 per workspace | not known; twice per check | needs P-1 |
| 4 | git started by the CLI | `src/gate/commit.ts`, `gate.ts`, `revise.ts`, `src/usage/history.ts` | not known | needs P-1 |
| 5 | Hook and MCP server processes | `cap03/hook-adapter.test.ts`, `cap03/install.test.ts`, `mcp/client.ts`, `guards/shell-reasons.test.ts` | not known | needs P-1 |
| 6 | `cmd.exe` | see section 2 | not known | needs P-1 |
| 7 | Scripts started by tests: builds, the generator, eval drivers, nested checks | `cap01`, `cap06`, `cap11`, `npm-build`, `unit/check` | not known; few, but each is long and some start more processes | needs P-1 |
| 8 | The steps of the check, batches and the coverage summariser | `scripts/check.mjs`, `scripts/test.mjs` | about 100: 41 coverage batches with 2 processes each, plus the steps | derived (batches of 16) |

The searches covered `spawn`, `spawnSync`, `execSync`, `execFile`, `execFileSync` and `fork`. No `fork` and no `child_process.exec()` was found.
The eval harness has 33 starts of its own. The check runs none of them directly, but some tests load its modules.

## 2. State of each requirement

- **R1, in-process.** `runInProcess()` exists and 38 files mention it. In the way: `src/` reads `process.env` directly in about ten places (test
  faults, `CLAUDE_PLUGIN_ROOT`, `CLAUDE_PLUGIN_DATA`, PATH lookups), which an in-process test has to set and restore. An in-process test also checks
  the source, not the shipped bundle.
- **R2, `process.execPath`.** Already so at every Node start found in `tests/`, `scripts/` and `evals/`. Not checked: the `node` command in the
  package's own hook and MCP files, which tests may start as written.
- **R3, shells.** `shell: true` in three places: the generated OpenCode quick-lint plugin (needed on Windows, `sdd` is a `.cmd` there), the replay
  adapter for `npm` (not part of the check) and the eval `doctor-no-ripwire`.
  `cmd.exe` by name: `shortPath()` in `tests/guards/fixture.ts`, `unit/io/paths.test.ts`, `unit/io/repo-root.test.ts`, the `.cmd` starts of
  `fx-tgz.ts` and `serena-launch.test.ts`, and `src/cli/host-version.ts`.
  **The 67 starts without a child process:** most likely `shortPath()`. It runs `for %I in (…) do @echo %~sI` to get the short 8.3 name of a path;
  `for` and `echo` are built into `cmd.exe`, so no child appears. It runs once per placeholder in the guard tests. Not proven: the sample holds no
  command lines.
- **R4, git fixtures.** Every fixture is built from scratch at each call. `scenario()` puts different dates and contents in its commits, so only its
  first part can be shared.
- **R5, `sess-a.jsonl`.** `tests/unit/usage/reader.test.ts` cuts the file at every byte and writes it twice per cut, to prove that a cut-off
  transcript is read correctly. That is not appending, so writing once would lose the test. Reading the cuts from memory keeps it. No process start
  is involved.
- **R6, one helper.** There are 240 `mkdtemp` calls: 221 in tests, 14 in evals, 5 in scripts. Seven fixed prefixes do not start with `sdd-` and are
  now scanned: `regrade-`, `eval-auth-`, `toy-g3-resume-`, `chg004-round-`, `chg004-ts210-`, `chg004-ts503-`, `ts209-`. Five helpers take the prefix
  from their caller.
- **R7, cleaning up.** Most calls clean up in `finally` or an exit hook; not each one was checked. Neither runs when a process is killed.
- **R8, eval profiles.** No code in the repository copies a credential file into a temp folder. The Copilot runner writes the login name, never a
  token, and scans for tokens afterwards. The Claude route passes its token as an environment variable; its configuration folder lies outside
  `%TEMP%`. See `claude-eval` below.
- **R9, exclusions.** Not checked by a search. A task adds a check for it.

## 3. Whose temp folders are they?

| Prefix | Ours? | Source |
|---|---|---|
| `sdd-eval-oc-run` | yes | `evals/harness/runners/opencode.mjs`; kept when the run is killed, or on request with the stub host |
| `sdd-eval` | yes | `evals/harness/fixtures.mjs` |
| `sdd-cli` | yes | `makeWorkspace()` in `tests/integration/cli/helpers.ts` |
| `sdd-fx-pkg` | yes | `tests/fixtures/pkg-cp.ts`, `tests/integration/mcp/shell.test.ts` |
| `claude-eval-*` | yes, through our cleanup fault | Claude Code's `claude plugin eval` makes them; our `evals/harness/plugin-eval.mjs` asks for them to be kept (`--keep-temp`) and removes too little. See below |
| `dry223r` | an agent's one-off script | found in the transcript of a sub-agent of an earlier session |
| `sddlog`, `sddfx`, `sddnone`, `sddops`, `sddr-log`, `sddr-probe`, `gitbin` | not in the current code | probably agents' one-off scripts too; no source found |
| `feat`, `hl` | not known | no such prefix found; the names are too short for a sure search |

**The `claude-eval-*` fault** (second pass, after P-01's remark). Each folder holds `config`, `home`, `out` and `tmp`; the trace is
`out\trace.jsonl` (transcripts of an earlier session). `keepTraces()` removes `dirname(tracePath)`, which is `out` only, so `config`, `home` and `tmp`
stay. A run without a trace is not removed at all. The unit test in `tests/unit/evals/harness.test.ts` puts the trace directly in the run folder, so it
passes and does not see the fault. The disk agrees: in `claude-eval-COMDtN` and `claude-eval-MkxfxN`, `out` is gone and `config` is there.

**Files in them.** P-01 sees files there. This session's search lists none in the four folders tried by name (`COMDtN`, `2nknhF`, `vPS7bV`,
`MkxfxN`: the whole folder for the first three, `config` only for the last), and no `.credentials.json` under any `claude-eval*`. So what the
folders hold is open until P-01's own listing. `config` is the configuration folder of the evaluated Claude Code session, the place where a login
could lie. The first pass said that the folders might be deleted; that was wrong, at least these four exist.

## 4. Draft plan, biggest reduction first

Sizes of the reduction are settled by P-1. The order of P-2 to P-6 follows from it.

| Task | What | Covers | Expected effect |
|---|---|---|---|
| P-1 | Count every start of one full check, by source and command line, from outside the repository; count temp folders before and after; time per step | targets | the baseline |
| P-2 | Test files share processes: groups of files per process, built by `scripts/test.mjs`. Files that change global state stay alone, on a named list | target 70% | up to about 1,200 of the 1,306 starts of row 1 |
| P-3 | CLI tests call `runCli()` in-process; a named list of end-to-end tests keeps starting the shipped bundle, at least one per command and hook | R1 | most of row 2 |
| P-4 | Each distinct git fixture is built once per run and copied per test; git settings go into the template | R4 | most of row 3 |
| P-5 | Short names are looked up once per path, or in one call for all paths; each remaining shell gets a comment with its reason | R3 | most of row 6 |
| P-6 | One temp helper in place of the 240 calls. The runner makes one folder `sdd-check-<random>` per run and points TEMP and TMP of its children to it, so one deletion clears the run. Sweep at the start of the check: only our known names, older than 24 h, links removed without following them | R6, R7 | no leftovers |
| P-7 | Eval runs: results saved before cleaning; the whole `claude-eval-*` folder removed instead of `out` only, also for runs without a trace and after a failure; the unit test uses the real folder layout; a check that no credential file lies in a profile | R7, R8 | no leftovers from evals |
| P-8 | `sess-a.jsonl` cuts read from memory, same cuts and same assertions | R5 | about 3,500 file touches fewer |
| P-9 | Structure checks that fail on `"node"` as a command, on `mkdtemp` outside the helper, on a shell without a reason and on any change of Defender settings; a limit on process starts | R2, R3, R6, R9 | keeps the result |
| P-10 | Repeat P-1; compare starts, time, list of test names and coverage per file with the baseline | targets | proof |

The daily check of CHG-022 (suite once) halves rows 1 to 6 for daily work. It does not change `npm run check` itself.

## 5. Points that need P-01

1. **70% on `npm run check`** is out of reach if most starts are test-file processes and each file keeps its own. P-2 solves that, at the price of
   weaker separation between tests: a test that leaves state behind can disturb its neighbour.
2. **"No folder after an interrupted run"** holds for Ctrl+C. After a hard kill no code of ours runs; the folder then stays until the next check
   sweeps it, and the 24-hour rule delays that. Proposal: the sweep also removes younger run folders whose process no longer exists.
3. **R1 lowers what is tested on the shipped bundle.** The end-to-end list has to be chosen with care.
4. **Approved specifications.** Some scenarios ask for a real process (for example the MCP server ones). They keep it.

## 6. Place in the workflow

A new change, profile full: nine requirements and four areas (`scripts/`, `tests/`, `evals/`, small parts of `src/`) pass the lite limits, and the
approved scope of CHG-022 names only the double run of the suite. P-1 is the measurement that CHG-022 needs anyway. Implementation follows
CHG-021 and CHG-022, because all three change `scripts/test.mjs`.
