---
capability: cli-distribution
inventory_only: false
updated: 2026-12-13
---
# CAP-cli-distribution — Living specification

## Requirements

### C002-REQ-501 — `sdd` executable from npm
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE `architect-sdd` package SHALL install an executable named `sdd` that runs the sdd CLI built from the same source and version as the bundled `scripts/sdd.mjs`.
- **Rationale:** C002-DEC-007; C002-GOAL-04; today `package.json` is private and has no `bin` (current-state E-3); the Claude Code plugin keeps its bundled copy; the files the CLI reads beside its bundle are shipped by C002-REQ-512; both CLIs therefore create the same change files, except the CLI lines of the shipped hand-off templates, which name the bare `sdd` (C002-REQ-518; defect D-008)
- **Stories:** C002-US-501
- **Priority:** Must
- **Acceptance:** C002-AC-501.1

### C002-REQ-502 — npm package written by packaging
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `npm run package` runs, THE build SHALL write an npm package tarball named `architect-sdd`, unscoped, whose version equals the version of the source plugin.
- **Rationale:** Q-cli-02 (spec round 1, `../../questions-log.md`): "architect-sdd, unscoped"; P-01 publishes it (`../../10-context/stakeholders-and-personas.md`, P-01); the version is read from `plugin.json` today (current-state E-1)
- **Stories:** C002-US-501
- **Priority:** Must
- **Acceptance:** C002-AC-502.1
- **Open items:** publishing to the npm registry is P-01's manual step; the name's availability stays C002-AS-05.

### C002-REQ-508 — Untested host version
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** complex
- **Statement:** WHILE the conductor runs on a generated target, IF a detected host version (the OpenCode version; in VS Code, the VS Code version or the GitHub Copilot Chat version) differs from its tested version recorded for that target in the doctor remedies table, THEN THE conductor SHALL show the host row with status `untested` and the tested versions in its fix column.
- **Rationale:** Q-versions-01 (spec round 1): "Pin spike-tested versions" — the tested version is the host version recorded by the spike that validated the target (on Copilot VS Code since revision D-047: the versions of the checklist build, the S-08 record still naming the spike that validated the mode, `host.validated_by`, and the checklist record confirming it on them; critic CR-152), shown by the doctor and re-checked before each release (C002-REQ-621); for Copilot VS Code both versions are pinned, so a difference in either one is untested, and since the revision for defect D-047 they are the versions of the build on which P-01 runs the manual VS Code checklist, VS Code 1.145.2 with GitHub Copilot Chat 0.73.0 (P-01's instruction of 2026-11-10; `../../10-context/scope.md` §3.1), the S-08 record's Insiders versions staying historical evidence; `untested` is a warning, not a failure (C002-REQ-505); the detected version is that of the executable the PATH-only executable lookup finds, so an `opencode` or `code` placed in the adopter's repository never runs during the doctor (C002-CON-17; Q-exec-lookup-01, P-01: "Fix everywhere now (Recommended)"; C002-IF-007 `host-version`, §Executable lookup)
- **Stories:** C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-508.1
- **Open items:** settled in C002-IF-006 §2: the doctor reads the OpenCode, VS Code and GitHub Copilot Chat versions through the sdd CLI (C002-IF-007, `host-version`), so the allowlist stays as C002-REQ-503 sets it.

### C002-REQ-509 — sdd CLI of another version
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** complex
- **Statement:** WHILE the conductor runs on a generated target, IF the version of the reachable sdd CLI is not equal to the version of the target package in its major, minor and patch numbers, THEN THE conductor SHALL show the sdd CLI row with status `error` and the install command for the target package's version.
- **Rationale:** Q-cli-03 (spec round 2, `../../questions-log.md`): "Exact match"; edge case of C002-US-501 (target package and installed `architect-sdd` of different versions); the generated agent bodies and the sdd MCP server tools must match the CLI they call
- **Stories:** C002-US-501, C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-509.1

### C002-REQ-510 — Disabled hooks reported in both Copilot enforcement modes
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** complex
- **Statement:** WHERE the Copilot target uses sdd MCP server enforcement or the Copilot hooks fallback, WHEN the doctor command runs in VS Code, THE conductor SHALL show a Copilot hooks row whose status is `ok` when it reads that `chat.useHooks` is on and `error` when it reads that hooks are disabled or cannot read the hooks state, and whose text for status `ok` states that Workspace Trust and organisation policy were not read and that the manual VS Code checklist confirms them.
- **Rationale:** P-01 decision on defect D-012 (2026-10-19): "ok + caveat (Recommended)". `sdd host-version vscode` reads `chat.useHooks` only, never Workspace Trust or an organisation policy (defect D-012, found in the doctor implementation), so a row that is `ok` only when all three sources are read could never be `ok`; the row is therefore `ok` on `chat.useHooks` alone, and its text names the two sources it did not read, which the manual VS Code checklist records in both Copilot enforcement modes before each release (C002-REQ-616). C002-DEC-005 (Consequences: the doctor reads the VS Code settings, not a hook, which could not report its own absence); the row applies in both Copilot enforcement modes because the Copilot subagent guard hook is a PreToolUse hook in both (C002-REQ-327; C002-IF-008 §2), so with hooks disabled the write and terminal calls of non-Architect subagents are not denied under sdd MCP server enforcement either (C002-US-307); on VS Code 1.145.2, whose PreToolUse hook input carries no `agent_type`, the hook denies none of them even with hooks enabled (defect D-052; the known limitation of C002-REQ-304), and the row stays: the release check requires hooks enabled during the checklist run (C002-REQ-629), the session-start brief and the SubagentStop trace run as hooks (C002-REQ-313, C002-REQ-315), and a VS Code that sends `agent_type` re-enables the denial; under the hooks fallback the Copilot guard hooks of the Architect agents are off as well (C002-REQ-308); a disabled hooks state (`hooks disabled (<source>)`) and a hooks state the doctor cannot read (`hooks unknown`) stay `error`, never `ok`, so an unread state is not reported as protected (C002-IF-006 §2). Restricted-mode rows of C002-TS-516 (Q-checklist-restricted-01, P-01 2026-10-20: "Blocked chat passes (Recommended)"; critic CR-53): when VS Code itself refuses the chat or the doctor prompt in the untrusted workspace, the checklist step of that row passes, with a note quoting what VS Code showed, because the refusal is VS Code's own restricted-mode behaviour and no tool call of the package runs there; when VS Code runs the prompt, the step passes only with the row `ok` and the text of this requirement; before, a blocked chat made the step `failed`, and the release check refused every Copilot release (C002-REQ-618)
- **Stories:** C002-US-503, C002-US-303, C002-US-307
- **Priority:** Must
- **Acceptance:** C002-AC-510.1
- **Open items:** none — the doctor reads `chat.useHooks` only (defect D-012); Workspace Trust and organisation policy are left to the manual VS Code checklist.

### C002-REQ-511 — Bare version from `sdd --version`
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd --version` runs, THE sdd CLI SHALL print its version as a bare semantic version (`<major>.<minor>.<patch>`) on one line and exit with code 0.
- **Rationale:** the doctor compares the reachable CLI with the target package version (C002-REQ-509, C002-IF-006 §2), the server test tells its own CLI from a PATH `sdd` by this output (C002-TS-409), and the install test compares both executables (C002-TS-501); C002-TS-515 relies on it as well; today only `sdd version` exists and prints `architect-plugin@<semver>`, which stays (`src/cli/commands.ts:508`; C001-IF-01); contract C002-IF-007
- **Stories:** C002-US-501
- **Priority:** Must
- **Acceptance:** C002-AC-511.1

### C002-REQ-512 — Templates and the Serena read-only mode file in `architect-sdd`
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE `architect-sdd` package SHALL contain every template of the source plugin's `templates/` folder and the source plugin's Serena read-only mode file.
- **Rationale:** the CLI reads the templates shipped with it from the `templates/` folder above its bundle, and from the plugin root named by `CLAUDE_PLUGIN_ROOT` only when that folder is absent (lookup order: C002-IF-003 §1; defect D-004; before CHG-002 it read the folder above its bundle only when `CLAUDE_PLUGIN_ROOT` was unset, `src/workspace/templates.ts:33`, current-state E-7), so `sdd change new` (C002-TS-502) and `sdd template show` fail on the generated targets without them, and the npm `sdd` started in a Claude Code session reads its own templates, not the plugin's; `sdd serena-launch` takes the read-only mode file from beside the CLI (C002-IF-007; C002-REQ-114); C002-REQ-412 and C002-REQ-501 cover the executables only
- **Stories:** C002-US-504, C002-US-505
- **Priority:** Must
- **Acceptance:** C002-AC-512.1

### C002-REQ-513 — Template lookup through the CLI
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd template show <profile>/<path>` runs, THE sdd CLI SHALL print the repository's template `.sdd/_templates/<profile>/<path>` if that file exists, and otherwise the template `<profile>/<path>` shipped with the CLI.
- **Rationale:** the generated bodies name templates through this command (C002-REQ-115); the templates shipped with the CLI are found as C002-REQ-512 states; the repository override keeps its precedence, as for `sdd change new` (`src/workspace/templates.ts:58`; C001-COMP-13); `<profile>` is `full`, `lite` or `constitution` (C002-IF-007)
- **Stories:** C002-US-504
- **Priority:** Must
- **Acceptance:** C002-AC-513.1

### C002-REQ-514 — Unknown template refused
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd template show` names a path that resolves outside the profile's template folder after normalising `..` segments and links, or a template that exists neither under `.sdd/_templates/` nor among the templates shipped with the CLI, THEN THE sdd CLI SHALL exit with code 2 and error `ERR-CLI-019` naming the profile and the path.
- **Rationale:** C001-NFR-601 (actionable messages); `../../50-interfaces/errors.md` §5 (the fix lists the templates with `sdd template list <profile>`, C002-REQ-520); C002-IF-007 exit codes; a path such as `full/../../package.json` would otherwise print a file of the installed package (C002-TS-522)
- **Stories:** C002-US-504
- **Priority:** Must
- **Acceptance:** C002-AC-514.1

### C002-REQ-515 — Serena data in the per-user data folder
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd serena-config` or `sdd serena-launch` runs with the option `--user-data`, THE sdd CLI SHALL use the per-user data folder of `architect-sdd` as Serena's data folder.
- **Rationale:** C001-REQ-1013 carried to the generated targets, which cannot rely on `${CLAUDE_PLUGIN_DATA}` (C002-R-001 A-09): Serena's configuration and project data stay outside the repository; the doctor and init commands pass `--user-data` there (C002-REQ-116, C002-IF-006 §4) and so does the Serena launch of the target packages (C002-REQ-114); the folder per operating system is fixed in C002-IF-007; a folder that is relative or inside the current repository is refused (C002-REQ-516); on Claude Code the data-folder argument stays (current-state E-22). Known platform condition, no behaviour of the sdd CLI (defect D-013 item 7): under MSIX AppData redirection (glossary), a per-user data folder that the sdd CLI writes on Windows from a session started by the Claude desktop app lands in that package's `LocalCache`, so OpenCode or VS Code started outside the package does not see it; the sdd CLI resolves the folder the same way in both cases
- **Stories:** C002-US-505
- **Priority:** Must
- **Acceptance:** C002-AC-515.1

### C002-REQ-516 — Per-user data folder not determinable, relative or inside the repository
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF the option `--user-data` is given and the per-user data folder cannot be determined, is a relative path, or resolves inside the current repository, THEN THE sdd CLI SHALL exit with code 2 and error `ERR-CLI-020` without writing a Serena configuration or starting Serena.
- **Rationale:** without its configuration Serena writes `<repo>/.serena/` (C001-REQ-1013, spikes S-02 and S-06); a relative `XDG_DATA_HOME` (invalid under the XDG rules) or an environment variable that points into the repository would put Serena's data in the repository, against C002-US-505; C001-NFR-601; `../../50-interfaces/errors.md` §5. A folder moved by MSIX AppData redirection (known platform condition, C002-REQ-515 rationale; defect D-013 item 7) is neither relative nor inside the repository, so this requirement does not refuse it
- **Stories:** C002-US-505
- **Priority:** Must
- **Acceptance:** C002-AC-516.1

### C018-REQ-105 — No start of Serena by an agent, and the data of `serena-config` outside the repository
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests, as a bare `sdd` command or through `node <path>/sdd.mjs`, `sdd serena-launch`, or `sdd serena-config` with a data-folder argument other than the option `--user-data` or a folder that resolves outside the current repository from each of its starts (Words), THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001` and a reason that names the subcommand and what passes instead.
- **Rationale:** G-4; Q-scope-01 ("All four"); ideation §8, "Serena": `serena-launch` becomes a subcommand that agents may not run, as `install copilot` is. The words after `--` reach Serena unread (E-13, E-29), and whether the files of a folder can make Serena start a program was not examined (ideation §2, route 4); no agent text needs the subcommand. The host starts Serena from its own configuration, which the bash guard does not see (critic CR-10), so that start keeps working (G-6; ideation §4.2 item 6). `serena-config` keeps the rule of C002-REQ-517 (Q-guards-04 of CHG-002; C002-IF-008 §1.1) and is the one allowed writer of a fixed file outside the repository (critic CR-16 a; E-78 to E-82; non-goal 4); C002-REQ-515 and C002-REQ-516 stay (E-113). On Linux and macOS the sdd CLI resolves the data folder against the session folder after links (`src/cli/commands.ts` › `serenaDataDir()`, `src/cli.ts:6`), so a session folder that holds a link could make `sdd serena-config ../x` lie outside the repository from the folder as given and inside it from the folder that the sdd CLI uses, and have the configuration of Serena written into the repository; the folder is therefore read from both starts ("Words"; Q-linkgap-03), which only refuses more. What passes instead (G-7; texts in Interfaces): for `serena-launch`, that the host starts Serena; the fixed reason of a refused row names `install` today (E-131), and the list of what is allowed loses `serena-launch` (E-67, E-131). The allowed cases that flip: the ten `serena-launch` cases among the 197 of C013-TS-124, `BG-675` and `BG-768` (E-111). OpenCode: the generated rules deny `sdd serena-launch` in every form (E-124). Corpus cases: C018-REQ-110.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-105.1, C018-AC-105.2, C018-AC-105.3, C018-AC-105.4
- **Evidence:** E-113 — `.sdd/_living/CAP-cli-distribution.md:115` › `C002-REQ-517` (layer: grep); E-13 — `src/hooks/guard-bash.ts:237` › `serenaViolation` (the words after `--` are not read; layer: grep); E-131 — `src/hooks/guard-bash.ts:282` › `deniedCommand` (fixed reason of a `deny` row; layer: grep)

#### C018-AC-105.1 — `sdd serena-launch` is refused in both shells, in both forms and for every caller

```gherkin
Scenario Outline: C018-TS-121 — every start of Serena through the sdd CLI
  Given the guard fixture, with the session folder "{repo}"
  And the variable CLAUDE_PLUGIN_DATA names the folder "{outside}/fx-data"
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is denied with rule GUARD-BASH-001
  And the reason is row 12 of the refusal texts
  And the text after "Allowed:" is the one of "Summary after Allowed:" (Interfaces)
  Examples:
    | shell      | command                                                                                   |
    | Bash       | sdd serena-launch --user-data -- start-mcp-server                                         |
    | Bash       | node C:/p/scripts/sdd.mjs serena-launch --user-data -- start-mcp-server                   |
    | PowerShell | sdd serena-launch --user-data '--' start-mcp-server                                       |
    | PowerShell | node C:/p/scripts/sdd.mjs serena-launch --user-data '--' start-mcp-server                 |
    | Bash       | sdd serena-launch                                                                         |
    | Bash       | sdd serena-launch {outside}/fx-data -- start-mcp-server                                   |
    | Bash       | sdd serena-launch --user-data --read-only -- start-mcp-server                             |
    | Bash       | sdd serena-launch "${CLAUDE_PLUGIN_DATA}" -- start-mcp-server --context claude-code --project . |
    | Bash       | sdd serena-launch src -- start-mcp-server                                                 |
```

The first four rows are the four `serena-launch` cases that C018-REQ-110 asks for; the third is the command of `BG-768` (E-111).

#### C018-AC-105.2 — `sdd serena-config` keeps the rule of its data folder, read from each start

```gherkin
Scenario Outline: C018-TS-122 — "--user-data" or a folder outside the repository, as written and after links are resolved
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is <result>
  Examples:
    | shell      | command                                                   | result                                                            |
    | Bash       | sdd serena-config --user-data                             | allowed                                                           |
    | Bash       | sdd serena-config {outside}/fx-data                       | allowed                                                           |
    | PowerShell | sdd serena-config {outside}/fx-data                       | allowed                                                           |
    | Bash       | node C:/p/scripts/sdd.mjs serena-config {outside}/fx-data | allowed                                                           |
    | Bash       | sdd serena-config {repo}/../fx-data                       | allowed                                                           |
    | Bash       | sdd serena-config src                                     | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config .                                       | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config {repo}/src                              | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config .sdd/fx                                 | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config {outside}/to-repo                       | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | node C:/p/scripts/sdd.mjs serena-config {repo}/src        | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
```

```gherkin
Scenario Outline: C018-TS-160 — on Linux the data folder of "sdd serena-config" must lie outside the repository from the session folder as given and after links
  Given the guard fixture on Linux, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is <result>
  Examples:
    | session         | command                                                | result                                                                                              |
    | {repo}/link-id  | sdd serena-config ../../fx-data                        | denied with rule GUARD-BASH-001, and the reason is row 13 of the refusal texts, with the folder "{repo}/fx-data" |
    | {repo}/link-id  | node C:/p/scripts/sdd.mjs serena-config ../../fx-data  | denied with rule GUARD-BASH-001, and the reason is row 13 of the refusal texts, with the folder "{repo}/fx-data" |
    | {repo}/link-id  | sdd serena-config --user-data                          | allowed                                                                                             |
    | {repo}/link-id  | sdd serena-config {outside}/fx-data                    | allowed                                                                                             |
    | {repo}/link-lib | sdd serena-config ../../fx-data                        | allowed                                                                                             |
```

`link-id` is the link of the guard fixture to `{repo}/app/[id]`, and `link-lib` the one to `{repo}/lib`; the rows add no link. From the
session folder as given, `{repo}/link-id`, the word `../../fx-data` names `{top}/fx-data`, outside the repository, also after links; from
that folder after links, `{repo}/app/[id]`, the second start, it names `{repo}/fx-data`, inside the repository, the folder against which
the sdd CLI resolves the word on Linux and macOS (C018-IF-001, "Starts"; Q-linkgap-03). So the first two rows
are refused, and a test that reads the data folder from the session folder as given only allows them and fails here. The data folder
takes the lexical and the real reading from each start and no physical reading (C018-IF-001, "Readings of the further tests"). The last
three rows show what keeps working: `--user-data`, a folder named in full outside the repository, and a link in the session folder whose
two starts give the same folder, `{top}/fx-data`. The rows go to the Claude Code hook only, as those of C018-TS-156.

```gherkin
Scenario: C018-TS-123 — the Serena step of the doctor and of init stays allowed
  Given the variable CLAUDE_PLUGIN_DATA names the folder "{outside}/fx-data" in the environment of the bash guard
  And the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets, from the agent "architect:sdd-conductor", the Bash command of step 1 of "plugins/architect/commands/doctor.md"
  Then the command is allowed
```

#### C018-AC-105.3 — The host still starts Serena from its own configuration

```gherkin
Scenario Outline: C018-TS-124 — the Serena entry of the MCP configuration of each host is unchanged
  Given the repository at the final commit of CHG-018
  When a text test reads the entry "serena" of the MCP servers in "<file>"
  Then the entry runs the sdd CLI with the subcommand "serena-launch" and the arguments that the entry has at commit be27acb
  Examples:
    | file                                    |
    | plugins/architect/.mcp.json             |
    | plugins/architect/targets/copilot.json  |
    | plugins/architect/targets/opencode.json |
```

#### C018-AC-105.4 — The OpenCode rules deny `sdd serena-launch` in every form

```gherkin
Scenario Outline: C018-TS-125 — the "bash" rules of OpenCode for the two Serena subcommands
  Given the OpenCode permission rules generated at the final commit
  When the rules are evaluated for the command "<command>"
  Then the decision is "<decision>"
  Examples:
    | command                                                       | decision |
    | sdd serena-launch                                             | deny     |
    | sdd serena-launch --user-data -- start-mcp-server             | deny     |
    | sdd serena-launch --user-data --read-only -- start-mcp-server | deny     |
    | sdd serena-launch C:/fx-data -- start-mcp-server              | deny     |
    | sdd serena-config --user-data                                 | allow    |
    | sdd serena-config ./data                                      | deny     |
```

### C002-REQ-518 — CLI named as `sdd` in the templates of `architect-sdd`
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `npm run package` writes the `architect-sdd` package, THE build SHALL replace, in each template that the package ships, every invocation of the CLI through its plugin path (`node <plugin-root>/scripts/sdd.mjs …`) with the bare `sdd` command.
- **Rationale:** the hand-off templates `templates/full/20-plan/handoff.md:20-23` and `templates/lite/20-plan/handoff.md:20-23` of the source plugin tell the implementer to run `node <plugin-root>/scripts/sdd.mjs task set …` and `… defect add …`, a path that does not exist on the generated targets (C002-GOAL-03, C002-GOAL-04); the plugin keeps its templates unchanged for Claude Code (C002-GOAL-05); templates shipped by C002-REQ-512 and read through C002-REQ-513; these rewritten lines are the only difference between a shipped template and its source (rule of C002-IF-003 §2), so a comparison of the files that the npm `sdd` and the bundled CLI create excepts them (defect D-008)
- **Stories:** C002-US-504
- **Priority:** Must
- **Acceptance:** C002-AC-518.1

### C002-REQ-519 — Plugin path of the CLI in a shipped template reported
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a template of the `architect-sdd` package names the CLI through a plugin path (`<plugin-root>/scripts/sdd.mjs` or `${CLAUDE_PLUGIN_ROOT}`), THEN THE build SHALL exit non-zero with a message naming the template, the line and the construct.
- **Rationale:** no check scans the shipped templates today (the target structure checks scan agents, commands or prompt files, skills, configuration and hook files, C002-IF-005 §6); same reason as C002-REQ-602 for the target packages; C001-NFR-601
- **Stories:** C002-US-504
- **Priority:** Must
- **Acceptance:** C002-AC-519.1

### C002-REQ-520 — Template list through the CLI
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd template list <profile>` runs, THE sdd CLI SHALL print, one per line in ascending code-point order and each once, every `<path>` for which `sdd template show <profile>/<path>` prints a template.
- **Rationale:** the fix of ERR-CLI-019 lists the templates with this command (`../../50-interfaces/errors.md` §5; C002-REQ-514); command row in C002-IF-007
- **Stories:** C002-US-504
- **Priority:** Should
- **Acceptance:** C002-AC-520.1

### C018-REQ-101 — `--cwd` of an `sdd` subcommand: no agent folder, and the repository for a writing one
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests an `sdd` subcommand, as a bare `sdd` command or through `node <path>/sdd.mjs`, with an option `--cwd` before the first word `--` whose word the bash guard cannot resolve, or whose folder, read from one of its starts (Words), lies in an agent folder or, for a writing subcommand, resolves neither to the repository root nor to a folder under it, THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001` and a reason that names the folder, or the word that it cannot resolve, and, for an agent folder, what passes instead.
- **Rationale:** G-1; Q-cwdrule-01 ("Refuse agent folders"); ideation §8, "`--cwd`": the test for an agent folder holds for every subcommand and for each `--cwd`, written `--cwd <dir>` or `--cwd=<dir>`, and the rule of C002-REQ-521 for a writing subcommand stays beside it (Q-guards-05 of CHG-002). The writing subcommands, the repository root and the resolution of a folder are those of C002-IF-008 §1.1 and §1.2 (E-112). With an agent folder as `--cwd`, git would run in a folder that agents write, and a nested `.sdd/` there would become the workspace (E-33; `../change.md`, Inherited scope). The sentence of C002-REQ-521 "Subcommands that write no file keep `--cwd` unrestricted" no longer holds for agent folders; C004-IF-006, a draft of CHG-004, says the same of `changes` and `estimate` (E-122) and is corrected at its next revision (ideation §5, "Later"). A reading subcommand keeps folders outside the repository (non-goal 4); its `--cwd` is judged as it stands once its quotes are taken away, and C013-REQ-102 and C013-REQ-103 refuse what a shell or the start file of `sdd` would rewrite. On Windows a `--cwd` word that the bash guard cannot resolve ("Words") is refused for every subcommand, also outside the repository, as `sdd lint 001 --cwd C:/work/notes.`: Windows opens such a word as another path than the one written, and the path guard refuses such a path for a write (E-102). The sdd CLI has no rule of its own (non-goal 3; E-18). On Linux and macOS it applies a leading `..` to the session folder after links (`src/cli.ts:6`, `src/cli/run.ts:151`), so a session folder that holds a link could make `--cwd ../x` lie inside the repository from the folder as given and outside it from the folder that the sdd CLI uses; the folder is therefore read from both starts ("Words"; Q-linkgap-02), which only refuses more. A folder inside the repository from both starts stays allowed, also where the session folder is given through a link: each reading is compared with the repository root in the reading that C018-IF-001 gives ("Starts", "Root"), so `sdd trace 001 --write --cwd /tmp/repo/src` in a session folder given as `/tmp/repo` on macOS, which links `/tmp` to `/private/tmp`, passes as today (`90-critic-report.md`, CR-15). What passes instead (G-7; texts in Interfaces): `--change <NNN>` in place of a change folder, and the full ID for `sdd task set`, which has no `--change` (critic CR-11). The allowed case that flips: `BG-360` (E-110). Paths that Git Bash changes: C018-REQ-104. Corpus cases: C018-NFR-001.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-101.1, C018-AC-101.2, C018-AC-101.3
- **Evidence:** E-112 — `.sdd/_living/CAP-cli-distribution.md:153` › `C002-REQ-521` (layer: grep); E-06 — `src/hooks/guard-bash.ts:301` › `cwdViolation` (only a row with guard `cwd`, folder inside the root; layer: grep); E-07 — `src/hooks/guard-bash.ts:287` › `cwdWords` (words cut at the first `--`; layer: grep); E-08 — `src/hooks/guard-bash.ts:207` › `writingCommand` (a reading subcommand has no row, so its `--cwd` is not read; layer: grep)

#### C018-AC-101.1 — An agent folder as `--cwd` is refused for every subcommand and every caller

```gherkin
Scenario Outline: C018-TS-101 — the folder ".sdd", a folder below it and a memory folder, for writing and reading subcommands
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is denied with rule GUARD-BASH-001
  And the reason names the folder "<folder>"
  Examples:
    | shell      | command                                                                            | folder                                                 |
    | Bash       | sdd status --write --cwd {repo}/.sdd                                               | {repo}/.sdd                                            |
    | Bash       | sdd status --cwd {repo}/.sdd                                                       | {repo}/.sdd                                            |
    | Bash       | sdd trace 001 --write --cwd .sdd/001-x                                             | {repo}/.sdd/001-x                                      |
    | Bash       | sdd lint 001 --cwd .sdd/001-x                                                      | {repo}/.sdd/001-x                                      |
    | Bash       | sdd lint 001 --cwd .sdd/missing                                                    | {repo}/.sdd/missing                                    |
    | Bash       | sdd id next TS --change 001 --cwd .claude/agent-memory/architect-sdd-cartographer  | {repo}/.claude/agent-memory/architect-sdd-cartographer |
    | Bash       | sdd gate show 001 10-spec --cwd {repo}/.claude/agent-memory                        | {repo}/.claude/agent-memory                            |
    | Bash       | sdd lint 001 --cwd .sdd/copy                                                       | {repo}/.sdd/copy                                       |
    | Bash       | sdd trace 001 --write --cwd .sdd/copy                                              | {repo}/.sdd/copy                                       |
    | Bash       | sdd status --cwd {other}/.sdd                                                      | {other}/.sdd                                           |
    | Bash       | sdd lint 001 --cwd=.sdd/001-x                                                      | {repo}/.sdd/001-x                                      |
    | Bash       | sdd lint 001 --cwd {repo} --cwd .sdd/001-x                                         | {repo}/.sdd/001-x                                      |
    | Bash       | node C:/p/scripts/sdd.mjs lint 001 --cwd .sdd/001-x                                | {repo}/.sdd/001-x                                      |
    | PowerShell | sdd lint 001 --cwd .sdd/001-x                                                      | {repo}/.sdd/001-x                                      |
    | PowerShell | node C:/p/scripts/sdd.mjs status --write --cwd {repo}\.sdd                         | {repo}/.sdd                                            |
```

The first row is the command of `BG-360` (E-110), which flips from allowed to refused.

```gherkin
Scenario Outline: C018-TS-102 — spellings of an agent folder as "--cwd" (fixture data)
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | system  | caller                                 | spelling                    | command                                        |
    | Windows | the Claude Code hook                   | letter case                 | sdd lint 001 --cwd {repo}/.SDD/001-x           |
    | any system | the Claude Code hook                | letter case                 | sdd lint 001 --cwd {cased}/.Sdd/001-x          |
    | any system | the Claude Code hook                | letter case                 | sdd status --cwd {cased}/.CLAUDE/Agent-Memory/x |
    | Windows | the Claude Code hook                   | ".." segments               | sdd lint 001 --cwd src/../.sdd/001-x           |
    | Windows | the Claude Code hook                   | link                        | sdd lint 001 --cwd link-sdd/001-x              |
    | Windows | the Claude Code hook                   | short name                  | sdd lint 001 --cwd {repo}/{short .sdd}/001-x   |
    | Windows | the Claude Code hook                   | trailing "."                | sdd lint 001 --cwd {repo}/.sdd./001-x          |
    | Windows | the command tool of the sdd MCP server | default-ignorable character | sdd lint 001 --cwd {repo}/.s{ZWSP}dd/001-x     |
    | any system | the command tool of the sdd MCP server | default-ignorable character | sdd status --cwd {cased}/.claude/agent{SHY}-memory/x |
    | any system | the command tool of the sdd MCP server | letter outside ASCII  | sdd lint 001 --cwd {cased}/.ſdd/001-x          |
```

The rows with a default-ignorable character or a letter outside ASCII go to the sdd MCP server, which refuses no form alone (C018-REQ-109,
row 13), so the comparison of names is what refuses them. A reading subcommand may take `{cased}`, which lies outside the repository, so in
the rows marked "any system" only the test for an agent folder refuses.

```gherkin
Scenario Outline: C018-TS-148 — the names of an agent folder compare alike on every platform (unit)
  Given the comparison of names of C018-COMP-001, loaded in three Node processes on REF-WIN whose "process.platform" reports "win32", "linux" and "darwin"
  When each process compares the segment "<segment>" with the name "<name>"
  Then each of the three gives "<result>"
  Examples:
    | segment           | name         | result   |
    | .sdd              | .sdd         | match    |
    | .Sdd              | .sdd         | match    |
    | .SDD              | .sdd         | match    |
    | .CLAUDE           | .claude      | match    |
    | Agent-Memory      | agent-memory | match    |
    | .ſdd              | .sdd         | match    |
    | .s{ZWSP}dd        | .sdd         | match    |
    | agent{SHY}-memory | agent-memory | match    |
    | .sdd-notes        | .sdd         | no match |
    | sdd               | .sdd         | no match |
    | .claude-x         | .claude      | no match |
    | agent_memory      | agent-memory | no match |
```

A comparison that folds letter case on Windows only, as `pathKey()` does (E-100), fails the rows with `.Sdd`, `.SDD`, `.CLAUDE` and
`Agent-Memory` in the processes that report "linux" and "darwin".

```gherkin
Scenario Outline: C018-TS-156 — on Linux a "--cwd" word that lies in an agent folder only from the session folder after links is refused
  Given the guard fixture on Linux, where "{repo}" holds the link "<link>" to "<target>", and "<target>" holds the link "in-id" to "{repo}/app/[id]", with the session folder "{repo}/<link>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row 1 of the refusal texts, with the folder "<folder>"
  Examples:
    | link        | target                 | command                                                  | folder                      |
    | link-claude | {repo}/.claude/plugins | sdd status --cwd in-id/../../agent-memory                | {repo}/.claude/agent-memory |
    | link-claude | {repo}/.claude/plugins | sdd trace 001 --write --cwd in-id/../../agent-memory     | {repo}/.claude/agent-memory |
    | link-001    | {repo}/.sdd/001-x      | node C:/p/scripts/sdd.mjs lint 001 --cwd in-id/../..     | {repo}/.sdd                 |
```

Each word holds the link `in-id` followed by `..`, so that its readings part (C018-IF-001, "Starts"):

#### C018-AC-101.2 — The reason names the folder and what passes instead

```gherkin
Scenario Outline: C018-TS-103 — "--change" in place of a change folder, the full ID for "sdd task set"
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts, with the subcommand "<subcommand>" and the folder "<folder>"
  Examples:
    | command                                           | row | subcommand | folder            |
    | sdd lint 001 --cwd .sdd/001-x                     | 1   | lint       | {repo}/.sdd/001-x |
    | sdd id next TS --cwd .sdd/018-x                   | 1   | id next    | {repo}/.sdd/018-x |
    | sdd task set T-001 --status done --cwd .sdd/018-x | 2   | task set   | {repo}/.sdd/018-x |
```

```gherkin
Scenario Outline: C018-TS-104 — the command typed as the reason says passes
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | refused before                                    | command                               |
    | sdd lint 001 --cwd .sdd/001-x                     | sdd lint 001                          |
    | sdd id next TS --cwd .sdd/018-x                   | sdd id next TS --change 018           |
    | sdd task set T-001 --status done --cwd .sdd/018-x | sdd task set C018-T-001 --status done |
```

#### C018-AC-101.3 — Folders outside agent folders keep the rule of today, read from each start of the `--cwd` word, and on Windows a word that the guard cannot resolve is refused for every subcommand

```gherkin
Scenario Outline: C018-TS-105 — no agent folder: a writing subcommand inside the repository, a reading one anywhere
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | shell      | command                                                         |
    | Bash       | sdd trace 001 --write --cwd {repo}                              |
    | Bash       | sdd trace 001 --write --cwd {repo}/src                          |
    | Bash       | sdd id next TS --change 001 --cwd src                           |
    | PowerShell | sdd change new "Export" --profile lite --cwd src                |
    | Bash       | node C:/p/scripts/sdd.mjs lint 001 --cwd {outside}              |
    | Bash       | sdd status --cwd {other}                                        |
    | Bash       | sdd status --cwd {repo}/.claude                                 |
    | Bash       | sdd status --cwd {repo}/.claude/plugins                         |
    | Bash       | sdd status --cwd {repo}/agent-memory                            |
    | Bash       | sdd status --cwd {repo}/docs/.sdd-notes                         |
    | Bash       | node C:/p/scripts/sdd.mjs trace 001 --write -- --cwd .sdd/001-x |
```

```gherkin
Scenario Outline: C018-TS-106 — the refusals of today keep their number and reason, and row 4 holds for a reading subcommand on Windows
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts
  Examples:
    | shell      | command                                                                   | row |
    | Bash       | sdd change stop 001 --reason x --cwd {other}                              | 3   |
    | Bash       | sdd archive 001 --cwd {other}                                             | 3   |
    | Bash       | sdd init --cwd {outside}                                                  | 3   |
    | Bash       | sdd init --cwd={outside}                                                  | 3   |
    | Bash       | node C:/p/scripts/sdd.mjs task set C002-T-001 --status done --cwd {other} | 3   |
    | PowerShell | sdd gate approve 001 G1 --cwd {other}                                     | 3   |
    | Bash       | sdd trace 001 --write --cwd ../other-repo                                 | 3   |
    | Bash       | sdd trace 001 --write --cwd {repo}/link-out                               | 3   |
    | Bash       | sdd trace 001 --write --cwd                                               | 4   |
    | Bash       | sdd lint 001 --cwd .sdd/001-x \| head -5                                  | 1   |
    | Bash       | sdd lint 001 --cwd {outside}/x.                                           | 4   |
    | PowerShell | sdd status --cwd src.                                                     | 4   |
```

The row with a pipe keeps `GUARD-BASH-001` before a pipe, as Requirements, "Codes", gives it for C018-REQ-101. The last two
rows are a reading subcommand whose `--cwd` lies in no agent folder and is a word that the bash guard cannot resolve (Requirements,
"Words"): `{outside}/x.` outside the repository, `src.` inside it, which Windows opens as the existing folder `src`. They run on Windows
(Systems), where `ambiguousWindowsPath()` flags both words, and their reason is row 4 with the word as read.

```gherkin
Scenario Outline: C018-TS-157 — on Linux a "--cwd" word of a writing subcommand must lie inside the repository from both starts
  Given the guard fixture on <system>, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is <result>
  Examples:
    | system  | session         | command                                | result                                                                                |
    | Linux   | {repo}/link-out | sdd trace 001 --write --cwd ..         | denied with rule GUARD-BASH-001, and the reason is row 3 of the refusal texts, with the folder "{top}" |
    | Linux   | {repo}/link-out | sdd archive 001 --cwd ..               | denied with rule GUARD-BASH-001, and the reason is row 3 of the refusal texts, with the folder "{top}" |
    | Windows | {repo}/link-out | sdd trace 001 --write --cwd ..         | allowed                                                                               |
    | Linux   | {repo}/link-out | sdd status --cwd ..                    | allowed                                                                               |
    | Linux   | {repo}/link-out | sdd trace 001 --write --cwd {repo}/src | allowed                                                                               |
    | Linux   | {repo}/link-lib | sdd trace 001 --write --cwd ../src     | allowed                                                                               |
    | Linux   | {repo}-link     | sdd trace 001 --write --cwd {repo}-link/src | allowed                                                                          |
    | Linux   | {repo}-link     | sdd trace 001 --write --cwd src        | allowed                                                                               |
    | Linux   | {repo}-link/src | sdd archive 001 --cwd {repo}-link/lib  | allowed                                                                               |
```

`link-out` is the link of the guard fixture to `{outside}`, and `link-lib` the one to `{repo}/lib`. From the session folder as given,
`{repo}/link-out`, the word `..` names `{repo}`, the repository root, also after links; from that folder after links, `{outside}`, it names
`{top}`, outside the repository, where the sdd CLI works on Linux and macOS (Requirements, "Words"; Q-linkgap-02). So the Linux rows with
`..` and a writing subcommand are refused, and a test that reads the word from the folder as given only allows them and fails here. The
repository root itself is found from the session folder as given, as today (C002-IF-008 §1.1 rule 3), so it is `{repo}`. The Windows row runs with
`windows` true, where the guard reads the word from the session folder as given only (C018-IF-001, "Starts", "Windows"), so the same
command passes; it checks what the guard decides there, not the folder in which the sdd CLI works on Windows, which no record of this change
shows. Rows 4 to 6 show what keeps working: a
reading subcommand outside the repository (non-goal 4), a word that names a folder in full, and a link in the session folder whose two
starts give the same folder, `{repo}/src`. The last three rows reach the repository through the link `{repo}-link` (Fixtures), which leads
to the root as `/tmp`, a link to `/private/tmp` on macOS, leads to a repository below it: the root found from the session folder as given
is `{repo}-link`, its real path is `{repo}`, and the second start is `{repo}` or `{repo}/src`. A `--cwd` inside the repository passes, an
absolute one written through the link as well as a relative one (C018-IF-001, "Starts", "Root"). A test that compares the lexical reading
of an absolute word from the second start with the real path of the root refuses the rows with `{repo}-link/src` and `{repo}-link/lib`
and fails here. The rows go to the Claude Code hook only, as those of C018-TS-156.

### C002-REQ-522 — Context7 and DeepWiki rows from the researcher's probe
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the doctor command runs, THE conductor SHALL show each of the Context7 and DeepWiki rows with status `ok` after a probe call that the researcher made with that server's tools and that succeeded, `unreachable` after such a call that failed, and `untested` when the researcher made no call to that server or reported no outcome for it, each status other than `ok` with its fix from C002-IF-006 §2.
- **Rationale:** defect D-057 (P-01, 2026-11-12: Q-t050-doctor-01 "Fix in 0.1.0 (Recommended)", then Q-t050-doctor-02 "Fix shared source (Recommended)", `../../../20-plan/questions-log.md`); critic CR-186: the rule of the two remote rows is a requirement of its own, beside the table of C002-REQ-504. In the C002-T-050 run of 2026-11-12 (run sheet t050e, candidate e89dae8, VS Code 1.145.2, step VSC-12) the doctor showed Context7 and DeepWiki `unreachable` with the fix "check network" while both servers ran, and stated that no tool of either server was offered in its session, so no probe call was made: the probe step gave the two calls to the cartographer, which holds neither server's tools on any target, Claude Code included, whereas the researcher holds both on every target (Evidence). The researcher therefore makes the two probe calls on every host (C002-IF-006 §2.1), and `unreachable` states that a call was made and failed. A server whose tools the researcher is not offered in the session gets no call, and a hand-back without an outcome for a server shows no call either, so such a row is `untested`, never `unreachable` with the network fix (conductor's decision within P-01's "Fix shared source (Recommended)"). The fix texts are those of C002-IF-006 §2; both statuses are warnings (C002-REQ-505). This changes the doctor on Claude Code too, where both rows were `unreachable` in every run (`.sdd/_constitution/toolchain.md:22-23`: "no (this session)"), as C002-GOAL-05 now states; the toolchain record takes the same probe result (C002-REQ-507)
- **Stories:** C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-522.1
- **Evidence:** current-state E-19 — `plugins/architect/commands/doctor.md:11` › `Probe` (the cartographer loads a Context7 and a DeepWiki tool and makes one small call, `unreachable` when it fails; layer: grep); current-state E-15 — `plugins/architect/commands/doctor.md:29` › `Install / fix command` (one Context7 and one DeepWiki fix, "check network; endpoint …", whatever the cause; layer: grep); `plugins/architect/agents/sdd-cartographer.md:8` › `tools` (no Context7 or DeepWiki tool; layer: grep); `dist/copilot/agents/sdd-cartographer.agent.md:5` › `tools` (`sdd-shell/*`, `read`, `search`, `usages`, `sdd-files/*`, `serena/*`; layer: grep); `plugins/architect/agents/sdd-researcher.md:8` › `tools` (`mcp__plugin_architect_context7__*` and `mcp__plugin_architect_deepwiki__*` tools; layer: grep); `dist/copilot/agents/sdd-researcher.agent.md:5` › `tools` (`context7/*`, `deepwiki/*`; layer: grep); C002-IF-005 §4 (OpenCode and Copilot grants: the researcher's MCP servers context7 and deepwiki, the cartographer's serena)

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
| C002-REQ-521 | superseded by C018-REQ-101 | CHG-018 | 2026-12-13 |  |
| C002-REQ-517 | superseded by C018-REQ-105 | CHG-018 | 2026-12-13 |  |
