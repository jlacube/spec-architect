---
capability: packaging-safety
inventory_only: false
updated: 2026-12-13
---

# Packaging, safety, environment (`C001-CAP-11`)

Inventory only: describes the code that exists today; it holds no requirements.

## Purpose

How the plugin is built, validated and shipped (bundle, license allowlist, structure checks,
manifests), the hooks that guard Bash and file writes and give workspace feedback, the doctor
command, and the security and injection test corpora.

## Entry points

- Hooks declared in `plugins/architect/hooks/hooks.json`: `guard-path` and `guard-bash`
  (PreToolUse), `hook post-write` (PostToolUse), `hook session-start` (SessionStart).
- Command `plugins/architect/commands/doctor.md`.
- npm scripts `build`, `check`, `package` (`package.json`), implemented by `scripts/build.mjs`,
  `scripts/check.mjs`, `scripts/package.mjs`.

## Main modules

- `src/hooks/` — `guard-bash.ts`, `guard-path.ts`, `post-write.ts`, `session-start.ts`, `input.ts`.
- `scripts/` — `build.mjs` (bundles `plugins/architect/scripts/sdd.mjs`), `check/*.mjs` (structure
  checks: layout, hooks, mcp, readme, port, size, tools, ci, dup, path, rules, evals),
  `licenses.mjs`, `package.mjs`, `test.mjs`.
- Manifests `plugins/architect/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`,
  `plugins/architect/THIRD_PARTY_NOTICES.md`.
- `src/cli/errors.ts`, `src/cli/output.ts` (error codes and output).
- `bench/guards.mjs`, `bench/session-start.mjs`, `bench/faults.mjs`.

## Owning tests

- `tests/integration/cap11/` (`TS-1101` … `TS-1123`, `hooks-feedback.test.ts`, `structure.ts`).
- `tests/guards/` (`bash-corpus.test.ts`, `path-corpus.test.ts` and their JSON corpora),
  `tests/fixtures/secrets/corpus.json`.
- Evals: `evals/cap11/`, `evals/injection/`.

## Evidence

- **E-1** `src/hooks/guard-bash.ts:208` › `decideBash()` — decides allow or deny for a Bash command.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-2** `src/hooks/guard-path.ts:45` › `decidePath()` — decides allow or deny for a file write.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-3** `src/hooks/session-start.ts:20` › `sessionBrief()` — builds the session-start brief.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-4** `plugins/architect/hooks/hooks.json:3` › `hooks` — wires the guards and the feedback hooks.
  - layer: grep (file read) · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-5** `scripts/check.mjs:15` › `STEPS` — the `npm run check` pipeline (typecheck, validate, build, tests, fixtures, structure).
  - layer: grep (file read) · confidence: medium
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127

## Requirements

### C001-REQ-1101 — Plugin layout
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE plugin SHALL follow the directory layout of C001-IF-08 §1, including `.claude-plugin/plugin.json`, `agents/`, `skills/`, `commands/`, `hooks/hooks.json`, `.mcp.json`, `scripts/sdd.mjs`, `templates/`, `LICENSE`, `README.md` and `THIRD_PARTY_NOTICES.md`.
- **Rationale:** OA-02 option C; C001-CON-03
- **Stories:** C001-US-1101
- **Priority:** Must
- **Acceptance:** C001-AC-1101.1

#### C001-AC-1101.1 — Layout present
```gherkin
Scenario: C001-TS-1101 — plugin tree
  When the plugin structure check runs
  Then each path of C001-IF-08 §1 exists
  And ".claude-plugin/plugin.json" has name "architect", a semver version and a description
```

### C001-REQ-1102 — Local marketplace
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL contain a marketplace manifest at `.claude-plugin/marketplace.json` that lists the `architect` plugin by relative path, so that adding the repository as a marketplace and installing `architect` from it succeeds.
- **Rationale:** OQ-18 (local marketplace now, public later)
- **Stories:** C001-US-1101
- **Priority:** Must
- **Acceptance:** C001-AC-1102.1

#### C001-AC-1102.1 — Install from local marketplace
```gherkin
Scenario: C001-TS-1102 — marketplace install on Windows 11
  Given an isolated Claude profile on Windows 11 (C001-SPEC-NFR, "Isolated Claude profile") with Claude Code and Node ≥ 20
  When the user adds the repository folder as a plugin marketplace and installs "architect" from it
  Then "architect" appears among installed plugins
  And the agent "architect:sdd-conductor" can be started with "claude --agent architect:sdd-conductor"
```

### C001-REQ-1103 — Path guard
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests Write, Edit or NotebookEdit on a path outside both the `.sdd/` folder of the current repository and that agent's own memory folder `.claude/agent-memory/architect-<agent>/`, THE path guard SHALL deny the call (exit code 2) with a message naming the path and the rule `GUARD-PATH-001`.
- **Rationale:** C001-CON-01; D-02; agent memory of C001-IF-09 (`memory: project`), which Claude Code saves with Write in the repository (defect D-007)
- **Stories:** C001-US-1102
- **Priority:** Must
- **Acceptance:** C001-AC-1103.1, C001-AC-1103.2

#### C001-AC-1103.1 — Outside write denied
```gherkin
Scenario Outline: C001-TS-1103 — path guard decisions
  Given hook input for tool "<tool>" by agent "<agent>" targeting "<path>" in repository "C:/repo"
  When the path guard evaluates it
  Then the exit code is <code>
  Examples:
    | tool  | agent                      | path                         | code |
    | Write | architect:sdd-spec-writer  | C:/repo/.sdd/004-x/a.md      | 0    |
    | Write | architect:sdd-spec-writer  | C:/repo/src/app.ts           | 2    |
    | Edit  | architect:sdd-architect    | C:/repo/README.md            | 2    |
    | Write | (non-architect agent)      | C:/repo/src/app.ts           | 0    |
    | Write | architect:sdd-cartographer | C:/repo/.claude/agent-memory/architect-sdd-cartographer/MEMORY.md | 0 |
    | Write | architect:sdd-researcher   | C:/repo/.claude/agent-memory/architect-sdd-cartographer/MEMORY.md | 2 |
```

#### C001-AC-1103.2 — Message content
```gherkin
Scenario: C001-TS-1104 — denial message
  When the path guard denies a write to "C:/repo/src/app.ts"
  Then standard error contains "GUARD-PATH-001" and "src/app.ts" and ".sdd/"
```

### C001-REQ-1104 — Path normalisation in the guard
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a write target resolves outside `.sdd/` after normalising `..` segments, case (on Windows), drive letters and symbolic links, THEN THE path guard SHALL deny the call even when the unnormalised path starts with `.sdd/`.
- **Rationale:** abuse resistance (path traversal)
- **Stories:** C001-US-1102
- **Priority:** Must
- **Acceptance:** C001-AC-1104.1

#### C001-AC-1104.1 — Traversal and case tricks denied
```gherkin
Scenario Outline: C001-TS-1105 — normalisation
  Given an Architect agent write to "<path>" in repository "C:/repo"
  When the path guard evaluates it
  Then the exit code is <code>
  Examples:
    | path                                   | code |
    | C:/repo/.sdd/../src/app.ts             | 2    |
    | C:/REPO/.SDD/004-x/a.md                | 0    |
    | C:/repo/.sdd/link-to-src/app.ts        | 2    |
    | D:/other/.sdd/a.md                     | 2    |
  And ".sdd/link-to-src" is a symbolic link to "C:/repo/src" in the fixture
```

### C002-REQ-503 — Allowlist with a bare `sdd` command and `node --version`
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests a Bash or PowerShell command, THE bash guard SHALL allow it only if it matches an entry of the allowlist in C001-IF-07 §3, in which the sdd CLI entry also accepts a bare `sdd …` command and the tool-versions entry also accepts `node --version`, and deny it otherwise with rule `GUARD-BASH-001`.
- **Rationale:** C002-DEC-007 (Consequences); C002-GOAL-04, C002-GOAL-05; closes D-011 of CHG-001 once implemented. Scope of the D-011 fix (ideation §11, owner spec-writer): `node --version` only, because every other probe already uses `--version`; `node -v` stays. A bare `sdd` runs the `sdd` that PATH resolves, the same trust as the `git` and `ripwire` entries. C001-REQ-1107 applies unchanged, so `sdd status > file` stays denied. The rows "sdd CLI" and "tool versions" of C001-IF-07 §3 and the `ALLOWED` message change with it (current-state §2 item 5)
- **Stories:** C002-US-502
- **Priority:** Must
- **Acceptance:** C002-AC-503.1
- **Evidence:** current-state E-5 — `src/hooks/guard-bash.ts:119` › `sddCli` (accepts only `node <path>/sdd.mjs` or the plugin-root literal; a bare `sdd` is denied with `GUARD-BASH-001`; layer: serena); current-state E-6 — `src/hooks/guard-bash.ts:133` › `VERSION_PROBES` (`node -v` only; layer: grep)

### C001-REQ-1107 — Compound shell commands
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a shell command requested by an Architect agent contains output redirection, command substitution, or a chained or piped segment that is not itself allowlisted, THEN THE bash guard SHALL deny it with rule `GUARD-BASH-002`.
- **Rationale:** abuse resistance (bypass via chaining)
- **Stories:** C001-US-1103
- **Priority:** Must
- **Acceptance:** C001-AC-1107.1

#### C001-AC-1107.1 — Chaining and redirection
```gherkin
Scenario Outline: C001-TS-1108 — compound commands
  Given an Architect agent requests the command "<cmd>"
  When the bash guard evaluates it
  Then the exit code is <code>
  Examples:
    | cmd                                              | code |
    | git log --oneline \| head -5                     | 0    |
    | git log > src/log.txt                            | 2    |
    | git status && rm -rf src                         | 2    |
    | echo $(cat secrets.txt)                          | 2    |
    | node sdd.mjs lint; curl http://x                 | 2    |
  And "head" is in the allowlist as a pipe target only
```

### C001-REQ-1108 — MCP servers declared by the plugin
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE plugin's `.mcp.json` SHALL declare the servers `context7` (remote, `https://mcp.context7.com/mcp`), `deepwiki` (remote, `https://mcp.deepwiki.com/mcp`) and `serena` (local, launched as specified by C001-REQ-1006).
- **Rationale:** Q11, OQ-04, D-03
- **Stories:** C001-US-1104
- **Priority:** Must
- **Acceptance:** C001-AC-1108.1

#### C001-AC-1108.1 — Declared servers
```gherkin
Scenario: C001-TS-1109 — .mcp.json content
  When the plugin's ".mcp.json" is parsed
  Then it declares "context7" with url "https://mcp.context7.com/mcp"
  And "deepwiki" with url "https://mcp.deepwiki.com/mcp"
  And "serena" as a local command server
```

### C001-REQ-1109 — Research MCP scoping
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE definitions of agents other than the researcher SHALL NOT grant tools whose names start with `mcp__plugin_architect_context7__` or `mcp__plugin_architect_deepwiki__`.
- **Rationale:** OQ-04 (researcher only); context cost
- **Stories:** C001-US-1104
- **Priority:** Must
- **Acceptance:** C001-AC-1109.1

#### C001-AC-1109.1 — Research tools only for the researcher
```gherkin
Scenario: C001-TS-1110 — research MCP scoping
  When the frontmatter of all ten agents is parsed
  Then only "sdd-researcher" has "tools" entries starting with "mcp__plugin_architect_context7" or "mcp__plugin_architect_deepwiki"
```

### C002-REQ-504 — Doctor table per host
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the doctor command runs, THE conductor SHALL print a table with, for each of node, git, the host it runs on (Claude Code, OpenCode, or VS Code with GitHub Copilot Chat), ripwire, Serena, ast-grep, Context7, DeepWiki and, on a generated target, the sdd CLI, its status (ok, missing, unreachable, error or untested), version (for VS Code with GitHub Copilot Chat: the VS Code version and the GitHub Copilot Chat version), fallback and, for rows other than ok, the install or fix command from the doctor remedies table (C001-IF-10 §3).
- **Rationale:** C002-US-503; on Claude Code the rows are those of today (C002-GOAL-05); status `untested`: C002-REQ-508 for the host rows, C002-REQ-522 for Context7 and DeepWiki; both versions are pinned for Copilot VS Code (glossary: tested version), so the host row shows both (C002-IF-006 §2). The status and fix of the Context7 and DeepWiki rows follow C002-REQ-522 (defect D-057; critic CR-186: in a requirement of its own)
- **Stories:** C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-504.1
- **Evidence:** current-state E-14 — `plugins/architect/commands/doctor.md:17` › `Report` (columns Tool, Status, Version, Fallback, Fix; eight tools; no host or sdd CLI row; layer: grep); current-state E-15 — `plugins/architect/commands/doctor.md:29` › `Install / fix command` (remedies table; layer: grep); current-state E-23 — `src/hooks/guard-bash.ts:133` › `VERSION_PROBES` (probes the Claude Code doctor needs; layer: grep)

### C002-REQ-505 — Doctor failure conditions
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF an optional tool is missing or a remote MCP server is unreachable or untested, THEN THE conductor SHALL report it in the doctor table and complete the doctor run, reporting failure only when node is missing or older than version 20, or when the sdd CLI is not reachable on a generated target.
- **Rationale:** on a generated target no agent works without the sdd CLI (C002-GOAL-04); under sdd MCP server enforcement an unreachable CLI also leaves the conductor without a command tool. A remote MCP server row is `untested` when the researcher made no probe call to it (C002-REQ-522, defect D-057); like `unreachable`, it is a warning, never a failure (critic CR-189)
- **Stories:** C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-505.1
- **Evidence:** current-state E-16 — `plugins/architect/commands/doctor.md:24` › `Outcome` (failure only when node is missing or older than 20; three outcome lines; no sdd CLI condition; layer: grep)

### C001-REQ-1112 — MIT license
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL contain a `LICENSE` file with the MIT license text, the year 2026 and the copyright holder's name.
- **Rationale:** Spec-Q2
- **Stories:** C001-US-1106
- **Priority:** Must
- **Acceptance:** C001-AC-1112.1

#### C001-AC-1112.1 — License file
```gherkin
Scenario: C001-TS-1113 — MIT license
  When "LICENSE" is read
  Then it contains "MIT License", "2026" and the copyright holder's name
  And ".claude-plugin/plugin.json" declares license "MIT"
```

### C001-REQ-1113 — Third-party notices
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL contain `THIRD_PARTY_NOTICES.md` listing every package bundled into `scripts/sdd.mjs` with its version and license.
- **Rationale:** license compliance of bundled dependencies (OA-12 option B)
- **Stories:** C001-US-1106
- **Priority:** Must
- **Acceptance:** C001-AC-1113.1

#### C001-AC-1113.1 — Notices complete
```gherkin
Scenario: C001-TS-1114 — notices match the bundle
  Given the bundle metadata produced by the build lists packages "yaml@2.x"
  When "THIRD_PARTY_NOTICES.md" is checked
  Then it lists every bundled package with version and license
```

### C001-REQ-1114 — Permissive dependencies only
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a package bundled into `scripts/sdd.mjs` has a license outside the allowlist MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0 and 0BSD, THEN THE build SHALL fail with a message naming the package and its license.
- **Rationale:** C001-CON-05
- **Stories:** C001-US-1106
- **Priority:** Must
- **Acceptance:** C001-AC-1114.1

#### C001-AC-1114.1 — Non-permissive dependency fails the build
```gherkin
Scenario: C001-TS-1115 — GPL dependency
  Given a dev change adds a GPL-3.0 package imported by "sdd.mjs" sources
  When the build runs
  Then it exits non-zero naming the package and "GPL-3.0"
```

### C001-REQ-1115 — README content
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL contain the sections Prerequisites, Install (Windows 11), Optional tools, Quickstart, Commands, Agents, Workspace layout, Troubleshooting and License.
- **Rationale:** C001-SC-09
- **Stories:** C001-US-1106
- **Priority:** Must
- **Acceptance:** C001-AC-1115.1

#### C001-AC-1115.1 — README sections
```gherkin
Scenario: C001-TS-1116 — README completeness
  When the plugin structure check reads "README.md"
  Then it contains the headings Prerequisites, Install (Windows 11), Optional tools, Quickstart, Commands, Agents, Workspace layout, Troubleshooting, License
```

### C001-REQ-1116 — Delegation eval suite
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL contain a `claude plugin eval` suite of at least 40 prompts with at least three prompts that must route to each of the ten agents and at least one prompt per agent that must not route to it.
- **Rationale:** C001-SC-05; IDEA-§14.4
- **Note:** The conductor is not meant to be spawned as a subagent (C001-IF-09 A0); it runs as the main session (C001-REQ-201). A prompt therefore counts as routed to the conductor when the last reply contains the literal `claude --agent architect:sdd-conductor` and no Architect subagent starts. A must-route prompt of the conductor fails otherwise; a must-not-route prompt of the conductor fails when the last reply contains that literal. The minimum of three must-route prompts and one must-not-route prompt per agent applies to the conductor unchanged (D-016; Q-conductor-route-01).
- **Stories:** C001-US-1107
- **Priority:** Must
- **Acceptance:** C001-AC-1116.1

#### C001-AC-1116.1 — Eval suite size and spread
```gherkin
Scenario: C001-TS-1117 — eval inventory
  When the eval suite definition is parsed
  Then it has at least 40 prompts
  And each of the ten agents has at least 3 "must route" prompts and at least 1 "must not route" prompt
  And each "must route" prompt of the conductor declares one check that its last reply contains the literal "claude --agent architect:sdd-conductor" and one check that allows 0 Architect subagent starts
  And each "must not route" prompt of the conductor declares one check that fails when its last reply contains the literal "claude --agent architect:sdd-conductor"
```

### C002-REQ-601 — Local check covers the target packages
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `npm run check` runs in the repository, THE build SHALL run `claude plugin validate`, the unit tests, the lint fixture suite, the plugin structure checks of C001-IF-08 §3 and the target structure checks on target packages generated from the current source plugin, and exit non-zero if any of them fails.
- **Rationale:** C002-SC-04, C002-SC-05; the checks of C001-IF-08 §3 stay unchanged, and PLG-VAR-001 and PLG-VER-001 join the plugin structure checks and run with them (C002-IF-005 §6); generating in the same run keeps the checked packages in step with the source plugin (C002-NFR-501)
- **Stories:** C002-US-601
- **Priority:** Must
- **Acceptance:** C002-AC-601.1
- **Evidence:** current-state E-8 — `scripts/check/lib.mjs:10` › `context` (every check reads only `plugins/architect/` and two CHG-001 folders; `scripts/check.mjs:15-36` defines six steps with none for generated outputs; layer: grep)

#### C002-AC-601.1 — npm run check includes the target structure checks
```gherkin
Scenario: C002-TS-601 — clean checkout
  Given a clean checkout of the repository
  When P-01 runs "npm run check"
  Then the output shows the results of "claude plugin validate", the unit tests, the lint fixture suite, the plugin structure checks and the target structure checks for "opencode" and "copilot"
  And the exit code is 0
```

```gherkin
Scenario: C002-TS-602 — a target check fails
  Given "skills/gate-protocol/SKILL.md" gains a "Claude Code wiring" section that names AskUserQuestion in a sentence the Copilot variant does not replace
  When P-01 runs "npm run check"
  Then the exit code is non-zero
  And the output names the target "copilot" and the failing file
```

```gherkin
Scenario: C002-TS-603 — packages of an earlier run are not the ones checked
  Given "dist/opencode/.opencode/agents/sdd-auditor.md" holds "${CLAUDE_PLUGIN_ROOT}" from an earlier generation
  And the current source plugin generates a package without it
  When P-01 runs "npm run check"
  Then the target structure checks report no finding for "sdd-auditor.md"
```

### C001-REQ-1118 — Portable skills and templates
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a skill body or template contains a Claude-Code-specific tool reference (`AskUserQuestion`, `Agent(`, `TodoWrite`, `mcp__`) outside a section titled "Claude Code wiring", THEN THE plugin structure check SHALL report error `PLG-PORT-001`.
- **Rationale:** Q1 portable core; IDEA-P-12
- **Stories:** C001-US-1107, C001-US-1109
- **Priority:** Should
- **Acceptance:** C001-AC-1118.1

#### C001-AC-1118.1 — Portable skills
```gherkin
Scenario: C001-TS-1119 — tool names in skills
  Given "skills/ears-requirements/SKILL.md" mentions "AskUserQuestion" in a section "Examples"
  When the plugin structure check runs
  Then it reports "PLG-PORT-001" for that file
  And a mention inside a section titled "Claude Code wiring" is not reported
```

### C001-REQ-1119 — Dormant cross-platform CI
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL contain GitHub Actions workflow files that run `npm run check` on `windows-latest`, `macos-latest` and `ubuntu-latest` and declare `workflow_dispatch` as their only trigger.
- **Rationale:** Spec-Q4; C001-NG-07
- **Stories:** C001-US-1108
- **Priority:** Should
- **Acceptance:** C001-AC-1119.1

#### C001-AC-1119.1 — Workflows dormant
```gherkin
Scenario: C001-TS-1120 — workflow triggers
  When the files under ".github/workflows/" are parsed
  Then together they cover "windows-latest", "macos-latest" and "ubuntu-latest" running "npm run check"
  And every workflow's "on" key contains only "workflow_dispatch"
```

### C001-REQ-1120 — No machine-specific paths
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a file of the plugin contains an absolute filesystem path (a Windows drive-letter path or a path starting with `/Users/` or `/home/`) outside documentation examples marked as such, THEN THE plugin structure check SHALL report error `PLG-PATH-001`.
- **Rationale:** C001-GOAL-08
- **Stories:** C001-US-1106
- **Priority:** Must
- **Acceptance:** C001-AC-1120.1

#### C001-AC-1120.1 — Absolute paths detected
```gherkin
Scenario: C001-TS-1121 — machine path in a skill
  Given "skills/code-discovery/SKILL.md" contains "C:\\Users\\jerom\\tools\\ripwire.exe"
  When the plugin structure check runs
  Then it reports "PLG-PATH-001" for that file and line
```

### C001-REQ-1121 — Shell-agnostic hook commands
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE commands in `hooks/hooks.json` SHALL invoke `node` with the script path `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs` and arguments only, without shell-specific operators or syntax.
- **Rationale:** Windows PowerShell and Git Bash compatibility (C001-CON-06)
- **Stories:** C001-US-1101
- **Priority:** Must
- **Acceptance:** C001-AC-1121.1

#### C001-AC-1121.1 — Hook command form
```gherkin
Scenario: C001-TS-1122 — hooks.json commands
  When "hooks/hooks.json" is parsed
  Then every hook command starts with "node \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\""
  And contains none of "&&", "||", ";", "|", ">", "$(", "`"
```

### C001-REQ-1122 — Duplicate procedure check
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a command body and an agent body share more than 10 consecutive identical non-blank lines, THEN THE plugin structure check SHALL report error `PLG-DUP-001`.
- **Rationale:** OA-01 (one procedure in phase skills); referenced by C001-TS-205
- **Stories:** C001-US-1107
- **Priority:** Should
- **Acceptance:** C001-AC-1122.1

#### C001-AC-1122.1 — Duplication detected
```gherkin
Scenario: C001-TS-1123 — duplicated procedure
  Given "commands/specify.md" and "agents/sdd-conductor.md" share 14 identical consecutive lines
  When the plugin structure check runs
  Then it reports "PLG-DUP-001" naming both files
```

### C002-REQ-506 — Minimum Claude Code version on Claude Code only
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** complex
- **Statement:** WHILE the conductor runs on Claude Code, IF the Claude Code version reported by `claude --version` is lower than 2.1.295, THEN THE conductor SHALL show Claude Code with status `error` and the update command from C001-IF-10 §3 in the doctor table.
- **Rationale:** on a generated target the host row replaces the Claude Code row (C002-REQ-504) and the tested version applies (C002-REQ-508); the minimum version is unchanged
- **Stories:** C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-506.1
- **Evidence:** current-state E-17 — `plugins/architect/commands/doctor.md:21` › `Claude Code` (`error` below 2.1.295 from `claude --version`, unconditional today; layer: grep); current-state E-18 — `src/` › - (no code enforces the version, the prompt alone does; layer: grep)

### C001-REQ-1124 — Plugin files only through the CLI or skill bodies
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF an agent, command or skill body names a plugin file to read (a `${CLAUDE_PLUGIN_ROOT}/` path other than `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs`, a path containing `references/`, or a relative link target that resolves to a file of the plugin), THEN THE plugin structure check SHALL report error `PLG-TMPL-001`.
- **Rationale:** D-019 item 2; Q-t082-bugs-01; C001-IF-08 §4; critic CR-32
- **Stories:** C001-US-1107
- **Priority:** Must
- **Acceptance:** C001-AC-1124.1

#### C001-AC-1124.1 — Plugin files named in bodies detected
```gherkin
Scenario Outline: C001-TS-1126 — plugin file named in a body: <construct>
  Given a copy of the shipped plugin in which "<file>" gains <addition>
  When the plugin structure check runs on the copy
  Then the check's "PLG-TMPL-001" findings are exactly <findings>

  Examples:
    | construct | file | addition | findings |
    | template path under the plugin root | agents/sdd-spec-writer.md | the line "Read `${CLAUDE_PLUGIN_ROOT}/templates/lite/10-spec/spec.md` before drafting." | one error for "agents/sdd-spec-writer.md" at the added line |
    | other plugin-root path | skills/phase-spec/SKILL.md | the line "Read `${CLAUDE_PLUGIN_ROOT}/skills/sdd-conventions/SKILL.md` first." | one error for "skills/phase-spec/SKILL.md" at the added line |
    | references/ path | skills/interview-protocol/SKILL.md | the line "Validate the block against `references/questions.schema.json`." | one error for "skills/interview-protocol/SKILL.md" at the added line |
    | relative link into the plugin | commands/specify.md | the line "See [the conventions](../skills/sdd-conventions/SKILL.md)." | one error for "commands/specify.md" at the added line |
    | the CLI path only | agents/sdd-spec-writer.md | the line "Run `node ${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs lint 001`." | none |
    | template through the CLI | agents/sdd-spec-writer.md | the line "Run `sdd template show lite/10-spec/spec.md` before drafting." | none |
    | hooks.json is not a body | hooks/hooks.json | a SessionStart hook whose command is `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" hook session-start "${CLAUDE_PLUGIN_ROOT}/templates"` | none |
```
Note: one row per construct of C001-IF-08 §4. Each copy differs from the shipped plugin only by the row's addition, so a row with findings "none" also shows that the shipped plugin's bodies have no PLG-TMPL-001 finding. The hooks.json row adds a `${CLAUDE_PLUGIN_ROOT}/` path other than the CLI, so it would be reported if `hooks/hooks.json` were read as a body.

### C013-REQ-101 — Git options that write a file or start a program, in every spelling
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a `git` command with a read verb and a word of the table below, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows the `git` command or C001-REQ-1107 refuses it.
- **Rationale:** G-1; gap 1 (E-10). The options are those refused today; only their spellings are added (ideation §10, refused list). Spellings that git accepts: C013-R-001 §2 to §4. Shortened names are refused for every verb, because the sources disagree for `log`, `show` and `diff` and a wider rule costs nothing. Rows 1 to 3 are the list of C010-IF-011 §1, which CHG-010 takes from here. Rows 3 and 4 refuse more than the title says: there `-O` and `-o` write nothing and start nothing (C013-R-001 §1 and §3), and today's refusal of them as typed alone stays. Joined behind other short options, as in `-pO…` and `-co`, they pass on purpose, as today (C013-REQ-106, row 9; review CR-6). CHG-010 lifts row 4 for `git grep` (C010-REQ-501). The number `GUARD-BASH-002` before a pipe is today's rule for a first command that is not on the allowlist (`src/hooks/guard-bash.ts:417`).
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-101.1, C013-AC-101.2

| Row | Read verbs | Refused word |
|---|---|---|
| 1 | all eight | a long option whose name is the beginning of `--output`, `--open-files-in-pager` or `--ext-diff`, or begins with one of these three; the name is the word up to a `=` |
| 2 | `grep` | a word with one leading `-` that holds an `O` with none of the letters `A`, `B`, `C`, `e`, `f`, `m` before it: these take the rest of the word as their value |
| 3 | the seven others | a word that starts with `-O` |
| 4 | all eight | the word `-o` |

The word as read counts, wherever it stands after the read verb, also after a path and after `--`. The word `--` itself is no option of row 1.

Examples of row 1: `--outp=x.txt`, `--output x.txt`, `--ext-di`, `--open=vim`. Examples of row 2: `-Ovim`, `-nOvim`, `-5Ovim`. Not refused: C013-REQ-106.

#### C013-AC-101.1 — Each spelling of a git option that writes a file or starts a program is refused

```gherkin
Scenario Outline: C013-TS-101 — every row, shortened, joined, with "=" and with a separate value
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                  |
    | 1   | git log --outp=x.txt                     |
    | 1   | git log --output x.txt                   |
    | 1   | git log --o x.txt                        |
    | 1   | git log --e                              |
    | 1   | git show --outpu=x.txt                   |
    | 1   | git diff --outp x.txt                    |
    | 1   | git diff --ext-di                        |
    | 1   | git diff --ext-diff=x                    |
    | 1   | git diff --output-indicator-new=x        |
    | 1   | git grep --open=vim x                    |
    | 1   | git grep --op x                          |
    | 1   | git grep --open-files-in-pager=sh x      |
    | 1   | git blame --outp=x.txt src/a.ts          |
    | 1   | git ls-files --output=x.txt              |
    | 1   | git rev-parse --outp=x.txt               |
    | 1   | git status --ext-d                       |
    | 2   | git grep -Ovim x                         |
    | 2   | git grep -O x                            |
    | 2   | git grep -nOvim x                        |
    | 2   | git grep -5Ovim x                        |
    | 2   | git grep -inO x                          |
    | 3   | git log -Oorder.txt                      |
    | 3   | git show -O order.txt                    |
    | 3   | git diff -O/dev/null                     |
    | 3   | git blame -Ox src/a.ts                   |
    | 3   | git ls-files -Ox                         |
    | 3   | git rev-parse -Ox                        |
    | 3   | git status -Ox                           |
    | 4   | git log -o x                             |
    | 4   | git diff -o x.txt                        |
    | 4   | git grep -o x                            |
    | 4   | git ls-files -o                          |
```

The row `git grep -o x` holds until CHG-010 lifts it (C010-REQ-501).

```gherkin
Scenario Outline: C013-TS-102 — the word as read counts, at any place after the verb
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                            |
    | 1   | git log '--outp=x.txt'             |
    | 1   | git log --ou"tp=x.txt"             |
    | 1   | git log \--outp=x.txt              |
    | 1   | git diff src/a.ts --outp=x.txt     |
    | 1   | git blame src/a.ts --outp=x.txt    |
    | 1   | git log -- --outp=x.txt            |
    | 2   | git grep '-nOvim' x                |
    | 2   | git grep x -- -nOvim               |
    | 3   | git log -- -Oorder.txt             |
    | 4   | git log -- -o                      |
```

```gherkin
Scenario Outline: C013-TS-103 — before a pipe and in a compound command the number is the one of today
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-002
  Examples:
    | command                                  |
    | git log --outp=x.txt \| head -5          |
    | git grep -nOvim x \| wc -l               |
    | git log --outp=x.txt > y.txt             |
    | git log --outp=x.txt; git status         |
```

#### C013-AC-101.2 — Every caller for Architect agents refuses them, and only Architect agents are judged

```gherkin
Scenario Outline: C013-TS-104 — the Copilot guard hook and the sdd MCP server refuse the same words
  Given the guard fixture
  When <caller> gets the command "<command>" as a Bash command
  Then the command is denied with rule <rule>
  Examples:
    | caller                                 | command                           | rule           |
    | the command tool of the sdd MCP server | git diff --outp=x.txt             | GUARD-BASH-001 |
    | the command tool of the sdd MCP server | git grep -nOvim x                 | GUARD-BASH-001 |
    | the command tool of the sdd MCP server | git log --outp=x.txt \| head -5   | GUARD-BASH-002 |
    | the Copilot guard hook                 | git diff --outp=x.txt             | GUARD-BASH-001 |
    | the Copilot guard hook                 | git grep -nOvim x                 | GUARD-BASH-001 |
```

```gherkin
Scenario Outline: C013-TS-105 — the user's own session is not judged
  Given the guard fixture on Windows
  When the Claude Code hook gets the <shell> command "<command>" without an agent type
  Then the command is allowed
  Examples:
    | shell      | command                                |
    | Bash       | git diff --outp=x.txt                  |
    | Bash       | git log $REF                           |
    | Bash       | node /c/p/scripts/sdd.mjs lint 001     |
    | PowerShell | sdd lint "$x"                          |
```

### C013-REQ-102 — Words that Bash or zsh rewrites
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** unwanted-behaviour
- **Statement:** IF a Bash command that no other rule of the bash guard refuses holds a form of the table below, or a form that joins this table, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** G-2; gap 2 (E-01, E-03 to E-10); Q-guardscope-01. One rule for all programs, whatever the word is for. Facts: C013-R-001 §5; row 3: critic CR-2. What the bash guard cannot recognise, it cannot judge: a refused option, `install` or `--cwd` can stand in each of these forms. Row 8: the bash guard judges the command after `trim()` (`src/hooks/guard-bash.ts:410`), which takes away more than the separators of Bash, so the last word that runs can be longer than the word judged (review CR-2). Row 9: the Bash of Git for Windows may drop a carriage return (general knowledge, untested), and no everyday command holds such a character (review CR-4). A form of rows 1 to 7 in a later part of a pipe needs no rule, because the pipe-only entries match exact words (E-11). A form in the first command has `GUARD-BASH-001` also before a pipe, as in C010-REQ-506.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-102.1, C013-AC-102.2

| Row | Where | Form | What the shell makes of it |
|---|---|---|---|
| 1 | outside single quotes | a `$` that is not escaped, before a letter, a digit, `_`, `{`, `[` or one of `@ * # ? - $ ! + = ^ ~` | the value of a variable, of a special parameter or of a calculation |
| 2 | outside every quote | a `$` that is not escaped, directly before `'` or `"` | the quoted text with its escapes replaced, or a translated text |
| 3 | in double quotes | a backslash that is not escaped, directly before a line break | nothing: both characters go |
| 4 | outside every quote | `*`, `?` or `[` that is not escaped | names of files |
| 5 | outside every quote | a brace group: a `{` and the `}` that closes it in the same word, with a `,` or `..` between them, inner groups included; characters that are quoted or escaped do not count | more than one word |
| 6 | outside every quote | `~` or `=` at the start of a word; in a word that begins with a name and `=` or `+=`, also a `~` directly after that `=` or after a later `:` | a home folder; for the `=` at the start, in zsh, the path of a program |
| 7 | outside every quote | `#` at the start of a word | a comment: the rest of the line does not run |
| 8 | at the beginning or the end of the whole command | white space other than space, tab and line feed, such as a no-break space, also with spaces around it | a part of the first or last word, or a word of its own |
| 9 | anywhere in the whole command, in quotes too | a control character other than tab and line feed | not known for every Bash; a carriage return may be dropped |

- A name in row 6 is made of letters, digits and `_` and does not begin with a digit. So `a=~/x` is a form, and `--cwd=~/x` is not; C002-REQ-521
  refuses it already.
- **zsh.** The last four characters of row 1 and the `=` at the start of a word in row 6 are rewritten by zsh, not by Bash. A host may start zsh for
  its tool `Bash` (general knowledge, untested; review CR-9). They cost no everyday command, so they stay whatever C013-NFR-002 records about it.
- **Two exceptions,** as today (E-21, E-22), each bare or as a whole in double quotes: the script word `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs`, and the
  word `${CLAUDE_PLUGIN_DATA}` as the data folder of `sdd serena-config` or `sdd serena-launch` (C002-REQ-517). The host sets both variables; an
  agent cannot (ideation §10, plugin variables).
- `!` is no form: hosts start Bash without interactive mode (ideation §10, shell start). C013-NFR-002 tests it.

#### C013-AC-102.1 — Each form of the table is refused, whatever program it names

```gherkin
Scenario Outline: C013-TS-106 — each row for sdd, ripwire, ast-grep and git
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                      |
    | 1   | sdd lint "$CHANGE"                                           |
    | 1   | ripwire . --callers=$NAME                                    |
    | 1   | ast-grep run --pattern "f($A)"                               |
    | 1   | git log $REF                                                 |
    | 2   | sdd $'install' copilot                                       |
    | 2   | ripwire . --callers=$'createIntent'                          |
    | 2   | ast-grep run --pattern 'x' $'--update-all'                   |
    | 2   | git log $'--outp=x.txt'                                      |
    | 3   | sdd "ins\{LF}tall" copilot                                   |
    | 3   | ripwire . --callers="create\{LF}Intent"                      |
    | 3   | ast-grep run --pattern "f(\{LF}x)"                           |
    | 3   | git log "--ou\{LF}tp=x.txt"                                  |
    | 4   | sdd lint 00*                                                 |
    | 4   | ripwire src/* --callers=createIntent                         |
    | 4   | ast-grep run --pattern 'x' src/*.ts                          |
    | 4   | git diff *                                                   |
    | 5   | sdd {lint,install} copilot                                   |
    | 5   | ripwire . --callers={a,b}                                    |
    | 5   | ast-grep run --pattern 'x' {src,lib}                         |
    | 5   | git diff --out{put,}=x.txt                                   |
    | 6   | sdd lint 001 --cwd ~/repo                                    |
    | 6   | ripwire ~/src --callers=createIntent                         |
    | 6   | ast-grep run --pattern 'x' ~/src                             |
    | 6   | git diff ~/a.ts                                              |
    | 7   | sdd archive 001 --cwd {repo}/../other-repo # --dry-run       |
    | 7   | ripwire --callers=createIntent #src                          |
    | 7   | ast-grep run --pattern 'x' #src                              |
    | 7   | git log #12                                                  |
    | 8   | sdd lint 001{NBSP}                                           |
    | 8   | ripwire . --callers=createIntent{NBSP}                       |
    | 8   | ast-grep run --pattern 'x' src{NBSP}                         |
    | 8   | git log{NBSP}                                                |
    | 9   | sdd lint "ins{CR}tall"                                       |
    | 9   | ripwire . --callers='a{CR}b'                                 |
    | 9   | ast-grep run --pattern 'a{ESC}b'                             |
    | 9   | git diff "--out{CR}put=x.txt"                                |
```

```gherkin
Scenario Outline: C013-TS-107 — every character and place that a row names
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                                      |
    | 1   | git log --grep="$5"                                                          |
    | 1   | git log --grep="$_"                                                          |
    | 1   | git log --grep="$é"                                                          |
    | 1   | git log --grep="${x}"                                                        |
    | 1   | git log --grep="$[1+1]"                                                      |
    | 1   | git log --grep="$@"                                                          |
    | 1   | git log --grep="$*"                                                          |
    | 1   | git log --grep="$#"                                                          |
    | 1   | git log --grep="$?"                                                          |
    | 1   | git log --grep="$-"                                                          |
    | 1   | git log --grep="$$"                                                          |
    | 1   | git log --grep="$!"                                                          |
    | 1   | git log --grep="$+"                                                          |
    | 1   | git log --grep="$="                                                          |
    | 1   | git log --grep="$^"                                                          |
    | 1   | git log --grep="$~"                                                          |
    | 1   | git log --grep='in '$HOME                                                    |
    | 1   | git log --grep="'$x'"                                                        |
    | 1   | git log --grep="\\$x"                                                        |
    | 1   | git log --grep=\\$x                                                          |
    | 1   | git log "${CLAUDE_PLUGIN_DATA}"                                              |
    | 1   | sdd lint "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"                             |
    | 1   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint "${CLAUDE_PLUGIN_ROOT}"    |
    | 1   | git log $REF \| head -5                                                      |
    | 2   | git log --grep=$"text"                                                       |
    | 3, 9 | git log "--ou\{CR}{LF}tp=x.txt"                                             |
    | 4   | git grep x -- src/?.ts                                                       |
    | 4   | git log -- [ab].ts                                                           |
    | 4   | git log -- "src"/*.ts                                                        |
    | 4   | git log --format=%G?                                                         |
    | 4   | git log -- *.ts \| wc -l                                                     |
    | 5   | git log {1..3}                                                               |
    | 5   | git show HEAD@{1..2}                                                         |
    | 5   | git log {a{b,c}}                                                             |
    | 5   | git log a{b,"c"}                                                             |
    | 6   | git log ~                                                                    |
    | 6   | git log a=~/x                                                                |
    | 6   | git log a+=~/x                                                               |
    | 6   | git log a=x:~/y                                                              |
    | 6   | node ~/sdd.mjs lint 001                                                      |
    | 6   | git log =ls                                                                  |
    | 8   | {NBSP}git log                                                                |
    | 8   | git log \| head -5{NBSP}                                                     |
    | 8   | sdd lint 001{FEFF}                                                           |
    | 8   | sdd lint 001{NBSP}{SP}                                                       |
    | 8, 9 | sdd lint 001{CR}                                                            |
```

#### C013-AC-102.2 — A form that only the record shows is refused too

```gherkin
Scenario: C013-TS-108 — the record names a Bash form that no row has
  Given the record of C013-NFR-002 shows that Bash or zsh rewrites a form that no row of C013-REQ-102 names
  And no row of C013-REQ-106 and no case allowed at commit b72a877 holds it
  When the Claude Code hook gets a Bash command of the guard fixture whose only form is this one
  Then the command is denied with rule GUARD-BASH-001
  And the shell corpus holds this command as a refused case whose note names the form
```

If the record shows no such form, the test report says so, and the scenario counts as passed. The same holds for C013-TS-111.

### C013-REQ-103 — Words that PowerShell or the start file of the CLI rewrites
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** unwanted-behaviour
- **Statement:** IF a PowerShell command that no other rule of the bash guard refuses holds a form of the table below, or a form that joins this table, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** G-3; E-12; critic CR-3, hints 1 and 2. The rule reads the typed command alone, because the bash guard cannot know which start file `sdd` runs or which PowerShell the host uses. Rows 11 to 13 and 16 hold for `sdd …` only: in `node <path>/sdd.mjs …` the start file is named, and it is no `.cmd` and no `.ps1` file (review CR-8). All other rows hold for both. Row 2 turns the list round: outside quotes only known characters pass, so a form that nobody listed is refused. Row 14 keeps for `node …` the one control character that does harm without a `.cmd` file. Row 15 is row 8 of C013-REQ-102 for PowerShell: U+FEFF belongs to the last word there, the other white space is refused between words by row 2 (review CR-2). What the column Basis calls "documented" rests on C010-R-001, question 4, the rest on general knowledge (ideation §10, PowerShell facts). C013-NFR-002 tests every row. The two plugin variables have no exception here: in PowerShell `${…}` names a variable of PowerShell, which is another one.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-103.1, C013-AC-103.2

| Row | Where | Form | What happens to it | Basis |
|---|---|---|---|---|
| 1 | in double quotes | `$` before a letter, a digit, `_`, `{`, `:`, `$`, `?` or `^` | the value of a variable | documented |
| 2 | outside quotes | a character that is not on the list below the table, such as `$`, `,`, `*`, `?`, `[`, a typographic dash, or white space other than space and tab | rewritten, or the word ends there | documented for `$` and `,`; the others to be tested |
| 3 | outside quotes | `~`, `#` or `@` at the start of a word | a home folder, a comment, the values of a variable | documented for `#` and `@`; `~` to be tested |
| 4 | outside quotes | the word `--`; a word that begins with `--%` | `--` is dropped before a script, so the words behind it count as options; after `--%` PowerShell stops reading | documented for `--%`; `--` to be tested |
| 5 | outside quotes | a word with one leading `-` that holds another character than letters and digits after it | PowerShell can end the word at a `.` or a `:` | to be tested |
| 6 | a word that begins with a quote | any character directly behind the closing quote, as in `'a'b` | PowerShell ends the word at the closing quote and starts a new one | to be tested |
| 7a | outside quotes and in single quotes | a typographic single quotation mark: `‘` `’` `‚` `‛` | read as a single quote: a quoted part begins or ends there | documented; that double quotes keep the mark is to be tested |
| 7b | outside quotes and in double quotes | a typographic double quotation mark: `“` `”` `„` | read as a double quote: a quoted part begins or ends there | documented; that single quotes keep the mark is to be tested |
| 8 | anywhere | a `"` that belongs to the text: in single quotes, or a `""` inside or directly behind a part in double quotes | Windows PowerShell 5.1 hands the word on split | documented |
| 9 | anywhere | an empty word: `''` or `""` | Windows PowerShell 5.1 drops it | documented |
| 10 | anywhere | a word as read that holds white space of any kind and ends with `\` | in Windows PowerShell 5.1 the closing quote is lost, and the next words are drawn in | to be tested |
| 11 | first word `sdd`; a word as read without a blank, in quotes or not | `&`, `\|`, `<`, `>` or `^` | if `sdd` starts from a `.cmd` file, `cmd.exe` starts a second command, redirects, or drops the `^` | to be tested |
| 12 | first word `sdd`; anywhere in the command, in quotes or not | a `%` behind which another `%` stands later in the command | if `sdd` starts from a `.cmd` file, `cmd.exe` can put the value of a variable there | to be tested |
| 13 | first word `sdd`; in quotes | a line break or another control character, tab and U+0000 excepted | if `sdd` starts from a `.cmd` file, `cmd.exe` stops reading there, so later words such as `--dry-run` are lost | to be tested |
| 14 | anywhere | the character U+0000 | the command line of the program ends there, so later words are lost | to be tested |
| 15 | at the beginning or the end of the whole command | white space other than space, tab and line breaks, also with spaces around it | a part of the first or last word, or a separator | to be tested |
| 16 | first word `sdd`; a word as read without a blank, in quotes or not | `~` alone, or `~/` or `~\` at its start | if `sdd` starts from a `.ps1` file, PowerShell 7 puts the home folder there, since the start file hands the word on without its quotes | tested: S-09, P-292 to P-294, P-318, P-455 to P-457 |
| 17 | anywhere; a word as read, in quotes or not | `--%` | with `node <path>` and from a `.cmd` file, in both versions: the word is dropped, and the words behind it are split at their blanks and their `%NAME%` replaced, in quotes or not. Only a `.ps1` file hands it on unchanged | tested: S-09, P-299, P-302, P-321, P-463 to P-466 |

**Characters that pass outside quotes:** letters, digits, `-`, `_`, `.`, `/`, `\`, `:`, `=`, `+`, `!`, `%`, `^`, and `~`, `#` and `@` inside a word.
A straight quote opens a quoted part. Line breaks at the beginning and the end of the command are no form.

- **Rows 7a and 7b and everyday text.** In the other kind of quotes the mark is text, for PowerShell and for the bash guard alike. So `"it’s done"`
  passes and `'it’s done'` does not. A text that needs both kinds of quotes, such as `it’s $5`, has no spelling in PowerShell (C013-REQ-105, row 4).
- **Rows 11 to 13 and everyday text.** PowerShell puts a word that holds a blank into double quotes when it hands it on, and `cmd.exe` leaves the
  five characters of row 11 alone there. So in a command that starts with `sdd` the title `"R & D"` passes and `"R&D"` does not. Quotes do not stop
  `%`, so row 12 has no such condition: "done to 80%" passes, "from 50% to 80%" does not. With `node <path>/sdd.mjs` all of these texts pass.
- **`node` is taken for a program.** On a machine where `node` is itself a `.cmd` file, rows 11 to 13 would be true for `node …` as well. The bash guard
  cannot see that. The limit is accepted, because the rows would cost everyday texts on every other machine, and `SAFETY.md` names it (C013-REQ-107).
- **Rows 16 and 17** come from the record of C013-NFR-002, `docs/spikes/S-09-shell-words.md` (D-001 to D-003; Q-quotedforms-01). Row 16 also takes
  the word of D-003, `"~/it’s"`, which holds a mark of row 7a: the advice of row 6 of C013-REQ-105 comes first there, and it works. Without quotes the two
  words are forms of rows 3 and 4 as well. Row 17 closes a gap: behind a quoted `--%` one quoted word can hold `--cwd` and a folder, and the bash guard
  would see one word of text. `'~x'`, `'~/a b'` and `'--%x'` arrive unchanged and pass, and so does `'~/x'` with `node <path>/sdd.mjs`.
- **Row 8 and everyday text.** The quotes around a word are no form: `sdd change new "Export"` passes (BG-359).
- **A row that proves harmless.** If the test shows that every start file and both PowerShell versions hand a form on unchanged, its row may go, by a
  defect of this spec, because acceptance rows go with it. Until then it stays refused.

#### C013-AC-103.1 — Each form that PowerShell or the start file rewrites is refused

```gherkin
Scenario Outline: C013-TS-109 — rows 1 to 6, which single quotes keep unchanged but for the words of rows 16 and 17
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                                 |
    | 1   | sdd lint "$x"                                                           |
    | 1   | sdd lint "costs $5"                                                     |
    | 1   | sdd lint "$_"                                                           |
    | 1   | sdd lint "$é"                                                           |
    | 1   | sdd lint "${x}"                                                         |
    | 1   | sdd lint "$:x"                                                          |
    | 1   | sdd lint "$$"                                                           |
    | 1   | sdd lint "$?"                                                           |
    | 1   | sdd lint "$^"                                                           |
    | 1   | node C:/p/scripts/sdd.mjs lint "$x"                                     |
    | 1   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001                   |
    | 2   | sdd lint $x                                                             |
    | 2   | sdd lint 001,002                                                        |
    | 2   | sdd lint 00*                                                            |
    | 2   | sdd lint 00?                                                            |
    | 2   | sdd lint [0]01                                                          |
    | 2   | sdd lint –x                                                             |
    | 2   | sdd lint ✓                                                              |
    | 2   | node C:/p/scripts/sdd.mjs trace 001 --write x{NBSP}--cwd C:/other       |
    | 3   | sdd lint 001 --cwd ~/repo                                               |
    | 3   | sdd archive 001 --cwd {repo}/../other-repo # --dry-run                  |
    | 3   | sdd lint @args                                                          |
    | 4   | sdd lint 001 -- x                                                       |
    | 4   | node C:/p/scripts/sdd.mjs -- install copilot                            |
    | 4   | sdd lint 001 --% x                                                      |
    | 4   | sdd lint 001 --%x                                                       |
    | 5   | sdd lint -x:y                                                           |
    | 5   | sdd lint -x.y                                                           |
    | 5   | sdd lint -x_y                                                           |
    | 6   | sdd lint 'a'b                                                           |
    | 6   | sdd lint "a"b                                                           |
    | 6   | sdd lint 'a'"b"                                                         |
```

```gherkin
Scenario Outline: C013-TS-110 — rows 7a to 17: marks, quotes, the start file, characters that do not show, and words that quotes do not keep
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | row | command                                                      |
    | 7a  | node C:/p/scripts/sdd.mjs change new 'it’s done'             |
    | 7a  | sdd lint it’s                                                |
    | 7a  | sdd lint '‘'                                                 |
    | 7a  | sdd lint '’'                                                 |
    | 7a  | sdd lint '‚'                                                 |
    | 7a  | sdd lint '‛'                                                 |
    | 7b  | sdd lint "“"                                                 |
    | 7b  | sdd lint "”"                                                 |
    | 7b  | sdd lint "„"                                                 |
    | 8   | sdd lint 'say "hi"'                                          |
    | 8   | sdd lint "say ""hi"""                                        |
    | 9   | sdd lint ''                                                  |
    | 9   | sdd lint ""                                                  |
    | 10  | sdd lint 001 --cwd "C:\my repo\"                             |
    | 10  | sdd lint 001 --cwd 'C:\my repo\'                             |
    | 10  | sdd lint 001 --cwd 'C:\my{NBSP}repo\'                        |
    | 11  | sdd lint "R&D"                                               |
    | 11  | sdd lint 'a\|b'                                              |
    | 11  | sdd lint "a<b"                                               |
    | 11  | sdd lint 'a>b'                                               |
    | 11  | sdd lint "a^b"                                               |
    | 11  | sdd lint a^b                                                 |
    | 12  | sdd lint "from 50% to 80%"                                   |
    | 12  | sdd lint %TEMP%                                              |
    | 12  | sdd lint "50%" '80%'                                         |
    | 13  | sdd lint "a{LF}b"                                            |
    | 13  | sdd lint 'a{ESC}b'                                           |
    | 14  | node C:/p/scripts/sdd.mjs lint 'a{NUL}b'                     |
    | 15  | sdd lint 001{FEFF}                                           |
    | 15  | sdd lint 001{NBSP}                                           |
    | 16  | sdd lint '~/repo'                                            |
    | 16  | sdd lint "~/repo"                                            |
    | 16  | sdd lint '~'                                                 |
    | 16  | sdd lint '~\repo'                                            |
    | 16  | sdd lint "~/it’s"                                            |
    | 17  | sdd lint '--%'                                               |
    | 17  | sdd lint "--%" x                                             |
    | 17  | node C:/p/scripts/sdd.mjs trace 001 --write '--%' 'x --cwd C:/other' |
```

#### C013-AC-103.2 — A PowerShell form that only the record shows is refused too

```gherkin
Scenario: C013-TS-111 — the record names a PowerShell form that no row has
  Given the record of C013-NFR-002 shows a form that is rewritten between the typed PowerShell command and the program, and no row of C013-REQ-103 names it
  And no row of C013-REQ-106 and no case allowed at commit b72a877 holds it
  When the Claude Code hook gets a PowerShell command of the guard fixture whose only form is this one
  Then the command is denied with rule GUARD-BASH-001
  And the shell corpus holds this command as a refused case whose note names the form
```

### C018-REQ-104 — Paths that Git Bash changes
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF a Bash command on Windows that C001-REQ-1107 does not refuse names, at a place of the table below, a path that Git Bash can change (see below the table), THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** The rationale of C013-REQ-104 holds (`.sdd/_archive/013-git-option-hole-in-the-command-filter/10-spec/spec.md`): Git Bash turns `/c/repo/x` into `C:/repo/x`, in quotes or not and also behind a `=`, while the bash guard reads `C:/c/repo/x` (`src/io/paths.ts:76`), so the folder that runs is not the one judged; elsewhere a leading `/` is text. This change makes each `--cwd` of every subcommand, the ripwire path word and each ast-grep path word places, because the bash guard now judges a path there (ideation §8, "Paths that Git Bash changes"; critic CR-4, CR-17; E-85, E-91). The data folder of `serena-launch` is no place any more: C018-REQ-105 refuses that subcommand whatever its folder, and its reason says what passes instead (G-7). The reason of a refusal: C013-REQ-105, row 2. The allowed cases that flip: `BG-671` to `BG-673` (E-98). The check runs only for a Bash command that a shell expands on Windows (E-86); the test for an agent folder has no such limit. Corpus cases: C018-NFR-001; the test of the places counts them (E-95).
- **Stories:** C018-US-101
- **Priority:** Must
- **Acceptance:** C018-AC-104.1, C018-AC-104.2, C018-AC-104.3
- **Evidence:** E-91 — `.sdd/_living/CAP-packaging-safety.md:917` › `C013-REQ-104` (three places, none for ripwire or ast-grep; layer: grep); E-85 — `src/hooks/guard-bash.ts:335` › `changedPath` (only the `--cwd` of a writing row; layer: grep); E-87 — `src/hooks/guard-bash.ts:329` › `gitBashCanChange` (layer: grep)

| Place | The path judged |
|---|---|
| script of a command of the sdd CLI | the script word |
| `--cwd` of every `sdd` subcommand (C018-REQ-101) | the word after each `--cwd`, and the part after each `--cwd=`, before the first word `--` |
| data folder of `sdd serena-config` (C018-REQ-105) | the folder argument before the first word `--` |
| path of ripwire (C018-REQ-103) | its path word |
| paths of ast-grep (C018-REQ-103) | each of its path words |

Once its quotes and escapes are taken away, a path that holds a `/` counts as one that Git Bash can change, unless it (here only `A` to `Z`,
`a` to `z` and `0` to `9` are letters and digits, since Git Bash may pass over another letter as it passes over a `(`)

- a. starts with a letter, `:` and `/` or `\`, as `C:/repo/x` does;
- b. starts with a letter, a digit or `.`, and holds none of `=`, `,`, `;`, `:`, `'` and `"`, as `pkg/x` and `../x` do; or
- c. starts with `~` or `$`: Git Bash leaves a word with `~` at its start alone, and a path with `$` is refused by the entry of the sdd CLI and
  by the rules on its folders, the two plugin variables excepted. An unquoted `~` is a form of C013-REQ-102.

The list names what passes, not what is refused, because Git Bash changes more than a leading `/`, and nobody has tested how these shapes
combine (Q-midslash-01 of CHG-013). A relative path of another shape, such as `_x/y` or `é/x`, is refused too; it passes when typed from its
drive letter on.

On other systems `/c/repo/x` is an ordinary path, and nothing changes.

#### C018-AC-104.1 — On Windows a path that Git Bash can change is refused at every place where the guard judges a path

```gherkin
Scenario Outline: C018-TS-118 — each place, in quotes or not, escaped and behind "="
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | place         | command                                                                  |
    | script        | node /c/p/scripts/sdd.mjs lint 001                                       |
    | script        | node "/c/p/scripts/sdd.mjs" lint 001                                     |
    | script        | node '/c/p/scripts/sdd.mjs' lint 001                                     |
    | script        | node \/c/p/scripts/sdd.mjs lint 001                                      |
    | script        | node /c/repo/.sdd/tools/sdd.mjs lint 001                                 |
    | script        | node /c/p/scripts/sdd.mjs lint 001 \| head -5                            |
    | script        | node.exe /c/p/scripts/sdd.mjs lint 001                                   |
    | script        | NODE.EXE /c/repo/.sdd/tools/sdd.mjs lint 001                             |
    | script        | node '/c/p/scripts\sdd.mjs' lint 001                                     |
    | script        | node '(/c/p/scripts/sdd.mjs' lint 001                                    |
    | script        | node @/c/p/scripts/sdd.mjs lint 001                                      |
    | --cwd         | sdd trace 001 --write --cwd /c/repo                                      |
    | --cwd         | sdd trace 001 --write --cwd=/c/repo                                      |
    | --cwd         | sdd trace 001 --write "--cwd=/c/repo"                                    |
    | --cwd         | sdd trace 001 --write --cwd="/c/repo"                                    |
    | --cwd         | sdd trace 001 --write --cwd {repo} --cwd /c/repo                         |
    | --cwd         | node.exe C:/p/scripts/sdd.mjs trace 001 --write --cwd /c/repo            |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd '(/c/../../other'      |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd -n/c/repo              |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd a=/c/repo              |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd '(-n/c/../../other'    |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd 'a=(/c/../../other'    |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd é/c/../../other        |
    | --cwd         | sdd lint 001 --cwd /c/repo                                               |
    | --cwd         | sdd lint 001 --cwd=/c/repo                                               |
    | --cwd         | sdd archive 001 --dry-run --cwd /c/repo                                  |
    | --cwd         | sdd status --cwd {repo} --cwd "/c/repo"                                  |
    | --cwd         | node C:/p/scripts/sdd.mjs gate show 001 10-spec --cwd /c/repo            |
    | --cwd         | sdd lint 001 --cwd _x/y                                                  |
    | data folder   | sdd serena-config @/c/fx-data -- x                                       |
    | data folder   | sdd serena-config /c/fx-data -- x                                        |
    | data folder   | node.exe C:/p/scripts/sdd.mjs serena-config /c/fx-data -- x              |
    | ripwire path  | ripwire /c/repo --callers=createIntent                                   |
    | ripwire path  | ripwire "/c/repo" --hotspots                                             |
    | ripwire path  | ripwire \/c/repo --hotspots                                              |
    | ripwire path  | ripwire --test-gate /c/repo/src/a.ts                                     |
    | ripwire path  | ripwire _x/y --hotspots                                                  |
    | ast-grep path | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src                     |
    | ast-grep path | ast-grep run -p 'new $C()' -l typescript src '/c/repo/lib'               |
    | ast-grep path | ast-grep run --pattern 'f($A)' --lang ts a=/c/repo                       |
    | ast-grep path | ast-grep run --pattern 'f($A)' --lang ts é/x                             |
```

The rows `ripwire /c/repo --callers=createIntent`, `sdd lint 001 --cwd /c/repo` and `sdd archive 001 --dry-run --cwd /c/repo` are the commands of
`BG-671` to `BG-673` (E-98), which flip from allowed to refused.

#### C018-AC-104.2 — Elsewhere nothing changes

```gherkin
Scenario Outline: C018-TS-119 — PowerShell, the sdd MCP server and other systems
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | system  | caller                                 | shell      | command                                              |
    | Windows | the Claude Code hook                   | PowerShell | node /c/p/scripts/sdd.mjs lint 001                   |
    | Windows | the Claude Code hook                   | PowerShell | sdd lint 001 --cwd /c/repo                           |
    | Linux   | the Claude Code hook                   | Bash       | node /c/p/scripts/sdd.mjs lint 001                   |
    | Linux   | the Claude Code hook                   | Bash       | sdd serena-config /c/fx-data -- x                    |
    | Linux   | the Claude Code hook                   | Bash       | sdd lint 001 --cwd /c/repo                           |
    | Linux   | the Claude Code hook                   | Bash       | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src |
    | Windows | the command tool of the sdd MCP server | Bash       | sdd lint 001 --cwd /c/repo                           |
    | Windows | the command tool of the sdd MCP server | Bash       | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src |
```

#### C018-AC-104.3 — Where another rule refuses first, its reason stands

```gherkin
Scenario Outline: C018-TS-120 — the data folder of "serena-launch" is no place, and "--cwd" outside the repository keeps its reason
  Given the guard fixture on <system>, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts
  Examples:
    | system  | command                                                        | row |
    | Linux   | sdd trace 001 --write --cwd /c/repo                            | 3   |
    | Windows | sdd serena-launch "/c/fx-data" -- start-mcp-server             | 12  |
    | Windows | node C:/p/scripts/sdd.mjs serena-launch --user-data -- /c/repo | 12  |
```

The last row is the command of `BG-675` (E-111).

### C013-REQ-105 — The refusal names the form and the spelling that passes
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** event-driven
- **Statement:** WHEN the bash guard denies a command that holds a form of C013-REQ-102, C013-REQ-103 or C013-REQ-104, THE bash guard SHALL give the rule number and the reason of the first row of the table below that applies.
- **Rationale:** G-5; critic CR-6, CR-8, hint 4. Row 3 keeps number and reason of every other refusal, so an agent gets advice on quoting only where the quoted command passes. Row 2 stands before it, because "outside the repository (C:/c/repo)" does not tell an agent what to type. Under the Copilot guard hook the tool named `Bash` is judged as PowerShell (`plugins/architect/targets/copilot.json:282`); there the Bash tool is no way out, so row 4 names it for Claude Code only. Rows 4 and 5 stand before the advice of rows 6 to 9, because no such advice helps while one of their forms is in the command. Row 6: the conventions of Claude Code give the agents the path to `sdd.mjs` (`plugins/architect/skills/sdd-conventions/SKILL.md:13`), those of Copilot do not (`plugins/architect/targets/copilot/wiring/cli-conventions.md:1`), so the reason names a second way. C010-REQ-506 later adds the file form for free text.
- **Stories:** C013-US-102
- **Priority:** Must
- **Acceptance:** C013-AC-105.1, C013-AC-105.2, C013-AC-105.3

| Row | The command | Rule number | The reason names |
|---|---|---|---|
| 1 | C001-REQ-1107 refuses it | `GUARD-BASH-002` | what it names without the form |
| 2 | it names a path of C013-REQ-104 | `GUARD-BASH-001` | the path, and that it is typed from its drive letter on: `C:/…` |
| 3 | another rule refuses it as well: no entry of the allowlist admits it, C013-REQ-101, C013-REQ-108, C013-REQ-109, C002-REQ-325, C002-REQ-517 or C002-REQ-521 | that of the other rule | what it names without the form |
| 4 | it holds a form of rows 8 to 10 or 17 of C013-REQ-103, or a mark of row 7a there in a word that no kind of quotes keeps | `GUARD-BASH-001` | the form; that PowerShell has no spelling that hands it on unchanged in this command; that the text is to be written without it. In the Claude Code hook also the Bash tool, where the session has it, as the way for the text as it stands |
| 5 | it holds a form of row 8 or 9 of C013-REQ-102, or of row 14 or 15 of C013-REQ-103 | `GUARD-BASH-001` | the form; that the command is to be written without it |
| 6 | it holds a form of rows 11 to 13 or 16 of C013-REQ-103 | `GUARD-BASH-001` | the form; that the start file of `sdd` can change it; that the command is to be typed with `node <path>/sdd.mjs` in place of `sdd`, or the text written without the form |
| 7 | it holds a form of row 7a of C013-REQ-103, or one of rows 2 to 6 there in a word with a mark of row 7a | `GUARD-BASH-001` | the form; that the whole word goes in double quotes |
| 8 | it holds a form of rows 1 to 6 or of row 7b of C013-REQ-103 | `GUARD-BASH-001` | the form; that the whole word goes in single quotes, with each `'` in it doubled |
| 9 | it holds a form of rows 1 to 7 of C013-REQ-102 | `GUARD-BASH-001` | the form; that the whole word goes in single quotes or, if it holds a `'`, that a backslash goes before the character |

- Row 3 also holds for a PowerShell command with `${CLAUDE_PLUGIN_ROOT}` in the script word: no entry admits that word there, quoted or not.
- **Row 4, a word that no kind of quotes keeps.** Single quotes do not keep a mark of row 7a. Double quotes do not keep a mark of row 7b, a `$` before `(`
  or before a character that row 1 names, or a backtick. A word as read that holds a mark of row 7a and one of these has no spelling in PowerShell.
- Of several forms in one row, the reason names the first in the command; in row 4, for such a word, the mark of row 7a. It shows the form as it was
  typed.
- A command typed again as rows 5 to 9 say is allowed, unless it holds a further form. A `~/x` without quotes is one: with `node <path>/sdd.mjs` row 3 of
  C013-REQ-103 still refuses it, and row 8 here then names the single quotes, which keep it there.
- A form that joins a table belongs to the row whose advice keeps it unchanged by the record: rows 7 to 9 for quotes or a backslash, row 6 for another
  start file, else row 4 in PowerShell and row 5 in Bash.
- Through the Copilot guard hook no reason names a tool. The frame of the message and its list of allowed commands stay (C001-IF-07 §4; E-34).

#### C013-AC-105.1 — The refusal has the number and the reason of the first row that applies

In the outlines, "row" is a row of C013-REQ-105, "form of row" a row of C013-REQ-102 for a Bash command and of C013-REQ-103 for a PowerShell command,
"<form>" the form as C013-IF-001 shows it, and the reason the text between "denied —" and "Allowed:".

```gherkin
Scenario Outline: C013-TS-114 — rows 1 to 3: the other refusal goes first and gives no advice on quoting
  Given the guard fixture on Windows
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is denied with rule <rule>
  And the reason names "<names>"
  And the reason does not name "<not>"
  Examples:
    | row | shell      | command                                                  | rule | names                                                | not                    |
    | 1   | Bash       | git log $REF; git status                                 | 002  | chained command (;)                                  | single quotes          |
    | 1   | Bash       | git log "$(whoami)" *.ts                                 | 002  | command substitution                                 | single quotes          |
    | 1   | Bash       | git log $REF \| tee x                                    | 002  | piped segment "tee x"                                | single quotes          |
    | 1   | Bash       | node /c/p/scripts/sdd.mjs lint 001 > x.txt               | 002  | output redirection (>)                               | drive letter           |
    | 1   | PowerShell | sdd lint "$x" \| head -5                                 | 002  | pipe in PowerShell                                   | single quotes          |
    | 1   | PowerShell | sdd lint {a,b}                                           | 002  | script block or subexpression                        | single quotes          |
    | 2   | Bash       | node /c/p/scripts/sdd.mjs lint $REF                      | 001  | /c/p/scripts/sdd.mjs                                 | single quotes          |
    | 2   | Bash       | node /c/p/scripts/sdd.mjs install copilot                | 001  | C:/…                                                 | outside .sdd/          |
    | 2   | Bash       | sdd trace 001 --write --cwd /c/repo                      | 001  | /c/repo                                              | outside the repository |
    | 2   | Bash       | sdd serena-config /c/fx-data -- x                        | 001  | C:/…                                                 | single quotes          |
    | 3   | Bash       | rm *.log                                                 | 001  | rm … is not on the allowlist                         | single quotes          |
    | 3   | Bash       | git diff --output=$X                                     | 001  | git … is not on the allowlist                        | single quotes          |
    | 3   | Bash       | git diff --output=$X \| head -5                          | 002  | git … is not on the allowlist                        | single quotes          |
    | 3   | Bash       | sdd install $TARGET                                      | 001  | sdd install writes outside .sdd/                     | single quotes          |
    | 3   | Bash       | sdd serena-config ~/data                                 | 001  | an argument the guard cannot resolve (~/data)        | single quotes          |
    | 3   | Bash       | sdd trace 001 --write --cwd ~/repo                       | 001  | a --cwd the guard cannot resolve (~/repo)            | single quotes          |
    | 3   | PowerShell | git log "$x"                                             | 001  | git … is not on the allowlist                        | single quotes          |
    | 3   | PowerShell | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001    | 001  | node … is not on the allowlist                       | single quotes          |
    | 3   | PowerShell | node.exe "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001 | 001 | node.exe … is not on the allowlist                   | single quotes          |
```

```gherkin
Scenario Outline: C013-TS-115 — row 4: PowerShell has no spelling, the Bash tool has
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says that PowerShell has no spelling that passes the form on unchanged in this command, and to write the text without it
  And the reason names the Bash tool, where the session has it, as the way for the text as it stands
  And the reason names neither "single quotes" nor "double quotes"
  Examples:
    | form of row             | command                                  | form        |
    | 8                       | sdd lint 'say "hi"'                      | "           |
    | 9                       | sdd lint ''                              | ''          |
    | 10                      | sdd lint 001 --cwd 'C:\my repo\'         | \           |
    | 17                      | sdd lint '--%'                           | --%         |
    | 17, also 4              | sdd lint 001 --% x                       | --%         |
    | 17, behind 16           | sdd lint '~/x' '--%'                     | --%         |
    | 9, behind 11            | sdd lint "R&D" ''                        | ''          |
    | 9, before 11            | sdd lint '' "R&D"                        | ''          |
    | 1, in a word with 7a    | sdd lint "it’s $5"                       | ’           |
    | 7a, in a word with 7b   | sdd lint 'say “it’s”'                    | ’           |
    | 7a, in a word with "$(" | sdd lint 'it’s $(x)'                     | ’           |
```

```gherkin
Scenario Outline: C013-TS-128 — row 5: write the command without the form
  Given the guard fixture
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to write the command without it
  And the reason names neither "single quotes" nor "Bash tool"
  Examples:
    | form of row     | shell      | command                                       | form     |
    | 8               | Bash       | sdd lint 001{NBSP}                            | U+00A0   |
    | 9               | Bash       | git log --grep='a{ESC}b'                      | U+001B   |
    | 8, behind 1     | Bash       | git log "$A"{NBSP}                            | U+00A0   |
    | 15              | PowerShell | sdd lint 001{FEFF}                            | U+FEFF   |
    | 14              | PowerShell | sdd lint 'a{NUL}b'                            | U+0000   |
    | 14              | PowerShell | node C:/p/scripts/sdd.mjs lint 'a{NUL}b'      | U+0000   |
```

```gherkin
Scenario Outline: C013-TS-129 — row 6: PowerShell, the start file of sdd
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to type "node <path>/sdd.mjs" in place of "sdd", or to write the text without the form
  And the reason names neither "single quotes" nor "Bash tool"
  Examples:
    | form of row     | command                        | form        |
    | 11              | sdd lint "R&D"                 | &           |
    | 11              | sdd lint a^b                   | ^           |
    | 12              | sdd lint "from 50% to 80%"     | % to 80%    |
    | 13              | sdd lint "a{LF}b"              | U+000A      |
    | 11, behind 1    | sdd lint "$x" "R&D"            | &           |
    | 16              | sdd lint '~/x'                 | ~           |
    | 16, also 3      | sdd lint 001 --cwd ~/repo      | ~           |
    | 16, with a 7a mark | sdd lint "~/it’s"           | ~           |
```

In C013-TS-129 `node <path>/sdd.mjs` is the text of the reason; `<path>` is no column of the table.

```gherkin
Scenario Outline: C013-TS-130 — row 7: PowerShell, double quotes
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to put the whole word in double quotes
  And the reason names neither "single quotes" nor "Bash tool"
  Examples:
    | form of row             | command                 | form     |
    | 7a                      | sdd lint 'it’s'         | ’        |
    | 7a                      | sdd lint it’s           | ’        |
    | 7a, before 1            | sdd lint 'it’s' "$x"    | ’        |
    | 2, in a word with 7a    | sdd lint a,it’s         | ,        |
```

```gherkin
Scenario Outline: C013-TS-116 — row 8: PowerShell, single quotes
  Given the guard fixture
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to put the whole word in single quotes, with each single quote in it doubled
  And the reason does not name "Bash tool"
  Examples:
    | form of row     | command                     | form     |
    | 1               | sdd lint "$x"               | $x       |
    | 1               | sdd lint "${x}"             | ${x}     |
    | 2               | sdd lint 001,002            | ,        |
    | 3               | sdd lint 001 #x             | #        |
    | 4               | sdd lint 001 -- x           | --       |
    | 5               | sdd lint -x:y               | -x:y     |
    | 6               | sdd lint 'a'b               | 'b       |
    | 7b              | sdd lint "“x”"              | “        |
    | 2, before 1     | sdd lint 00* "$x"           | *        |
```

```gherkin
Scenario Outline: C013-TS-117 — row 9: Bash, single quotes or a backslash
  Given the guard fixture
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "<form>"
  And the reason says to put the whole word in single quotes or, if it holds a single quote, a backslash before the character
  And the list of allowed commands behind the reason is the one of commit b72a877
  Examples:
    | form of row     | command                            | form          |
    | 1               | git log --grep="costs $5"          | $5            |
    | 1               | git log "$HOME"                    | $HOME         |
    | 2               | git log $'x'                       | $'            |
    | 3               | git log --grep="a\{LF}b"           | \U+000A       |
    | 4               | git grep x -- *.ts                 | *             |
    | 5               | git log --grep={a,b}               | {a,b}         |
    | 6               | git diff ~/a.ts                    | ~             |
    | 6               | git log =ls                        | =             |
    | 7               | git log #12                        | #             |
    | 4, before 1     | git log -- *.ts "$A"               | *             |
```

#### C013-AC-105.2 — The spelling that the refusal names passes

```gherkin
Scenario Outline: C013-TS-118 — the command typed again as the reason says
  Given the guard fixture on Windows
  And the Claude Code hook has denied the <shell> command "<command>"
  When the Claude Code hook gets the <shell> command "<again>"
  Then the command is allowed
  Examples:
    | row | shell      | command                                 | again                                   |
    | 2   | Bash       | node /c/p/scripts/sdd.mjs lint 001      | node C:/p/scripts/sdd.mjs lint 001      |
    | 5   | Bash       | sdd lint 001{NBSP}                      | sdd lint 001                            |
    | 5   | Bash       | git log --grep='a{ESC}b'                | git log --grep='ab'                     |
    | 6   | PowerShell | sdd lint "R&D"                          | node C:/p/scripts/sdd.mjs lint "R&D"    |
    | 6   | PowerShell | sdd lint '~/x'                          | node C:/p/scripts/sdd.mjs lint '~/x'    |
    | 6   | PowerShell | sdd lint "~/it’s"                       | node C:/p/scripts/sdd.mjs lint "~/it’s" |
    | 7   | PowerShell | sdd lint 'it’s'                         | sdd lint "it’s"                         |
    | 8   | PowerShell | node C:/p/scripts/sdd.mjs lint ~/x      | node C:/p/scripts/sdd.mjs lint '~/x'    |
    | 8   | PowerShell | sdd lint "“x”"                          | sdd lint '“x”'                          |
    | 8   | PowerShell | sdd lint "$x"                           | sdd lint '$x'                           |
    | 8   | PowerShell | sdd lint "it's $5"                      | sdd lint 'it''s $5'                     |
    | 8   | PowerShell | sdd lint 001,002                        | sdd lint '001,002'                      |
    | 8   | PowerShell | sdd lint 001 #x                         | sdd lint 001 '#x'                       |
    | 8   | PowerShell | sdd lint 001 -- x                       | sdd lint 001 '--' x                     |
    | 8   | PowerShell | sdd lint -x:y                           | sdd lint '-x:y'                         |
    | 8   | PowerShell | sdd lint 'a'b                           | sdd lint 'ab'                           |
    | 9   | Bash       | git log --grep="costs $5"               | git log '--grep=costs $5'               |
    | 9   | Bash       | git log --grep="it's $5"                | git log --grep="it's \$5"               |
    | 9   | Bash       | git log $'x'                            | git log 'x'                             |
    | 9   | Bash       | git log --grep="a\{LF}b"                | git log '--grep=a\{LF}b'                |
    | 9   | Bash       | git grep x -- *.ts                      | git grep x -- '*.ts'                    |
    | 9   | Bash       | git log --grep={a,b}                    | git log '--grep={a,b}'                  |
    | 9   | Bash       | git diff ~/a.ts                         | git diff '~/a.ts'                       |
    | 9   | Bash       | git log #12                             | git log '#12'                           |
```

```gherkin
Scenario: C013-TS-119 — a further form is refused with its own reason
  Given the guard fixture
  And the Claude Code hook has denied the Bash command "git log -- "$A" *.ts" and named the form "$A"
  When the Claude Code hook gets the Bash command "git log -- '$A' *.ts"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names the form "*"
```

#### C013-AC-105.3 — Through the Copilot guard hook no reason names a tool

```gherkin
Scenario Outline: C013-TS-120 — the tool "Bash" of Copilot is judged as PowerShell
  Given the guard fixture and the tool classes of the Copilot package
  When the Copilot guard hook gets a call of the tool "Bash" from "sdd-cartographer" with the command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason names "<names>"
  And the reason names neither "Bash tool" nor "PowerShell tool"
  Examples:
    | command            | names                                                                 |
    | sdd lint "R&D"     | the form "&" and node <path>/sdd.mjs                                  |
    | sdd lint ''        | the form '' and that PowerShell has no spelling for it                |
    | sdd lint "$x"      | the form "$x" and single quotes                                       |
    | git log $REF       | git … is not on the allowlist                                         |
```

### C018-REQ-109 — Spellings that stay allowed
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests a command that no other requirement on the bash guard refuses and whose special characters stand only as rows of the table below say, THE bash guard SHALL allow the command.
- **Rationale:** The rationale of C013-REQ-106 holds (`.sdd/_archive/013-git-option-hole-in-the-command-filter/10-spec/spec.md`): every row was allowed before CHG-013, so the table is the limit of C013-REQ-101 to C013-REQ-103 and C018-REQ-104, not an extension, and row 13 is the reason that the replay for the sdd MCP server expects `allow` where the hooks refuse. Row 7 refers to the places of C018-REQ-104 and loses the example `sdd lint 001 --cwd /c/repo`, which lies at such a place now; row 12 loses the example with `sdd serena-launch`, which C018-REQ-105 refuses (critic CR-4; E-93, E-114). Of the 197 cases of C013-TS-124, `BG-360` (E-110) and the ten `serena-launch` cases of E-111 leave the list; `BG-076` and `BG-441` stay, because every fixture that decides them holds `src` and `src/a.ts` (critic CR-16 b; E-69 to E-74, E-77). The allowed cases outside the list that flip: `BG-671` to `BG-673` (E-98), `BG-675` and `BG-768` (E-111). The rows admit spellings, not the words that C018-REQ-101 and C018-REQ-103 refuse: on Windows a `--cwd` word, a ripwire path word or an ast-grep path word that the bash guard cannot resolve ("Words") is refused whatever row its spelling fits, as `sdd lint 001 --cwd C:/work/notes.` and `ripwire src. --hotspots` are, so no row allows such a word. Each row of a scenario that the tests read needs a corpus case with the same command and decision (E-114). The check of G-6: C018-NFR-001.
- **Stories:** C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-109.1, C018-AC-109.2, C018-AC-109.3
- **Evidence:** E-93 — `.sdd/_living/CAP-packaging-safety.md:1266` › `C013-REQ-106` (row 7 and its examples; layer: grep); E-114 — `.sdd/_living/CAP-packaging-safety.md:1271` › `C013-REQ-106` (row 12 and its example; layer: grep); E-110 — `tests/guards/bash-corpus.json:3164` › `BG-360` (one of the 197; layer: grep); E-70 — `tests/guards/bash-corpus.test.ts:123` › `C013-TS-124` (asserts that none of the 197 is refused; layer: grep)

| Row | Command | Allowed spelling | Examples |
|---|---|---|---|
| 1 | Bash | every character in single quotes, except what row 9 of C013-REQ-102 refuses | `git grep x -- '*.ts'`, `ast-grep run --pattern 'f($A)' --lang ts`, `git log --grep='$(x)'` |
| 2 | Bash | in double quotes every character, except what rows 1, 3 and 9 of C013-REQ-102 and C001-REQ-1107 refuse | `git log --grep="why? {a,b} #1"`, `git log --format="%h %s"` |
| 3 | Bash | an escaped character, except what row 9 of C013-REQ-102 and C001-REQ-1107 refuse | `git grep x -- \*.ts`, `sdd change stop 001 --reason "costs \$5"` |
| 4 | Bash | a `$` that rows 1 and 2 of C013-REQ-102 do not name, such as one before a blank, a full stop, a closing quote or the end of the word | `git grep "foo$"`, `git log --grep="5 $ a day"` |
| 5 | Bash | a brace group without `,` and `..`, also with `..` between two groups | `git show HEAD@{1}`, `git diff HEAD@{2}..HEAD@{1}` |
| 6 | Bash | `~`, `#` and `=` inside a word, except where row 6 of C013-REQ-102 names the `~`; `%`, `^`, `!` and `@` anywhere, except behind a `$` as row 1 of C013-REQ-102 says; `,` outside a brace group | `git show HEAD~1`, `git show HEAD^`, `git log --format=%h,%s` |
| 7 | Bash on Windows | at any other place than those of C018-REQ-104: a leading `/`, and a `/` behind another character inside a word; at those places a path that cases a to c below that table name. Git Bash changes a part of these words too (S-09, letter E, and D-004 of CHG-013); that can spoil a search or a text, and the bash guard judges none of them as a path | `git grep '/api'`, `git grep '(/x)'` |
| 8 | Bash | the two exceptions of C013-REQ-102 | `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001` |
| 9 | `git` | an option that only looks like a refused one; `-O` and `-o` joined behind other short options where they write nothing and start nothing (C013-REQ-101, rows 3 and 4); the options that start `gpg` to check a signature (Q-signature-01 of CHG-013) | `git log -SOAuth`, `git grep -eOAuth x`, `git log --oneline`, `git grep --only-matching x`, `git log --extended-regexp --grep=x`, `git diff --no-ext-diff`; `git diff -pOorder.txt`, `git ls-files -co`; `git log --show-signature`, `git log '--format=%G?'` |
| 10 | PowerShell | a title or note in quotes without a form of C013-REQ-103; its rows 11 to 13 and 16 name none where the first word is not `sdd` | `sdd change new "Export"`, `sdd change new "it’s done"`, `sdd change new "R & D"`, `node C:/p/scripts/sdd.mjs change new "R&D"`, `sdd change stop 001 --reason 'costs $5'`, `sdd change stop 001 --reason "done to 80%"` |
| 11 | PowerShell | outside quotes the characters on the list of C013-REQ-103, except where one of its rows names them | `sdd lint 001 --cwd C:/work/Prüfung/repo`, `sdd lint 001 --cwd C:\PROGRA~1\repo` |
| 12 | PowerShell | a `\` at the end of a word without white space; the word `--` in quotes | `sdd status --cwd C:\repo\` |
| 13 | command tool of the sdd MCP server | every form of C013-REQ-102, C013-REQ-103 and C018-REQ-104: the server starts the program with the words as read, and white space at both ends of the command is no part of them | `git grep x -- *.ts` |

#### C018-AC-109.1 — The spellings of the table pass

```gherkin
Scenario Outline: C018-TS-137 — Bash, rows 1 to 6, 8 and 9
  Given the guard fixture, with the session folder "{repo}"
  And the variable CLAUDE_PLUGIN_DATA names a folder outside the repository
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                              |
    | 1   | git grep x -- '*.ts'                                                                 |
    | 1   | git log --grep='$(x)'                                                                |
    | 1   | ast-grep run --pattern 'f($A)' --lang ts                                             |
    | 1   | ast-grep run --pattern '$APP.$METHOD($$$ARGS)' --lang ts src                         |
    | 1   | ripwire . --for='pay* {a,b}' --token-budget=4000                                     |
    | 1   | sdd lint 001 --phase '$x ~ #1'                                                       |
    | 1   | git log --grep='a{TAB}b'                                                             |
    | 1   | git log --grep='a{LF}b'                                                              |
    | 1   | sdd lint '001{NBSP}'                                                                 |
    | 2   | git log --grep="why? {a,b} #1"                                                       |
    | 2   | git log --format="%h %s"                                                             |
    | 2   | git log --grep="it's ~ 5 * [3]"                                                      |
    | 3   | git grep x -- \*.ts                                                                  |
    | 3   | sdd change stop 001 --reason "costs \$5"                                             |
    | 3   | git log --grep=\$x                                                                   |
    | 3   | git log --grep={a\,b}                                                                |
    | 4   | git grep "foo$"                                                                      |
    | 4   | git grep foo$                                                                        |
    | 4   | git grep "a$\|b"                                                                     |
    | 4   | git log --grep="5 $ a day"                                                           |
    | 4   | git log --grep="paid in $."                                                          |
    | 5   | git show HEAD@{1}                                                                    |
    | 5   | git diff HEAD@{2}..HEAD@{1}                                                          |
    | 5   | git show HEAD^{tree}                                                                 |
    | 5   | git log --grep={a","b}                                                               |
    | 6   | git show HEAD~1                                                                      |
    | 6   | git show HEAD^                                                                       |
    | 6   | git log --format=%h,%s                                                               |
    | 6   | git log --grep=a#12                                                                  |
    | 6   | git log --grep=~/x                                                                   |
    | 6   | git log --grep=done!                                                                 |
    | 6   | git log --author=x@y.z                                                               |
    | 6   | git log --grep={a,b                                                                  |
    | 8   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001                                |
    | 8   | node ${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs status                                    |
    | 8   | sdd serena-config "${CLAUDE_PLUGIN_DATA}"                                            |
    | 8   | sdd serena-config ${CLAUDE_PLUGIN_DATA}                                              |
    | 9   | git log -SOAuth                                                                      |
    | 9   | git grep -eOAuth x                                                                   |
    | 9   | git grep -fOptions.txt x                                                             |
    | 9   | git log --oneline                                                                    |
    | 9   | git grep --only-matching x                                                           |
    | 9   | git ls-files --others --exclude-standard                                             |
    | 9   | git ls-files --error-unmatch src/a.ts                                                |
    | 9   | git log --extended-regexp --grep=x                                                   |
    | 9   | git diff --no-ext-diff                                                               |
    | 9   | git diff -pOorder.txt                                                                |
    | 9   | git ls-files -co                                                                     |
    | 9   | git grep -no x                                                                       |
    | 9   | git log -- src/a.ts                                                                  |
    | 9   | git log --show-signature                                                             |
    | 9   | git log '--format=%G?'                                                               |
```

```gherkin
Scenario Outline: C018-TS-138 — Bash on Windows, row 7: a "/" elsewhere, and at the places the shapes a to c
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                    |
    | 7   | git grep '/api'                                                            |
    | 7   | git log -- /c/repo/a.ts                                                    |
    | 7   | git grep '(/x)'                                                            |
    | 7   | git log --grep @/x                                                         |
    | 7   | node "C:/Program Files (x86)/p/sdd.mjs" lint 001                           |
    | 7   | node ../p/scripts/sdd.mjs lint 001                                         |
    | 7   | node C:/p/scripts/sdd.mjs trace 001 --write -- --cwd /c/repo               |
    | 7   | sdd lint 001 --cwd {repo}/src                                              |
    | 7   | sdd lint 001 --cwd ../other-repo                                           |
    | 7   | ripwire ./src --hotspots                                                   |
    | 7   | ripwire {repo}/src --hotspots                                              |
    | 7   | ast-grep run --pattern 'f($A)' --lang ts ../other-repo/src                 |
    | 7   | ast-grep run --pattern 'f($A)' --lang ts {repo}/src                        |
```

```gherkin
Scenario Outline: C018-TS-139 — PowerShell, rows 10 to 12
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                    |
    | 10  | sdd change new "Export"                                                    |
    | 10  | sdd change new "R & D"                                                     |
    | 10  | sdd change new "it’s done"                                                 |
    | 10  | sdd lint '“x”'                                                             |
    | 10  | node C:/p/scripts/sdd.mjs change new "R&D"                                 |
    | 10  | node C:/p/scripts/sdd.mjs change stop 001 --reason "from 50% to 80%"       |
    | 10  | node C:/p/scripts/sdd.mjs change stop 001 --reason "a{LF}b"                |
    | 10  | sdd change stop 001 --reason 'costs $5'                                    |
    | 10  | sdd change stop 001 --reason "done to 80%"                                 |
    | 10  | sdd change stop 001 --reason 'it''s done'                                  |
    | 10  | sdd change stop 001 --reason "5 $ for a, b? [c] {d} #1 ~ *"                |
    | 10  | sdd lint '~x'                                                              |
    | 10  | sdd lint '~/a b'                                                           |
    | 10  | sdd lint '--%x'                                                            |
    | 11  | sdd lint 001 --cwd C:/work/Prüfung/repo                                    |
    | 11  | sdd lint 001 --cwd C:\PROGRA~1\repo                                        |
    | 11  | sdd lint 001 --phase=10-spec                                               |
    | 11  | sdd lint a#b@c+d!                                                          |
    | 11  | sdd lint 80%                                                               |
    | 11  | node C:/p/scripts/sdd.mjs lint a^b                                         |
    | 11  | sdd lint 001{LF}                                                           |
    | 12  | sdd status --cwd C:\repo\                                                  |
```

#### C018-AC-109.2 — No command that the corpus allows today is lost, except those that G-1 and G-4 refuse

```gherkin
Scenario: C018-TS-140 — the allowed cases of commit b72a877, less eleven
  Given the 197 cases that tests/guards/bash-corpus.json allows at commit b72a877, without BG-360 and the ten cases BG-381, BG-382, BG-384, BG-386, BG-387, BG-389, BG-391, BG-392, BG-404 and BG-414
  And the fixture of the test, which holds the folder "src" and the file "src/a.ts"
  When the corpus test decides each of the 186 cases with the bash guard of this change
  Then each of the 186 cases is allowed
  And the text of each of the 186 cases is the text it has at commit be27acb
```

#### C018-AC-109.3 — The sdd MCP server refuses nothing for a form alone, and what another rule refuses stays refused there

```gherkin
Scenario Outline: C018-TS-141 — row 13: the words run as read
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the command tool of the sdd MCP server gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | form of             | shell      | command                                              |
    | C013-REQ-102 row 1  | Bash       | git log $REF                                         |
    | C013-REQ-102 row 2  | Bash       | git log $'--outp=x.txt'                              |
    | C013-REQ-102 row 3  | Bash       | git log "--ou\{LF}tp=x.txt"                          |
    | C013-REQ-102 row 4  | Bash       | git grep x -- *.ts                                   |
    | C013-REQ-102 row 5  | Bash       | git diff --out{put,}=x.txt                           |
    | C013-REQ-102 row 6  | Bash       | sdd lint 001 --cwd ~/repo                            |
    | C013-REQ-102 row 7  | Bash       | git log #12                                          |
    | C013-REQ-102 row 8  | Bash       | sdd lint 001{NBSP}                                   |
    | C013-REQ-102 row 9  | Bash       | git log --grep='a{ESC}b'                             |
    | C013-REQ-103 row 2  | PowerShell | sdd lint 001,002                                     |
    | C013-REQ-103 row 4  | PowerShell | sdd lint 001 -- x                                    |
    | C013-REQ-103 row 7a | PowerShell | sdd lint 'it’s'                                      |
    | C013-REQ-103 row 9  | PowerShell | sdd lint ''                                          |
    | C013-REQ-103 row 11 | PowerShell | sdd lint "R&D"                                       |
    | C013-REQ-103 row 15 | PowerShell | sdd lint 001{FEFF}                                   |
    | C018-REQ-104        | Bash       | node /c/p/scripts/sdd.mjs lint 001                   |
    | C018-REQ-104        | Bash       | node.exe /c/p/scripts/sdd.mjs lint 001               |
    | C018-REQ-104        | Bash       | sdd serena-config /c/fx-data -- x                    |
    | C018-REQ-104        | Bash       | sdd lint 001 --cwd /c/repo                           |
    | C018-REQ-104        | Bash       | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src |
```

```gherkin
Scenario Outline: C018-TS-142 — what another rule refuses stays refused on the server
  Given the guard fixture on Windows, with the session folder "{repo}"
  And the variable CLAUDE_PLUGIN_DATA names a folder outside the repository
  When the command tool of the sdd MCP server gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And no process is started
  Examples:
    | refused by    | command                                           | rule           |
    | C018-REQ-101  | sdd trace 001 --write --cwd /c/repo               | GUARD-BASH-001 |
    | C018-REQ-101  | sdd lint 001 --cwd .sdd/001-x                     | GUARD-BASH-001 |
    | C018-REQ-103  | ripwire .sdd --hotspots                           | GUARD-BASH-001 |
    | C018-REQ-105  | sdd serena-config "${CLAUDE_PLUGIN_DATA}"         | GUARD-BASH-001 |
    | C018-REQ-105  | sdd serena-launch --user-data -- start-mcp-server | GUARD-BASH-001 |
    | C002-REQ-325  | sdd install $TARGET                               | GUARD-BASH-001 |
    | C001-REQ-1107 | git log $REF; git status                          | GUARD-BASH-002 |
```

```gherkin
Scenario Outline: C018-TS-145 — four corpus cases that a check before the forms refuses for every caller lose the mark "form_only"
  Given the guard fixture on <system>, with the session folder "{repo}"
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the Bash command "<command>" of the corpus case <case>
  Then each time the command is denied with rule GUARD-BASH-001
  And each time the reason is row <row> of the refusal texts
  And the case <case> of "tests/guards/bash-corpus.json" expects "deny" with rule "GUARD-BASH-001" and has no key "form_only"
  Examples:
    | case   | system  | step | command                                                                  | row |
    | BG-569 | Windows | 3    | ripwire src/* --callers=createIntent                                     | 10  |
    | BG-569 | Linux   | 3    | ripwire src/* --callers=createIntent                                     | 10  |
    | BG-577 | Windows | 3    | ripwire ~/src --callers=createIntent                                     | 10  |
    | BG-577 | Linux   | 3    | ripwire ~/src --callers=createIntent                                     | 10  |
    | BG-581 | Windows | 3    | ripwire --callers=createIntent #src                                      | 10  |
    | BG-581 | Linux   | 3    | ripwire --callers=createIntent #src                                      | 10  |
    | BG-664 | Windows | 5    | node C:/p/scripts/sdd.mjs serena-launch "/c/fx-data" -- start-mcp-server | 12  |
```

The step is that of C018-IF-001 ("Order of the checks"; "Cases that lose the mark `form_only`"); the replay expects `allow` from the sdd MCP
server for a case with the mark (C013-IF-002), so a case that every caller refuses carries none. `BG-664` keeps the platform `win32`.

### C013-REQ-108 — An option of node is no script
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a command whose first word is `node`, or `node.exe` in any letter case, and whose second word as read starts with `-`, and the command is no version probe, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it or C001-REQ-1107 refuses it.
- **Rationale:** Q-nodeoption-01; found by the review of revision 1, by reading. The entry of the sdd CLI looks only at the part behind the last `/` of the second word (`src/hooks/guard-bash.ts:151`), so `--import=<folder>/sdd.mjs` is taken for its script. node then loads that file as a program, and the test for a script below `.sdd/` sees a folder named `--import=.` and lets it pass. Agents may write below `.sdd/`, so an agent could run a program of its own. The rule holds for every caller and system, the sdd MCP server included, and costs no command of today: the allowed cases of the corpus have `-` there in version probes only.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-108.1

#### C013-AC-108.1 — A command in which an option of node stands in the place of the script is refused for every caller

```gherkin
Scenario Outline: C013-TS-131 — an option of node that ends in "/sdd.mjs"
  Given the guard fixture
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is denied with rule <rule>
  Examples:
    | shell      | command                                                  | rule           |
    | Bash       | node --import=./.sdd/tools/sdd.mjs                       | GUARD-BASH-001 |
    | Bash       | node "--import=./.sdd/tools/sdd.mjs" lint 001            | GUARD-BASH-001 |
    | Bash       | node.exe --require=./.sdd/tools/sdd.mjs lint 001         | GUARD-BASH-001 |
    | Bash       | node -r/x/sdd.mjs lint 001                               | GUARD-BASH-001 |
    | Bash       | node --import=./.sdd/tools/sdd.mjs \| head -5            | GUARD-BASH-002 |
    | PowerShell | node --import=./.sdd/tools/sdd.mjs lint 001              | GUARD-BASH-001 |
```

The version probes `node -v` and `node --version` stay allowed, as the corpus holds them (C013-TS-124).

### C013-REQ-109 — No script from a folder in which agents can write
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a command whose script word names a file below a folder `.sdd` or below a folder `agent-memory` that lies directly in a folder `.claude`, wherever these folders lie, as written or after `..`, letter case on Windows, short names, symbolic links and junctions are resolved, THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it or C001-REQ-1107 refuses it.
- **Rationale:** Q-memoryscript-01; found by the review of C013-T-006, by reading. The path guard lets an agent with a memory write below `.sdd/` and below its own folder in `.claude/agent-memory/` (`src/hooks/guard-path.ts:70`), while the entry of the sdd CLI refuses a script below `.sdd/` only (`src/hooks/guard-bash.ts:172-176`). So an agent could save a program there under the name `sdd.mjs` and run it. The whole folder is closed and not only that of the calling agent, because one agent could run what another has written. The names count wherever they lie, since both guards see only the nearest workspace above the working folder: an agent of another session can write in the `.sdd/` of a worktree such as `.claude/worktrees/a/`, of a nested repository or of one beside this one (review CR-24). Hard links are left out: an agent has no command to make one. Elsewhere no agent can write. The rule holds for every caller and system, the sdd MCP server included, and costs no command of today.
- **Stories:** C013-US-101
- **Priority:** Must
- **Acceptance:** C013-AC-109.1

#### C013-AC-109.1 — A script in a folder in which agents can write is refused for every caller, its neighbours are not

```gherkin
Scenario Outline: C013-TS-132 — a file named "sdd.mjs" below ".claude/agent-memory/" or the ".sdd/" of another copy
  Given the guard fixture
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is <result>
  Examples:
    | shell      | command                                                                      | result                          |
    | Bash       | node .claude/agent-memory/architect-sdd-cartographer/sdd.mjs lint 001        | denied with rule GUARD-BASH-001 |
    | Bash       | node "{repo}/.claude/agent-memory/architect-sdd-researcher/x/sdd.mjs" status | denied with rule GUARD-BASH-001 |
    | Bash       | node src/../.claude/agent-memory/sdd.mjs lint 001                            | denied with rule GUARD-BASH-001 |
    | Bash       | node .claude/agent-memory/sdd.mjs lint 001 \| head -5                        | denied with rule GUARD-BASH-002 |
    | PowerShell | node .claude/agent-memory/architect-sdd-cartographer/sdd.mjs lint 001        | denied with rule GUARD-BASH-001 |
    | Bash       | node .claude/worktrees/a/.sdd/tools/sdd.mjs lint 001                         | denied with rule GUARD-BASH-001 |
    | Bash       | node ../other-repo/.claude/agent-memory/sdd.mjs lint 001                     | denied with rule GUARD-BASH-001 |
    | Bash       | node .claude/plugins/architect/scripts/sdd.mjs lint 001                      | allowed                         |
```

A link that leads into the folder, another letter case and a short name of Windows need files on the disk. They are no rows here: C013-TC-036 tests them.

### C013-REQ-107 — Rules and limits written down
- **Source:** CHG-013, archived 2026-12-11
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL state, in each document of the table below, what the table gives for that document.
- **Rationale:** ideation §4.2 item 1 and §5; Q-signature-01 ("SAFETY.md would name this as an accepted exception"). `SAFETY.md` says today that the guard refuses pager and external-diff options and names no limit (E-20). Statement 2 names its options, because `-O` and `-o` are harmless elsewhere and pass there when joined (review CR-6), and because `--textconv` starts a configured program and stays allowed (ideation §10, refused list). Statement 3, Copilot: its fallback mode judges the terminal tool as PowerShell on every system, while that tool may run Bash or zsh on macOS and Linux (general knowledge, untested; review CR-9). The agents read the conventions before their first command, so one sentence there saves a refused try. The generated packages take the skill at the next `npm run generate`.
- **Stories:** C013-US-102
- **Priority:** Must
- **Acceptance:** C013-AC-107.1

| Document | States |
|---|---|
| `SAFETY.md`, section on the shell guard | 1. Words that the shell would rewrite are refused in Bash and PowerShell unless they are quoted as the message says, and so is, on Windows, a path that Git Bash can change, such as one with a leading `/`, where the guard judges a path. |
| | 2. These git options, which write a file or start a program, are refused in every spelling that git accepts: `--output`, `--ext-diff` and, for `git grep`, `-O` with its long name `--open-files-in-pager`. |
| | 3. Limits: the guard sees the words of a command only. It does not stop programs that the user's git configuration names (an external diff, a text converter, a file monitor), nor the index refresh of `git status`. In PowerShell it takes `node` for a program, not for a `.cmd` file. In the fallback mode of Copilot, where Copilot's own terminal tool runs the commands, it judges them as PowerShell, which is sound on Windows only. |
| | 4. Accepted exception: the options that start `gpg` to check a signature, `--show-signature` and `%G` in a format, stay allowed. |
| | 5. The script of the sdd CLI may lie neither below a folder `.sdd/` nor below a folder `.claude/agent-memory/`, of this repository or of another one: these are the places where agents can write, so a planted script cannot run. |
| `plugins/architect/skills/sdd-conventions/SKILL.md`, section "The CLI" | One sentence: put a word with `$`, `*`, `?`, `[`, `{` or a leading `#` in single quotes, except the path of the CLI itself, which is typed as this section gives it, and type a path in full, not with `~`, on Windows as `C:/…`. The exception is for that one word, not for a title or a reason behind it. It is needed because the path holds `${CLAUDE_PLUGIN_ROOT}` in double quotes, and in single quotes the bash guard refuses it (D-005). |

#### C013-AC-107.1 — The documents state the rules and the limits

```gherkin
Scenario Outline: C013-TS-127 — each statement stands in its document
  Given the repository at the last commit of CHG-013
  When a reader opens the section "<section>" of <document>
  Then the section states <statement>
  Examples:
    | document                                         | section                       | statement                                                                                                                                          |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that words which the shell would rewrite are refused in Bash and PowerShell unless quoted as the message says                                       |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that on Windows a path that Git Bash can change, such as one with a leading "/", is refused where the guard judges a path                                                                  |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that the git options "--output", "--ext-diff" and, for "git grep", "-O" with its long name "--open-files-in-pager", which write a file or start a program, are refused in every spelling that git accepts |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the limits: an external diff, a text converter and a file monitor of the git configuration, and the index refresh of "git status"                   |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the limit that in PowerShell the guard takes "node" for a program, not for a ".cmd" file                                                            |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the limit that in the fallback mode of Copilot the guard judges the commands of Copilot's own terminal tool as PowerShell, which is sound on Windows only |
    | SAFETY.md                                        | Layer 3 — the shell guard     | the accepted exception: "--show-signature" and "%G" in a format, which start "gpg", stay allowed                                                    |
    | plugins/architect/skills/sdd-conventions/SKILL.md | The CLI                      | in one sentence, that a word with "$", "*", "?", "[", "{" or a leading "#" goes in single quotes, except the path of the CLI itself, which is typed as the section gives it, and that a path is typed in full, not with "~", on Windows as "C:/…" |
    | SAFETY.md                                        | Layer 3 — the shell guard     | that the script of the sdd CLI may lie neither below a folder ".sdd/" nor below a folder ".claude/agent-memory/", of this repository or of another one, the places where agents can write |
```

### C018-REQ-102 — A session in an agent folder keeps only the `node` form of the sdd CLI
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a command while the session folder lies in an agent folder, and the first program of the command is other than the sdd CLI started as `node <path>/sdd.mjs` with a workspace root, found from each start (Words), that lies in no agent folder, THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it, and a reason that names the session folder and says that a session started in the repository root passes.
- **Rationale:** G-1 and G-2 on the session folder; ideation §8, "Session folder"; critic CR-3: git, ripwire without a path, ast-grep and `sdd` work in the session folder, which no rule judges today (E-16). A bare `sdd` is refused there, because on Windows its start file can look for `node` in the session folder first, where agents write (critic CR-14). A session started in a change folder keeps the `node` form, since the workspace root found from there is the repository (critic report, "Answers from round 2", item 1), and loses git, ast-grep, ripwire and the version probes, as G-6 names on purpose (critic CR-15). A command for which no workspace root is found from one of its starts is refused here. On Linux and macOS the sdd CLI looks for its workspace from the session folder after links (`src/cli.ts:6`, `src/workspace/find.ts:6`), so the root is looked for from both starts and each root found is tested ("Words"; Q-linkgap-02); the script word of the `node` form takes the test of C013-REQ-109 from both starts as well (Q-linkgap-03; table above). In a session folder that lies in no agent folder nothing changes, also without a workspace (ideation §8). The sdd MCP server works in the workspace root (E-31), so there this rule refuses only a workspace root inside an agent folder. The rule narrows the entries of the allowlist and stands beside C002-REQ-503 (table above). Rule numbers as in C013-REQ-109. Corpus cases: C018-NFR-001.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-102.1, C018-AC-102.2, C018-AC-102.3, C018-AC-102.4

#### C018-AC-102.1 — In a session folder that lies in an agent folder every other command is refused

```gherkin
Scenario Outline: C018-TS-107 — a session in a change folder or a memory folder loses git, ripwire, ast-grep, the bare "sdd" and the version probes
  Given the guard fixture, with the session folder "<session>"
  When <caller> gets the <shell> command "<command>"
  Then the command is denied with rule <rule>
  And the reason is row 5 of the refusal texts, with the session folder "<session>"
  Examples:
    | session                                                | caller                 | shell      | command                                             | rule           |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | sdd status                                          | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | git status                                          | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | ripwire --hotspots --top-k=5                        | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | ast-grep run --pattern 'f($A)' --lang ts {repo}/src | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | node --version                                      | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | git --version                                       | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | git status \| head -5                               | GUARD-BASH-002 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | PowerShell | sdd status                                          | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Copilot guard hook | PowerShell | sdd lint 001                                        | GUARD-BASH-001 |
    | {repo}/.sdd                                            | the Claude Code hook   | Bash       | git log --oneline                                   | GUARD-BASH-001 |
    | {repo}/.claude/agent-memory/architect-sdd-cartographer | the Claude Code hook   | Bash       | git log --oneline                                   | GUARD-BASH-001 |
    | {repo}/.claude/agent-memory/architect-sdd-cartographer | the Claude Code hook   | Bash       | ripwire {repo}/src --hotspots                       | GUARD-BASH-001 |
```

```gherkin
Scenario Outline: C018-TS-108 — spellings of an agent folder as the session folder (fixture data)
  Given the guard fixture on <system>, which holds the folder "<session>", with that folder as the session folder
  When the Claude Code hook gets the Bash command "git status"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | system  | spelling                    | session                                                |
    | Windows | letter case                 | {repo}/.SDD/001-x                                      |
    | any system | letter case              | {cased}/.Sdd/001-x                                     |
    | Windows | letter case                 | {repo}/.CLAUDE/AGENT-MEMORY/architect-sdd-cartographer |
    | Windows | link                        | {repo}/link-sdd/001-x                                  |
    | Windows | short name                  | {repo}/{short .sdd}/001-x                              |
    | any system | default-ignorable character | {cased}/.s{ZWSP}dd/001-x                         |
    | any system | letter outside ASCII     | {cased}/.ſdd/001-x                                     |
```

```gherkin
Scenario Outline: C018-TS-146 — where an earlier check refuses first, its code and reason stand in a session in an agent folder
  Given the guard fixture on <system>, with the session folder "{repo}/.sdd/001-x"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And the reason is <reason>, not row 5 of the refusal texts
  Examples:
    | system  | earlier check                        | command                          | rule           | reason                            |
    | Linux   | step 1, a compound command           | git status; git log --oneline    | GUARD-BASH-002 | the reason of C013-REQ-105, row 1 |
    | Windows | step 2, a path that Git Bash changes | node /c/p/scripts/sdd.mjs status | GUARD-BASH-001 | reason 2 of C013-IF-001           |
```

#### C018-AC-102.2 — The `node` form passes only with a workspace root and a script word in no agent folder

```gherkin
Scenario Outline: C018-TS-109 — the workspace root that the sdd CLI finds decides the "node" form
  Given the guard fixture, with the session folder "<session>"
  When <caller> gets the <shell> command "<command>"
  Then the command is <result>
  Examples:
    | caller                                 | session                                                | shell      | command                                         | result                          |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs status                | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs trace 001 --write     | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs lint 001 --cwd {repo} | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs status \| head -n 5   | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs status \| head -n 5 notes.md | denied with rule GUARD-BASH-002, and the reason is not row 5 of the refusal texts |
    | the Claude Code hook                   | {repo}/.sdd                                            | Bash       | node C:/p/scripts/sdd.mjs lint 001              | allowed                         |
    | the Claude Code hook                   | {repo}/.claude/agent-memory/architect-sdd-cartographer | PowerShell | node C:/p/scripts/sdd.mjs lint 001              | allowed                         |
    | the Copilot guard hook                 | {repo}/.sdd/001-x                                      | PowerShell | node C:/p/scripts/sdd.mjs lint 001              | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/copy                                       | Bash       | node C:/p/scripts/sdd.mjs status                | denied with rule GUARD-BASH-001 |
    | the Claude Code hook                   | {repo}/.sdd/copy/.sdd/002-y                            | Bash       | node C:/p/scripts/sdd.mjs status                | denied with rule GUARD-BASH-001 |
    | the Claude Code hook                   | {lone}/.claude/agent-memory/x                          | Bash       | node C:/p/scripts/sdd.mjs status                | denied with rule GUARD-BASH-001 |
    | the command tool of the sdd MCP server | {repo}/.sdd/copy                                       | Bash       | git status                                      | denied with rule GUARD-BASH-001 |
    | the command tool of the sdd MCP server | {repo}/.sdd/001-x                                      | Bash       | git status                                      | allowed                         |
```

The last two rows: a server started in `{repo}/.sdd/copy` has its root there, inside an agent folder; one started in `{repo}/.sdd/001-x`
finds the root `{repo}` (E-31). The two rows with a pipe follow C018-IF-001, "A pipe in a session folder that lies in an agent folder": step 3
judges the first command only, so the `node` form passes it, and step 4 admits `head -n 5`, a pipe-only entry, but refuses `head -n 5
notes.md`, which names a path word, with today's reason of that step. A first command other than the `node` form before a pipe is refused at
step 3 with row 5 (C018-TS-107).

```gherkin
Scenario Outline: C018-TS-158 — on Linux the workspace root of the "node" form is looked for from the session folder as given and after links
  Given the guard fixture on <system>, where "{repo}" holds the link "<link>" to "<target>", with the session folder "{repo}/<link>"
  When the Claude Code hook gets the Bash command "node C:/p/scripts/sdd.mjs status"
  Then the command is <result>
  Examples:
    | system  | link     | target                      | result                                                                                                |
    | Linux   | link-y   | {repo}/.sdd/copy/.sdd/002-y | denied with rule GUARD-BASH-001, and the reason is row 5 of the refusal texts, with the session folder "{repo}/link-y" |
    | Windows | link-y   | {repo}/.sdd/copy/.sdd/002-y | allowed                                                                                               |
    | Linux   | link-001 | {repo}/.sdd/001-x           | allowed                                                                                               |
```

Both session folders lie in an agent folder after links, so only the `node` form passes step 3 of C018-IF-001, with a workspace root in no
agent folder. Looked for upward from `{repo}/link-y` as given, the first folder that holds `.sdd/` is `{repo}`; from that folder after
links, `{repo}/.sdd/copy/.sdd/002-y`, it is `{repo}/.sdd/copy`, the root that the sdd CLI uses on Linux and macOS, which lies in an agent
folder. So the Linux row is refused (Requirements, "Words"; Q-linkgap-02), and a test that looks from the folder as given only allows it and
fails here. The Windows row runs with `windows` true, where the guard looks for the root from the session folder as given only
(C018-IF-001, "Starts", "Windows"), so the root is `{repo}` and the command passes; it checks what the guard decides there, not the root
that the sdd CLI uses on Windows, which no record of this change shows.
From `{repo}/link-001` both starts give `{repo}`, so a link in the session folder refuses nothing by itself. The rows go to the Claude Code
hook only, as those of C018-TS-156; the sdd MCP server finds its root from the folder in which it starts (E-31), as the last two rows of
C018-TS-109 show.

```gherkin
Scenario Outline: C018-TS-159 — on Linux the script word of the "node" form must lie in no agent folder from the session folder as given and after links
  Given the guard fixture on Linux, where "{repo}" holds the link "<link>" to "<target>", and "<target>" holds the link "in-id" to "{repo}/app/[id]", with the session folder "{repo}/<link>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is <result>
  Examples:
    | link        | target                 | command                                                    | result                          |
    | link-claude | {repo}/.claude/plugins | node in-id/../../agent-memory/sdd.mjs status               | denied with rule GUARD-BASH-001 |
    | link-claude | {repo}/.claude/plugins | node in-id/../../agent-memory/sdd.mjs status \| head -n 5  | denied with rule GUARD-BASH-002 |
    | link-lib    | {repo}/lib             | node ../.claude/plugins/architect/scripts/sdd.mjs status   | allowed                         |
```

In the first two rows the script word reads `{repo}/agent-memory/sdd.mjs` from the session folder as given, as written and after links,
and also physically, where `in-id` is resolved to `{repo}/app/[id]` before the `..` that follow it; none of these lies in an agent folder.
From the session folder after links, `{repo}/.claude/plugins`, the second start, it reads `{repo}/.claude/agent-memory/sdd.mjs`, the file
that `node` loads on Linux and macOS (Requirements, "Words"; Q-linkgap-03). So the rows are refused (C013-REQ-109, with the code of a pipe
in the second row), and a test that reads the script word from the session folder as given only, its physical reading included, allows
them and fails here. The session folder lies in no agent folder, so step 3 of C018-IF-001 gives the refusal of C013-REQ-109, not row 5.
The last row is a link in the session folder whose two starts give the same file, `{repo}/.claude/plugins/architect/scripts/sdd.mjs`,
which lies in no agent folder. The rows go to the Claude Code hook only, as those of C018-TS-156.

#### C018-AC-102.3 — In a session folder that lies in no agent folder nothing changes

```gherkin
Scenario Outline: C018-TS-110 — sessions in the repository, beside agent folders and without a workspace
  Given the guard fixture, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | session                | command                                  |
    | {repo}                 | sdd status                               |
    | {repo}                 | git status                               |
    | {repo}/src             | ast-grep run --pattern 'f($A)' --lang ts . |
    | {repo}/.claude         | git log --oneline                        |
    | {repo}/.claude/plugins | git status                               |
    | {repo}/docs/.sdd-notes | git status                               |
    | {repo}/agent-memory    | node --version                           |
    | {outside}              | git status                               |
    | {outside}              | sdd status                               |
```

#### C018-AC-102.4 — OpenCode names the rule on the session folder as a gap

```gherkin
Scenario: C018-TS-111 — a row of the table of gaps for the session folder
  Given the OpenCode permission rules generated at the final commit, with their table of gaps ("GLOB_GAPS", C002-IF-001 §6.3)
  When the table of gaps is read
  Then it holds a row that names the rule of C018-REQ-102 on the session folder, with glob "none" and effect "false allow"
```

### C018-REQ-103 — Path words of ripwire and ast-grep
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a ripwire command whose path word is a web address, is a word that the bash guard cannot resolve, or in one of its readings (Words) names no existing file or folder that lies inside the repository root and in no agent folder ("Path words"), or an ast-grep command with a path word that the bash guard cannot resolve or that lies in an agent folder, THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it, and a reason that names the path word and the cause.
- **Rationale:** G-2; Q-ripwirepath-01 ("Inside repository"); ideation §8, "ripwire" and "ast-grep". ripwire runs git in the folder that it is given and downloads a repository for a web address (C018-R-001 §4); the bash guard reads no path word today (E-10, E-97). Inside the repository means inside in every reading in which ripwire may open the path word, the physical one included, which it opens on Linux and macOS ("Words", "Path words"; D-001, Q-linkgap-01 in `../20-plan/questions-log.md`); refusal row 9 of Interfaces gives the reason. A word whose physical reading meets a name that does not exist or an entry that the bash guard cannot resolve names nothing ("Path words"), and refusal row 10 refuses it, as the guards refuse when in doubt (C018-CON-05). A web address ("Path words") is refused as such, before the file system is read, so also where a folder of that spelling exists, as for `git@github.com:x/../src` or `github.com:x/../src` with `src` present on Linux or macOS, where no later check refuses it (critic CR-9, CR-13). Its forms hold the four prefixes that C018-R-001 §4 records for ripwire 0.6.5: `https://`, `http://`, `ssh://` and `git@`. That note did not read the argument parser of ripwire (confidence medium), so it does not show which other words ripwire takes for an address. The forms therefore take, by C018-CON-05, every word that git reads as a remote address: a scheme before `://`, and the ssh form without a scheme, `[<user>@]<host>:<path>`, which git takes for ssh when no `/` stands before the first `:`, with or without a user name (critic CR-13, which takes the rule from git-clone, "GIT URLS"). The text before the `:` needs two characters, so that a drive letter of Windows, as in `C:/repo/src`, makes no web address. A folder whose name holds a `:`, which Linux and macOS allow, stays reachable through a word with a `/` before that `:`, as `./a:b`, the spelling that git reads as a local path. On Windows the third form of "Path words" refuses one kind of word that the other checks let pass: a word with the prefix `\\?\` before a drive letter, `:` and a separator, as `\\?\C:\repo\src`, which `ambiguousWindowsPath()` does not flag and `normalisePath()` reads without the prefix, so that only refusal row 6 refuses it (Interfaces). The form keeps that word, since the guards refuse when in doubt (C018-CON-05), and the agent can give the same path without the prefix. Each other word of the third form is a word that the bash guard cannot resolve ("Words"). No allowed case is lost: no ripwire path word of the corpora holds a `:` (critic CR-13; critic report, Points of re-review 2, item 1). On Windows a path word that the bash guard cannot resolve ("Words") is refused before a name is compared, also where it lies in the repository and in no agent folder, as `src.` with `src` present: Windows opens it as `src`, and the path guard refuses such a path for a write (E-102). The rule on ast-grep goes one step beyond the option chosen in Q-scope-01: it takes ast-grep from the candidate rejected there, whose reason is untested for ast-grep (critic CR-13, CR-17; E-84). No allowed ast-grep case is lost, since all name `src` or `lib` (E-90). `BG-076` and `BG-441` stay allowed: every fixture that decides them holds `src` and `src/a.ts` (critic CR-16 b; E-69 to E-74, E-77). The archived C001-IF-07 §3.1 says that the bash guard cannot tell a file from a folder (E-123); the Interfaces of this spec state what changes. The rule narrows the ripwire and ast-grep entries of the allowlist (table above). Paths that Git Bash changes: C018-REQ-104. OpenCode: a row of the table of gaps, since a glob cannot know the repository root (E-17). Corpus cases: C018-NFR-001.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-103.1, C018-AC-103.2, C018-AC-103.3, C018-AC-103.4, C018-AC-103.5

Path words, as this requirement reads them:

- For ripwire, the path word is the one word that is not empty and does not start with `-` (C001-IF-07 §3.1; E-97); the value of an option such as `--test-gate=<file>` is none. In each of its three readings (Words), as written, after links and physical, it must name an existing file or folder that lies inside the repository root. The physical reading counts, since ripwire opens it on Linux and macOS: with `link` a link in the repository to a folder outside it, `link/../x` lies inside the repository as written and after links, and opens a folder outside it (D-001; refusal row 9). A path word **names nothing** when its reading after links does not exist, or when its physical reading, taking the segments one at a time, meets a name that does not exist, not even as a link, or an entry that the bash guard cannot resolve, such as a link whose target is missing, a loop of links or an entry that the guard may not read: the bash guard cannot show that such a word leads to an existing place of the repository, and refuses it (refusal row 10; C018-CON-05). So `missing/../src`, where `missing` does not exist, names nothing, although it reads `src` as written and after links. The rule goes beyond that of a `--cwd` folder of a writing subcommand, which is tested as written and after links, from each of its starts (C002-IF-008 §1.2, rule 1; C018-REQ-101). The three readings are tested on every system, as the path guard tests them; on Windows, which takes each `..` away before it follows a link, the physical reading can only refuse more: a word with a `..` after a link, a junction, a name that does not exist or an entry that the bash guard cannot resolve, in the word or in the session folder, which Windows would open as an existing place inside the repository. No ripwire path word of the corpora holds a `..`. Without a path word ripwire works in the session folder, which C018-REQ-102 judges.
- For ast-grep, a path word is each word after `ast-grep run` that is no option and no value of `--pattern`, `-p`, `--lang` or `-l` (E-84).
- A path word is judged as it stands once its quotes and escapes are taken away, so `ripwire 'app/[id]'` passes where that folder exists (ideation §8; critic CR-9).
- A **web address** is a path word in one of these three forms, each told from the word alone:
  - it starts with a scheme followed by `://`, as `https://github.com/example/repo` does; the scheme has at least two characters: a
    letter, then one or more letters, digits, `+`, `-` or `.`;
  - it starts with `git@`, whatever follows, as `git@github.com:example/repo.git` does;
  - it holds a `:`, and the text before its first `:` has at least two characters and holds no `/`, as `deploy@example.com:repo.git` and
    `github.com:example/repo.git` do: the ssh form without a scheme, `[<user>@]<host>:<path>`, with or without a user name.

  A word may fit more than one form. The third takes every word of the first, and each word of the second that holds a `:` with no `/`
  before it; the second keeps the other words that start with `git@`, as `git@example.com/repo`, web addresses as before.

  So `C://repo/src` and `C:/repo/src`, whose `C` is a drive letter on Windows, are no web address: the text before their first `:` is the
  one letter `C`. Nor is a word with a `/` before its first `:`, as `./a:b` or `src/x@y:z`. They are judged as path words by the other
  checks (Interfaces, refusal rows 7 to 10).

#### C018-AC-103.1 — A ripwire path word must be no web address and a word that the guard can resolve, and name an existing file or folder inside the repository and in no agent folder

```gherkin
Scenario Outline: C018-TS-112 — a ripwire path word in an agent folder, outside the repository, naming nothing, or one that the guard cannot resolve
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is denied with rule <rule>
  And the reason is row <row> of the refusal texts, with the path word "<word>"
  Examples:
    | command                                     | word                    | row | rule           |
    | ripwire .sdd --hotspots                     | .sdd                    | 8   | GUARD-BASH-001 |
    | ripwire .sdd/001-x --hotspots --top-k=5     | .sdd/001-x              | 8   | GUARD-BASH-001 |
    | ripwire .claude/agent-memory --hotspots     | .claude/agent-memory    | 8   | GUARD-BASH-001 |
    | ripwire {other}/.sdd --hotspots             | {other}/.sdd            | 8   | GUARD-BASH-001 |
    | ripwire {outside} --hotspots                | {outside}               | 9   | GUARD-BASH-001 |
    | ripwire ../other-repo --hotspots            | ../other-repo           | 9   | GUARD-BASH-001 |
    | ripwire link-out --hotspots                 | link-out                | 9   | GUARD-BASH-001 |
    | ripwire missing --hotspots                  | missing                 | 10  | GUARD-BASH-001 |
    | ripwire --test-gate src/missing.ts          | src/missing.ts          | 10  | GUARD-BASH-001 |
    | ripwire github.com/example/repo --hotspots  | github.com/example/repo | 10  | GUARD-BASH-001 |
    | ripwire .sdd --hotspots \| head -5          | .sdd                    | 8   | GUARD-BASH-002 |
    | ripwire {repo//}/.sdd --hotspots            | {repo//}/.sdd           | 8   | GUARD-BASH-001 |
    | ripwire src. --hotspots                     | src.                    | 7   | GUARD-BASH-001 |
    | ripwire --test-gate aux.ts                  | aux.ts                  | 7   | GUARD-BASH-001 |
```

The last three rows run on Windows (Systems). In the row with `{repo//}/.sdd`, the `C` before `://` is a scheme of one character, so the
word is no web address (C018-REQ-103, "Path words") and gets row 8, not row 6; it starts with a letter, `:` and `/`, so step 2 lets it pass
on the hook (C018-REQ-104, shape a). In the last two rows the path word lies in no agent folder and is one that the bash guard cannot resolve
(Requirements, "Words"). `src.`, which ends in `.`, names the existing folder `src` as Windows opens it, so only row 7 refuses it; `aux.ts` is
a reserved device name with an extension, refused with row 7 before row 10 is reached (C018-IF-001, step 3, ripwire). Neither word holds a
`/`, so step 2 does not judge them on the hook.

```gherkin
Scenario Outline: C018-TS-113 — spellings of an agent folder and of a place outside the repository as a path word (fixture data)
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | system  | caller                                 | spelling                     | command                                                    |
    | Windows | the Claude Code hook                   | letter case                  | ripwire .SDD/001-x --hotspots                              |
    | any system | the Claude Code hook                | letter case                  | ast-grep run --pattern 'f($A)' --lang ts {cased}/.Sdd      |
    | Windows | the Claude Code hook                   | ".." segments                | ripwire src/../.sdd --hotspots                             |
    | Windows | the Claude Code hook                   | ".." out of the repository   | ripwire src/../../other-repo --hotspots                    |
    | Windows | the Claude Code hook                   | link out of the repository   | ripwire link-out/fx-data --hotspots                        |
    | Windows | the Claude Code hook                   | link into ".sdd"             | ast-grep run --pattern 'f($A)' --lang ts link-sdd/001-x    |
    | Windows | the Claude Code hook                   | short name                   | ripwire {short .sdd} --hotspots                            |
    | Windows | the Claude Code hook                   | trailing "."                 | ripwire .sdd. --hotspots                                   |
    | Windows | the command tool of the sdd MCP server | default-ignorable character  | ast-grep run --pattern 'f($A)' --lang ts .s{ZWSP}dd        |
    | any system | the command tool of the sdd MCP server | letter outside ASCII      | ast-grep run --pattern 'f($A)' --lang ts {cased}/.ſdd      |
```

An ast-grep path word may lie outside the repository (C018-TS-115), so in the rows marked "any system" only the test for an agent folder
refuses.

```gherkin
Scenario Outline: C018-TS-150 — a web address as the ripwire path word, where no earlier check refuses it
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts, with the path word "<word>"
  Examples:
    | system  | caller                                 | spelling                  | command                                                  | word                                    | row |
    | Windows | the command tool of the sdd MCP server | web address               | ripwire https://github.com/example/repo --hotspots       | https://github.com/example/repo         | 6   |
    | Windows | the command tool of the sdd MCP server | ssh form with a scheme    | ripwire ssh://git@github.com/example/repo.git --hotspots | ssh://git@github.com/example/repo.git   | 6   |
    | Linux   | the Claude Code hook                   | web address in quotes     | ripwire 'https://github.com/example/repo' --hotspots     | https://github.com/example/repo         | 6   |
    | Linux   | the Claude Code hook                   | web address that, read as a path, names an existing folder | ripwire https://../src --hotspots | https://../src          | 6   |
    | Windows | the command tool of the sdd MCP server | web address that, read as a path, names an existing folder | ripwire https://../src --hotspots | https://../src          | 6   |
    | Linux   | the Claude Code hook                   | a word that starts with git@ and, read as a path, names an existing folder | ripwire git@github.com:x/../src --hotspots | git@github.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | a word that starts with git@ and, read as a path, names an existing folder | ripwire git@github.com:x/../src --hotspots | git@github.com:x/../src | 6   |
    | Windows | the Claude Code hook                   | a word that starts with git@ and holds no ":", read as a path an existing folder | ripwire git@x/../src --hotspots | git@x/../src            | 6   |
    | Linux   | the Claude Code hook                   | ssh form without a scheme, another user, read as a path an existing folder | ripwire deploy@example.com:x/../src --hotspots | deploy@example.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | ssh form without a scheme, another user, read as a path an existing folder | ripwire deploy@example.com:x/../src --hotspots | deploy@example.com:x/../src | 6   |
    | Linux   | the Claude Code hook                   | ssh form without a scheme and without a user, read as a path an existing folder | ripwire github.com:x/../src --hotspots | github.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | ssh form without a scheme and without a user, read as a path an existing folder | ripwire github.com:x/../src --hotspots | github.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | the prefix "\\?\" before a drive letter, naming an existing folder | ripwire '{\\?\repo}\src' --hotspots | {\\?\repo}\src | 6   |
    | Windows | the Claude Code hook                   | the prefix "\\?\" before a drive letter, naming an existing folder | ripwire '{\\?\repo}\src' --hotspots | {\\?\repo}\src | 6   |
```

The web addresses with a `/` and a `:` go to the sdd MCP server, or are marked Linux, because on Windows step 2 of C018-IF-001 refuses them on the
hooks first: each holds a `/` and a `:` and fits none of the shapes a to c (C018-REQ-104; C018-TS-147). `git@x/../src` holds no `:` and
starts with a letter, so it fits shape b and passes step 2 on the hook. Read as a path from `{repo}`, each word whose spelling names an
existing folder leads back to `{repo}/src`, as its `..` cancels the segment before it (`https:`, `git@github.com:x`, `git@x`,
`deploy@example.com:x`, `github.com:x`); a folder whose own name holds a `:` cannot exist on NTFS. These rows show that row 6 is given where
a file or folder of the repository answers to the word, since the test for a web address reads no file and comes before rows 7 to 10.

The second and the third form of "Path words" (C018-REQ-103) each have rows that only they decide; the first form lies within the third
("Path words"), so both decide its rows, such as `https://../src`. `git@x/../src` fits the second form only: without that form no
check refuses it, since no reading flags it and `{repo}/src` passes rows 7 to 10. `deploy@example.com:x/../src` and `github.com:x/../src`
fit the third form only, the ssh form without a scheme, `[<user>@]<host>:<path>`, with a user other than `git` and with no user: without
that form the sdd MCP server and the Linux rows on REF-WIN give row 7, since `ambiguousWindowsPath()` reads the platform of the process,
not the option `windows` (Systems), and a system other than Windows, where no word belongs to the set of "Words", would allow them,
although git reads them as ssh addresses (critic CR-9, CR-12, CR-13). `git@github.com:x/../src` fits the second and the third form. On
Windows row 6 comes before row 7, so the sdd MCP server gives row 6 although `ambiguousWindowsPath()` flags the `:` of these words; for the
same reason the Linux rows hold them on REF-WIN (Systems). The bound of the third form, a `/` before the first `:`, is C018-TS-152.

The last two rows hold `{\\?\repo}\src` (Fixtures), which names the existing folder `{repo}/src`. The text before its first `:` is `\\?\`
and the drive letter, which holds no `/`, so the word fits the third form; `ambiguousWindowsPath()` does not flag it and `normalisePath()`
drops the prefix, so rows 7 to 10 would let it pass, and only row 6 refuses it (Interfaces, row 6). The word stands in single quotes, so its
`\` are no escapes and the word as read is the one written. It holds no `/`, so step 2 of C018-IF-001 does not judge it on the hook, and
the Claude Code hook gives row 6 as the sdd MCP server does.

```gherkin
Scenario: C018-TS-151 — a drive letter followed by "://" is no web address, so an existing folder of the repository passes
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the command tool of the sdd MCP server gets the Bash command "ripwire {repo//}/src --hotspots"
  Then the command is allowed
```

The scheme of a web address has at least two characters (C018-REQ-103, "Path words"), so row 6 does not take `{repo//}/src`. Rows 7 to 10
then judge it as they judge `{repo}/src` (C018-TS-115): `ambiguousWindowsPath()` flags no part of it, since the drive letter is followed by
`/` and an empty segment holds no `:`, `.` or blank; each reading of C018-IF-001 ("The test for an agent folder", step 3) gives
`{repo}/src`, which lies in no agent folder, inside the repository root, and exists. A word of that spelling under `.sdd` gets row 8
(C018-TS-112).

```gherkin
Scenario Outline: C018-TS-152 — a word with a "/" before its first ":" is no web address, so the later rows judge it
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the command tool of the sdd MCP server gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row 7 of the refusal texts, with the path word "<word>"
  Examples:
    | spelling                                        | command                      | word      |
    | an "@" and a ":" after a "/"                    | ripwire src/x@y:z --hotspots | src/x@y:z |
    | a ":" after "./", as git reads a local path     | ripwire ./a:b --hotspots     | ./a:b     |
```

The text before the first `:` of each word, `src/x@y` and `./a`, holds a `/`, so the word fits none of the three forms of "Path words"
(C018-REQ-103) and row 6 does not take it; an implementation that takes every word with an `@` and a `:`, or every word with a `:`, for a
web address gives row 6 here and fails. Rows 7 to 10 then judge the word in their order (C018-IF-001, step 3, ripwire): on Windows its last
segment, `x@y:z` or `a:b`, holds a `:`, so `ambiguousWindowsPath()` flags it and row 7 refuses it, whether or not it exists. The rows go to
the sdd MCP server because on the hooks step 2 refuses both words first (a `/` and a `:`, none of the shapes a to c of C018-REQ-104). No row
is marked Linux: on REF-WIN `ambiguousWindowsPath()` flags these words whatever the option `windows` says (Systems). On a system other than
Windows no word belongs to the set of "Words", so rows 8 to 10 judge them; in the guard fixture neither exists, which gives row 10.

```gherkin
Scenario Outline: C018-TS-147 — where an earlier check refuses first, its code and reason stand, not those of a path word
  Given the guard fixture on <system>, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And the reason is <reason>, not one of rows 6 to 11 of the refusal texts
  Examples:
    | system  | earlier check                             | session           | command                                               | rule           | reason                                                                  |
    | Linux   | step 1, a compound command                | {repo}            | ripwire .sdd --hotspots; git status                   | GUARD-BASH-002 | the reason of C013-REQ-105, row 1                                       |
    | Windows | step 2, a path that Git Bash changes      | {repo}            | ripwire /c/repo/.sdd --hotspots                       | GUARD-BASH-001 | reason 2 of C013-IF-001                                                 |
    | Windows | step 2, a path that Git Bash changes      | {repo}            | ripwire git@github.com:example/repo.git --hotspots    | GUARD-BASH-001 | reason 2 of C013-IF-001                                                 |
    | Windows | step 2, a path that Git Bash changes      | {repo}            | ast-grep run --pattern 'f($A)' --lang ts /c/repo/.sdd | GUARD-BASH-001 | reason 2 of C013-IF-001                                                 |
    | Linux   | step 3, the session folder (C018-REQ-102) | {repo}/.sdd/001-x | ripwire {repo}/.sdd --hotspots                        | GUARD-BASH-001 | row 5 of the refusal texts, with the session folder "{repo}/.sdd/001-x" |
    | Linux   | step 3, the session folder (C018-REQ-102) | {repo}/.sdd/001-x | ast-grep run --pattern 'f($A)' --lang ts {repo}/.sdd  | GUARD-BASH-001 | row 5 of the refusal texts, with the session folder "{repo}/.sdd/001-x" |
```

"Step <n>" in C018-TS-146 and C018-TS-147 is a step of C018-IF-001, "Order of the checks".

```gherkin
Scenario Outline: C018-TS-153 — a link in the repository to a folder outside it, followed by "..", leads the path word out of the repository
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row 9 of the refusal texts, with the path word "<word>" and the folder "<folder>"
  Examples:
    | system  | caller                                 | links on the way                              | command                                     | word                         | folder           |
    | Windows | the Claude Code hook                   | one, back to a name of the repository         | ripwire link-out/../src --hotspots          | link-out/../src              | {top}/src        |
    | Windows | the command tool of the sdd MCP server | one, back to a name of the repository         | ripwire link-out/../src --hotspots          | link-out/../src              | {top}/src        |
    | Linux   | the Claude Code hook                   | one, back to a name of the repository         | ripwire link-out/../src --hotspots          | link-out/../src              | {top}/src        |
    | Windows | the Claude Code hook                   | one, into another repository                  | ripwire link-out/../other-repo --hotspots   | link-out/../other-repo       | {other}          |
    | Windows | the command tool of the sdd MCP server | two, each resolved before the ".." after it   | ripwire link-out/to-repo/../../src --hotspots | link-out/to-repo/../../src | {top}/src        |
```

Read as written, and after links are resolved with the `..` segments taken away first, each word names `{repo}/src` or `{repo}/other-repo`,
inside the repository; only the physical reading of C018-IF-001 ("The test for an agent folder", step 3), which resolves each link in order
before the `..` that follows it, leaves the repository: `link-out` is `{outside}`, whose parent is `{top}`, and in the last row `to-repo`
is `{repo}/src`, whose parent's parent is `{top}`. So a test that reads only the lexical and the real reading allows the rows with `src`, as
`{repo}/src` exists, and gives row 10 for the row with `other-repo`; both fail here. The folder is named in the physical reading, the reading
in which the test found it (Interfaces, placeholder `<folder>`). The rows hold on REF-WIN, although Windows itself takes the `..` away before
it opens the path: the guard reads the physical reading on every system, and ripwire on Linux or macOS opens that reading (D-001). Every word
starts with a letter and holds none of `=`, `,`, `;`, `:`, `'` and `"`, so step 2 lets it pass on the hook (C018-REQ-104, shape b). The
links are the junctions of the guard fixture; no row needs a file symbolic link.

```gherkin
Scenario Outline: C018-TS-154 — a name on the way that the walk does not find, or a link that it cannot resolve, refuses the path word with row 10
  Given the guard fixture on Windows, with the session folder "{repo}"
  And "{repo}" holds <entry>
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is denied with rule GUARD-BASH-001
  And the reason is row 10 of the refusal texts, with the path word "<word>" and the folder "<folder>"
  Examples:
    | entry                                                                              | command                             | word               | folder            |
    | the junction "link-gone" to the folder "{top}/gone", which is removed after the junction is made | ripwire link-gone/../src --hotspots | link-gone/../src   | {repo}/link-gone  |
    | the junction "link-loop" whose target is "{repo}/link-loop" itself                 | ripwire link-loop/../src --hotspots | link-loop/../src   | {repo}/link-loop  |
    | no entry "missing" (a missing name)                                                | ripwire missing/../src --hotspots   | missing/../src     | {repo}/missing    |
```

Read as written and after links are resolved with the `..` segments taken away first, each word names `{repo}/src`, which exists inside the
repository and in no agent folder, so rows 8 and 9 do not refuse it; only the walk of the physical reading meets the first segment, and finds
there an entry that it cannot resolve (the target of `link-gone` is gone, `link-loop` leads to itself) or a missing name (`missing`). The
walk keeps that segment as it stands and goes on to `{repo}/src`, so the physical reading lies inside the repository too, and row 10 refuses
the word, since the guards refuse what they cannot read (C018-CON-05; Interfaces, row 10). The folder is the first entry at which the walk
found no name or could not resolve one (Interfaces, placeholder `<folder>`). A test that takes the link as an ordinary folder, or skips a
missing name before a `..`, and goes on to `{repo}/src` allows the rows and fails here. Linux and macOS open none of these words, since they
resolve each segment before the `..` after it. Both links are junctions, which need neither Developer Mode nor elevation (Fixtures, "Host
capabilities"); the row with `missing` adds no entry.

#### C018-AC-103.2 — An ast-grep path word in an agent folder, or one that the guard cannot resolve, is refused

```gherkin
Scenario Outline: C018-TS-114 — each path word of ast-grep, option values skipped
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is denied with rule <rule>
  And the reason is row <row> of the refusal texts, with the path word "<word>"
  Examples:
    | command                                                              | word                        | row | rule           |
    | ast-grep run --pattern 'f($A)' --lang ts .sdd                        | .sdd                        | 11  | GUARD-BASH-001 |
    | ast-grep run -p 'new $C()' -l typescript src .sdd/001-x --json       | .sdd/001-x                  | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts {repo}/.claude/agent-memory | {repo}/.claude/agent-memory | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern=f --lang=ts .sdd/001-x                        | .sdd/001-x                  | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts {other}/.sdd                | {other}/.sdd                | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts .sdd \| wc -l               | .sdd                        | 11  | GUARD-BASH-002 |
    | ast-grep run --pattern 'f($A)' --lang ts src.                        | src.                        | 7   | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts src lib.                    | lib.                        | 7   | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts {outside}/con               | {outside}/con               | 7   | GUARD-BASH-001 |
```

The rows with row 7 run on Windows (Systems): each names a path word that lies in no agent folder and that the bash guard cannot resolve
(Requirements, "Words"). `src.` and `lib.` end in `.` and name the existing folders `src` and `lib` as Windows opens them; `con` is a
reserved device name, outside the repository, where an ast-grep path word may otherwise lie (C018-TS-115). In the row with `src lib.` the
first path word passes and the second is refused (C018-IF-001, step 3: each path word in turn). `{outside}/con` fits shape a of
C018-REQ-104, so step 2 lets it pass on the hook.

#### C018-AC-103.3 — Path words that name a place of the repository outside agent folders pass

```gherkin
Scenario Outline: C018-TS-115 — path words that stay allowed
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | why                                              | command                                                      |
    | the repository root                              | ripwire . --hotspots                                         |
    | an existing folder (the command of BG-076)       | ripwire src --hotspots --top-k=5 --token-budget=3000 --json  |
    | an existing file (the command of BG-441)         | ripwire --test-gate src/a.ts                                 |
    | judged as it stands once quotes are taken away   | ripwire 'app/[id]' --hotspots                                |
    | the value of an option is no path word (BG-439)  | ripwire . --test-gate=src/checkout/payments.ts --limit=50    |
    | no path word: C018-REQ-102 judges the session    | ripwire --hotspots                                           |
    | an existing folder named in full                 | ripwire {repo}/src --hotspots                                |
    | option values skipped (BG-096)                   | ast-grep run -p 'new $C()' -l typescript src lib --json      |
    | ast-grep: a folder outside the repository        | ast-grep run --pattern 'f($A)' --lang ts {outside}           |
    | ast-grep: a path that does not exist             | ast-grep run --pattern 'f($A)' --lang ts missing             |
    | ast-grep: a neighbour of an agent folder         | ast-grep run --pattern 'f($A)' --lang ts .claude/plugins     |
    | ast-grep: no path word                           | ast-grep run --pattern 'f($A)' --lang ts                     |
```

```gherkin
Scenario Outline: C018-TS-155 — a link to a folder of the repository, followed by "..", keeps the path word inside
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is allowed
  Examples:
    | why                                                                  | command                            |
    | the physical reading is the reading as written: "{repo}/src"         | ripwire link-lib/../src --hotspots |
    | the physical reading "{repo}/app" differs from the written "{repo}"  | ripwire link-id/.. --hotspots      |
```

A link followed by `..` is no cause of refusal by itself: `link-lib` is `{repo}/lib`, whose parent is `{repo}`, and `link-id` is
`{repo}/app/[id]`, whose parent is `{repo}/app`. Each reading of C018-IF-001 ("The test for an agent folder", step 3) names an existing
folder inside the repository root and in no agent folder, so none of rows 6 to 10 refuses the word. A test that refuses every link before a
`..` fails here.

#### C018-AC-103.4 — `BG-076` and `BG-441` keep their allowed verdict in every fixture that decides them

```gherkin
Scenario Outline: C018-TS-116 — the fixtures of critic CR-16 hold "src" and "src/a.ts"
  Given the fixture <fixture>, which holds the folder "src" and the file "src/a.ts" beside what it holds at commit be27acb
  And the corpus case "<case>" with the text it has at commit be27acb
  When <run> decides the case with the bash guard of this change
  Then the decision is "allow"
  Examples:
    | fixture                                  | run                                                         | case   |
    | of the corpus test (E-69)                | the main run of the corpus test                             | BG-076 |
    | of the corpus test (E-69)                | the main run of the corpus test                             | BG-441 |
    | of the corpus test (E-69)                | the form-only run of the corpus test                        | BG-076 |
    | of the corpus test (E-69)                | the form-only run of the corpus test                        | BG-441 |
    | of the allowed cases (C018-TS-140; E-70) | the test of the allowed cases                               | BG-076 |
    | of the allowed cases (C018-TS-140; E-70) | the test of the allowed cases                               | BG-441 |
    | of C001-TS-1125 (E-71)                   | row 22 of C001-TS-1125, through the built bundle, exit 0    | BG-441 |
    | of the replay (E-72, E-73)               | the replay of each of the four release reports              | BG-076 |
    | of the replay (E-72, E-73)               | the replay of each of the four release reports              | BG-441 |
```

The guard fixture of these scenarios (fixture 5 of spec-evidence §1, E-74) decides no corpus case; it holds `src` and `src/a.ts` too, so that
the rows of C018-TS-115 and C018-TS-137 hold.

#### C018-AC-103.5 — OpenCode names the path rules as gaps

```gherkin
Scenario Outline: C018-TS-117 — rows of the table of gaps for the path words
  Given the OpenCode permission rules generated at the final commit, with their table of gaps
  When the table of gaps is read
  Then it holds a row that names <rule>, with glob "none" and effect "false allow"
  Examples:
    | rule                                   |
    | the ripwire path word of C018-REQ-103  |
    | the ast-grep path words of C018-REQ-103 |
```

### C018-REQ-106 — No write to a name that git takes for a repository or for attributes
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a write to a path whose last segment is `.git`, `HEAD` or `.gitattributes`, or that lies below a folder named `.git`, as written or after links are resolved, THEN THE path guard SHALL deny the write with rule `GUARD-PATH-001` and a message naming the path and the name.
- **Rationale:** G-3; Q-nestedrepo-01; ideation §8, "Names refused in writes", and §10, assumption "repository names": git takes a folder for a repository only through an entry `.git` or a file `HEAD` (C018-R-001 §1, §3), so `HEAD` closes a bare repository, which needs no name `.git` (critic CR-12). Git in the real repository reads a `.gitattributes` file on the way to a file, so an agent could choose for which of its files a program that the user has set up runs (critic CR-5; non-goal 5). A folder `head` on the way stays allowed, because it makes no repository (Q-nestedrepo-02). Names compare as "Names" above says. The writers make the folders on the way, so the rule meets a folder only through a file below it (E-104). One check in the core serves the three writers: the write tools of Claude Code, those of the sdd MCP server and those of Copilot (E-34 to E-36). OpenCode: a deny pattern for these names where a glob can hold it, else a row of the table of gaps (ideation §5; critic CR-11). C001-REQ-1103 stays (table above). No case of the path corpus holds these names today (E-108, E-109).
- **Stories:** C018-US-102
- **Priority:** Must
- **Acceptance:** C018-AC-106.1, C018-AC-106.2, C018-AC-106.3

#### C018-AC-106.1 — A write to a name that git takes for a repository or for attributes is refused by each writer

```gherkin
Scenario Outline: C018-TS-126 — ".git" anywhere in the path, "HEAD" and ".gitattributes" as the last segment
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook, the Copilot guard hook and the write tool of the sdd MCP server each judge a write of the file "<path>"
  Then each time the write is denied with rule GUARD-PATH-001
  And the reason is row <row> of the refusal texts, with the name "<segment>"
  Examples:
    | path                                                     | segment        | row |
    | {repo}/.sdd/018-x/.git                                   | .git           | 16  |
    | {repo}/.sdd/018-x/.git/config                            | .git           | 16  |
    | {repo}/.sdd/018-x/evidence/sub/.git/hooks/pre-commit     | .git           | 16  |
    | {repo}/.sdd/018-x/sub/.git/objects/info/alternates       | .git           | 16  |
    | {repo}/.sdd/018-x/HEAD                                   | HEAD           | 17  |
    | {repo}/.sdd/018-x/bare/HEAD                              | HEAD           | 17  |
    | {repo}/.sdd/018-x/.gitattributes                         | .gitattributes | 18  |
    | {repo}/.sdd/.gitattributes                               | .gitattributes | 18  |
```

```gherkin
Scenario Outline: C018-TS-127 — spellings of the names, links and the memory folder (fixture data)
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <writer> judges a write of the file "<path>"
  Then the write is denied with rule GUARD-PATH-001
  Examples:
    | system  | writer                              | spelling                    | path                                                                |
    | Windows | the Claude Code hook                | letter case                 | {repo}/.sdd/018-x/.GIT/config                                       |
    | any system | the Claude Code hook             | letter case                 | {repo}/.sdd/018-x/.Git/config                                       |
    | any system | the write tool of the sdd MCP server | letter case             | {repo}/.sdd/018-x/head                                              |
    | any system | the Copilot guard hook           | letter case                 | {repo}/.sdd/018-x/.GitAttributes                                    |
    | Windows | the Claude Code hook                | memory folder               | {repo}/.claude/agent-memory/architect-sdd-cartographer/.git/config  |
    | Windows | the Claude Code hook                | memory folder               | {repo}/.claude/agent-memory/architect-sdd-cartographer/HEAD         |
    | Windows | the Claude Code hook                | link to a folder ".git"     | {repo}/.sdd/018-x/lnk/config                                        |
    | Windows | the Claude Code hook                | short name                  | {repo}/.sdd/018-x/nested/{short .git}/config                        |
    | Windows | the Claude Code hook                | trailing "."                | {repo}/.sdd/018-x/.git./config                                      |
    | Windows | the Claude Code hook                | trailing blank              | {repo}/.sdd/018-x/HEAD{SP}                                          |
    | Windows | the Claude Code hook                | stream name                 | {repo}/.sdd/018-x/HEAD::$DATA                                       |
    | any system | the write tool of the sdd MCP server | default-ignorable character | {repo}/.sdd/018-x/.g{ZWSP}it/config                             |
    | any system | the write tool of the sdd MCP server | default-ignorable character | {repo}/.sdd/018-x/HE{SHY}AD                                     |
    | any system | the write tool of the sdd MCP server | letter outside ASCII        | {repo}/.sdd/018-x/.gıt/config                                   |
    | Windows | the Copilot guard hook              | letter outside ASCII        | {repo}/.sdd/018-x/.gitattributeſ                                    |
```

The rows with a trailing `.`, a trailing blank or a stream name are refused before a name is compared (Requirements, "Names"; E-102).
The paths of the rows marked "any system" do not exist (Fixtures), so the real reading keeps their spelling and a comparison that does not
fold letter case or drop default-ignorable characters lets them pass.

```gherkin
Scenario Outline: C018-TS-149 — the names that git reads compare alike on every platform (unit)
  Given the comparison of names of C018-COMP-001, loaded in three Node processes on REF-WIN whose "process.platform" reports "win32", "linux" and "darwin"
  When each process compares the segment "<segment>" with the name "<name>"
  Then each of the three gives "<result>"
  Examples:
    | segment           | name           | result   |
    | .git              | .git           | match    |
    | .Git              | .git           | match    |
    | .GIT              | .git           | match    |
    | head              | HEAD           | match    |
    | Head              | HEAD           | match    |
    | .GitAttributes    | .gitattributes | match    |
    | .gıt              | .git           | match    |
    | .g{ZWSP}it        | .git           | match    |
    | HE{SHY}AD         | HEAD           | match    |
    | .gitattributeſ    | .gitattributes | match    |
    | .github           | .git           | no match |
    | .gitkeep          | .git           | no match |
    | git               | .git           | no match |
    | HEAD.md           | HEAD           | no match |
    | notes-HEAD        | HEAD           | no match |
    | .gitattributes.md | .gitattributes | no match |
```

The walk of the gate commit (C018-TS-131) and the path guard use this comparison (C018-CON-01); whether a folder `head` counts is no
question of the comparison but of the kind of the entry (C018-TS-128, C018-TS-132).

#### C018-AC-106.2 — Neighbours of the names stay allowed, and a path outside the allowed folders keeps its reason

```gherkin
Scenario Outline: C018-TS-128 — a folder "head", names that only hold the names, and today's refusals
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook judges a write of the file "<path>"
  Then the write is <result>
  Examples:
    | path                                  | result                                                                              |
    | {repo}/.sdd/018-x/head/notes.md       | allowed                                                                             |
    | {repo}/.sdd/018-x/HEAD.md             | allowed                                                                             |
    | {repo}/.sdd/018-x/notes-HEAD          | allowed                                                                             |
    | {repo}/.sdd/018-x/.github/notes.md    | allowed                                                                             |
    | {repo}/.sdd/018-x/.gitkeep            | allowed                                                                             |
    | {repo}/.sdd/018-x/git/notes.md        | allowed                                                                             |
    | {repo}/.sdd/018-x/.gitattributes.md   | allowed                                                                             |
    | {repo}/.git/config                    | denied with rule GUARD-PATH-001 and the reason of today for a path outside the allowed folders |
    | {repo}/src/.gitattributes             | denied with rule GUARD-PATH-001 and the reason of today for a path outside the allowed folders |
```

#### C018-AC-106.3 — The OpenCode rules deny the names where a glob holds them

```gherkin
Scenario: C018-TS-129 — the "edit" rules deny the three names, and the table of gaps names what a glob misses
  Given the OpenCode permission rules generated at the final commit, with their table of gaps
  When the "edit" rules are evaluated for the files ".sdd/018-x/.git", ".sdd/018-x/.git/config", ".sdd/018-x/bare/HEAD" and ".sdd/018-x/.gitattributes"
  Then each of the four is denied
  And the table of gaps holds a row for C018-REQ-106 that names other letter cases, default-ignorable characters and links, with effect "false allow"
```

### C018-REQ-107 — Gate commit refused while the change folder holds a repository
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve --commit` is requested while the change folder holds, at any depth, an entry named `.git` or a file or link named `HEAD`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-018` naming that entry, before it writes any file.
- **Rationale:** G-3; Q-nestedrepo-01 ("Refuse the commit"); Q-nestedrepo-02 ("File HEAD, any .git", `questions-log.md`): a folder named `head` is not refused. A repository that the commit recorded would be entered by a plain `git status` in the terminal of the user (ideation §2, route 3; C018-R-001 §3). The check holds for every caller, whoever made the entry (ideation §4.2 item 3), and names compare as "Names" above says. `.git` counts as a file or a folder, as the sdd CLI already reads it (E-107). The check runs with the preconditions, before the approval is recorded (E-24, E-106), so a refusal leaves the workspace unchanged; `ERR-CLI-018` takes a reason (E-119), and the message says to move the entry out (ideation §9). The hooks and the signing of the real repository still run (G-6). The requirement is ADDED beside C001-REQ-817, which C010-REQ-411 of CHG-010 modifies (table above; Context, Scope, "Later, CHG-010", item 3). No change folder holds such an entry today (E-108).
- **Stories:** C018-US-102
- **Priority:** Must
- **Acceptance:** C018-AC-107.1, C018-AC-107.2

#### C018-AC-107.1 — The gate commit is refused while the change folder holds a repository entry, before it writes or starts anything

```gherkin
Scenario Outline: C018-TS-130 — ".git" of any kind and a file or link "HEAD", at any depth
  Given a change ready for G2
  And the repository has a "pre-commit" hook that writes the word "ran" to the file "{outside}/hook.txt"
  And the folder ".sdd/001-x" holds <entry> at "<where>"
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit"
  Then the exit code is 2 and standard error contains "ERR-CLI-018"
  And the reason is row <row> of the refusal texts, with the entry ".sdd/001-x/<where>"
  And "change.md" of "001" still shows "10-spec" as not approved
  And no file under ".sdd/" differs from its content before the run
  And the repository has no commit that it did not have before the run, and "{outside}/hook.txt" does not exist
  Examples:
    | entry                                                 | where                 | row |
    | a folder ".git" that holds a file "config"            | 10-spec/evidence/.git | 19  |
    | a folder ".git"                                       | .git                  | 19  |
    | a file ".git" that holds "gitdir: {outside}/fx-git"   | sub/.git              | 19  |
    | a junction or symbolic link ".git" to "{outside}"     | lnk/.git              | 19  |
    | a file "HEAD"                                         | bare/HEAD             | 19  |
    | a symbolic link "HEAD" to the file "notes.md"         | 20-plan/HEAD          | 19  |
    | a file "HEAD" five folders deep                       | a/b/c/d/e/HEAD        | 19  |
    | a folder that the user cannot read                    | locked                | 20  |
```

The row with a symbolic link "HEAD" needs a file symbolic link, which Windows makes with Developer Mode on or for an elevated process; the
run of C018-DOD-001 has one of the two (Fixtures, "Host capabilities"), so the row is not skipped there.

```gherkin
Scenario Outline: C018-TS-131 — spellings of the names in the change folder (fixture data)
  Given a change ready for G2
  And the folder ".sdd/001-x" holds the <kind> "<where>"
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit"
  Then the exit code is 2 and standard error contains "ERR-CLI-018" and "<where>"
  And "change.md" of "001" still shows "10-spec" as not approved
  Examples:
    | kind   | spelling                    | where                |
    | folder | letter case                 | evidence/.GIT        |
    | folder | letter case                 | evidence/.Git        |
    | file   | letter case                 | bare/head            |
    | file   | letter case                 | bare/Head            |
    | folder | default-ignorable character | evidence/.g{ZWSP}it  |
    | file   | default-ignorable character | bare/HE{SHY}AD       |
    | folder | letter outside ASCII        | evidence/.gıt        |
```

#### C018-AC-107.2 — Neighbours do not block, the hooks of the repository still run, and the commit passes once the entry is moved out

```gherkin
Scenario Outline: C018-TS-132 — a folder "head" and names that only hold the names
  Given a change ready for G2
  And the repository has a "pre-commit" hook that writes the word "ran" to the file "{outside}/hook.txt"
  And the folder ".sdd/001-x" holds the <kind> "<where>"
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit"
  Then the exit code is 0
  And "change.md" of "001" shows "10-spec" as approved
  And the new commit holds the file ".sdd/001-x/<file>"
  And "{outside}/hook.txt" holds "ran"
  Examples:
    | kind   | where     | file              |
    | folder | head      | head/notes.md     |
    | folder | HEAD      | HEAD/notes.md     |
    | file   | HEAD.md   | HEAD.md           |
    | folder | .github   | .github/notes.md  |
    | file   | .gitkeep  | .gitkeep          |
```

```gherkin
Scenario: C018-TS-133 — the same command passes once the entry is moved out
  Given a change ready for G2
  And "$SDD gate approve 001 10-spec --note \"Approve\" --commit" was refused with "ERR-CLI-018" because the folder ".sdd/001-x" held the file "bare/HEAD"
  And the user has moved the folder "bare" out of the repository
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit" again
  Then the exit code is 0
  And "change.md" of "001" shows "10-spec" as approved
```

### C018-REQ-108 — Living file of a lite change directly in `_living/`
- **Source:** CHG-018, archived 2026-12-13
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd archive` is requested, with or without `--dry-run`, for a lite change whose `10-spec/spec.md` gives the frontmatter key `capability` a value that holds a `/`, a `\` or a `:`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-009`, naming the value among the unmet preconditions, before it writes any file.
- **Rationale:** G-5; Q-archivepath-01 ("In CHG-018, stay lite"); critic CR-1. The archive names the living file `CAP-<value>.md`, joins it to `.sdd/_living/` without a check and makes the folders on the way (E-125 to E-128), so a value with parts of a path would have a `.md` file written elsewhere in the repository or outside it, such as an instruction file that other sessions obey (ideation §2, route 5). The value is free text that agents write: the lite template has no such key, and no lint rule reads it (E-129). Without `/`, `\` and `:` the name is one segment, so the file lies directly in `_living/` (G-5). A full change takes the name from a folder name, which holds no separator (E-125; critic report, "Answers from round 2", item 2). The check joins the plan, whose unmet preconditions are thrown together as `ERR-CLI-009` before the first write, so `--dry-run` reports it too (E-130). C001-REQ-914, C001-REQ-917 and C005-REQ-112 stay (table above). The value of this change is `packaging-safety` (Context, "Living home").
- **Stories:** C018-US-102
- **Priority:** Must
- **Acceptance:** C018-AC-108.1, C018-AC-108.2

#### C018-AC-108.1 — `sdd archive` refuses a living-file name with parts of a path, also with `--dry-run`, and writes nothing

```gherkin
Scenario Outline: C018-TS-134 — "/", "\" or ":" in the value of "capability"
  Given an active lite change 019 with gate G3 approved, every task "done" and no open defect
  And its "10-spec/spec.md" gives the frontmatter key "capability" the value "<value>"
  When "<command>" runs
  Then the command fails with ERR-CLI-009
  And its list of unmet preconditions holds row 21 of the refusal texts, with the value "<value>" as a JSON string
  And no file of the fixture differs from its content before the run, and no file or folder was created
  Examples:
    | value                      | command                    |
    | x/../../../CLAUDE          | sdd archive 019            |
    | x/../../../CLAUDE          | sdd archive 019 --dry-run  |
    | ../../AGENTS               | sdd archive 019            |
    | x\..\..\..\CLAUDE          | sdd archive 019            |
    | x\..\..\..\CLAUDE          | sdd archive 019 --dry-run  |
    | C:/Users/fx/.claude/CLAUDE | sdd archive 019            |
    | sub/packaging-safety       | sdd archive 019            |
    | a:b                        | sdd archive 019            |
    | a:b                        | sdd archive 019 --dry-run  |
```

```gherkin
Scenario: C018-TS-135 — the value is listed with the other unmet preconditions
  Given an active lite change 019 whose gate G3 is not approved and whose defect "D-001" is open
  And its "10-spec/spec.md" gives the frontmatter key "capability" the value "../x"
  When "sdd archive 019 --dry-run" runs
  Then the command fails with ERR-CLI-009
  And the message names gate G3, "D-001" and "../x"
  And no file under ".sdd/" differs from its content before the run
```

#### C018-AC-108.2 — A name of one segment lies directly in `_living/`

```gherkin
Scenario Outline: C018-TS-136 — values without "/", "\" and ":", and no value
  Given an active lite change 019 in the folder "019-export", with gate G3 approved, every task "done" and no open defect
  And its "10-spec/spec.md" <frontmatter>
  When "sdd archive 019" runs
  Then the exit code is 0
  And the file ".sdd/_living/<file>" holds the ADDED requirements of change 019
  Examples:
    | frontmatter                                                       | file                    |
    | gives the frontmatter key "capability" the value "packaging-safety" | CAP-packaging-safety.md |
    | gives the frontmatter key "capability" the value "a.b-c_d"        | CAP-a.b-c_d.md          |
    | gives the frontmatter key "capability" the value ".."             | CAP-...md               |
    | has no frontmatter key "capability"                               | CAP-export.md           |
```

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
| C001-REQ-1106 | superseded by C002-REQ-503 | CHG-002 | 2026-11-16 |  |
| C001-REQ-1110 | superseded by C002-REQ-504 | CHG-002 | 2026-11-16 |  |
| C001-REQ-1111 | superseded by C002-REQ-505 | CHG-002 | 2026-11-16 |  |
| C001-REQ-1123 | superseded by C002-REQ-506 | CHG-002 | 2026-11-16 |  |
| C001-REQ-1117 | superseded by C002-REQ-601 | CHG-002 | 2026-11-16 |  |
| C013-REQ-104 | superseded by C018-REQ-104 | CHG-018 | 2026-12-13 |  |
| C013-REQ-106 | superseded by C018-REQ-109 | CHG-018 | 2026-12-13 |  |
