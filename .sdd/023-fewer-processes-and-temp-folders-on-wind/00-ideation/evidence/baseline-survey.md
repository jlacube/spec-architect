---
id: "C023-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-023"
phase: 00-ideation
status: draft
---
# CHG-023 — Baseline survey: process starts and temp folders of tests, evals and scripts

Read at commit c8a925b8. `scripts/test.mjs` and `tests/unit/check/test-runner.test.ts` were read in the working tree: both
hold uncommitted work of the CHG-021 task C021-T-013 (E-32). No test, build or check was run.

Layers: ripwire absent (exit 127); Serena for one reference query (E-09); else grep, glob, Read and read-only git. No LSP, no
ast-grep. A count marked **grep** is a count of source text. A count marked **derived** follows from code by arithmetic. A
count marked **estimated** rests on a stated assumption. Nothing here is measured at run time, except the figures quoted from
P-01's request.

## 1. Largest points

1. `tests/unit/check/test-runner.test.ts` starts nested runs of the test runner, each with one process per generated file:
   about 785 test-file processes per suite run in the working tree, about 160 at HEAD (derived, E-03, E-04).
2. `npm run check` runs the suite twice, in the steps `tests` and `coverage` (E-01).
3. About 67 childless `cmd.exe` starts can come from one test file, `tests/integration/cli/host-version.test.ts`
   (derived by hand count, E-19). The short-name helper of the guard tests gives about 13 to 20 (E-20).
4. No baseline of all process starts of one `npm run check` exists. The 70% target needs one.

## 2. Node starts of one `npm run check`, as far as code shows them

| Source | Per suite run | Per full check | How obtained |
|---|---|---|---|
| Test files of the suite, one process each | 653 | about 1,307 with the fixtures step | derived from the file list (E-02) |
| Nested runs in `test-runner.test.ts` | about 785 (HEAD: about 160) | about 1,570 (HEAD: about 320) | derived from the generator loops (E-03, E-04) |
| `runBundled()` call sites | 269 or more | about 540 or more | grep; estimated: each site runs at least once (E-08) |
| Coverage batch runners and summarisers | none | about 82 | derived: 652 files in batches of 16 (E-05) |
| Local spawn helpers, eval drivers, hook commands, shim children | not derived | not derived | loops and tables expand at run time |

The four rows with figures add up to about 3,500 Node starts in the working tree. git, `cmd.exe`, esbuild, `csc.exe`,
`taskkill` and `icacls` come on top.

**What this means for the 70% target (estimated, on these rows only).** Removing every nested start and every `runBundled()`
start would leave about 1,390 of 3,500, a cut of 60%. So 70% cannot be reached on these rows while the suite runs twice with
one process per test file. The levers that remain are: several test files in one process, or one suite run instead of two
(CHG-022 plans to keep every step of the full check, E-31). P-01's figure of 180 Node processes sampled in 60 s does not give a
total.

## 3. CLI starts in tests

**269 `runBundled()` call sites** (grep), in about 140 files. Each is one Node start of the shipped bundle. 38 files already call
the in-process form `runInProcess()` (E-09). That form passes an empty environment unless told otherwise and passes no stdin
(E-07).

| Group | Sites | What an in-process call needs |
|---|---|---|
| Arguments and folder only | about 227 (269 less the 42 lines with `env` or `stdin`; a call split over lines can be missed) | the template root, for those that read templates (E-10) |
| of these, `init`, `template`, `change new` or `change profile` | 66 in 26 files (grep) | `CLAUDE_PLUGIN_ROOT` in `process.env` (E-10) |
| Hook and guard calls with stdin | 16 | stdin passed by the helper; `CLAUDE_PLUGIN_DATA` in `process.env` for two sites (E-12) |
| Variables that the CLI reads from the passed environment (`SDD_DEBUG`, `CLAUDE_CONFIG_DIR`, `SDD_TEST_NOW`, `SDD_TEST_TODAY`) | about 12 | the helper passes them |
| Git commit dates in the environment | 1 wrapper, used by 22 test files | set on `process.env` around the call: the CLI's git calls pass no environment (E-11) |
| `PATH` cases of `host-version` and `serena-launch` | 4 | per case; not checked further |
| `TZ` cases | 2 | `TZ` of the running process; not verified at run time |

**Should stay real processes** (by their nature; not a ruling):

- Fault injection with `SDD_TEST_FAULT`, about 11 sites: the variable is read from `process.env`, not from the passed
  environment, and the counter of atomic writes lives as long as the process (E-13). In one process, the k-th write would not
  be the k-th write of the command. An in-process form needs a product change, which is outside this change.
- The timing case C001-TS-705 (five starts of the shipped bundle, E-14).
- The access-log preload of CHG-004, which watches file access of a separate process (E-15).
- The comparison of the npm CLI with the bundle, the check that the bundle runs without `node_modules` (C001-NFR-501), the
  copied plugin and npm layouts, the installed package, the MCP server and the hook commands as installed (E-16).

**Approved test plans** of seven changes name the bundled CLI or a spawned process in some test-case rows (E-17). Which rows bind
which call sites was not mapped. A row that says "bundled" may need a plan revision before its test moves in-process.

**Coverage.** Today the CLI's source is covered both by in-process tests and by spawned bundles with source maps. In coverage mode
the test bundles carry source maps too, so `src/` code run in-process is counted (E-05, read from code). Whether the totals stay
equal is not known: it was not run. Each test bundle that imports `runCli()` holds the CLI source, so build time and raw coverage
size may grow; no estimate.

**Loop sizes.** `faults.test.ts` starts the CLI once per injected write and command: at least 30, estimated 40 to 60 (E-13).
`C001-TS-705` starts it 5 times. Other loops and tables were not expanded.

## 4. Test-file processes

656 files match `tests/**/*.test.ts`; the runner takes 653 (not `tests/replay`, not `fixtures`), 652 in parallel and one timing
file alone (E-02). What stands in the way of sharing a process:

| Obstacle | Where (grep) |
|---|---|
| Writes to `process.env` | 7 test files and `tests/guards/fixture.ts` (E-18) |
| Exit handlers in helpers and tests | `fixtures/temp-dir.ts`, `integration/stub-exe.ts`, `mcp/client.ts`, two MCP tests, one eval test (E-18) |
| Mocked timers, patched `console.log`, stubbed `fetch` | 3 files, 1 file, the no-network preload |
| Folders and caches made at module load | in at least 10 test files and helpers |
| CLI module state | the atomic-write counter (E-13) and the Serena spawner of `workspace/serena-launch.ts` |
| A test that starts itself with a preload | `unit/io/agent-folder.test.ts` |
| `process.chdir` | none found |

**Coverage is tied to one process per test file** as follows: the summariser reads one raw V8 file per process and fails a batch
when a test file of the batch appears in no raw file (E-06). Separate files run in one process would probably still be listed; one
combined bundle would not (inferred). Whether `node --test` can run several files in one process on Node 20 and Node 22 was not
checked.

## 5. Git

| Builder | git starts per build | Used by | Same content between tests? |
|---|---|---|---|
| `fxBrownfieldTs()` in `tests/fixtures/fixtures.ts` | 9 | 1 test file | yes (dates are the clock's) |
| `gitWorkspace()`, CHG-008 area `cap08` | 5 | 2 files, 3 calls | yes |
| `g2()` of `chg018/fixtures.ts` | 5, then 2 per state reading | 4 files | yes; installs a pre-commit hook |
| `scenario()` of `chg004/fixtures.ts` | 5, plus 2 per further change | 22 test files | per option set; dates are fixed |
| `writeBaselineWorkspace()` of `chg004` | 1, plus 2 per committed row | baseline tests | per option set; dates are fixed |
| `commitAll()` of `chg004/change-fixture.ts` | 4 | 3 test files | no: per test content |
| `fxSrv`, `fxCpInstall` of the MCP tests | 2 and 1 | per server test | yes |
| `repository()` of `unit/usage/history.test.ts` | 3, plus 2 per commit | 1 file | dated |
| Single `git init` sites | 1 | about 6 files | yes |
| `evals/harness/fixtures.mjs`, `fxGate` | 9, or commits per variant | evals only | per scenario |

The test-side builders give an estimated 150 to 300 git starts per suite run (E-21). A "build once, copy per test" cache must
cross processes, because each test file is its own process: it lies on disk. A copy keeps commits and dates.

**Repeated git calls inside the CLI** (product code, see §12): `gate approve --commit` runs git 6 times; a revision baseline runs
`git show` once per Markdown file of the phase (E-22).

## 6. `cmd.exe`

| Path | Starts per suite run | Child process? |
|---|---|---|
| `host-version` runs a `.cmd` shim through `cmd.exe`; the shims of the host tests only print | about 67, of which 66 with no child (hand count) | no (E-19) |
| One `host-version` row of `cap06/runner-caps.test.ts` | about 1 | no |
| `shortPath()` of `tests/guards/fixture.ts` (builtins only) | about 13 to 20 (estimated) | no (E-20) |
| 8.3 name probes in `unit/io/paths.test.ts` and `unit/io/repo-root.test.ts` | 2 | no |
| Installed `.cmd` shims in `fixtures/fx-tgz.ts` and `cap01/serena-launch.test.ts` | a few | yes, `node` |

The hand count equals P-01's "node->cmd.exe 67". It is not proven: P-01's sample holds no command lines, and it was taken during
an SDD run. The child processes of `host-version` are what that test asserts (a host installed only as a `.cmd` shim is found and
run). Stubs for these shims as `.exe` files exist in `stub-exe.ts`, at the price of `csc.exe` builds.

`shell: true` appears in generated plugin text (`opencode-quicklint.ts`, Windows), in a replay adapter, in one eval and in
`smoke-npm.mjs`; none of these runs in `npm run check`, except that the generator emits the text (E-23). No `exec()` call was
found in tests or scripts.

## 7. `node` by name

- `hooks/hooks.json` (six commands) and `.mcp.json` (the Serena server) name `node` (E-24).
- `tests/integration/cap10/serena-tools.ts` spawns the command of `.mcp.json` as written, so `node` from `PATH`, twice, when
  Serena is installed (E-25).
- One row of `host-version.test.ts` runs an npm-style shim that starts `node` by name, on purpose; its `PATH` holds a copy of the
  real `node.exe` (E-26).
- A doctor eval writes a `.cmd` stub that starts `node` by name; not in `npm run check`.
- No `spawn("node", …)` with a literal first argument was found in tests, evals, scripts or bench (grep).

## 8. Temp folders

**Creation points** (grep): 221 `mkdtemp` calls in 133 test files, 14 in evals, 5 in scripts, plus 4 bench files.

- Seven prefixes of the repository do not start with `sdd-`: `eval-auth-`, `chg004-round-`, `chg004-ts210-`, `chg004-ts503-`,
  `toy-g3-resume-`, `ts209-`, `regrade-` (E-27).
- Of the leftover names in P-01's list, the repository's code holds `sdd-cli-`, `sdd-eval-`, `sdd-eval-oc-run-` and `sdd-fx-pkg-`.
  No code in `tests`, `evals`, `scripts`, `src` or `bench` holds `sddlog`, `sddfx`, `sddnone`, `sddops`, `feat`, `gitbin`, `hl`,
  `sddr-log`, `dry223r` or `sddr-probe`. `claude-eval-*` comes from `claude plugin eval` (§9).
- **Caches that are never removed:** `%TEMP%\sdd-stub-exe\<hash>\` (compiled stubs). `nodeOnlyDir()` copies `node.exe` into
  `%TEMP%\sdd-stub-exe\node-<hash>-<pid>` once per test process and removes it at exit; one such folder was present at the time
  of the survey (E-28).
- **Cleanup:** every file with `mkdtemp` also has an `rm` call (file lists compared, not call by call). None runs on a hard kill.
  `removeTempDir()` retries and hands held folders to a **detached** Node process (E-29); most other cleanups have no such retry.
- **Links into the repository:** junctions from temp folders into the repository's `node_modules`. The test-runner tests and the
  behaviour contract test unlink them first; `bundles/notices-union.test.ts` and `cap11/TS-1115.test.ts` remove the folder with
  `rmSync` and do not (E-30). The OpenCode eval runner unlinks its junction. Junctions and hard links that stay inside temp exist
  in the guard fixtures. Any sweep must not follow links (R7); how `rmSync` treats junctions was not tested here.
- **Holders of folders:** Serena and its language server, MCP servers, `taskkill` (CHG-022 survey), briefly a stub `.exe`; the
  CHG-018 fixtures change permissions with `icacls`.
- **Path dependence:** `test-runner.test.ts` builds roots from the length of the temp path and asserts no path over 259
  characters (E-03). A per-run parent folder that `TEMP` points to adds its length to every path. Tests also assume that the temp
  folder lies in no repository and under no `.sdd/` (they use it as "outside a repository"). Short-name cases of the guard corpus
  depend on the temp base. None of this was run with a moved `TEMP`.
- **R5:** `unit/usage/reader.test.ts` does not append. It writes `sess-a.jsonl` twice for every cut position of the sample file
  (every byte), because truncation is what it tests (E-33). It starts no process.
- **R9:** no code in `tests`, `evals`, `scripts`, `src`, `bench` or `plugins` names a Defender preference (grep). Naming every
  folder `sdd-*` (R6) moves more folders into the exclusion that P-01 has now.

## 9. Evals

- `plugin-eval.mjs` runs `claude plugin eval --keep-temp`. `keepTraces()` copies each trace and then removes
  `dirname(tracePath)` (E-34). Kept aggregates show trace paths of the form `…\Temp\claude-eval-XXXXXX\out\trace.jsonl`
  (E-35), so only `out` is removed and the sandbox folder stays. The unit test puts the trace directly into the sandbox folder
  and therefore does not see it (E-36). A run without a result leaves the whole sandbox.
- A fallback writes `sdd-plugin-eval-aggregate-<time>.json` directly into `%TEMP%` (E-34): a result kept in temp (R8).
- **Contents of `claude-eval-*`: not confirmed.** A file glob over the temp folder found no file under `claude-eval-*` at the time
  of the survey. P-01 reports files. Nothing was opened.
- **Credentials:** no code in `evals` copies a credential file into temp (grep for copy calls and credential file names). The
  subscription mode passes the token in an environment variable and points `CLAUDE_CONFIG_DIR` at a folder outside the repository;
  the Copilot runner writes a login identity into its run folder, per its header "never a token" (E-37). What
  `claude plugin eval` itself puts into a sandbox is not known from this repository.
- **OpenCode runner:** `sdd-eval-ocpkg-` is removed at process exit, `sdd-eval-oc-run-` in a `finally`, kept with
  `SDD_EVAL_KEEP_RUN` (E-38). Leftovers come from killed runs or that switch. The Copilot CLI runner does the same.
- Other eval folders (`sdd-eval-`, `sdd-review-cwd-`, `sdd-review-config-`, `sdd-sweep-toy-`) are removed in a `finally`.

## 10. Requirements and rules that touch this

| ID | Holds | Where |
|---|---|---|
| C001-NFR-202 | no network from the CLI; the suite preloads `tests/no-network.mjs`, which also covers in-process calls | archived CHG-001 NFR, `scripts/test.mjs` |
| C001-NFR-502 | coverage of at least 85% lines and 75% branches over `src/`, Node 22 | archived NFR, `scripts/check.mjs` |
| C001-NFR-403 | Node 20 and 22 | archived NFR |
| C001-NFR-501 | the bundle runs without `node_modules`, tested by running it | archived NFR |
| C001-NFR-101, -102, -103 | time limits of lint and guards, measured by `bench/`; the suite holds C001-TS-705 at 800 ms | archived NFR, E-14 |
| C001-NFR-301 | crash-safe state files, tested by fault injection | archived NFR, E-13 |
| C001-ADR-006 | `node --test`, tests transpiled by esbuild | archived CHG-001 plan |
| DOD-G-02 and the constitution | `npm run check` passes on REF-WIN; NFR defaults for hook and lint times | `_constitution/constitution.md` |

No living requirement on temp folders or process counts was found (grep over `_living/`).

## 11. Blast-radius preview and open plans

| Area | Files, if R1 to R8 are done |
|---|---|
| R1 CLI calls | about 140 test files that call `runBundled()`, `cli/helpers.ts`; product files only if fault cases move too (out of scope) |
| Nested runner tests (not named in R1 to R9) | `unit/check/test-runner.test.ts`; its test plan is CHG-021's and CHG-007's (E-04) |
| R2, R3 | `cap10/serena-tools.ts`, the `host-version` shims, `guards/fixture.ts` |
| R4 git | about 10 builders of §5 and their test files |
| R5 | `unit/usage/reader.test.ts` |
| R6, R7 temp | 133 test files, 14 eval and 5 script calls, `bench/`, a new helper, `scripts/check.mjs` (the sweep) |
| R8 | `evals/harness/plugin-eval.mjs`, `unit/evals/harness.test.ts` |
| Rule for agents (Q-agenttemp-01) | a text whose place is not decided |

**Overlap with open work:**

- **CHG-021:** C021-T-013 is in progress and uncommitted in `scripts/test.mjs` and `test-runner.test.ts`, and it adds most of
  the nested starts (E-03, E-04, E-32). Its test plan allows copies of up to about 400 files and asks for command lines of 61,000
  to 64,000 characters; fewer files need longer paths or a plan revision (E-04).
- **CHG-010** (plan approved, 65 tasks): adds test files (one more process each per suite run), modifies
  `tests/guards/fixture.ts`, `cli/frontend.test.ts`, `evals/harness/overlay.mjs` and `caps.mjs` (E-39). Its tasks were searched
  by target rows only.
- **CHG-008** (plan approved, 37 tasks): its impact files name `scripts/test.mjs`, `scripts/check` and the guard fixture; whether
  a task changes them was not checked.
- **CHG-022** (ideation): changes `scripts/check.mjs` and `scripts/test.mjs`, keeps every step of the full check and plans to
  measure the step times first (E-31).

## 12. Product, out of scope

- `src/gate/revise.ts`: one `git show` per file; one `git cat-file --batch` could serve them (E-22).
- `src/cli/host-version.ts`: a `.cmd` host shim costs a `cmd.exe` start per probe (E-19).
- `src/io/atomic.ts`, `src/archive/apply.ts`, `src/hooks/guard-bash.ts`, `src/workspace/templates.ts`: read `process.env`
  directly, which limits in-process tests (E-10, E-12, E-13).
- Hooks and the MCP launch start a Node process per call in normal use (Q-product-01: not in this change).

## 13. Open points and limits

- No run-time count of process starts exists; §2 is derived and partial.
- git, `cmd.exe` and local spawn helpers are not totalled.
- The 42 sites with `env` or `stdin` were found on the call line only.
- Equality of in-process and spawned behaviour per command (relative paths against `process.cwd()`, exit codes, output
  buffering) was not tested.
- `claude-eval-*` contents are not confirmed (§9).
- A hard-killed run can run no cleanup. Only the next run's sweep can remove its folders.

## Evidence

All entries: commit c8a925b8. Disclosure of all: ripwire absent.

- **E-01** `scripts/check.mjs:23` › `run()` — the steps are started from here; `tests` runs `scripts/test.mjs`, `fixtures` runs it for one folder, `coverage` runs it again with `SDD_TEST_COVERAGE=1` and rebuilds in a `finally` (line 64); no temp variable is set.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-02** `scripts/test.mjs:26-32` › `findTests()` — takes every `*.test.ts` outside `fixtures` and `tests/replay`; 656 files match the glob, 3 are excluded; `C001-TS-705` runs alone (line 223).
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: working tree
- **E-03** `tests/unit/check/test-runner.test.ts:38-59` › `makeCopy()` — generates files until their absolute paths exceed 32,767 characters (about 149, plus the timing file); C007-TC-138 (line 72) runs them all and then 10 again. `makeBatchCopy()` (line 127) generates 361 files for C021-TC-077 and 262 for C021-TC-078, plus the timing file each; every file holds one passing or failing test (line 15).
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: working tree; counts derived from the loops, not run; `makeBatchCopy` is not in HEAD (git grep)
- **E-04** `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/60-test-plan.md:53` › `-` — the runner-copy has paths of 150 to 200 characters and no more than about 400 files; row C021-TC-077 (line 242) asks for 61,000 to 64,000 characters; line 289 keeps C007-TC-138's assertions.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-05** `scripts/test.mjs:247-282` › `coverageRun()` — batches of 16 files, one `node --test` and one summariser per batch; line 62 gives test bundles inline source maps in coverage mode.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: working tree
- **E-06** `scripts/check/coverage-raw.mjs:44-49` › `-` — reads one raw file per process and keeps scripts with source maps; `missingTestFiles()` of `coverage.mjs:119-123` fails a batch for a test file in no raw file.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: the effect of shared processes is inferred
- **E-07** `tests/integration/cli/helpers.ts:24-44` › `runBundled()`, `runInProcess()` — the first spawns the shipped bundle with the inherited environment and stdin; the second calls `runCli()` with `env: opts.env ?? {}` and no stdin; `runCli` takes `{cwd, env, stdout, stderr, stdin}` (`src/cli/run.ts:14-23`).
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: files read
- **E-08** `tests/integration/cli/helpers.ts:24` › `runBundled()` — 270 lines match `runBundled\(` in `tests`, one is the definition.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: textual count; wrapper calls run more often than their one site
- **E-09** `tests/integration/cli/helpers.ts:31` › `runInProcess()` — references in 38 files.
  - layer: serena · confidence: high · commit: c8a925b8 · disclosures: per-file counts only, the answer was too long
- **E-10** `src/workspace/templates.ts:46-50` › `defaultPluginRoot()` — templates are searched beside the running file, else `process.env.CLAUDE_PLUGIN_ROOT`; a test bundle has none beside it.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: not run
- **E-11** `tests/integration/chg004/fixtures.ts:308` › `scenario()` — passes git dates through the CLI's environment; the git calls in `src/gate/commit.ts:19`, `gate.ts:206`, `revise.ts:61` and `usage/history.ts:64` set no `env` and inherit `process.env`.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-12** `src/hooks/guard-bash.ts:270` › `-` — reads `CLAUDE_PLUGIN_DATA` from `process.env`; `tests/guards/serena.test.ts:69` and line 77 set it.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-13** `src/io/atomic.ts:42-47` › `failThisWrite()` — a module counter counts every atomic write of the process and reads `SDD_TEST_FAULT` from `process.env`; `archive/apply.ts:14` reads it too; `tests/integration/faults.test.ts:83-95` and lines 130-142 start the CLI once per write.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: loop total estimated
- **E-14** `tests/integration/cap07/TS-705.test.ts:23-35` › `-` — five starts of the bundle, median at most 800 ms.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: file read
- **E-15** `tests/integration/chg004/fixture.ts:122-124` › `-` — sets an `--import` access-log preload in `NODE_OPTIONS` of the started CLI.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-16** `tests/integration/npm-build/npm-staging.test.ts:219` › `-` — compares the staged npm CLI with the bundle; `cli/serena-user-data.test.ts:213-236` and `cli/template.test.ts:34` run copied layouts; `cap03/hook-adapter.test.ts` runs hook commands as installed.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: list not complete
- **E-17** `.sdd/_archive/002-multi-platform-targets/20-plan/60-test-plan.md:638` › `-` — "bundled CLI" in a test-case row; `bundled` or `spawn` occurs in the test plans of CHG-001, CHG-002, CHG-004, CHG-007, CHG-008, CHG-010 and CHG-021.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: rows not mapped to call sites
- **E-18** `tests/guards/fixture.ts:135-151` › `withEnv()` — sets and restores `process.env`; other writers: `cap01/TS-132`, `cap06/copilot-runner`, `cap06/runner-caps`, `cap06/spend-reconciliation`, `security/no-network`, `unit/evals/auth`, `unit/evals/chg007-review`.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: textual search
- **E-19** `src/cli/host-version.ts:76-79` › `-` — a `.cmd` match runs through `cmd.exe /d /s /c`; `tests/integration/cli/host-version.test.ts:29` calls it with shim folders on `PATH` in about 20 cases, two starts per `vscode` query.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: 67 is a hand count per case, not a run
- **E-20** `tests/guards/fixture.ts:171-175` › `shortPath()` — one `cmd.exe` per call; seven corpus cases hold short-name placeholders (`tests/guards/path-corpus.json:1566-1643`), and about five test files build them.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: calls per case derived, not run
- **E-21** `tests/integration/chg004/fixtures.ts:283` › `scenario()` — the largest builder by use; others at `cap08/git-fixture.ts:14`, `chg018/fixtures.ts:36`, `chg004/baseline-fixture.ts:80`, `tests/fixtures/fixtures.ts:47-60`, `unit/usage/history.test.ts:114`.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: total estimated
- **E-22** `src/gate/revise.ts:78-82` › `baselineAt()` — `ls-tree`, then one `git show` per file; `src/gate/commit.ts` runs three git calls before and three at a gate commit.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-23** `scripts/generate/emit/opencode-quicklint.ts:47` › `-` — the generated plugin text spawns `sdd` with `shell: WINDOWS`.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-24** `plugins/architect/hooks/hooks.json:7` › `-` — the hook commands start `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"`; `plugins/architect/.mcp.json:12` names `node`.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-25** `tests/integration/cap10/serena-tools.ts:25` › `serenaToolNames()` — spawns `cfg.command` of `.mcp.json`; skipped without Serena.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: file read
- **E-26** `tests/integration/cli/host-version.test.ts:296` › `-` — the npm-style shim starts `node` by its bare name.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-27** `tests/unit/evals/auth.test.ts:47` › `-` — one of the non-`sdd-` prefixes; others in `unit/evals/chg004-round-cases.test.ts:75`, `toy-g3.test.ts:125`, `ts209.test.ts:52`, `evals/harness/regrade.mjs:12`.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: prefixes built from variables were checked by their callers only
- **E-28** `tests/integration/stub-exe.ts:133-146` › `nodeOnlyDir()` — copies the running `node.exe` per process, removes it at exit; line 28 names the stub cache.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: leftovers seen by glob at the time of the survey
- **E-29** `tests/fixtures/temp-dir.ts:41` › `removeTempDir()` — a detached Node process retries for up to two minutes.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-30** `tests/integration/bundles/notices-union.test.ts:37` › `-` — junctions to the repository's `node_modules`, removed by `rmSync` (line 23); `cap11/TS-1115.test.ts:27` and line 39 likewise; `unit/check/test-runner.test.ts:157-162` unlinks first.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-31** `.sdd/022-cheaper-copilot-release-checks-and-stead/00-ideation/ideation.md:43-47` › `-` — G-1 to G-3: measure the steps, a daily check, the full check keeps every step.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: file read
- **E-32** `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-013-test-runner-batches.md:8` › `-` — status in-progress; `git status` shows `scripts/test.mjs` and `test-runner.test.ts` modified.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-33** `tests/unit/usage/reader.test.ts:98-125` › `-` — for each cut from 0 to the file length, two `writeFileSync` calls on `sess-a.jsonl`.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: file read
- **E-34** `evals/harness/plugin-eval.mjs:105-120` › `keepTraces()` — removes `dirname(tracePath)` when it lies under the temp folder; line 148 writes the fallback aggregate into the temp folder.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: file read
- **E-35** `evals/results/transcripts/c004-t045-aggregate-*.json:67` › `-` — `tracePath` ends in `claude-eval-<id>\out\trace.jsonl`.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: files of an earlier Claude Code version may differ from today's
- **E-36** `tests/unit/evals/harness.test.ts:143-164` › `-` — the test's trace lies directly in the sandbox folder.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-37** `evals/harness/runners/copilot-cli.mjs:720` › `-` — writes the login identity into the run folder's `config.json`; `evals/harness/env.mjs:45-47` sets the Claude Code variables.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: no credential file opened
- **E-38** `evals/harness/runners/opencode.mjs:626-630` › `-` — removes the run folder unless it is kept; line 317 removes the package folder at exit.
  - layer: grep · confidence: high · commit: c8a925b8 · disclosures: none
- **E-39** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-031-corpus-cases-per-caller.md:29` › `-` — modifies the guard fixture; further target rows in C010-T-003, C010-T-027, C010-T-033, C010-T-036 and C010-T-040.
  - layer: grep · confidence: medium · commit: c8a925b8 · disclosures: target rows only
