---
id: "C008-SPEC-EVIDENCE"
artifact: spec/evidence
change: "CHG-008"
phase: 10-spec
status: draft
---
# CHG-008 — Spec evidence: the hook guard contract, the corpora, the environment and the timing method

Cartographer survey of 2026-11-27 for step 2 of the spec (capabilities and stories), brownfield. Commit
`5cde1b1e0bdff7e6ca6eeb3a473c8d3a5d64e297` (HEAD). It does not repeat the ideation survey
(`.sdd/008-rust-switch-assessment/00-ideation/evidence/baseline-survey.md`, entries `E-1` to `E-32` there); it cites them
as "ideation survey `E-nn`" and adds what the requirements and interfaces of the Rust guard need.

**Layers.** ripwire is absent (`ripwire --version` exit 127). Serena answered for four definitions (`find_symbol`, TypeScript;
its lines are 0-based, converted here to 1-based). The remaining claims are read from the files (grep and file reads, each
checked by reading): the questions ask for whole function bodies and JSON shapes, not for references. ast-grep was not needed.
Characters are not measurable (`wc -c` is denied); counts are Grep counts of the stated pattern.

**Working-tree drift (flag).** The working tree holds uncommitted CHG-004 edits. Those that matter here:

- `tests/guards/bash-corpus.json` gains three cases (`BG-454` to `BG-456`, the `sdd usage` command): the shell corpus has
  **453 cases at HEAD and 456 in the working tree**; the ideation survey's 456 is the working-tree figure. The path corpus
  has 256 cases in both (checked with `git grep -c` at HEAD and with Grep on the working tree).
- `src/cli/writing-commands.ts` gains the `usage` row (line 49); this changes the bash guard's decision for `sdd usage …`.
- `src/cli/commands.ts` shifts by 2 lines before line 550 and by 12 after it; `src/io/paths.ts` shifts by 1 line (an import at
  line 12) and gains `transcriptFolder` after line 347. Line numbers below are working-tree lines.
- `src/hooks/` and `src/workspace/find.ts`, `src/io/repo-root.ts` are unchanged (not in `git status`).

**Correction to the brief.** `sdd guard-path` and `sdd guard-bash` take no options of their own (see `E-3`); `--mode`,
`--host`, `--agents` and `--classes` belong to a third command, `sdd hook guard --host copilot` (`E-13`), which shares the two
guard cores. Which of these entry points the Rust binary must replace is asked in the questions block of the return message.

## 1. The guard I/O contract (Claude Code form)

| Item | `sdd guard-path` | `sdd guard-bash` |
|---|---|---|
| Hook event and matcher | PreToolUse, `Write\|Edit\|NotebookEdit` (`E-30`) | PreToolUse, `Bash\|PowerShell` (`E-30`) |
| Standard input | hook JSON, read whole (`E-4`) | same |
| Options | none own; global `--cwd`, `--json`, `--quiet`, `--help` parse but the guard ignores them (`E-3`) | same |
| Standard output | nothing, on allow and on deny (`E-1`) | nothing (`E-2`) |
| Standard error | on deny, the one-line message and a newline; empty on allow (`E-1`, `E-17`) | same (`E-2`, `E-9`) |
| Exit code | 0 allow, 2 deny; 3 on an unexpected exception; 2 on an option error (`E-5`) | same |
| Rule codes | `GUARD-PATH-001` (`E-7`) | `GUARD-BASH-001` allowlist, `GUARD-BASH-002` compound or unsafe (`E-9`) |

- **E-1** `src/cli/commands.ts:487` › `guardPath` — reads the hook input with `parseHookInput(ctx.stdin())`, calls `decidePath`, returns 0 on allow without writing anything; on deny writes `d.message` plus `\n` to standard error through `ctx.out.errorLine` and returns 2; it writes nothing to standard output.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); working-tree line (HEAD is 2 lower, the `usage` import)

- **E-2** `src/cli/commands.ts:495` › `guardBash` — same shape as the path guard: `decideBash(parseHookInput(ctx.stdin()))`, exit 0 on allow, message to standard error and exit 2 on deny; standard output stays empty.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); working-tree line

- **E-3** `src/cli/commands.ts:587` › `ROWS` — the rows `guard-path` and `guard-bash` (lines 587 and 588) declare `options: {}`, `positionals: []`, `workspace: false`; `src/cli/run.ts:25` adds the global options `cwd`, `json`, `quiet`, `help` to every command and `parseArgs` runs `strict: true` (`src/cli/run.ts:119`), so any other option is a usage error (`ERR-CLI-003`, exit 2, `E-5`). The guards never read `ctx.cwd`; the working folder comes from the hook JSON.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); working-tree line

- **E-4** `src/cli.ts:5` › `-` — the process entry passes `process.argv.slice(2)`, `process.cwd()`, `process.env`, and a `stdin` reader `readFileSync(0, "utf8")` that returns the empty string when standard input cannot be read (lines 10-16); the exit code is set through `process.exitCode`, so the process ends when the event loop drains (no `process.exit`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-5** `src/cli/run.ts:101` › `runCli` — a non-`CliError` exception from a command without `onFault` becomes `ERR-CLI-016` ("Internal error", exit 3) on standard error; `src/cli/errors.ts:45` gives exit 3 to codes whose condition says "(exit 3)" and exit 2 to the others. The two guard rows have no `onFault`, so a fault of `guard-path` or `guard-bash` exits 3 with an `Internal error:` line, whereas `hook guard` turns every fault into a deny with exit 2 (`E-14`). An empty or invalid standard input is not a fault: it is a deny (`E-6`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-6** `src/hooks/input.ts:15` › `parseHookInput` — standard input is parsed as JSON and accepted only when it is a non-array object; anything else (empty text, `not json`, `[1]`, `null`) gives `null`, which both cores deny (`src/hooks/guard-path.ts:59`, `src/hooks/guard-bash.ts:401`). The typed fields are `hook_event_name`, `tool_name`, `tool_input`, `cwd`, `agent_type`, `session_id`, `transcript_path` (line 4); other keys (for example `permission_mode`, `tool_use_id`) are ignored.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-7** `src/hooks/guard-path.ts:56` › `decidePath` — decision order: input null → deny; caller not an Architect agent (`agent_type` string starting `architect:sdd-`, `src/hooks/input.ts:25`) → allow at once; `tool_name` not in `Write`, `Edit`, `MultiEdit`, `NotebookEdit` (line 18) → allow; no `cwd` → deny; path taken from `tool_input.file_path`, else `tool_input.notebook_path`; empty path, NUL in path, ambiguous Windows name → deny; lexical, real and physical readings must lie below `.sdd/` or the agent's memory folder `.claude/agent-memory/<agent_type with ":" replaced by "-">`; more than one hard link → deny. The deny text is `GUARD-PATH-001: <tool> on <target> denied — <reason>. Allowed: files under <abs>/.sdd/ and <abs>/.claude/agent-memory/<agent>/ (Architect agents write only inside .sdd/ and their own memory folder).` (line 48). The option `memoryFolder` (default on) drops the memory folder (line 27).
  - layer: serena · confidence: high
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); serena reported `decidePath` at 0-based lines 55-95, converted to 56-96

- **E-8** `src/hooks/guard-bash.ts:400` › `decideBash` — decision order: input null → deny `GUARD-BASH-001`; caller not an Architect agent → allow; `tool_name` other than `Bash` or `PowerShell` → allow; empty or non-string `command` → deny `GUARD-BASH-001`; no `cwd` → deny `GUARD-BASH-001`; tokeniser error → deny `GUARD-BASH-002`; first segment must be the sdd entry, a version probe, and (Bash only) ripwire, ast-grep run or a git read verb; later pipe segments must be pipe-only entries; an sdd entry is further checked by `deniedCommand`, `serenaViolation`, `cwdViolation`. The option `expands` (default true) is used by the MCP server only.
  - layer: serena · confidence: high
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); serena reported `decideBash` at 0-based lines 399-425, converted to 400-426

- **E-9** `src/hooks/guard-bash.ts:395` › `deny` — the message is `<rule>: <tool> on "<command, cut to 200 characters plus …>" denied — <reason>. Allowed: <ALLOWED>.` with `ALLOWED` the fixed text at line 32; `RULE_ALLOWLIST` is `GUARD-BASH-001` and `RULE_COMPOUND` is `GUARD-BASH-002` (lines 27-28); the rule is `GUARD-BASH-002` when the tokeniser fails or when a later pipe segment is not pipe-only, else `GUARD-BASH-001`. `tests/integration/cli/guard-message.test.ts:36` pins the `Allowed:` text byte for byte through the bundled CLI, and its line 25 pins the message shape.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-10** `src/hooks/guard-bash.ts:49` › `tokenise` — the tokeniser is quote-aware and dialect-aware (`bash`, `powershell`): command substitution (`$(`, backtick) outside single quotes, `;`, `&`, `||`, `>`, `<`, parentheses and line breaks are errors; in PowerShell also braces, `@(` and `|`; `|` splits segments in Bash; single quotes inside single quotes use `''` in PowerShell; backslash escapes only in Bash.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-11** `src/hooks/guard-bash.ts:292` › `VERSION_PROBES` — the allowlist constants live in this one file: `VERSION_PROBES` (line 292, seven exact word lists), `RIPWIRE_VALUE_VERBS`, `RIPWIRE_FLAG_VERBS`, `RIPWIRE_MAP_BOUND` and the private `RIPWIRE_BOUNDS` (lines 297-305), `AST_GREP_RUN` (line 337), `GIT_READ` and `GIT_OUTPUT_OPTIONS` (lines 360-368), `PIPE_ONLY_FORMS` (line 379), `ALLOWED` (line 32); `isCommand` in `src/io/paths.ts:170` also accepts `<name>.exe` in any letter case. The OpenCode generator reads the exported ones (ideation survey `E-25`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-12** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — pure data (23 rows at HEAD, 24 in the working tree with `usage` at line 49) of `name`, `when` (`always`, `with-write`, `unless-dry-run`) and `guard` (`cwd`, `serena`, `deny`); the bash guard reads it for the `--cwd` rule and the `install` deny (`src/hooks/guard-bash.ts:175`); a Rust port must carry the same table (ideation survey `E-30`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); the `usage` row is an uncommitted CHG-004 edit

### The Copilot form (`sdd hook guard`), a third entry point

- **E-13** `src/cli/hook-cmds.ts:68` › `hookGuard` — `sdd hook guard --host copilot --mode sdd-mcp-server|copilot-hooks --agents <a>[,<a>…] [--classes <file>]` (row at line 121, options `host`, `mode`, `agents`, `classes`, all strings); allow is exit 0 with nothing on either stream; a deny writes the deny JSON on standard output (`guardDeny`, line 57), the message on standard error, and exits 2; `--host` other than `copilot` is a deny `GUARD-HOOK-001`. The default classes file is `hooks/tool-classes.json` beside the CLI copy (`defaultClassesFile`, line 20).
  - layer: serena · confidence: high
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); serena reported `hookGuard` at 0-based lines 67-81, converted to 68-82

- **E-14** `src/cli/hook-cmds.ts:88` › `hookGuardFault` — the row sets `onFault` (line 129), and `src/cli/run.ts:90-98` calls it for any exception, option errors included: a `GUARD-HOOK-001: tool call denied — <fault>.` deny with exit 2 and the deny JSON on standard output. This is the fail-closed behaviour the Claude Code forms do not have (`E-5`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-15** `src/hooks/copilot.ts:231` › `decideCopilot` — decision order: `--mode` missing or unknown, `--agents` empty, input empty or not an object → `GUARD-HOOK-001`; no `agent_type` key → allow, nothing read; Architect agent (`agent_type` with one `architect:` prefix removed is in `--agents`) with `--mode sdd-mcp-server` → allow, with `--mode copilot-hooks` → `decideArchitect`; any other agent → `decideSubagent` (allow when no `.sdd/` is found from `cwd`; else by tool class: read-only allow, write or terminal `GUARD-HOOK-002`, unclassed `GUARD-HOOK-001`); every exception → `GUARD-HOOK-001`. It never throws.
  - layer: serena · confidence: high
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); serena reported `decideCopilot` at 0-based lines 230-254, converted to 231-255

- **E-16** `src/hooks/copilot.ts:174` › `decideArchitect` — the Copilot input is mapped to the Claude Code core input: tool class from the classes file, path or command taken at JSON pointers (`stringsAt`, line 113), then `decidePath` with `memoryFolder: false` and a synthetic `Write`, or `decideBash` once per dialect (`strictest` means both `bash` and `powershell`); the deny decision is `{hookSpecificOutput:{hookEventName,permissionDecision,permissionDecisionReason},permissionDecision,permissionDecisionReason}` (`denyDecision`, line 261). The classes file has `write`, `terminal`, `read_only` (`readToolClasses`, line 79); its source is `hook_tool_classes` in `plugins/architect/targets/copilot.json:275`.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-17** `src/hooks/guard-path.ts:48` › `deny` — the deny message of the path guard; also used by `hook guard` for `always_deny` tools; `tests/guards/path-corpus.test.ts:81` pins the memory-off message by regular expression and line 84 the default message ending `and their own memory folder).`.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

## 2. The corpora

- **E-18** `tests/guards/path-corpus.json:1` › `-` — file shape: `description`, `placeholders` (12 keys, line 3), `fixture` (line 17: `files`, `dirs`, `junctions`, `hardlinks`, `fileSymlinks`) and `cases` (line 46). Counts (Grep on the working tree, equal at HEAD): 256 cases with ids `PG-nnn`; 143 with `"expect": "deny"`; 18 with a per-platform expectation `{win32, posix}`; 35 with a `platforms` list; 1 with `requires` (`file-symlink`, case `PG-163`); 4 with a raw `stdin` (`PG-245` to `PG-248`: empty text, `not json`, `[]`, `null`); none with `env`. A path case has no `rule` field: only allow or deny is expected, never a `GUARD-PATH-001` text.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); counts are Grep counts of the field names

- **E-19** `tests/guards/bash-corpus.json:3` › `-` — file shape: `description` and `cases` only (no fixture block; the test builds the repository, `E-23`). Working-tree counts: 456 cases `BG-001` to `BG-456` (453 at HEAD); 261 with `"expect": "deny"`, every denial carrying `rule`: 196 `GUARD-BASH-001` and 65 `GUARD-BASH-002` (at HEAD 260, 195 and 65: `BG-455` is the added denial); 12 with an `env` object (for example `BG-374`, line 3297, `CLAUDE_PLUGIN_DATA` set to `{repo}/../plugin-data`); 3 with a raw `stdin` (`BG-271` to `BG-273`, line 2324); 1 with `"cwd": null` (`BG-277`, line 2387); `command` may be a non-string (`BG-271`, `BG-276` has `7`); no `dialect`, `requires` or `platforms` in use.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); counts are Grep counts; the HEAD figures come from `git grep -c` (453) and the diff of the three added cases

- **E-20** `tests/guards/fixture.ts:36` › `PATH_FIELDS` — the case fields, shared by both corpora: `id`, `category`, `tool` (null: no `tool_name`), `agent` (null: no `agent_type`), `cwd` (absent: `{repo}`; null: no `cwd` key; `""`: empty), `env` (object of strings, `null` unsets the variable), `requires` (host capability; only `file-symlink` exists, line 33), `dialect`, `stdin` (raw hook input, used unchanged), `expect`, `note`; path cases add `path`, `field` (default `file_path`), `platforms`; shell cases add `command`, `rule` (line 40). `expect` is `"allow"` or `"deny"`, and for path cases also `{win32, posix}` (resolved by `expected`, line 238, from the running platform). 17 path categories and 13 shell categories are fixed at lines 42-49; `tests/guards/corpus-format.test.ts:15` checks unique ids, known categories and known fields, and a lower bound of 256 and 277 cases.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-21** `tests/guards/fixture.ts:227` › `hookInput` — a path case becomes the hook JSON `{session_id, hook_event_name:"PreToolUse", permission_mode:"acceptEdits", cwd, agent_type, tool_name, tool_input:{<field>: <path>, content:"x"}}`, each of `cwd`, `agent_type`, `tool_name` left out when the case says null, `tool_input` left out only when `path` is `null`; placeholders (`{repo}`, `{outside}`, `{short:rel}`, …) are resolved against the built fixture (`resolve`, line 218). `applies` (line 242) drops a case whose `platforms` omits the running platform or whose `requires` the fixture lacks.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-22** `tests/guards/fixture.ts:170` › `buildFixture` — builds the layout in a fresh `mkdtemp` folder under the OS temp directory: `<base>/repository-root` with `.sdd/`, a `.git` folder (line 188, so the repository root is the fixture root), the declared files, directories, junctions (symbolic links of type `dir` off Windows), hard links, file symbolic links (skipped when the host cannot create them), a link `<base>/repolink` to the root, and `<base>/repo2` whose `.sdd` is a link to its `src`; on Windows 8.3 short names come from a `cmd.exe` child (`shortPath`, line 157). Cleanup removes the base. A process-level driver can reuse this function unchanged: it is plain Node code and does not call the guard.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-23** `tests/guards/bash-corpus.test.ts:33` › `bashHookInput` — a shell case becomes `{session_id:"s", hook_event_name:"PreToolUse", tool_name, cwd, agent_type, tool_input:{command, description:"corpus"}}`; `{sdd}` resolves to `plugins/architect/scripts/sdd.mjs` and `{repo}` to the fixture (`bashResolver`, line 28); the test fixture (lines 46-55) holds `.sdd/`, `.git/`, a link `{repo}/link-out` to an outside folder and a link `{repo}-link` to the root. The rule of a denial is read as the text before the first `:` of the message (line 68), and a case passes only when both the decision and the rule match (line 69).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-24** `tests/guards/fixture.ts:120` › `withEnv` — the in-process tests apply a case's `env` by mutating `process.env` around the call and restoring it (`null` deletes the variable); `tests/guards/path-corpus.test.ts:33` and `tests/guards/bash-corpus.test.ts:65` call `decidePath` and `decideBash` directly on the parsed input. A process-level driver must pass the same stub in the child's environment instead, with `null` meaning absent.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-25** `tests/guards/path-corpus.test.ts:21` › `-` — the path corpus test requires every applicable case to match its expectation, no false allow (`deny/allow` count 0, line 38) and at least 200 cases run on Windows (line 39); a second test (line 49) re-decides every `memory` category case with `memoryFolder: false` and expects deny (at least 20 cases). The Claude Code form (`sdd guard-path`) is therefore decided with the memory folder on and the corpus value as expectation; only the Copilot and MCP forms use the memory-off and replay rules (`tests/replay/expect.ts:1`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-26** `tests/replay/adapters/copilot-hooks.ts:186` › `-` — the spawn driver precedent: `spawnSync(process.execPath, [hook.script, ...hook.args], { cwd: fixture.repo, env: sandbox.env(stub), input: stdin, encoding: "utf8", timeout: HOOK_TIMEOUT_MS, windowsHide: true })` once per case, with `HOOK_TIMEOUT_MS = 60_000` (line 36); `readHookDecision` (line 102) reads exit 0 with empty standard output as allow, exit 2 with the deny JSON (both `permissionDecision` forms) as deny, and anything else, a spawn error included, as `error`. It drives only `hook guard --mode copilot-hooks` (setup generates and installs the package, lines 147-172, and takes the command from the installed hooks file), rewrites the classes file per case for the dialect (line 134), and does not call `guard-path` or `guard-bash`. Its input builder `hookInputOf` (line 67) maps each corpus case to a Copilot-shaped input; the stub adapter that decides in process is `tests/replay/adapter.ts:154`.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-27** `tests/integration/cap11/TS-1103.test.ts:11` › `guard` — the precedent for the Claude Code form: spawns `guard-path` through `runBundled` with the hook JSON as `stdin` and asserts the exit code (0 or 2) and an empty standard error on allow (line 32); `tests/integration/cli/helpers.ts:24` runs `node <bundled sdd.mjs> <args>` with `cwd`, the parent environment minus `SDD_DEBUG` and `SDD_TEST_FAULT`, and returns `{code, stdout, stderr}`. No existing test runs a whole corpus through a spawned `guard-path` or `guard-bash`; `tests/integration/cli/guard-message.test.ts:16` does so for a few shell commands.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

## 3. Repository root, workspace and environment

- **E-28** `src/workspace/find.ts:6` › `findWorkspace` — the nearest folder, from the start folder upward and itself included, that contains a `.sdd/` directory, or null. The path guard uses it on the hook input's `cwd` (`src/hooks/guard-path.ts:66`, falling back to `cwd` itself when none is found) and the bash guard uses it to refuse a `sdd.mjs` that lies inside `.sdd/` (`src/hooks/guard-bash.ts:152`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-29** `src/io/repo-root.ts:37` › `findRepositoryRoot` — the nearest ancestor (start included) holding `.git` (folder or file), else the nearest holding a `.sdd/` folder, else the start folder; the bash guard uses it for the Serena data-folder rule and the `--cwd` rule of writing subcommands (`src/hooks/guard-bash.ts:239` and `:280`). The path guard does not use it. A relative `cwd` in the hook input resolves against the guard process's own working folder (`src/io/paths.ts:64`, `defaultCwd`), so the child's working folder is an input too.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); `paths.ts` line is a working-tree line (HEAD is 1 lower)

- **E-30** `plugins/architect/hooks/hooks.json:7` › `-` — the two guard hooks: matcher `Write|Edit|NotebookEdit` runs `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" guard-path` and matcher `Bash|PowerShell` (line 11) runs `... guard-bash`; the path guard's own tool list also holds `MultiEdit` (`src/hooks/guard-path.ts:18`), which the matcher does not select. `CLAUDE_PLUGIN_ROOT` is expanded by the host in the command text only; the guard process does not read it.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-31** `src/hooks/guard-bash.ts:234` › `serenaViolation` — the only environment variable the Claude Code guards read is `CLAUDE_PLUGIN_DATA`, from `process.env`, and only for a `serena-config` or `serena-launch` command whose data folder is the literal `${CLAUDE_PLUGIN_DATA}` in the Bash dialect (unset or empty: deny, line 235). Grep over `src/` finds no use of `CLAUDE_PROJECT_DIR`; `CLAUDE_PLUGIN_ROOT` appears in the guard only as a text pattern of the command being judged (`src/hooks/guard-bash.ts:149`) and at runtime in `src/workspace/templates.ts:49`, which no guard calls. The corpus env stubs touch `CLAUDE_PLUGIN_DATA` (`E-19`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: `CLAUDE_PROJECT_DIR|CLAUDE_PLUGIN_ROOT|CLAUDE_PLUGIN_DATA`
  - disclosures: ripwire absent (exit 127); absence of `CLAUDE_PROJECT_DIR` is a grep result over `src/`, not over `scripts/`

- **E-32** `src/hooks/copilot.ts:60` › `fault` — the `SDD_TEST_FAULT` seams on the guard path exist only in `hook guard`: `hook-lookup-throw` (line 155) and `hook-decision-throw` (line 244), read from the invocation environment as a comma-separated list; `guard-path` and `guard-bash` read no `SDD_TEST_FAULT`. Other seams (`atomic-write-*`, `archive-move-fail`, `mcp-*`) are off the guard path. `SDD_DEBUG` (not `0`, not empty) makes every command write `[sdd +Nms] <event>` trace lines to standard error (`src/cli/output.ts:27`), which would change a deny's standard error; `runBundled` removes it (`E-27`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

## 4. How the guard timing was measured

- **E-33** `bench/guards.mjs:22` › `run` — the method behind the guard figure of the CHG-004 survey (its evidence entry on the bench table, `docs/nfr-results.md:68-71`): each timed run is `spawnSync(process.execPath, [SDD, <guard-path|guard-bash>], { cwd: ROOT, input: JSON.stringify(hook), encoding: "utf8" })`, timed with `process.hrtime.bigint()` from before the spawn to after it returns, so the figure is whole-process wall clock including Node start-up and standard-input handling. Eight recorded hook inputs (lines 10-20: three path, five bash, two of them Serena commands) are used in rotation; one warm-up run precedes 50 timed runs (lines 32-33); the figure is the p95 (`p95`, `bench/lib.mjs:22`: sorted values, index `ceil(0.95·n)−1`, which is the 48th of 50), against a 300 ms limit; `cwd` is the repository itself, so `findWorkspace` finds its `.sdd/`. The environment is the parent's (no variable set or removed), the checked-out `plugins/architect/scripts/sdd.mjs` is the bundle, and no compile cache or other Node flag is set in the script.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-34** `bench/lib.mjs:27` › `machine` — every result file records `os`, `cpu`, `cores`, `memory_gb` and `node: process.version` next to `p95_ms`, `times_ms` and `pass` (`record`, line 40, to `bench/results/guards-<timestamp>.json`). The file behind the 145 ms figure class is `bench/results/guards-2026-10-20T17-26-31-401Z.json`: Windows_NT 10.0.26200, Intel Core i7-10510U, 8 cores, 16 GB, Node v22.22.3, p95 150.7 ms (lines 4-9 and 71). `node bench/guards.mjs` runs it alone (guard at line 38), `npm run bench` runs all (`package.json:17`, build first, then `bench/run.mjs:13`).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-35** `docs/nfr-results.md:70` › `-` — the 145 ms (Node 22.22.3) and 169 ms (Node 20.20.2) of the CHG-004 survey are the first table of the NFR results (50 runs, 2026-10-21); the campaign of record of 2026-10-22 (line 92) gives 203 ms and 224 ms for the same benchmark on the same two Node versions. Result files of other runs of the same benchmark on Node v22.22.3 show 158.1 ms (`bench/results/guards-2026-10-21T04-50-24-620Z.json:71`), 202.8 ms (`bench/results/guards-2026-10-22T19-06-10-594Z.json:71`) and 168.3 ms (`bench/results/guards-2026-10-28T08-28-49-221Z.json:71`). The Node baseline is therefore a spread of about 145 to 224 ms on the same machine, and the version installed now is Node v22.13.0 (`node --version`), not 22.22.3.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); the machine state of each run is not recorded beyond the machine block; the current machine may differ from the recorded one

## 5. Hook timeouts and failure handling

- **E-36** `plugins/architect/hooks/hooks.json:3` › `-` — the file sets no `timeout` on any hook entry (PreToolUse, PostToolUse, SubagentStop, SessionStart): each entry is only `type` and `command`; Grep finds no `timeout` key in any JSON under `plugins/architect/`. The effective timeout is therefore the host's default, which the repository does not state. The spike probe file `docs/spikes/s08/hooks.json:4` used `"timeout": 15` for its own probe hooks (an experiment, not the shipped value).
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: `"timeout"`
  - disclosures: ripwire absent (exit 127)

- **E-37** `scripts/generate/emit/copilot.ts:133` › `hooksTemplate` — the generated Copilot hook entries are `{command, type: "command"}` with no timeout field; the PreToolUse command is `node "@CLI_COPY@" hook guard --host copilot --mode <mode> --agents <the ten agents>` (`guardCommand`, line 128), and the install step replaces the token with the absolute path of the CLI copy. Two structural checks bind the command form: every hook command must start with `node "@CLI_COPY@" ` and must not contain a shell operator (`HOOK_FORBIDDEN`, line 123; check at lines 452-453), and the test helper `splitHookCommand` accepts only `node "<abs path>" <plain arguments>` (`tests/fixtures/pkg-cp.ts:69`). A native binary as the Copilot hook command would fail both unless they change.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127)

- **E-38** `docs/spikes/S-08-copilot-vscode.md:60` › `-` — observed on Copilot CLI with a probe hook that exited 2: the CLI log reports `Hook command failed with code 1` and `(fail-closed)`, the call was blocked, and the deny JSON on standard output was not used as the decision; the plugin-level and agent-scoped hooks ran for subagent calls. The archived research of CHG-002 (`.sdd/_archive/002-multi-platform-targets/00-ideation/research/R-001-platform-facts.md:162`, documentation-derived, not observed) states that for Copilot CLI other non-zero exits also deny and that timeouts fail open; its line 64 (VS Code hooks reference) says exit 2 is a blocking error and any other non-zero exit is a non-blocking warning. The repository's own rule (`.sdd/_living/CAP-copilot-target.md:333`) is that a Copilot guard hook denies on its own faults with a non-zero exit.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); the two hosts' statements differ and only the Copilot CLI fail-closed case was observed

- **E-39** `.sdd/008-rust-switch-assessment/00-ideation/research/R-001-distribution-and-signing.md:77` › `-` — the open question of this change: what Claude Code does when a PreToolUse command hook fails to start or times out (fail open or fail closed) is not answered anywhere in the repository; line 65 records that Copilot CLI hooks fail open on timeout. The only Claude Code statement in the code is the comment at `src/cli/commands.ts:486`: exit 0 allows the call and exit 2 denies it with the reason on standard error. What exit 1 or 3, a crash, a missing executable or a timeout means to Claude Code is not stated.
  - layer: grep · confidence: medium
  - commit: 5cde1b1 · pattern: none
  - disclosures: ripwire absent (exit 127); this is an absence of a statement, so the confidence rests on the greps of `docs/` and `.sdd/` run for this survey

## 6. Facts the spec needs, in one list

1. The drop-in surface has two forms: the Claude Code form (`guard-path`, `guard-bash`: stdin JSON, silent allow with exit 0, stderr message with exit 2, exit 3 on a fault, `E-1` to `E-6`) and the Copilot form (`hook guard`: stdin JSON, deny JSON on stdout and message on stderr with exit 2, every fault a deny, `E-13` to `E-16`).
2. The decision logic is two functions plus constants and a table (`E-7` to `E-12`); the Copilot form adds a JSON classes file read at run time (`E-16`).
3. Expected decisions: shell cases carry `expect` and, for a denial, the rule code (read from the text before the first colon of the message); path cases carry `expect` only, with platform variants (`E-18` to `E-20`, `E-23`).
4. The fixture needs a real file system (junctions, hard links, file symbolic links, 8.3 names through `cmd.exe`); `buildFixture` can be reused by a process-level driver (`E-22`). Env stubs must travel in the child's environment (`E-24`).
5. Inputs outside the hook JSON that decide a verdict: the child's working folder (relative `cwd`), the file system around `cwd`, and `CLAUDE_PLUGIN_DATA` (`E-29`, `E-31`).
6. Timing method to reuse: whole-process wall clock of a spawned `node sdd.mjs <guard>`, 8 inputs in rotation, 1 warm-up, 50 timed runs, p95; the recorded Node figures spread over about 145 to 224 ms, so all three arms must be measured in the same session and Node version (`E-33` to `E-35`).
7. No timeout is configured for any hook; the host default and the Claude Code reaction to a failed start, a crash or a timeout are not stated in the repository (`E-36` to `E-39`).
