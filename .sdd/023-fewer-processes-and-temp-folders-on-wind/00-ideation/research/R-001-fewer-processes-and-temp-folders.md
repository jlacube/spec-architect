---
id: C023-R-001
artifact: ideation/research
change: CHG-023
phase: 00-ideation
status: draft
---
# R-001 — Fewer processes and no leftover temp folders on Windows

## Question
"Answer the questions below from primary sources, so that the ideation can choose how a Node test suite of about
650 test files (node:test, TypeScript bundled per file with esbuild, `node --test` in batches) starts at least 70%
fewer processes on Windows 11, and leaves no temp folders. The suite must keep working on Node 20 and Node 22; the
reference is Node v22.22.3." The nine sub-questions are the headings under Findings. The note serves the choice of
approach for CHG-023.

## Method
- Library documentation first: Context7 (`/nodejs/node`, served as v22.23.4) for test isolation, coverage, worker
  threads and `fs`. Then the official Node, Microsoft, Git, Git for Windows and Claude Code pages, and web search.
- Node, libuv and git source files were fetched at the stated tag or branch. DeepWiki was queried once, on
  `process.exit` in the test runner, and not before the source fetches (a departure from the routing order).
- Long pages were read in part: the Claude Code changelog and the Claude Code environment-variable page were not
  read to the end.
- No experiment was run and the codebase was not opened. Statements marked "inference" are the researcher's.

## Findings

### Q1 — several test files in one process
- Node 20 has no isolation option. Each test file runs in its own child process, and all tests of one file run in
  one application thread. — sources: https://nodejs.org/docs/latest-v20.x/api/test.html (2026-12-31),
  https://nodejs.org/docs/latest-v20.x/api/cli.html (2026-12-31) — confidence: high (official v20 pages)
- Node 22 has `--experimental-test-isolation=process|none`, added in v22.8.0, stability "1.0 - Early development".
  The name `--test-isolation` arrived in v23.6.0; Node 24 keeps the old name as an alias; v22.22.3 knows only the
  experimental name. So the experimental spelling is the one that works on both 22.8+ and 24. — sources:
  https://nodejs.org/docs/latest-v22.x/api/cli.html (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/main/doc/api/cli.md (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/src/node_options.cc (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v24.x/src/node_options.cc (2026-12-31) — confidence: high
  (documentation and source agree)
- With `none`, the runner imports every file into its own process, one after another, then runs the top-level tests
  with concurrency one. `--test-concurrency` is ignored. — sources:
  https://nodejs.org/docs/latest-v22.x/api/test.html (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/test_runner/runner.js (2026-12-31) —
  confidence: high (documentation and source agree)
- Globals are shared, and a `before`, `after`, `beforeEach` or `afterEach` outside a suite applies to every test of
  every file. The issue asking to change this was closed as not planned. — sources:
  https://github.com/nodejs/node/issues/61854 (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/test_runner/harness.js (2026-12-31) —
  confidence: high (maintainer comment and source)
- `process.env`, the working directory, patched built-in modules and open handles are shared too (inference from
  "one process"). Each separately bundled file keeps its own copy of the modules inlined in its bundle, so inlined
  module state is not shared between bundles (inference). — sources:
  https://nodejs.org/docs/latest-v22.x/api/test.html (2026-12-31) — confidence: medium (inference from the
  execution model)
- On v22.22.3, `none` switches `only` filtering on without `--test-only`. One stray `.only` in any file can then
  hide other tests (my reading of the effect). — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/test_runner/harness.js (2026-12-31) —
  confidence: medium (source read, effect not run)
- The `--test-name-pattern` command-line flag works with `none`. The `run()` options `testNamePatterns` and
  `testSkipPatterns` are ignored; reported for v22, v24 and v26 and closed as not planned. — sources:
  https://github.com/nodejs/node/issues/64359 (2026-12-31) — confidence: medium (one issue report, confirmed by a
  commenter)
- **False pass in v22.22.3:** with `none`, a file that throws while loading after it has registered a test is
  reported as passing and the run exits 0. Fixed on main by PR 66550 (merged 2026-10-08, in v26.12.0); no release
  of line 22 is named. — sources: https://github.com/nodejs/node/pull/66550 (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/test_runner/runner.js (2026-12-31) —
  confidence: high (the v22.22.3 source shows the dropped error)
- **False pass with `process.exit(0)`:** under process isolation a child that exits 0 counts as a passing file, and
  its remaining tests never run. Under `none` the exit ends the whole runner, with exit code 0 and no summary. This
  matters when CLI functions are called in-process. — sources:
  https://nodejs.org/docs/latest-v20.x/api/test.html (2026-12-31),
  https://github.com/sindresorhus/eslint-node-test/blob/main/docs/rules/no-process-exit-in-test.md (2026-12-31),
  https://deepwiki.com/search/21b74188-0b94-4d0d-b18a-06db90681602 (2026-12-31) — confidence: medium (secondary
  sources consistent with the documented exit-code rule; not run)
- A `process.exitCode` set by code called in-process stays on the test process, so the file, judged by its exit
  code, can fail although every test passed (inference). — sources:
  https://nodejs.org/docs/latest-v22.x/api/test.html (2026-12-31) — confidence: medium (inference from the
  exit-code rule)
- Reporters: only process isolation emits one `test:summary` per file; with `none` there is the cumulative one.
  `run()` with `none` also waits for `beforeExit` before it ends the stream (reported on 23.4, closed as not
  planned). — sources: https://nodejs.org/docs/latest-v22.x/api/test.html (2026-12-31),
  https://github.com/nodejs/node/issues/57234 (2026-12-31) — confidence: medium (documentation for the first,
  one issue for the second)
- Alternative that needs no flag: one entry file that imports several test files is one test file to the runner,
  so one child process on Node 20 and on Node 22 with default isolation. Root hooks, globals and `process.env` are
  then shared as with `none`. No Node page describes this pattern. — sources:
  https://nodejs.org/docs/latest-v20.x/api/test.html (2026-12-31) — confidence: medium (inference from the
  execution model)
- Other projects that dropped per-file isolation report leaked mocks, globals and hooks, with failures that depend
  on which files share a process (mostly Vitest, the same class of problem). — sources:
  https://github.com/BatterWorks/Hatchdoor/issues/351 (2026-12-31),
  https://github.com/genfeedai/genfeed.ai/issues/8899 (2026-12-31) — confidence: low (seen as search summaries of
  third-party issues)

### Q2 — coverage with shared processes and worker threads
- With `NODE_V8_COVERAGE`, each process and thread writes its own `coverage-<pid>-<timestamp>-<threadId>.json` at
  exit. One shared process gives one file holding every loaded script, so a merger must cope with many scripts that
  map to the same source inside one file (last part: inference). — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/src/inspector_profiler.cc (2026-12-31),
  https://nodejs.org/docs/latest-v22.x/api/cli.html (2026-12-31) — confidence: high (source at the reference tag)
- Workers get an inspector parent handle and profilers start in `InitializeInspector`, so a worker writes its own
  file. A worker given `NODE_V8_COVERAGE` only in its own `env`, with none on the main thread, writes nothing
  (Node 19.5, closed as not planned). — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/src/node_worker.cc (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/src/node.cc (2026-12-31),
  https://github.com/nodejs/node/issues/46378 (2026-12-31) — confidence: medium (call chain inferred across files)
- Coverage may be lost when a process ends by SIGINT or SIGTERM. — sources:
  https://github.com/nodejs/node/issues/63506 (2026-12-31) — confidence: medium (listed as a known issue)
- The test runner's merge across processes drops never-run blocks, so process isolation can over-report: one
  reproduction shows 100% branch coverage with process isolation and 80% (correct) with `none`. Open, reported on
  Node 24. Grouping files can therefore lower a reported figure with no test lost. — sources:
  https://github.com/nodejs/node/issues/66860 (2026-12-31) — confidence: medium (open issue with reproduction, not
  run here)
- Coverage with `none` through the `run()` API gave an empty report; the command-line flag path worked. Fixed in
  26.3.0 and 24.18.0; no line 22 release is named. — sources: https://github.com/nodejs/node/pull/63079
  (2026-12-31), https://github.com/nodejs/node/issues/60023 (2026-12-31) — confidence: medium (pull request page
  read in part)

### Q3 — worker threads
- In a worker, `process.env` is a copy (case-sensitive on Windows, unlike the main thread), `process.chdir` and
  `process.abort` are unavailable, `process.exit` ends only that thread, signals are not delivered, and the parent
  may redirect the standard streams. `SHARE_ENV` shares the environment instead. — sources:
  https://github.com/nodejs/node/blob/v22.23.4/doc/api/worker_threads.md (2026-12-31) — confidence: high
  (official documentation)
- The test runner offers only `process` and `none`, no thread mode: workers would mean an own harness. The working
  directory stays process-wide, so a test that calls `chdir` cannot run in a worker (inference). — sources:
  https://nodejs.org/docs/latest-v22.x/api/cli.html (2026-12-31) — confidence: medium (the absence of a mode is
  documented, the consequence is inferred)

### Q4 — Defender and process creation
- Behaviour monitoring observes process, file and service activity in real time. No Microsoft page opened gives a
  cost per process start, or a setting that lowers it without exclusions or turning protection off. — sources:
  https://learn.microsoft.com/en-us/defender-endpoint/behavior-monitor (2026-12-31) — confidence: medium (the
  second part is an absence after a short search)
- Defender performance mode (no exclusion) only defers the scan of file opens on a trusted Dev Drive on Windows 11;
  `C:` is not eligible. Microsoft says it does not apply to high CPU use of `MsMpEng.exe`. — sources:
  https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-antivirus-performance-mode
  (2026-12-31) — confidence: high (official page, updated 2026-12-05)
- A Dev Drive needs Windows 11 build 22621.2338 or later, any edition, at least 50 GB free, 8 GB of memory and
  administrator rights, and is a new ReFS volume, not a conversion. — sources:
  https://learn.microsoft.com/en-us/windows/dev-drive/ (2026-12-31) — confidence: high (official page)
- The Defender performance analyzer (`New-MpPerformanceRecording`, `Get-MpPerformanceReport`, administrator) shows
  scan counts and durations by process, path, file and extension. It can tell scan load from the rest, but it is
  not shown to measure behaviour monitoring (inference). — sources:
  https://learn.microsoft.com/en-us/defender-endpoint/tune-performance-defender-antivirus (2026-12-31) —
  confidence: medium (official page; the limit is inferred)
- **Hidden double start in git:** `<Git>\cmd\git.exe` is a wrapper that sets variables and starts the real program.
  Calling `<Git>\mingw64\bin\git.exe` by absolute path is supported and skips the wrapper. — sources:
  https://gitforwindows.org/git-wrapper (2026-12-31) — confidence: high (project documentation)
- **Hidden child of git:** some git commands run `git maintenance run --auto` after their work;
  `maintenance.auto=false` turns that off. That `git commit` is one of them is my knowledge of git, not on the
  page. — sources: https://raw.githubusercontent.com/git/git/master/Documentation/config/maintenance.adoc
  (2026-12-31) — confidence: medium (setting documented, affected commands not listed there)
- The Node compile cache (`NODE_COMPILE_CACHE`, v22.1+) speeds Node's own compile step, starts no fewer
  processes, can make coverage less precise, and by default writes `node-compile-cache` in the temp directory. —
  sources: https://nodejs.org/docs/latest-v22.x/api/module.html (2026-12-31) — confidence: high (official page)

### Q5 — git fixtures: build once, copy
- The index stores mtime, ctime, inode, size, mode and owner of each file. Git for Windows fills inode with zero,
  ctime with the creation time and mtime with the last write time. A copy has a new creation time, so its entries
  are stat-dirty until refreshed (inference). — sources: https://git-scm.com/docs/racy-git (2026-12-31),
  https://raw.githubusercontent.com/git/git/master/compat/mingw.c (2026-12-31) — confidence: medium (fields are
  from source, the effect of a copy is inferred)
- Ways to keep a copy clean without a process per test: copy with `preserveTimestamps: true` and set
  `core.trustctime=false` in the fixture. `git update-index --refresh` also repairs it, at one process. — sources:
  https://raw.githubusercontent.com/git/git/master/Documentation/config/core.adoc (2026-12-31),
  https://git-scm.com/docs/git-update-index (2026-12-31),
  https://github.com/nodejs/node/blob/v22.23.4/doc/api/fs.md (2026-12-31) — confidence: medium (each part
  documented, the combination not tested)
- `GIT_CONFIG_GLOBAL` and `GIT_CONFIG_NOSYSTEM` give a predictable configuration, so such settings can reach all
  fixtures from one file with no `git config` call. — sources: https://git-scm.com/docs/git (2026-12-31) —
  confidence: high (official documentation)
- `git clone --local` hardlinks object files by default (`--no-hardlinks` copies). It is still a git start per
  test. Hard links share file attributes. — sources: https://git-scm.com/docs/git-clone (2026-12-31),
  https://learn.microsoft.com/en-us/windows/win32/fileio/hard-links-and-junctions (2026-12-31) — confidence: high
  (official documentation)
- A template directory only copies files into the new `.git`; it can set hooks and excludes, or be empty to drop
  sample hooks, but it holds no commits (inference). — sources: https://git-scm.com/docs/git-init (2026-12-31) —
  confidence: medium (copy rule documented, last part inferred)
- Linked worktrees use absolute paths by default, so a copied fixture that has them points back at the original;
  `git worktree repair` costs a process. — sources: https://git-scm.com/docs/git-worktree (2026-12-31) —
  confidence: high (official documentation)
- `GIT_AUTHOR_DATE` and `GIT_COMMITTER_DATE` fix commit dates. All copies of one template share dates and hashes,
  which matters to a test that expects two repositories to differ or a commit to be recent (inference). —
  sources: https://git-scm.com/docs/git (2026-12-31) — confidence: medium (variables documented, pitfall inferred)
- Read-only object files: Windows `CopyFile` keeps the read-only attribute and refuses to overwrite a read-only
  file. libuv deletes with "ignore read-only", and clears the attribute in its fallback; Node has removal tests for
  `.git` trees. Deleting needs no extra step; copy into a fresh folder. — sources:
  https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-copyfilew (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/deps/uv/src/win/fs.c (2026-12-31),
  https://github.com/nodejs/node/commit/19c933c79a (2026-12-31) — confidence: medium (sources read, commit seen as
  a search summary)

### Q6 — temp folders on interruption
- `SIGINT` (Ctrl+C) and `SIGBREAK` can be handled. Closing the console raises `SIGHUP`, and Windows ends the
  process soon after: Node says about 10 seconds, the Windows console page gives 5000 ms. `SIGTERM` is not
  supported on Windows. — sources: https://nodejs.org/docs/latest-v22.x/api/process.html (2026-12-31),
  https://learn.microsoft.com/en-us/windows/console/handlerroutine (2026-12-31) — confidence: high (official; the
  two timeouts differ)
- `exit` listeners may only do synchronous work, and the event is documented for `process.exit()` and an empty
  event loop. `taskkill /F` and `process.kill` terminate without running any code of the target. — sources:
  https://nodejs.org/docs/latest-v22.x/api/process.html (2026-12-31),
  https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-terminateprocess
  (2026-12-31) — confidence: high (official documentation)
- The v22.22.3 test runner handles SIGINT and SIGTERM and calls `process.exit()` without waiting, so asynchronous
  `after` hooks cannot be relied on; a synchronous `exit` listener can (inference for the last part). — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/test_runner/harness.js (2026-12-31) —
  confidence: medium (source read, not run)
- Parent death: libuv puts non-detached children in a job that kills them when the parent ends, so a child gets no
  chance to clean up. Detached children, and processes started by non-Node grandchildren, are outside it. —
  sources: https://raw.githubusercontent.com/nodejs/node/v22.22.3/deps/uv/src/win/process.c (2026-12-31),
  https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects (2026-12-31) — confidence: high (source
  and official page)
- Watcher process: it must be detached, costs one start per run, and gets its own console on Windows unless hidden.
  `taskkill /T` ends a process and the children it started, and an outer job of a terminal or CI may kill it too,
  so it is no guarantee (inference for both). — sources:
  https://nodejs.org/docs/latest-v22.x/api/child_process.html (2026-12-31),
  https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill (2026-12-31),
  https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects (2026-12-31) — confidence: medium
  (mechanisms documented, the watcher cases inferred)
- Owner record: a process ID is valid only until the process ends and can then be reused, and
  `process.kill(pid, 0)` only tests that some process has that ID. No page opened shows a built-in Node call that
  reads another process's start time. — sources:
  https://learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/deps/uv/src/win/process.c (2026-12-31) — confidence:
  medium (reuse follows from the validity rule; the start-time point is an absence)
- Liveness without the reuse problem: Windows removes a named pipe when the owning process exits. An owner can
  listen on a random pipe name kept in its folder, and a sweeper connects to it (pattern: inference). A hung owner
  still counts as alive. — sources: https://nodejs.org/docs/latest-v22.x/api/net.html (2026-12-31) — confidence:
  medium (pipe lifetime documented, pattern not tested)
- `os.tmpdir()` on Windows reads `TEMP`, then `TMP`. Pointing both, in children, at one per-run folder puts the
  temp files of tools that honour them inside it, so one removal and one later sweep cover them (inference). —
  sources: https://nodejs.org/docs/latest-v22.x/api/os.html (2026-12-31) — confidence: medium (lookup documented,
  behaviour of other tools not tested)
- Since no handler covers every kill, only a sweep at the next start is a backstop: a folder can outlive an
  interrupted run until then (inference). — sources:
  https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-terminateprocess
  (2026-12-31) — confidence: high (follows from unconditional termination)

### Q7 — safe deletion with junctions and symbolic links
- In Node 20 and 22, `rm` and `rmSync` are the JavaScript `rimraf`, which starts with `lstat`. The C++
  `std::filesystem` removal is a later line. — sources:
  https://raw.githubusercontent.com/nodejs/node/v20.x/lib/fs.js (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/fs.js (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.x/lib/fs.js (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/fs/rimraf.js (2026-12-31) — confidence: high
  (source of each line)
- libuv reports symbolic links, and junctions whose target is a drive-letter path, as links, and unlinks the link
  itself. So `rm` removes them and does not descend. — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/deps/uv/src/win/fs.c (2026-12-31) — confidence: medium
  (inferred from source; no official statement or Node test)
- Junctions to a volume path (`\??\Volume{...}`) and other reparse tags are not treated as links: `lstat` falls
  back to the target. What `rm` then does is not established. — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/deps/uv/src/win/fs.c (2026-12-31) — confidence: medium
  (classification from source, outcome untested)
- Edge to test: on EPERM, `rimraf` runs `chmod` and then `stat`, both of which follow links, and on an EPERM from
  `rmdir` it lists and removes the children. A link that cannot be unlinked might so be entered (inference). —
  sources: https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/fs/rimraf.js (2026-12-31) —
  confidence: low (code reading only, never reproduced)
- Node's `test-fs-rm` at v22.22.3 has no junction case and never asserts that a link's target survives. No
  documented guarantee was found. — sources:
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/test/parallel/test-fs-rm.js (2026-12-31) — confidence:
  high (file read)
- Third-party tests: on Windows with Node 24, standalone Node removes only the junction; Electron builds with
  another C++ library were reported to follow it. — sources:
  https://github.com/ScientFactory/scient-desktop/pull/1525 (2026-12-31),
  https://github.com/openclaw/openclaw/issues/205369 (2026-12-31) — confidence: medium (two projects, not Node
  20 or 22)
- `maxRetries` (default 0, only with `recursive`) retries EBUSY, EMFILE, ENFILE, ENOTEMPTY and EPERM with a delay
  that grows by `retryDelay` (default 100 ms). In the sync path the loop sits around each single unlink and rmdir,
  and sleeps the thread. — sources: https://github.com/nodejs/node/blob/v22.23.4/doc/api/fs.md (2026-12-31),
  https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/fs/rimraf.js (2026-12-31) — confidence: high
  (documentation and source)

### Q8 — 8.3 short names without a `cmd.exe` per path
- The Windows call is `GetShortPathNameW`. Where no short name exists on disk (ReFS, or 8.3 creation off on the
  volume) it succeeds and returns the long path. — sources:
  https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-getshortpathnamew (2026-12-31),
  https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-8dot3name (2026-12-31)
  — confidence: high (official documentation)
- No built-in Node function returns it; a native add-on or wrapper around that call is needed (answer of a libuv
  maintainer from 2014). — sources: https://groups.google.com/g/nodejs/c/HH0jIw0wEyw (2026-12-31),
  https://www.npmjs.com/package/short-filename (2026-12-31) — confidence: low (old thread; the package was seen as
  a search summary only)
- Without a dependency, one `cmd.exe` can serve many paths: `dir /x` lists the short names of a whole directory,
  and one `for` with `%~sI` can cover several paths. Cache the result per run. — sources:
  https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dir (2026-12-31),
  https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for (2026-12-31) — confidence:
  high (official command references)

### Q9 — `claude plugin eval --keep-temp`
- Each run gets a temporary home, working directory and Claude Code configuration. The default removes the sandbox;
  `--keep-temp` keeps every run's sandbox and prints its path. The documented options include none for the
  sandbox's place or a later cleanup. Results go to `<eval dir>/results/<timestamp>/`, or to `--output-dir`, or
  `--json <path>`. — sources: https://code.claude.com/docs/en/plugin-evals (2026-12-31),
  https://code.claude.com/docs/en/plugins/cli-reference (2026-12-31) — confidence: high (official pages; the full
  list is in `--help`, not run here)
- The pages do not say whether a stored login is copied into the sandbox's `config`. They say runs use your
  credentials and inherit the variables that authenticate the provider. On Windows the stored login is
  `.credentials.json` under `%USERPROFILE%\.claude`, or under `CLAUDE_CONFIG_DIR`. — sources:
  https://code.claude.com/docs/en/plugin-evals (2026-12-31),
  https://code.claude.com/docs/en/authentication (2026-12-31) — confidence: medium (the gap is certain for the
  pages read; behaviour unknown)
- Authentication can come from the environment (`ANTHROPIC_API_KEY`, or `CLAUDE_CODE_OAUTH_TOKEN` from
  `claude setup-token`), which needs no login file. Whether the eval still copies a stored file is unknown. —
  sources: https://code.claude.com/docs/en/authentication (2026-12-31) — confidence: medium (variables documented,
  eval behaviour not)
- `CLAUDE_CODE_TMPDIR` moves Claude Code's internal temp files; its entry says nothing about eval sandboxes. —
  sources: https://code.claude.com/docs/en/env-vars (2026-12-31) — confidence: medium (page not read to the end)
- Third parties on Linux and WSL2 describe kept `claude-eval-*` folders under `TMPDIR` with `out/`
  (`out/trace.jsonl`), `sealed/`, `config/` and a session `tmp/`; `sealed/` is read-only, sometimes mode 000, and
  must be made writable before removal. No source covers native Windows. — sources:
  https://raw.githubusercontent.com/melodic-software/claude-code-plugins/main/plugins/evals/skills/plugin-eval/reference/sandboxes.md
  (2026-12-31), https://github.com/melodic-software/claude-code-plugins/issues/15112 (2026-12-31) — confidence:
  medium (one third-party project, other platform)
- The same project found thousands of kept sandboxes piled up from `--keep-temp` runs. Whether an interrupted or
  killed run leaves its sandbox without the flag was never traced. — sources:
  https://github.com/melodic-software/claude-code-plugins/issues/7431 (2026-12-31) — confidence: medium (one
  project's report)

## Confidence
Overall **medium**. Node flags, the two false passes, `fs.rm` code paths, Defender performance mode and the Claude
documentation gaps rest on primary sources. Weaker: behaviour after a copy of `.git`, junction edge cases, the
interruption patterns and everything about eval sandboxes on Windows. It would rise with local experiments: a
grouped run compared by test names and coverage; a junction and volume-mount deletion test on Node 20 and 22; a
kept eval sandbox listed by file name (no content read out); process counts before and after.

## Implications
- Three ways to share processes. (a) Entry files that import groups of test files: one mechanism for Node 20 and
  22, no experimental flag, several groups can still run in parallel. (b) `--experimental-test-isolation=none`:
  not on Node 20, experimental on 22, one stream of tests per runner process, and the false pass on load errors.
  (c) Worker threads: own harness. (a) is the candidate to try first (researcher's reading, not a decision).
- "Same tests and coverage" needs a check that does not trust exit codes: compare the set of test names that ran,
  before and after. It catches `process.exit`, load errors and `.only`. Expect coverage figures to move.
- Calling CLI functions in-process needs them to return instead of calling `process.exit` or setting
  `process.exitCode`, and to restore `env`, `cwd` and streams.
- Files that change `env` or `cwd`, mock built-ins or use root hooks need a fix or their own process.
- Grouping changes wall time: one process per group runs its tests one by one.
- Git: call the real `git.exe`, turn auto maintenance off in fixtures, copy a template with timestamps kept.
- Temp: one helper; synchronous cleanup on `exit` and signals; a sweep at next start as backstop; unlink links
  before recursing, with a test.
- Defender settings offer no substitute for fewer starts. A Dev Drive is a machine change that targets file scans;
  adding exclusions is out by the request.
- Eval: do not assume where the login ends up. Keep sandboxes only when a trace is needed, copy results out, then
  remove; test removal of a kept Windows sandbox.

## Conflicting evidence
- Junctions: a Cloudroom report says standalone Node v26.13.1 `fs.promises.rm` deleted a junction's target files
  (https://github.com/davidondrej/cloudroom/issues/260, 2026-12-31), against the two tests under Q7. It concerns a
  line this change does not target; weighed as unconfirmed, and a reason to test locally.
- Console close timeout: Node about 10 s, Windows 5 s. Plan for the shorter.
- `mingw64\bin\git.exe`: older advice says only `cmd\git.exe` is supported; the current Git for Windows page allows
  the absolute path. The current page was preferred.

## Follow-up questions
- Does `claude plugin eval` on native Windows copy the login, where is the sandbox, and can it be removed with
  `fs.rm` after `--keep-temp`?
- What do `rm` and a sweeper do with a volume-mount junction on Node 20 and 22?
- Does a grouped Node 20 run keep root hooks and test order as expected when imports are dynamic?
- How much of the measured Defender load per start is scanning, by the performance analyzer?
