---
id: "C018-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-018"
phase: 00-ideation
status: draft
---
# CHG-018 — Baseline survey: where an agent chooses the folder of a program

Read at commit b538fe4 (branch main). `src/`, `tests/`, `plugins/`, `scripts/` and `docs/` had no uncommitted change when read
(`git status --short` lists only `.sdd/` files of other changes, untracked folders and two stray files). Layers: ripwire absent
(`ripwire --version` exit 127); Serena failed to connect in this session; no LSP tool; grep, Read and read-only git for every
entry. Languages: TypeScript (CLI, guards, tests), JSON (corpora, targets), one tracked esbuild bundle. No spelling that shows the
gap was run, in a shell or against the live guard: every "passes" below is a reading of the code (confidence medium), not an
observation. The facts of the earlier survey of the bash guard that still hold are in
`.sdd/_archive/013-git-option-hole-in-the-command-filter/00-ideation/evidence/baseline-survey.md` (its `E-01` tokeniser, `E-10`
git words, `E-15` MCP runs the judged words without a shell, `E-16` generator of the OpenCode rules, `E-30` corpus format). The
guard has changed since: CHG-013 is archived, the corpus holds 787 cases (last `BG-787`, next `BG-788`) and the guard is 743 lines.

## 1. Where an allowed command picks a folder or file for a program

| Route | Judged today by | What passes | Entries |
|---|---|---|---|
| `--cwd` of a writing `sdd` subcommand (21 rows of the table with guard `cwd`) | `cwdViolation`: the folder, as written and after links, lies in or at the repository root of the hook `cwd` (rule `GUARD-BASH-001`) | every folder in the repository, `.sdd/**` and `.claude/agent-memory/**` included; relative words against the hook `cwd` | E-05, E-06, E-09 |
| `--cwd` of any other `sdd` subcommand (`lint`, `gate show`, `hash`, `template`, `host-version`, `status` and `trace` without `--write`, `archive --dry-run`, `hook session-start`) | nothing | any folder, also outside the repository | E-07, E-08, E-46 |
| `--cwd` after the first word `--` | nothing: the words are cut at `--` | any word | E-07 |
| `sdd serena-config` / `serena-launch` data folder | `serenaViolation`: `--user-data`, or a folder outside the repository; `--cwd` refused; the words after `--` are Serena's own | any folder outside the repository; any words after `--` | E-13 |
| `node <path>/sdd.mjs` script word | `sddCli`: not below `.sdd/` or `.claude/agent-memory/`, as written or real (C013-REQ-109) | every other script | E-14 |
| `sdd lint --quick --file <path>`, other path-valued options | nothing | any path | E-15 |
| `ripwire [<path>]` path word | `ripwire()` counts non-dash words, at most one; the word is not read | any folder or file, a web address too; no word at all (then the hook `cwd` is used) | E-10, E-49 |
| `ripwire --test-gate=<file>`, `--impact=<path>` values | non-empty value only | any text | E-10 |
| `ast-grep run … <paths>` | `astGrep()` looks only at words that start with `-` | any path words | E-11, E-50 |
| `git <read verb> … <pathspec>` | `gitRead()` refuses output and pager options only | any pathspec; `--no-index` is not refused (reading by reading of the list, not run) | E-12 |
| the hook input `cwd` | nothing judges it | the folder where the host runs git read verbs, ripwire without a path and ast-grep without paths | E-16 |

Per caller (the same core, `decideBash`, decides in all three; the generated OpenCode rules are the fourth reader of the same lists):

| Caller | Entry | Folder given to the core | Writes judged by | Entries |
|---|---|---|---|---|
| Claude Code hook | `sdd guard-bash` (`caller: "claude-hook"`), `sdd guard-path` | `cwd` of the hook input | `decidePath`, memory folder on | E-02, E-34 |
| Copilot guard hook | `hook guard --host copilot`, rules 7 and 8 | `cwd` of the hook input | `decidePath`, memory folder off; terminal calls judged as Bash and PowerShell | E-03, E-36 |
| sdd MCP server | `run_command`, `write_file`, `edit_file` | `ctx.root`, the nearest `.sdd/` above the root the client offers | `decidePath`, memory folder off | E-04, E-31, E-35 |
| OpenCode native rules | generated globs | none: the root is unknown at generation | `sdd *--cwd*` is denied for every `sdd` form | E-17 |

## 2. Where the CLI and the MCP server start git or another program

| Start site | Command line | Folder | Reached by | Environment and settings | Entries |
|---|---|---|---|---|---|
| `src/gate/commit.ts` | `git rev-parse --is-inside-work-tree`, `git var GIT_COMMITTER_IDENT`, `git diff --cached --name-only`, `git add -- <paths>`, `git commit -q -m <message> -- <paths>`, `git rev-parse --short HEAD` | `ctx.root`, the workspace found from `--cwd` | `sdd gate approve --commit` | inherited; no `-c`; hooks and signing run | E-21, E-22, E-23, E-24 |
| `src/gate/gate.ts` | `git config user.name` | `ctx.root` | `sdd gate approve` and `sdd defect add` without `--by` | inherited | E-25 |
| `src/usage/history.ts` | `git -c core.quotepath=false -c log.showSignature=false log --topo-order --reverse --no-renames --name-status --relative --format=… -- .sdd`, then `git rev-parse --git-dir` | the workspace root | `sdd usage <NNN>` (and, planned, gate events of CHG-004) | inherited; two `-c` settings, one of which switches off the signature check | E-26, E-27 |
| `src/cli/host-version.ts` | `code`, `code-insiders` or `opencode` with fixed arguments | the folder of the match on PATH; not `--cwd` | `sdd host-version` (not a writing row) | inherited, 30 s timeout | E-28 |
| `src/workspace/serena-launch.ts` | `serena <words after -->` | the process folder | `sdd serena-launch` | `SERENA_HOME` added for `--user-data` | E-29 |
| `src/mcp/tools/shell.ts` | the first segment of an allowed command: `sdd` (own bundle through `node`), `ripwire`, `ast-grep`, `git`, `node`, version probes | `ctx.root`, no shell | `run_command` | inherited; `shell: false` | E-30 |

No other start site exists in `src/` (E-32). The workspace is found by the nearest folder above `--cwd` (itself included) that holds
a `.sdd/` directory (E-18, E-19); `findRepositoryRoot` (nearest `.git`, else nearest `.sdd/`) is used by the guard and by two
commands, never to find the workspace (E-09). Git therefore runs in the workspace folder, not in the repository root. A `.sdd/`
folder below `.sdd/` (or below an agent memory folder) becomes the workspace for a `--cwd` at or below it (E-33).

## 3. Writes that agents may make

| Writer | Rule | Names judged | Entries |
|---|---|---|---|
| Claude Code `Write`, `Edit`, `MultiEdit`, `NotebookEdit` | below `<repo>/.sdd/` or `<repo>/.claude/agent-memory/architect-<agent>/`: lexical, real and physical path; no link as the allowed folder; no hard-linked file | none: no test for `.git`, `.sdd` or any other name | E-34, E-37, E-38 |
| MCP `write_file`, `replace_text` (called `edit_file` elsewhere in this survey) | the same core with the memory folder off, then `mkdirSync` recursive | none | E-35 |
| Copilot write tools | the same core per path, memory folder off | none | E-36 |
| the `sdd` CLI itself | fixed or cleaned names below `.sdd/`, except the living file of `sdd archive`, whose name comes unchecked from a field of a lite `spec.md` (`src/archive/plan.ts:144`, `:244`) | none | critic report, CR-1 |

`sdd gate approve --commit` gives git `add -- <relative change folder> .sdd/SDD.md .sdd/registry.json` and `commit … -- <same
paths>`. The change folder is one directory pathspec, so every file an agent wrote below it is in the commit, a nested repository
included as far as git takes it (E-23, E-39).

## 4. Legitimate uses that must keep working

| Use | Folder needed | Run by | Entries |
|---|---|---|---|
| sentence "if you must name another folder, `--cwd <dir>` comes after the subcommand" in the conventions skill | any | Architect agents (only text of the plugin that names `--cwd`) | E-40 |
| `sdd lint 004 --cwd tests/lint-fixtures/LINT-DEMO-001/bad` | subfolder of the repository, not below `.sdd/` | the implementer, in the evidence of CHG-007 | E-42 |
| `sdd lint --cwd <dogfood repository>` | outside the repository | the implementer, in the dogfood record and the tasks of CHG-001 | E-43 |
| "run them from the repository root (or pass `--cwd`)" | any | the implementer (skill `sdd-implement`, not an Architect agent) | E-41 |
| tests of the CLI with `--cwd` of a temporary workspace | outside the repository | tests, without the guard | E-44 |
| 98 corpus commands with `--cwd` | `{repo}/pkg`, `{repo}`, `{repo}/.sdd` (one), outside (many) | the guard tests | E-45, E-46, E-47, E-48 |
| planned: rows `pack`, `review-baseline`, `usage`, `check` (CHG-004); `commit` and gate rows (CHG-010); the Rust port (CHG-008) | "as below": the repository root or under it | later changes | E-52, E-53, E-54 |
| `ripwire <repo> <verb>` with the repository first, `--test-gate=<file>` | the repository root; a file in the repository | the cartographer | E-49, E-64 |
| `ast-grep run … <paths>`, `git … -- <pathspec>` | subfolders of the repository | cartographer, conductor | E-50, E-12 |

No skill, agent, command or eval case names a folder below `.sdd/` as the `--cwd` of an Architect agent (E-40, E-51). Only
`BG-360` pins that allowance (E-48). No documented use of an Architect agent needs a folder outside the repository: the outside
uses are the implementer's (E-43) and the dev tests (E-44).

What each stricter rule does to the 98 corpus commands with `--cwd` (37 allow, 61 deny; the 61 denials stay denied under every rule
for their own reasons, as far as their reason is not the folder rule itself):

| Rule | Allow cases that become deny | Allow cases that stay | Other effects |
|---|---|---|---|
| (a) refuse `--cwd` for agents at all | 36: `BG-019`, 19 `pkg` cases `BG-295` to `BG-349`, `BG-357` to `BG-364`, `BG-435`, `BG-456`, `BG-459`, `BG-672`, `BG-673`, `BG-760`, `BG-761`, `BG-767` | `BG-674` (the word stands after `--`) | the generated OpenCode rule `sdd *--cwd*` is already this rule (E-17); the test of `C002-TS-636` needs a case `--cwd {repo}/pkg` allowed for each of the 21 rows and fails (E-45); the sentence of the conventions skill is false (E-40); `C002-REQ-521` and rows of `C002-REQ-607` change (E-56, E-60) |
| (b) refuse folders where agents can write | 1 by the word: `BG-360` (`{repo}/.sdd`). By the workspace found from the word, none: the workspace of `--cwd {repo}/.sdd` is `{repo}` (E-19) | 36 | needs the nested-workspace case: no corpus case holds a `.sdd/` below `.sdd/`, so new cases `BG-788` on; reads the file system as `sddCli` already does (E-14) |
| (c) allow only the repository root | 35: as (a) except `BG-357` (`--cwd {repo}`) | `BG-357`, `BG-674` | same test and text effects as (a), for `{repo}/pkg` and for every outside folder |

Corpus cases with a ripwire path word or `--test-gate` file (23 allows): `.` in `BG-002`, `BG-003`, `BG-045`, `BG-047`, `BG-049`,
`BG-051`, `BG-053`, `BG-055`, `BG-066`, `BG-068`, `BG-070`, `BG-072`, `BG-074`, `BG-077`, `BG-078` (`ripwire.exe`), `BG-436`,
`BG-438`, `BG-439`, `BG-440`, `BG-512`; the subfolder `src` in `BG-076`; the file `src/a.ts` as path word in `BG-441`; the folder
`/c/repo` in `BG-671`. A root-only rule keeps the twenty `.`; `BG-076`, `BG-441` and `BG-671` become deny unless the rule admits
subfolders and files of the repository (`/c/repo` depends on which folder the fixture names as the root). A rule on `ast-grep` paths
meets `BG-095`, `BG-096`, `BG-099`, `BG-100` and `BG-511`, all with `src` or `src lib` (E-49, E-50).

## 5. What a change would touch

- **Guard code:** `src/hooks/guard-bash.ts` (`cwdViolation`, `ripwire`, `astGrep`, `gitRead`, `serenaViolation`, the `ALLOWED` text), `src/io/repo-root.ts`, and for a rule in the CLI `src/cli/run.ts:151` and `src/workspace/find.ts`; for a rule at the start sites `src/gate/commit.ts`, `src/gate/gate.ts`, `src/usage/history.ts` (E-21 to E-27).
- **OpenCode rules** come from the exported lists `GIT_READ`, `RIPWIRE_*`, `AST_GREP_RUN` and the rows of `WRITING_COMMANDS`; a new rule on paths cannot be a glob, because the root is unknown at generation; the gap table names that for `--cwd` (E-17, E-65).
- **Living requirements** that state today's rules: `C002-REQ-521`, `C002-REQ-517`, `C002-REQ-503`, `C001-REQ-1103`, `C001-REQ-1104`, `C013-REQ-104`, `C013-REQ-109`, `C002-REQ-401`, `C002-REQ-405`, `C002-REQ-206`, `C002-REQ-207`, `C002-REQ-607`, `C001-REQ-1003`; the ripwire forms are in the archived interface `C001-IF-07` §3.1 and the `--cwd` and Serena rules in `C002-IF-008` §1 (E-56 to E-64). No living requirement states the ripwire path rule on its own.
- **`SAFETY.md`:** layer 3 lists the `--cwd` rule (lines 65-66), the paths of Git Bash (70-72) and, as a limit, "programs that your own git configuration names" (76-77); its evidence line still says 277 cases (E-55).
- **Replay reports and bundle:** four reports in `docs/releases/{copilot,opencode}/0.0.1/` hold 787 of 787 cases; each added case needs them regenerated and `plugins/architect/scripts/sdd.mjs` rebuilt (E-65).
- **Tests that pin text or rows:** `tests/guards/writing-commands.test.ts`, `corpus-format.test.ts`, `serena.test.ts`, `shell-reasons.test.ts`, `tests/integration/cap02/permissions.test.ts`, `tests/integration/cli/guard-message.test.ts` (E-45, E-67).
- **CHG-004, not done and on the same files:** `C004-T-012` (blocked), `C004-T-013`, `C004-T-014`, `C004-T-015`, `C004-T-017` edit `src/cli/commands.ts`; `C004-T-012` and `C004-T-013` add writing rows and corpus cases; `C004-T-042` and `C004-T-049` rebuild the bundle; the hand-off orders tasks on `commands.ts`, `gate.ts`, `writing-commands.test.ts` and `bash-corpus.json` one after another (E-66).
- **Later changes that start git:** CHG-004 (`changes`, `pack`, `review-baseline` read git; `changes` keeps `--cwd` unrestricted), CHG-010 (`sdd commit`, new gate commit), CHG-008 (port of the guard) (E-52 to E-54).

## Evidence

- **E-01** `src/hooks/guard-bash.ts:708` › `decideBash` — one core for every caller: the hook `cwd` is read at 715 (a missing one denies), the first segment is admitted by `sddEntry || versionProbe || ripwire || astGrep || gitRead` (728), and only an `sdd` entry then meets `deniedCommand ?? serenaViolation ?? cwdViolation` (735). No function judges the path of a ripwire, ast-grep or git command.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-02** `src/cli/commands.ts:511` › `guardBash` — the Claude Code hook: `decideBash(parseHookInput(stdin), { caller: "claude-hook" })`, exit 2 on a denial; `guardPath` (503) calls `decidePath` the same way.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-03** `src/hooks/copilot.ts:174` › `decideArchitect` — the Copilot guard hook: write tools go through `decidePath` per path with the memory folder off (198), terminal tools through `decideBash` for Bash and PowerShell (205-209); the `cwd` is the one of the hook input (175, 186). A non-Architect subagent is judged by `decideSubagent` (150): read-only tools only.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-04** `src/mcp/tools/shell.ts:235` › `run` — `run_command` calls `decideBash` with `cwd: ctx.root`, `agent_type` of an Architect agent and `expands: false`, then starts the first segment (269) in `ctx.root`. A refusal of the core starts no process.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-05** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — 24 rows: 21 with guard `cwd` (`init`, `change new|profile|revise|stop`, `id next|tombstone`, `status`, `trace`, `hook subagent-stop`, `gate approve|record`, `stale check`, `task set`, `defect add|close|reopen`, `archive`, `extract-features`, `usage` at 49, `check` at 51), two `serena`, one `deny` (`install copilot`). Data only; the guard and the CLI rows read it.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-06** `src/hooks/guard-bash.ts:301` › `cwdViolation` — for a row with guard `cwd`, each `--cwd` word must be resolvable (`unresolvable`: empty, `~`, `$ % backtick * ? [ ]`, ambiguous Windows path; 307-308) and lie inside the root as written and after links (310-311); the root is `findRepositoryRoot(cwd)` of the hook `cwd` (305). Nothing refuses a folder for its place or name inside the root.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-07** `src/hooks/guard-bash.ts:287` › `cwdWords` — `--cwd` is found by exact word or prefix `--cwd=`; the words come from `subcommandArgs` (271), cut at the first `--`. So `BG-674` (`… trace 001 --write -- --cwd /c/repo`) passes, and a `--cwd` of a subcommand that is no writing row is never read.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-08** `src/hooks/guard-bash.ts:207` › `writingCommand` — `status` and `trace` are rows only with `--write` (214), `archive` unless `--dry-run` (215); every other subcommand (`lint`, `gate show`, `hash`, `template`, `host-version`, `hook session-start`, `guard-*`) has no row, so `cwdViolation` returns null for it (304).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-09** `src/io/repo-root.ts:37` › `findRepositoryRoot` — nearest folder upward from the start (the hook `cwd`) that holds `.git` (folder or file), else the nearest holding a `.sdd/` folder, else the start. Callers: `guard-bash.ts:264` and `305`, `host-version.ts:235`, `install-copilot.ts:353`, `user-data.ts:19`, `usage/index.ts:294`. It is never used to find the workspace.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-10** `src/hooks/guard-bash.ts:592` › `ripwire` — a word that starts with neither `-` nor is empty counts as the path (607), at most one (610); `--test-gate=<v>` and the other value verbs need a non-empty `<v>` and nothing more (602). The function takes no `cwd` and reads no file, so it cannot judge a folder. A web address is a non-dash word and passes (reading; the download is read in ripwire's source by the seed of this change, not run).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-11** `src/hooks/guard-bash.ts:617` › `astGrep` — words that start with `-` outside the known options deny (632); the word after `--pattern` or `--lang` and every other word, paths included, are not read.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-12** `src/hooks/guard-bash.ts:669` › `gitRead` — the read verb must be in `GIT_READ` (670); later words are refused only when `refusedGitWord` (657) takes them for an output, pager or external-diff option. A pathspec, `--no-index`, `--recurse-submodules` and a revision are not read.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-13** `src/hooks/guard-bash.ts:237` › `serenaViolation` — exactly one data folder, `--user-data`, or a folder that `locateInRepository` puts outside the root (264-266); any other word, `--cwd` included, denies (253). The checked words end at the first `--` (240-241): `BG-381` allows `sdd serena-launch --user-data -- start-mcp-server`, and the arguments after `--` reach Serena unread (`C002-IF-008` §1.1 says so on purpose).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-14** `src/hooks/guard-bash.ts:172` › `sddCli` — the precedent: a script below a folder named `.sdd`, or `.claude/agent-memory`, is refused by name wherever it lies (`AGENT_FOLDER`, 165), as written and after links (180-181), and the repository is the nearest workspace above the hook `cwd` (177). Living rule `C013-REQ-109`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-15** `src/cli/commands.ts:594` › `lint` row — option `file` (`--quick --file <path>`) takes any path; the row is no writing row. Other path-like values: `--package` of `install copilot` (denied, 619), the positional folder of the Serena commands (judged, E-13), `--classes` of the Copilot hook command (`src/cli/hook-cmds.ts:77`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-16** `src/hooks/guard-bash.ts:715` › `decideBash` — the folder the host runs the command in is the hook input `cwd`; no function tests it against the agent folders. A relative `--cwd` is resolved against it (`repo-root.ts:55`). The comment of `guard-path.ts:65` says a Bash `cd` may move it; no allowlist entry is `cd` or `git -C`, so an agent cannot.
  - layer: grep · confidence: medium · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-17** `scripts/generate/emit/opencode-permissions.ts:76` › `bashRules` — the generated OpenCode rules end with `sdd *--cwd*` deny after every `sdd` allow (also `plugins/architect/targets/opencode.json:336`); the gap table (104) calls it a "false deny" because the root is unknown at generation; ripwire and ast-grep are single globs (61-64) that match any path. `enforcement_mode` is `sdd-mcp-server` (`targets/opencode.json:5`), where the core decides.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-18** `src/cli/run.ts:151` › `execute` — `--cwd` is a global option (26); the folder is `normalisePath(--cwd, io.cwd)`, and a subcommand with `workspace: true` takes `root = findWorkspace(cwd)`, else ERR-CLI-001 (153-157). The CLI cannot tell who called it: nothing in it names an Architect agent.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-19** `src/workspace/find.ts:6` › `findWorkspace` — walks up from the start (itself included) to the first folder where `join(dir, ".sdd")` is a directory (9-10); no test of the name or place of the folder. Callers: `run.ts:154`, `commands.ts:349` (`trace`), `template-cmd.ts:16`, hooks (`guard-path.ts:66`, `copilot.ts:156`, `post-write.ts:21`, `session-start.ts:24`), `mcp/server.ts:76`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-20** `src/workspace/init.ts:22` › `initRoot` — for `sdd init`: the nearest folder with `.sdd`, else the nearest with `.git`, else the start. From a folder below `.sdd/` this finds the real workspace, so `init` makes no nested one.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-21** `src/gate/commit.ts:15` › `git` — the one helper: `spawnSync(<absolute git of the first native match on PATH>, args, { cwd: root, encoding, windowsHide })`; no `env`, no `-c`, no `--no-verify`. A planted git in the repository is never started (comment 11-14).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-22** `src/gate/commit.ts:25` › `commitPreconditions` — `git rev-parse --is-inside-work-tree` (26), `git var GIT_COMMITTER_IDENT` (27), `git diff --cached --name-only` (28), all in `root`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-23** `src/gate/commit.ts:34` › `commitApproval` — paths are `relative(root, changeDir)`, `.sdd/SDD.md`, `.sdd/registry.json` (35); then `git add -- <paths>` (36), `git commit -q -m <message> -- <paths>` (38), `git rev-parse --short HEAD` (40). The `commit` runs the `pre-commit` hook and the signing program of the repository in `root`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-24** `src/cli/commands.ts:146` › `gateApprove` — `--commit` calls `commitPreconditions(ctx.root)` before anything is recorded (151) and `commitApproval(ctx.root, g.changeDir, …)` after the approval (165); `ctx.root` comes from `--cwd` (E-18). The approver name is `--by` or `gitUser` (E-25).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-25** `src/gate/gate.ts:118` › `gitUser` — `execFileSync(git, ["config", "user.name"], { cwd: root, stdio: [ignore, pipe, ignore] })`; callers `gate.ts:158` (`approve`, with or without `--commit`) and `commands.ts:283` (`defect add`), both only when `--by` is not given.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-26** `src/usage/history.ts:61` › `runGit` — `spawnSync(git, args, { cwd: root, encoding, windowsHide, maxBuffer })`; `readGitHistory` (69) runs `git -c core.quotepath=false -c log.showSignature=false log …  -- .sdd` (73) and `git rev-parse --git-dir` (75). The second `-c` is the only setting of the sdd code that keeps a repository setting from starting a program.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-27** `src/usage/index.ts:176` › `#history` — `readGitHistory(this.#root)` once per report, called from `timed` and `#state`; reached by `usageCmd` (`src/cli/commands.ts:568`, `usageReport`). The same class reads the transcript folder of `findRepositoryRoot(root)` (294), so `--cwd` also picks which project transcripts are read (reading only; off unless the constitution row is yes).
  - layer: grep · confidence: medium · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-28** `src/cli/host-version.ts:71` › `runAt` — starts `code`, `code-insiders` or `opencode` with fixed arguments, `cwd: dirname(match.file)` (74), through `cmd /d /s /c` for a shim (78). `--cwd` of `sdd host-version` only picks the `.vscode/settings.json` read by `hooksState` (235). The command has no writing row (`commands.ts:614`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-29** `src/workspace/serena-launch.ts:36` › `defaultSpawner` — `spawnSync(<absolute serena>, args, { stdio: "inherit", windowsHide, env? })`, no `cwd`; the arguments are the words after `--` (`commands.ts:553`). `--user-data` adds `SERENA_HOME` (`commands.ts:550`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-30** `src/mcp/tools/shell.ts:184` › `execute` — `spawn(file, args, { cwd, shell: false, windowsHide, detached })`, no `env` option; `cwd` is `ctx.root` (269); `sdd` runs the server's own bundle with `process.execPath` (255-258), other programs by PATH lookup; `taskkill` on timeout (143-148).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-31** `src/mcp/server.ts:74` › `rootFrom` — the MCP root is `findWorkspace(<--root, else the client's first root, else process folder>) ?? that folder` (170-181), fixed at initialisation; the agent does not choose it.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-32** `src/gate/commit.ts:18` › `spawnSync` — the six start sites above are all of them: a search of `src/` for `spawn|execFile|execSync|fork(` finds only `commit.ts`, `gate.ts`, `history.ts`, `host-version.ts`, `serena-launch.ts` and `mcp/tools/shell.ts`; none of `import(`, `require(`, `eval(`; none of `hooksPath`, `GIT_CONFIG`, `fsmonitor`, `GIT_DIR`, `safe.directory`. So the only limiting settings are the two `-c` of E-26.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-33** `src/workspace/find.ts:9` › `findWorkspace` — chain by reading, not run: guard-path lets an agent write any file below `<repo>/.sdd/` (E-34), so it can make `<repo>/.sdd/<x>/.sdd/…`; `cwdViolation` allows `--cwd <repo>/.sdd/<x>` as a folder inside the repository (E-06); `run.ts:154` then makes `<repo>/.sdd/<x>` the workspace, and `commit.ts:15` runs git there. The seed of the change reports the same start of `pre-commit` and `gpg.program` in a scratch folder (`change.md:34-35`). Memory folders are the second place: `.claude/agent-memory/architect-<agent>/` is inside the repository too.
  - layer: grep · confidence: medium · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect; inference from three read functions, no run
- **E-34** `src/hooks/guard-path.ts:56` › `decidePath` — allowed folders are `.sdd` and `.claude/agent-memory/<agent_type with ":" as "-">` of the workspace above the hook `cwd` (66-71); a target must lie below one in its lexical, real and physical reading (79-91), with no link as the allowed folder and no hard-linked file (84-94). The function has no test of a name: nothing refuses `.git`, a second `.sdd` or `agent-memory` inside the allowed folders.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-35** `src/mcp/tools/files.ts:84` › `admit` — `write_file` and `edit_file` call `decidePath` with `memoryFolder: false` (95-98), then `mkdirSync(dirname, { recursive: true })` and an atomic write (112-115): the same places, no name test.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-36** `src/hooks/copilot.ts:195` › `decideArchitect` — each path of a write tool goes through `decidePath` with the memory folder off (195-200); a write tool with no readable target is `always_deny` (191-194).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-37** `tests/guards/path-corpus.json:464` › `PG-052` — the only two cases with a `.git` name: `PG-052` (`{repo}/.git/config`, deny) and `PG-101` (861, `{repo}/.sdd/004-x/../../.git/hooks/pre-commit`, deny); both are refused as outside `.sdd/`. No case writes a `.git` entry, a second `.sdd` or a bare repository below `.sdd/` or a memory folder; 256 cases in all (`SAFETY.md:41`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-38** `plugins/architect/agents/sdd-cartographer.md:7` › `-` — `memory: project` is set for the cartographer and the researcher only (`sdd-researcher.md:7`; `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/agents.md:44`). The path guard allows `architect-<agent>` for any `architect:sdd-*` caller, so the memory folder exists on Claude Code only (the MCP and Copilot cores turn it off).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-39** `src/gate/commit.ts:36` › `commitApproval` — what git does with a nested repository inside the change folder is git's documented behaviour, not run here: `git add` of a directory pathspec records an embedded repository with a commit as one entry (a gitlink) and warns, fails for one without a commit, and never adds a path component named `.git`. So the nested repository's files are not committed; the commit of the outer repository starts the user's own hooks.
  - layer: grep · confidence: low · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect; git behaviour from general knowledge, untested
- **E-40** `plugins/architect/skills/sdd-conventions/SKILL.md:15` › `-` — "if you must name another folder, `--cwd <dir>` comes after the subcommand (`sdd lint 002 --cwd <dir>`), never before it"; the only text of `plugins/architect/` (agents, commands, skills) that names `--cwd`. The release regression record lists the sentence among the texts it checked (`docs/releases/regression-CHG-002.md:584`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-41** `.claude/skills/sdd-implement/references/reporting.md:28` › `-` — "Run them from the repository root (or pass `--cwd`)": the implementer's skill, a session that is no Architect agent, so the guard does not judge it.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-42** `docs/chg007-evidence.md:280` › `-` — `sdd lint 004 --cwd tests/lint-fixtures/LINT-DEMO-001/bad` prints two findings, `…/good` none: a documented use of a subfolder of the repository that holds its own `.sdd/` fixture, not below the real `.sdd/`; reading command.
  - layer: grep · confidence: medium · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect; fixture folders hold hidden `.sdd/` directories that Glob does not list
- **E-43** `docs/dogfood.md:154` › `-` — `lint --cwd C:\Sandbox\dogfood\voice-notes` and (211) the same at the end of the dogfood; the tasks `C001-T-073` and `C001-T-074` (`.sdd/_archive/001-architect-agent-suite/20-plan/50-tasks/T-073-dogfood-greenfield.md:46`) name `--cwd <dogfood repository>`: a folder outside the repository, reading command, run by the implementer.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-44** `tests/integration/cli/frontend.test.ts:127` › `-` — the CLI test runs `lint --cwd <temporary workspace>` through the bundle without the guard; `tests/integration/cap03/install.test.ts:380` runs `install copilot --cwd <folder>`; `tests/guards/writing-commands.test.ts:119` shows `--cwd` before the subcommand is a usage error (ERR-CLI-003), not a bypass; `tests/unit/usage/reader.test.ts:205` and `src/usage/reader.ts:93` read `--cwd` as a value option of a command line in a transcript. A rule inside the guard breaks none of them; a rule inside the CLI would break the first two.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-45** `tests/guards/writing-commands.test.ts:87` › `-` — test of `C002-TS-636`: every row with guard `cwd` needs a corpus case without `--cwd` (allow), one with `--cwd {repo}/../` (deny, `GUARD-BASH-001`, 100) and one that ends in `--cwd {repo}/pkg` (allow, 101); BG-019 stays allow "a subcommand that writes no file keeps `--cwd` unrestricted" (111). Rule (a) or (c) fails 21 rows here. `tests/guards/corpus-format.test.ts:44-45` holds the same pair as rows of the corpus table.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-46** `tests/guards/bash-corpus.json:157` › `BG-019` — allowed: `node "{sdd}" lint 001 --cwd C:/Users/x/repo`; the reading cases of `--cwd` that pass today: `BG-361` (`status --cwd {repo}/../other-repo`), `BG-362` (`archive 001 --dry-run`), `BG-363` (`gate show`), `BG-364` (`hook session-start`), `BG-672` (`lint --cwd /c/repo`), `BG-673` (`archive --dry-run`), `BG-674` (after `--`), `BG-760`, `BG-761`, `BG-767` (PowerShell paths). `BG-672` to `BG-674` are allowed rows of `C013-REQ-104`, `BG-760`, `BG-761` and `BG-767` of `C013-REQ-103`; they use `--cwd` of a reading command as the example of a path that is not judged.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-47** `tests/guards/bash-corpus.json:2554` › `BG-295` — 98 command lines hold `--cwd` (Grep of the structured shape matched all 98): 37 allow, 61 deny. Allows: `BG-019`; the 19 `{repo}/pkg` cases `BG-295`, `BG-298`, `BG-301`, `BG-304`, `BG-307`, `BG-310`, `BG-313`, `BG-316`, `BG-319`, `BG-322`, `BG-325`, `BG-328`, `BG-331`, `BG-334`, `BG-337`, `BG-340`, `BG-343`, `BG-346`, `BG-349`; `BG-357` to `BG-364`; `BG-435`, `BG-456`, `BG-459`; `BG-672` to `BG-674`; `BG-760`, `BG-761`, `BG-767`. Denials: outside folders `BG-294` and its row siblings, `BG-350` to `BG-356`, `BG-365` to `BG-370`, Serena `BG-410` to `BG-412`, install `BG-423` and `BG-429`, `usage` and `check` with an outside folder `BG-455` and `BG-458`, shell forms `BG-576`, `BG-580`, `BG-647` to `BG-660`, `BG-694` to `BG-696`, `BG-721` to `BG-723`, `BG-745`, `BG-779`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-48** `tests/guards/bash-corpus.json:3164` › `BG-360` — allowed: `sdd status --write --cwd {repo}/.sdd`; the only corpus case with a folder below `.sdd/` as `--cwd`, and no case has a `.sdd/` or a repository below it.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-49** `tests/guards/bash-corpus.json:634` › `BG-076` — ripwire allows with a path word: `.` in 20 cases (list in section 4), `src` in `BG-076`, `src/a.ts` as the path word of `ripwire --test-gate src/a.ts` in `BG-441` (3976), `/c/repo` in `BG-671` (6417); `--test-gate=src/checkout/payments.ts` as a value in `BG-439` and `BG-440`. Denials with two path words: `BG-086`, `BG-447`, `BG-450`; with a glob or `~` in the path word `BG-569`, `BG-577`. No case holds a web address.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-50** `tests/guards/bash-corpus.json:800` › `BG-095` — ast-grep allows with path words: `BG-095` (`src`), `BG-096` (`src lib`, 808), `BG-099` (`src`, 832), `BG-100` (`src | wc -l`, 840), `BG-511` (`src`, 4669); the denials of glob, brace and `~` path words `BG-570` (`src/*.ts`, 5232), `BG-574` (`{src,lib}`, 5276) and `BG-578` (`~/src`, 5320) are rules of the word forms, not of the folder.
  - layer: grep · confidence: medium · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect; the three denial IDs were taken from the id lines before the command lines, not opened
- **E-51** `evals/harness/run.mjs:1` › `-` — a pattern search of `evals/` outside `results/` for `--cwd` finds no case; the `cwd:` hits there are options of a Node child process, not of `sdd`. The one eval transcript hits are `cwd` fields of events.
  - layer: grep · confidence: low · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect; absence claim from pattern search
- **E-52** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/hooks-contract-delta.md:14` › `C004-IF-006` — CHG-004 adds the writing rows `check`, `pack`, `review-baseline`, `usage` ("allow; `--cwd` as below") and says the read-only verbs `changes` and `estimate` get no row and "keep `--cwd` unrestricted"; `input-pack.md:41` has the engine read files at a commit with `git ls-tree` and `git show <commit>:<path>`, `git` started by the lookup of `C002-IF-007`. So `changes` is a reading subcommand that starts git in the workspace of an unjudged `--cwd`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-53** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/record-commit.md:76` › `C010-IF-010` — CHG-010 plans `sdd commit`, a git commit of named files below `.sdd/` made with git objects written by the CLI, a `pre-commit` hook run through `git hook run` on a copy of the index, signing where the repository signs (§4, 76-97); row `commit` "allow; `--cwd` as below" (`hooks-contract-delta.md:42`), `sdd-cli-delta.md:47`. The gate commit is reworked in the same interface (§5, 107).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-54** `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-020-bash-guard-decision.md:36` › `C008-T-020` — CHG-008 ports `decideBash` to Rust, "`--cwd` checks" included; its acceptance row `.sdd/008-rust-switch-assessment/10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md:233` runs `sdd trace 001 --write --cwd pkg` with cwd "." (a relative folder under the root). A changed rule is a new row of the parity corpus there.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-55** `SAFETY.md:65` › `-` — layer 3 states the `--cwd` rule (65-66), the words that run (68-72, with Git Bash paths "where the guard judges a path (the script, `--cwd` of a writing subcommand, Serena's data folder)") and limits (74-77): the guard "does not stop programs that your own git configuration names (an external diff, a text converter, a file monitor)". The evidence line (86-87) still says 277 cases; the path guard evidence says 256 hook inputs (41).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-56** `.sdd/_living/CAP-cli-distribution.md:150` › `C002-REQ-521` — "`--cwd` of a writing `sdd` subcommand confined to the repository": the folder resolves to the repository root or under it, else `GUARD-BASH-001`; the rationale says subcommands that write no file keep `--cwd` unrestricted (BG-019).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-57** `.sdd/_living/CAP-cli-distribution.md:112` › `C002-REQ-517` — Serena commands: data folder outside the repository; the words after `--` are Serena's (`C002-IF-008` §1.1, in `.sdd/_archive/002-multi-platform-targets/10-spec/50-interfaces/hooks-contract-delta.md:75`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-58** `.sdd/_living/CAP-packaging-safety.md:103` › `C001-REQ-1103` — path guard: below `.sdd/` or the agent's memory folder, with `C001-REQ-1104` (135) for normalisation; neither names a file name; `C002-REQ-503` (159) is the allowlist.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-59** `.sdd/_living/CAP-packaging-safety.md:914` › `C013-REQ-104` — the places of a path judged: script, `--cwd` of a writing subcommand, Serena data folder (923-927); `C013-REQ-109` (1471) refuses a script below `.sdd` or `.claude/agent-memory` "wherever these folders lie"; its rationale already names a nested repository and `.claude/worktrees/a/.sdd/` as places where another agent can write, and "costs no command of today".
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-60** `.sdd/_living/CAP-cross-target-verification.md:272` › `C002-REQ-607` — corpus cases for the new risks; the rows "writing sdd subcommand with --cwd outside / inside the repository root" (301-302, 312) say what the corpus must hold; `C002-REQ-606` (113) replays it against each mechanism, `C002-REQ-627` (1422) lists cases not replayed.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-61** `.sdd/_living/CAP-sdd-mcp-server.md:10` › `C002-REQ-401` — MCP writes confined to `.sdd/`; `C002-REQ-405` (136) commands confined to the allowlist by the same core.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-62** `.sdd/_living/CAP-opencode-target.md:109` › `C002-REQ-206` — OpenCode edits confined to `.sdd/` by permissions; `C002-REQ-207` (144) shell commands confined to the allowlist by permissions.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-63** `.sdd/_constitution/glossary.md:153` › `-` — the glossary rows "Repository root" and "`--cwd` option" state the rule of `C002-REQ-521` in words; a changed rule changes both.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-64** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/hooks-contract.md:65` › `C001-IF-07` — §3.1 "ripwire forms": a path is "a non-empty word that does not start with `-`" (75), at most one; no living requirement restates it (`C001-REQ-1003` in `.sdd/_living/CAP-code-intelligence.md:101` and the note at 127-129 only point to it). The skill text is "Every verb takes the repository first: `ripwire <repo> <verb>`" (`plugins/architect/skills/code-discovery/SKILL.md:44`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-65** `docs/chg013-evidence.md:194` › `-` — four reports hold 787 of 787 cases (`docs/releases/copilot/0.0.1/replay-copilot-hooks.json`, `…/replay-sdd-mcp-server.json`, `docs/releases/opencode/0.0.1/replay-sdd-mcp-server.json`, `…/replay-opencode-permissions.json` with 338 differing decisions); the release check refuses a report that omits a corpus case (`scripts/release/replay.ts:130`); the reports of 0.0.2 to 0.1.1 are of earlier releases (the 0.1.1 report holds 453 cases, `docs/releases/copilot/0.1.1/replay-copilot-hooks.json:13`). The bundle is rebuilt with `npm run build` (`package.json:12`).
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-66** `.sdd/004-cost-and-token-efficiency/20-plan/handoff.md:45` › `-` — tasks that edit `src/cli/commands.ts`, `src/gate/gate.ts`, `tests/integration/cli/frontend.test.ts`, `tests/guards/writing-commands.test.ts` or `tests/guards/bash-corpus.json` run one after another. Status of CHG-004 tasks on those files: `C004-T-012` blocked (writing row `review-baseline` + three cases, `T-012-change-set-engine.md:35-37`), `C004-T-013` todo (row `pack`, `T-013-input-packs.md:33-34`), `C004-T-014`, `C004-T-015` (`gateApprove`, `T-015-usage-at-gate-events.md:34`), `C004-T-017` todo (all edit `commands.ts`); `C004-T-042` and `C004-T-049` rebuild the bundle; `C004-T-010` and `C004-T-011` (done) were the last to add rows. `C004-T-009` waits for `C004-T-053` and a G0 amendment.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-67** `src/hooks/guard-bash.ts:39` › `ALLOWED` — the deny message lists "--cwd of a writing subcommand only with a folder inside the repository"; that text is pinned by `tests/guards/serena.test.ts:44`, `tests/guards/writing-commands.test.ts:138` and `tests/integration/cli/guard-message.test.ts:38`. Also pinned: the OpenCode rule `sdd *--cwd*` and the `sdd trace 001 --write --cwd ../other-repo` denial in `tests/integration/cap02/permissions.test.ts:140` and `148`.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-68** `tests/guards/bash-corpus.json:7643` › `BG-787` — the corpus holds 787 cases (Grep count of the id key), the last `BG-787`; the next free id is `BG-788`. `.sdd/008-rust-switch-assessment/20-plan/10-strategy.md:120` and the C008 specs name older counts (465, 453, 456) that go stale again.
  - layer: grep · confidence: high · commit: b538fe4 · disclosures: ripwire failed: exit 127; serena failed to connect

## Blast-radius preview

`cwdViolation`: one caller, `decideBash` (E-01); it reads `WRITING_COMMANDS` through `writingCommand`, which `deniedCommand` and `changedPath` also use. `findWorkspace`: callers in the CLI, five hooks and the MCP server (E-19), so a rule placed there reaches every one of them; `findRepositoryRoot`: the guard and four other readers (E-09). `commitApproval`: one caller (`gateApprove`); `readGitHistory`: one (`usage/index.ts`); `gitUser`: two (E-25). The three guard callers (E-02, E-03, E-04) share `decideBash`, so a rule in the core needs no per-caller change; a rule in `run.ts` would reach every `sdd` call but has no notion of the caller (E-18). Touched hotspots: `src/hooks/guard-bash.ts` (743 lines), `tests/guards/bash-corpus.json` (787 cases), the bundle `plugins/architect/scripts/sdd.mjs` and the four reports (E-65).

## Gaps stated

- ripwire itself was not read or run (absent): what it does with a path, a web address, a config file in the folder, or a `.git` there is the seed's reading of version 0.6.5 and unchecked here.
- git and ast-grep behaviour on a nested repository or a config file in the folder (`sgconfig.yml` is read from the folder where ast-grep runs, not from the path words) is from general knowledge, untested (E-39).
- Whether a skill or agent text sends an Architect agent to a folder below `.sdd/` was searched by pattern only (E-40, E-51); the transcripts of earlier evals were not read in full.
