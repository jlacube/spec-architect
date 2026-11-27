---
id: "C008-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-008"
phase: 00-ideation
status: draft
---
# CHG-008 — Baseline survey: the shipped runtime that a Rust port would replace

Cartographer survey of 2026-11-27, brownfield, scope as P-01 answered Q-scope-01: the `sdd` CLI, the hook guards and the
`sdd-mcp` server; the eval harness stays JavaScript. Commit `ecab884` (HEAD). The working tree holds uncommitted CHG-004
edits: `src/usage/` (3 files, 264 non-empty lines) is untracked and `src/cli/commands.ts`, `src/cli/writing-commands.ts`,
`src/io/paths.ts`, `src/workspace/layout.ts` are modified. Sizes below are of the working tree; HEAD is smaller by the
`src/usage/` lines and the small edits in those four files. The test folders `tests/integration/chg004/` and
`tests/unit/usage/` are untracked too.

Layers: ripwire absent (`ripwire --version` exit 127); Serena for symbol overviews and references (TypeScript);
grep, glob and file reads for the rest. ast-grep was not needed. Characters are not measurable (`wc -c` is denied), so sizes
are non-empty lines (Grep count of pattern `.`), a proxy. Timings of the CLI and hooks are not repeated: see `E-35` of
`.sdd/004-cost-and-token-efficiency/00-ideation/evidence/baseline-survey.md` (guards p95 145 ms on Node 22 and 169 ms on
Node 20, quick lint 256 ms, full lint 971 ms, session-start 327 ms). The Rust toolchain was not probed (`cargo` is not on
the Bash allowlist); Node is v22.13.0. No web research, so the availability and fit of Rust crates is not assessed here.

## 1. Languages and size

All shipped runtime source is TypeScript (`src/`, 132 `.ts` files plus 2 `.json` schema files, 10,952 non-empty lines),
compiled by esbuild to ESM bundles for Node 20 and above. The tests are TypeScript, the build and check scripts are
JavaScript (`.mjs`) and TypeScript. There is no native code and no WebAssembly.

| Module (`src/…`) | Files | Non-empty lines | What it holds |
|---|---|---|---|
| `lint/` (engine, spec helpers, 63 rule files) | 69 | 3,111 | LINT-* rules; rules are 14 to 115 lines each (2,143 lines in `lint/rules/`) |
| `cli/` and `cli.ts` | 10 | 1,708 | command table, option parsing, error rendering, host-version, Copilot installer, hook commands |
| `workspace/` | 14 | 1,179 | init, status and registry, change.md edits, ledger, templates, upgrade, Serena launch and config |
| `hooks/` | 6 | 832 | `guard-path`, `guard-bash`, `input`, `post-write`, `session-start`, `copilot` |
| `mcp/` | 6 TS + 2 JSON | 782 TS + 499 JSON | `server`, `handlers`, `schemas`, `results`, `tools/files`, `tools/shell` |
| `archive/` | 3 | 534 | archive plan, apply, living-spec merge |
| `io/` | 3 | 521 | `paths` (Windows and POSIX path rules, executable lookup), `atomic` (write, fsync, rename retry), `repo-root` |
| `model/` | 5 | 515 | frontmatter, blocks, ID graph, IDs |
| `gate/` | 6 | 444 | gate, hash, stale, revise, commit, critic parse |
| `trace/` | 4 | 379 | trace model, matrix, open items, write |
| `usage/` (untracked) | 3 | 264 | CHG-004 usage recording |
| `tracking/` | 2 | 180 | task and defect updates |
| `version.ts` | 1 | 4 | build-time version |
| **Total** | **134** | **10,952** | 10,453 TypeScript lines |

Beside `src/`: `scripts/` 68 JS and TS files, 8,019 lines (build, check, generate, release, package, measure); `tests/` 425
`*.test.ts` files, 30,305 non-empty lines; `bench/` 11 files; `evals/` (JS harness, stays JS under Q-scope-01).

Shipped artifacts: `plugins/architect/scripts/sdd.mjs`, one committed bundle of 14,603 non-empty lines (about 9,700 from
`src/` without `mcp/`, the rest the `yaml` library); `build/npm/sdd-mcp.mjs`, a second bundle built by the same esbuild run
and not committed (`build/` is ignored).

## 2. Entry points and how the hosts launch them

| Entry | Source | Launched by | Host |
|---|---|---|---|
| `sdd` CLI, 35 commands (34 at HEAD: `usage` is uncommitted) | `src/cli.ts` calls `runCli` in `src/cli/run.ts` | bundle `scripts/sdd.mjs`; npm `bin.sdd`; bare `sdd` on PATH in OpenCode and Copilot agents | all |
| path guard `sdd guard-path` | `src/cli/commands.ts` row, core `decidePath` in `src/hooks/guard-path.ts` | `hooks.json` PreToolUse `Write|Edit|NotebookEdit` | Claude Code |
| shell guard `sdd guard-bash` | row in `commands.ts`, core `decideBash` in `src/hooks/guard-bash.ts` | `hooks.json` PreToolUse `Bash|PowerShell` | Claude Code |
| post-write feedback `sdd hook post-write` | `src/hooks/post-write.ts` | `hooks.json` PostToolUse `Write|Edit` (quick lint) | Claude Code |
| SubagentStop trace `sdd trace --quiet --write --active` | `src/cli/hook-cmds.ts` | `hooks.json` SubagentStop | Claude Code |
| session start `sdd hook session-start` | `src/hooks/session-start.ts` | `hooks.json` SessionStart; Copilot with `--host copilot` | Claude Code, Copilot |
| Copilot hooks `sdd hook guard\|subagent-stop --host copilot` | `src/hooks/copilot.ts`, `src/cli/hook-cmds.ts` | generated `hooks.json` of the Copilot package, command `node "<copy of sdd.mjs>" …` | Copilot |
| `sdd serena-launch` | `src/workspace/serena-launch.ts` | plugin `.mcp.json` entry `serena`: `node sdd.mjs serena-launch … -- start-mcp-server …` | Claude Code |
| `sdd-mcp --profile files\|shell` | `src/mcp/server.ts`; tools `write_file`, `replace_text`, `run_command` | npm `bin.sdd-mcp`; generated MCP config of the OpenCode and Copilot packages (`command: sdd-mcp`); not in the Claude Code plugin | OpenCode, Copilot |
| OpenCode quick-lint plugin | JS text emitted by `scripts/generate/emit/opencode-quicklint.ts`, runs inside OpenCode and spawns `sdd lint --quick` | generated package | OpenCode |

Every Claude Code hook starts a new Node process per call (`node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" <command>`), so
the guard cost of `E-35` includes Node start-up. Hook protocol: hook JSON on stdin, exit 0 allows, exit 2 denies with the
reason on stderr; `hook guard` for Copilot also writes the deny decision as JSON on stdout.

Packaging: the Claude Code plugin ships exactly one file in `scripts/` (the build removes everything else there); the npm
package `architect-sdd` lists `scripts/sdd.mjs` and `scripts/sdd-mcp.mjs`, `engines.node >= 20`, no dependencies; the
Copilot package copies the bytes of `sdd.mjs` into the package (`placement.cli_copy`). Templates and the Serena mode file
are found relative to the running bundle (`templates/`, `serena/` beside `scripts/`), or `CLAUDE_PLUGIN_ROOT`.

## 3. Runtime dependencies

The bundles are the only runtime artifact; `package.json` has no `dependencies`, only `devDependencies` that esbuild inlines.

| Bundle | Bundled packages (version, licence) | Used by |
|---|---|---|
| `sdd.mjs` | `yaml` 2.9.1 (ISC) | `parse` of frontmatter and `change.md`, `parseAllDocuments` in LINT-IF-001; write side is hand-built text, not a YAML emitter |
| `sdd-mcp.mjs` | `@modelcontextprotocol/sdk` 1.32.1, `ajv` 8.20.0, `ajv-formats`, `fast-deep-equal`, `fast-uri`, `json-schema-traverse`, `zod` 4.6.7, `zod-to-json-schema`, `yaml` | stdio JSON-RPC server, schema validation of tool input, quick lint |

The CLI does not import the MCP SDK. The build gates licences (permissive only) and regenerates the notices.

## 4. Node APIs and behaviours a port must replicate

| Area | What the code relies on | Where |
|---|---|---|
| Argument parsing | `node:util` `parseArgs` strict mode, global options `--cwd --json --quiet --help`, `--` pass-through, exit codes by error class | `src/cli/run.ts` |
| File system | sync reads and writes everywhere; atomic write by temp file, `fsync` of file and directory, rename with up to 8 retries on EPERM, EACCES, EBUSY; `statSync` link count (hard-link refusal), `realpathSync.native` | `src/io/atomic.ts`, `src/io/paths.ts`, `src/hooks/guard-path.ts` |
| Path rules | Windows rules evaluated on any OS through `node:path` `win32` and `posix`: drive-letter case, `\\?\` and UNC prefixes, 8.3 names, junctions, trailing dot or space, device names, case folding, `;` or `:` PATH splitting, PATHEXT, `.exe`/`.cmd` shims | `src/io/paths.ts` (331 lines) |
| Child processes | `git` (identity, commit), host probes (`opencode --version`, `code --version`, through `cmd.exe /d /s /c` for `.cmd` shims), Serena (stdio inherit), MCP `run_command` (spawn without shell, `taskkill /T /F` on Windows, process group on POSIX); executables are resolved to an absolute native path before start, never by bare name | `src/gate/commit.ts`, `src/gate/gate.ts`, `src/cli/host-version.ts`, `src/workspace/serena-launch.ts`, `src/mcp/tools/shell.ts` |
| Hashing | SHA-256 over UTF-8 text for phase hashes, graph hashes, Copilot install records | `src/gate/hash.ts`, `src/model/graph.ts`, `src/cli/install-copilot.ts` |
| Process and environment | `process.exitCode`, stdin read to end, `CLAUDE_PLUGIN_ROOT`, `CLAUDE_PLUGIN_DATA`, `APPDATA`, `LOCALAPPDATA`, `XDG_*`, `SDD_DEBUG`; per-user data folder by OS | `src/cli.ts`, `src/io/paths.ts`, `src/workspace/templates.ts` |
| Self location | `import.meta.url` to find templates, mode file and classes file beside the bundle | `templates.ts`, `serena-launch.ts`, `hook-cmds.ts`, `mcp/tools/shell.ts` |
| Text and regex | JS regular expressions in lint rules and guards, Markdown block parsing, frontmatter split, YAML 1.2 parse | `src/lint/`, `src/model/`, `src/hooks/guard-bash.ts` |
| Test seams in production code | `SDD_TEST_FAULT` fault injection in 6 places, `SDD_TEST_TODAY`; the tests drive them through the environment | `io/atomic.ts`, `archive/apply.ts`, `mcp/*`, `cli/commands.ts` |

Windows-specific code is concentrated, not scattered: `io/paths.ts`, the PowerShell dialect of `hooks/guard-bash.ts`, the
`windowsHide`/`taskkill`/`cmd.exe` branches in `host-version.ts`, `mcp/tools/shell.ts`, `gate/commit.ts`,
`serena-launch.ts`.

## 5. Tests

| Folder | Files | Non-empty lines | Notes |
|---|---|---|---|
| `tests/unit/` | 48 | 4,466 | 18 files import `src/` modules directly (io, model, lint, workspace, usage); the rest test scripts and evals code |
| `tests/integration/` | about 305 | about 21,000 | per capability (`cap01` … `cap11`) and per change (`chg004` … `chg007`) folders, `cli/`, `mcp/`, `npm-build/`, `packaging/`, `contracts/` |
| `tests/guards/` | 6 test files + fixture | about 600 | two language-neutral JSON corpora: 456 shell cases and 256 path cases |
| `tests/replay/` | 2 scenario files + adapters | about 1,300 | corpus replay against OpenCode and Copilot hosts; runs only under `npm run replay` |
| `tests/security/`, `tests/smoke.test.ts` | 3 | 100 | no-network and secrets checks |

The runner transpiles each test with esbuild and runs `node --test` over about 900 tests (the figure is the one stated in
`scripts/test.mjs`). Every Node process of a run loads `tests/no-network.mjs` through `NODE_OPTIONS --import`, so a
native binary is outside that network check.

How tests reach the code:

- **Spawned bundle:** `runBundled` in `tests/integration/cli/helpers.ts` runs `node plugins/architect/scripts/sdd.mjs`; 168
  test and helper files reference the bundle or spawn it. These survive a port if only the executable path changes.
- **In-process import of `src/`:** 110 files import `src/` (168 import statements); 39 files call `runInProcess` or
  `runCli` directly. These would not survive: they link to TypeScript functions.
- **Guards are tested in process.** `tests/guards/bash-corpus.test.ts`, `path-corpus.test.ts`, `install.test.ts`,
  `serena.test.ts`, `writing-commands.test.ts`, `tests/integration/mcp/error-results.test.ts`,
  `tests/integration/cap02/permissions.test.ts` and `tests/replay/adapter.ts` call `decidePath` and `decideBash`
  directly. The corpora themselves are JSON and reusable; the driver is not.
- **A spawn driver for hooks already exists:** `tests/replay/adapters/copilot-hooks.ts` runs the generated hook command as a
  process with the hook JSON on stdin.
- **Platform-bound cases:** the path corpus has per-platform expectations, junction, hard-link and 8.3 short-name
  fixtures; short names are made by spawning `cmd.exe` in `tests/guards/fixture.ts`.

## 6. Build and check commands

| Command | What it does | Source |
|---|---|---|
| `npm run build` | esbuild bundles `src/cli.ts` to `plugins/architect/scripts/sdd.mjs` and `src/mcp/server.ts` to `build/npm/sdd-mcp.mjs`, with a createRequire banner, version define, licence gate, notices | `scripts/build.mjs` |
| `npm test` | build, then transpile and run all tests | `scripts/test.mjs` |
| `npm run check` | typecheck (tsc), `claude plugin validate`, build, tests, lint fixtures, encoding scan, plugin structure checks, target checks (OpenCode, Copilot), tarball check, coverage with thresholds over `src/` | `scripts/check.mjs`, `scripts/check/` |
| `npm run package`, `smoke:npm`, `generate`, `replay`, `bench` | zip packages and tarball, install smoke, target generator, replay suite, timing benches | `package.json` scripts |

`scripts/check/*` and the coverage step measure `src/` through source maps of the Node bundles; they would need a Rust
equivalent. The CI workflow runs `npm run check` on windows, macos and ubuntu with Node 20 and 22, but only by hand
(`workflow_dispatch`).

## 7. Host-specific and shared parts

| Part | Claude Code | Copilot | OpenCode | Neutral |
|---|---|---|---|---|
| Workflow engine: lint, gate, trace, archive, model, tracking, workspace | | | | all of it (about 7,300 lines) |
| `hooks/guard-path`, `guard-bash`, `input`, `post-write`, `session-start` | yes | reused by the Copilot hook core | permission rules generated from the guard's allowlist constants | |
| `hooks/copilot.ts`, `cli/hook-cmds.ts` copilot branches, `cli/install-copilot.ts`, VS Code part of `host-version.ts` | | yes | | |
| OpenCode part of `host-version.ts`, `scripts/generate/emit/opencode*.ts` | | | yes | |
| `mcp/` server | | yes (`sdd-mcp-server` mode) | yes (`sdd-mcp-server` mode) | |
| `serena-launch`, `serena-config` | yes (plugin `.mcp.json`) | | | |

Hosts differ in the files they read, not in the engine: the Claude Code plugin is JSON hooks plus `.mcp.json`; the Copilot and
OpenCode packages are generated by `scripts/generate/` from the plugin plus `plugins/architect/targets/*.json`.

## 8. Blast-radius preview

### 8.1 Spike of the hook guard alone

A spike that ports `guard-path` and `guard-bash` touches these source modules:

| Module | Lines | Why |
|---|---|---|
| `hooks/guard-bash.ts` | 397 | shell tokeniser (bash and PowerShell dialects), allowlist, ripwire, git, ast-grep, sdd and Serena rules |
| `hooks/guard-path.ts` | 88 | three readings of a path (lexical, real, physical), hard-link refusal |
| `hooks/input.ts` | 24 | hook JSON parse, agent check |
| `io/paths.ts` | 331 | path normalisation, executable lookup, Windows name rules |
| `io/repo-root.ts` | 68 | repository root and location checks |
| `workspace/find.ts` | 14 | first folder with `.sdd/` |
| `cli/writing-commands.ts` | 47 | data table that the shell guard reads |
| Total | 969 | 9 % of the TypeScript lines |

Consumers a spike must account for (one hop, Serena references):

| Symbol | Direct callers | Layer |
|---|---|---|
| `decideBash` | `src/cli/commands.ts:495`; `src/hooks/copilot.ts:206`; `src/mcp/tools/shell.ts:234`; tests: five files in `tests/guards/`, `tests/integration/cap02/permissions.test.ts`, `tests/integration/mcp/error-results.test.ts`, `tests/replay/adapter.ts` | serena |
| `decidePath` | `src/cli/commands.ts:487`; `src/hooks/copilot.ts:197`; `src/mcp/tools/files.ts:94`; tests: `tests/guards/fixture.ts`, `path-corpus.test.ts`, `tests/integration/mcp/error-results.test.ts`, `tests/replay/adapter.ts` | serena |
| `WRITING_COMMANDS`, `GIT_READ`, `RIPWIRE_*`, `VERSION_PROBES`, `AST_GREP_RUN`, `PIPE_ONLY_FORMS` | `scripts/generate/emit/opencode-permissions.ts:24` builds the OpenCode permission rules from these constants | grep |

What this means for a guard-only spike:

- The guard cores are not private to the hook: the MCP server calls both (`run_command`, `write_file`) and the Copilot hook
  wraps them. A Rust guard without a Rust MCP server leaves two copies of the rules, or an MCP server that spawns the guard.
- Guard rule data feeds the OpenCode permission generator; moving the data to Rust needs an export (for example JSON) or the
  TypeScript data stays as the source of truth.
- Wiring is two lines in `hooks.json` (`node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" guard-path`, and `guard-bash`); a spike
  can be wired by hand or measured without touching the plugin.
- Acceptance data exists: 456 shell and 256 path corpus cases, but they are driven through an in-process harness
  (`tests/guards/fixture.ts:248`); a spawn driver is new work (a precedent is `tests/replay/adapters/copilot-hooks.ts:186`).
- Timing comparison: `bench/guards.mjs` spawns `node sdd.mjs <command>` 50 times, so the TypeScript figure includes Node
  start-up; the Rust figure would use the same input list and a different executable.
- The fidelity risk is in `io/paths.ts`, not in the allowlist: Windows semantics are emulated with `node:path` `win32` on
  any OS, and the corpus has Windows-only fixtures (junctions, hard links, 8.3 names).

### 8.2 Full port of the shipped runtime

| Area | Rewrite | Re-verify |
|---|---|---|
| `src/` (132 TypeScript files, 10.4k lines) | all, including 63 lint rules and the Markdown, ID and frontmatter model | byte-identical output of `sdd status`, `lint`, `trace`, `gate`, `archive` against the TypeScript build |
| `yaml` library behaviour | replace by a Rust YAML parser | YAML 1.2 edge cases in frontmatter, `change.md`, contracts under `50-interfaces/` |
| MCP SDK and Ajv | replace by a Rust MCP stdio server and a JSON Schema validator | protocol tests (`tests/integration/mcp/`, 6 files), served schemas, `-32700`/`-32600` handling |
| Hooks and `hooks.json`, `.mcp.json`, npm `bin`, Copilot `cli_copy`, generated OpenCode and Copilot configs | change `node …sdd.mjs` to a native executable per OS and architecture | `scripts/check/` structure and target checks; the rule that `scripts/` holds one file; install smoke on each OS |
| Tests | the 110 files that import `src/` and the 39 that call `runCli` need a rewrite or a spawn adapter; about 168 spawn files only need a new path | about 900 tests, the coverage threshold (source maps), the no-network preload |
| Build and check | `scripts/build.mjs`, `test.mjs`, `check.mjs`, coverage, licence and notices for Rust crates | `npm run check` on three OS |
| Not portable | `scripts/generate/` and `evals/chg007/plan-checks.ts` import `src/` modules (guard constants, `PROFILE_TOOLS`, `splitFrontmatter`, `demo-table`, `spec`, `blocks`, `ids`); the emitted OpenCode quick-lint plugin is JavaScript inside OpenCode | keep TypeScript copies, or export the data from Rust |

## 9. Touched hotspots

Churn is the number of commits that touched the file over 1,111 commits.

| File | Churn | Lines | Layer |
|---|---|---|---|
| `src/cli/commands.ts` | 27 | 586 | git |
| `src/hooks/guard-bash.ts` | 12 | 397 | git |
| `src/io/paths.ts` | 8 | 331 | git |
| `src/hooks/guard-path.ts` | 4 | 88 | git |
| `src/hooks/copilot.ts` | 2 | 246 | git |

## 10. Open points for the options analysis

These are facts the survey could not settle; none changes scope.

- Rust crate availability and maturity for YAML, MCP stdio and JSON Schema: not researched (no web research in this step).
- Target operating systems and architectures of the native binaries: the dormant CI lists windows, macos and ubuntu; the
  architectures are not stated in the repository files read.
- Whether a Rust guard must also serve the MCP server in the first spike: decides whether 969 lines or about 1,800 lines
  (adding `mcp/` 782) are in the spike.

## Evidence

- **E-1** `src/cli.ts:5` › `runCli` — the CLI entry calls `runCli` with the process cwd, environment, stdout, stderr and a stdin reader; the whole CLI is in-process functions behind that call.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-2** `src/cli/run.ts:116` › `execute` — option parsing uses `node:util` `parseArgs` (line 119) in strict mode with global options and a `--` pass-through; the 35 commands are rows in `src/cli/commands.ts:566-601` and `src/cli/hook-cmds.ts:118`.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-3** `plugins/architect/hooks/hooks.json:7` › `-` — every Claude Code hook runs `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" <command>`: guard-path (line 7), guard-bash (line 11), hook post-write (line 17), trace --active (line 23), hook session-start (line 28).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-4** `plugins/architect/.mcp.json:12` › `-` — the plugin's own MCP entry is Serena through `node sdd.mjs serena-launch` (lines 12-31); the other two entries are remote HTTP servers; the plugin has no `sdd-mcp` entry.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-5** `scripts/build.mjs:21` › `ENTRIES` — one esbuild run builds two bundles, `src/cli.ts` to `plugins/architect/scripts/sdd.mjs` and `src/mcp/server.ts` to `build/npm/sdd-mcp.mjs`; platform node, format esm, target node20 (lines 31-51); the scripts folder is emptied of everything but `sdd.mjs` (lines 27-29).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-6** `scripts/npm-manifest.mjs:16` › `npmManifest` — the npm package `architect-sdd` exposes `bin` `sdd` and `sdd-mcp` as `.mjs` files, no dependencies, `engines.node >= 20`.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-7** `package.json:11` › `-` — the scripts are build, typecheck, test, check, replay, bench, eval, package, smoke:npm, generate (lines 11-23); `devDependencies` (lines 24-32) hold the MCP SDK, ajv, yaml, esbuild, typescript and `@opencode-ai/sdk`; there is no `dependencies` block.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-8** `plugins/architect/THIRD_PARTY_NOTICES.md:10` › `-` — the CLI bundle contains one package, `yaml` 2.9.1 (ISC); the npm notices written by the build list the SDK, ajv, ajv-formats, fast-deep-equal, fast-uri, json-schema-traverse, zod, zod-to-json-schema and yaml for the union of both bundles (`build/npm/THIRD_PARTY_NOTICES.md:10`, generated output).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-9** `src/model/frontmatter.ts:2` › `-` — `yaml` is used only to parse: `parse` here, `parse` at `src/workspace/change-md.ts:4`, `parseAllDocuments` at `src/lint/rules/if-001.ts:3`; the writer in `change-md.ts` builds YAML lines by hand (lines 76-103).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-10** `src/mcp/server.ts:14` › `-` — the MCP server uses the SDK low-level `Server` and `StdioServerTransport` (lines 14-25) plus a `LineTransport` wrapper (line 108) that answers malformed JSON-RPC itself; `src/mcp/schemas.ts:5` imports Ajv; the tool list is `write_file`, `replace_text` (files) and `run_command` (shell) at `src/mcp/schemas.ts:12`.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-11** `src/hooks/guard-bash.ts:400` › `decideBash()` — direct callers are `src/cli/commands.ts:495`, `src/hooks/copilot.ts:206`, `src/mcp/tools/shell.ts:234`, and in tests five files under `tests/guards/`, `tests/integration/cap02/permissions.test.ts`, `tests/integration/mcp/error-results.test.ts`, `tests/replay/adapter.ts`.
  - layer: serena · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw output and were converted to 1-based here

- **E-12** `src/hooks/guard-path.ts:56` › `decidePath()` — direct callers are `src/cli/commands.ts:487`, `src/hooks/copilot.ts:197`, `src/mcp/tools/files.ts:94`, and in tests `tests/guards/fixture.ts:248`, `tests/guards/path-corpus.test.ts`, `tests/integration/mcp/error-results.test.ts`, `tests/replay/adapter.ts`.
  - layer: serena · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw output and were converted to 1-based here

- **E-13** `src/hooks/guard-path.ts:12` › `-` — the path guard imports `statSync` and checks the hard-link count (`hardLinkCount`, line 37), and resolves each target three ways (lexical, real through the file system, physical); the guard depends only on `io/paths.ts`, `workspace/find.ts` and `hooks/input.ts`.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-14** `src/hooks/guard-bash.ts:21` › `-` — the shell guard imports `workspace/find.ts`, `cli/writing-commands.ts`, `io/paths.ts`, `io/repo-root.ts` and `hooks/input.ts` (lines 21-25) and has a PowerShell dialect in the tokeniser (`tokenise`, line 49).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-15** `src/io/paths.ts:11` › `-` — Windows and POSIX rules are both implemented on any OS through `node:path` `win32` and `posix` (line 11); `normalisePath` (line 69) strips `\\?\` prefixes and resolves with `win32.resolve`; `ambiguousWindowsPath` (line 153) denies drive-relative, device and trailing-dot names; `windowsShell` (line 321) and `nativeExecutable` (line 313) implement executable lookup with PATHEXT.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-16** `src/io/atomic.ts:66` › `-` — atomic writes use a temp file opened with `wx`, `fsyncSync` of file and directory (lines 80-103), and `renameSync` retried up to 8 times on EPERM, EACCES, EBUSY; `SDD_TEST_FAULT` fault injection is read at line 34 and line 45.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-17** `src/mcp/tools/shell.ts:148` › `-` — the MCP `run_command` tool spawns without a shell (line 188), kills a Windows process tree with `taskkill /T /F` (line 148) and uses a detached process group on POSIX.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-18** `src/cli/host-version.ts:74` › `-` — host probes spawn `opencode` or `code` with `windowsHide` and a 30 s timeout, through `cmd.exe /d /s /c` with verbatim arguments for `.cmd` shims (line 78); other child processes are `git` at `src/gate/commit.ts:18` and `src/gate/gate.ts:122`, and Serena at `src/workspace/serena-launch.ts:39`.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-19** `src/workspace/templates.ts:47` › `-` — templates are found beside the running bundle through `import.meta.url`, or in `CLAUDE_PLUGIN_ROOT` (line 49); the same pattern locates the Serena mode file (`src/workspace/serena-launch.ts:49`), the tool-classes file (`src/cli/hook-cmds.ts:20`) and the CLI file for the MCP shell tool (`src/mcp/tools/shell.ts:41`).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-20** `tests/integration/cli/helpers.ts:24` › `runBundled` — tests spawn `node plugins/architect/scripts/sdd.mjs` through `runBundled` (line 24) and also run the CLI in process through `runInProcess` (line 31), which imports `runCli` from `src/cli/run.ts` (line 7).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-21** `tests/guards/fixture.ts:248` › `decide` — the guard corpus driver calls `decidePath` in process (imports at lines 24-25); the corpora are `tests/guards/path-corpus.json` (256 cases) and `tests/guards/bash-corpus.json` (456 cases); short names are created by spawning `cmd.exe` (line 157).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-22** `tests/replay/adapters/copilot-hooks.ts:186` › `-` — the Copilot hook replay adapter spawns the generated hook command with the hook JSON on stdin and a timeout; the stub adapter at `tests/replay/adapter.ts:190` decides in process.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-23** `scripts/test.mjs:282` › `-` — the runner transpiles tests with esbuild (lines 49-66), runs `node --test` (line 282), loads `tests/no-network.mjs` as a `NODE_OPTIONS --import` preload for every Node process (lines 213-214), and runs the timing test alone afterwards (line 223); coverage mode rebuilds both bundles with source maps (line 157).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-24** `scripts/check.mjs:25` › `STEPS` — the check steps are typecheck, validate (`claude plugin validate`), build, tests, fixtures, encoding, structure, targets, tarball and coverage (lines 25-74).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-25** `scripts/generate/emit/opencode-permissions.ts:24` › `-` — the OpenCode permission generator imports `WRITING_COMMANDS` and the guard's allowlist constants from `src/`; `scripts/generate/emit/copilot.ts:25` imports `PROFILE_TOOLS` from `src/mcp/schemas.ts`; `scripts/generate/reader.ts:11` and `scripts/release/evidence.ts:6` import model modules; `evals/chg007/plan-checks.ts:5` imports six `src/` modules.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-26** `scripts/generate/emit/copilot.ts:125` › `cliCommand` — the generated Copilot hooks run `node "<CLI copy>" <args>`; the generated OpenCode quick-lint plugin is JavaScript that spawns `sdd lint --quick` (`scripts/generate/emit/opencode-quicklint.ts:47`).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-27** `.github/workflows/check.yml:17` › `-` — the cross-platform check matrix is windows, macos, ubuntu with Node 20 and 22, started only by `workflow_dispatch` (line 7 of the trigger block).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-28** `bench/guards.mjs:24` › `run` — the guard timing bench spawns `node <sdd.mjs> <command>` with the hook JSON as input, 50 samples, p95 against 300 ms; the measured figures are in `E-35` of the CHG-004 survey.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-29** `src/cli/hook-cmds.ts:68` › `hookGuard` — the Copilot guard hook fails closed: every deny and fault is exit 2 with the deny JSON on stdout (`guardDeny`, line 57; `hookGuardFault`, line 88); the Claude Code guards print the reason on stderr and exit 2 (`src/cli/commands.ts:487-500`).
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-30** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — the table of writing subcommands is pure data with no imports, shared by the CLI rows and the shell guard, and tied to the interface table by `tests/guards/writing-commands.test.ts`.
  - layer: grep · confidence: high
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-31** `src/cli/commands.ts:566` › `ROWS` — the command table holds 35 rows with usage, summary, options, whether a workspace is required and the handler; the two guard rows are at lines 587-588 and `hook post-write` at line 590.
  - layer: serena · confidence: medium
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127; the row count is from a grep of the `name:` fields in `src/cli/`, with the Copilot hook rows from `hook-cmds.ts`

- **E-32** `src/hooks/session-start.ts:22` › `sessionBrief` — session start reads the workspace registry (`rebuildRegistry`) and prints at most 10 lines; it needs `workspace/status.ts` (211 lines) and, through it, the model and ledger code, so it is not a small leaf like the guards.
  - layer: serena · confidence: medium
  - commit: ecab884 · pattern: none
  - disclosures: ripwire failed: exit 127; the dependency depth is read from the imports, not computed
