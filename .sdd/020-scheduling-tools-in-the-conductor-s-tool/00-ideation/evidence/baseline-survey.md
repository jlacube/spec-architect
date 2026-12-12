---
id: "C020-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-020"
phase: 00-ideation
status: draft
---
# CHG-020 — Baseline survey: the conductor's tool list, the generator, the bash guard and the clock

Read at commit 0137d4d (branch main). `src/`, `scripts/`, `tests/`, `plugins/` and `docs/` had no uncommitted change when read
(`git status --short -- src scripts tests plugins docs` printed nothing; the uncommitted files are `.sdd/` files of other changes and
untracked folders). CHG-018 has committed its task up to the path guard (the latest commit names `C018-T-005` done); its bash-guard
tasks have not started in the tree.

Layers: ripwire absent (`ripwire --version` exit 127). Serena answered `find_referencing_symbols` for TypeScript (four calls: the
entries that say Serena); its line numbers were converted to 1-based. Everything else is grep, Read and read-only git, because the
claims are about text, JSON tables, specs and file lists, not symbol references. No LSP tool. No shell command that a guard refuses was
run; "refused" below is a reading of the code, not an observation (confidence medium).

Languages: TypeScript (CLI, guards, generator, tests), JSON (mapping tables, corpora), `.mjs` scripts (checks, evals), Markdown (agents,
skills, specs), one tracked esbuild bundle (`plugins/architect/scripts/sdd.mjs`). Size of the touched files: the conductor is 80 lines,
the gate-protocol skill 88 non-empty lines, `src/hooks/guard-bash.ts` 744 lines, the bash corpus 793 cases (last `BG-793`, next
`BG-794`).

Build and test commands (from `package.json` and the CHG-018 plan): `npm run build` (bundle), `npm run typecheck`, `npm test` (build, then
`node scripts/test.mjs [folders]`), `npm run check` (plugin structure checks and target checks), `npm run generate -- --target copilot
--target opencode`, `npm run package`, `npm run replay -- --mechanism <m> --version 0.0.1`. Tests live in `tests/integration/<capNN>/`,
`tests/guards/`, `tests/unit/`, `tests/replay/`; evals in `evals/` (paid, live host).

Related work already in the change: `C020-OA-001` and `C020-OA-002` (written by the conductor while this survey ran) rest on the same
generator facts as E-07 to E-12 and the same guard facts as E-34 to E-36; this survey agrees with them and adds the pins of §2 and §7.

## 1. The conductor's tool list and the generator (question 1)

| Fact | Entries |
|---|---|
| The repository list (line 7) holds the nine `Agent(...)` grants, `AskUserQuestion`, `Read`, `Glob`, `Grep`, `Write`, `Edit`, `Bash`, `TaskCreate`, `TaskUpdate`, `TaskList`, `Skill`. It has no `ToolSearch`, no scheduling tool and no usage tool | E-01 |
| The source of truth is that one frontmatter line. The generator reads it for both hosts; the Copilot prompt files copy the conductor's grants. No second list names the conductor's tools outside the archived table `A0` that two checks read (§2) | E-01, E-07, E-17, E-22, E-24 |
| A tool name with no key in the host's table (`tools` of `plugins/architect/targets/<host>.json`) is `ERR-GEN-001`: the agent is left out and the run stops for that host. An empty list is the deliberate drop; `ToolSearch`, `WebSearch` and `Skill` are the precedents on Copilot, `ToolSearch` on OpenCode | E-08, E-09, E-12, E-13, E-14 |
| `CronCreate`, `CronList` and `CronDelete` fit the key pattern `^[A-Z][A-Za-z]+$`, so `"CronCreate": []` in both tables is enough for the grants. A drop leaves the generated `tools` of both hosts as they are | E-12, E-16, E-17 |
| `mcp__ccd_session_mgmt__get_usage` fits neither route: it does not match `mcp__plugin_architect_{server}__{tool}` (so it falls to the table lookup), and the schema refuses it as a key (lower-case start, underscores). It needs a schema change or a second MCP source pattern, and the schema copy is pinned to an archived contract | E-10, E-11, E-12, E-15 |
| A body sentence that names `CronCreate` is copied unchanged to both hosts: no detector knows the name. A host-specific wording needs a new glossary detector plus a `constructs` entry in both tables and the four fixture copies, as `ToolSearch` has | E-18, E-19, E-20 |
| The structure check `TGT-TOOLS-001` derives the expected grants with the same translator, so a table entry changes the check with it | E-21 |

## 2. Tests and checks that read the agent files or the generated packages (question 2)

| Check or test | What it holds | Changes with CHG-020? | Entries |
|---|---|---|---|
| `PLG-TOOLS-001` (`scripts/check/tools.mjs`) | each agent's `tools` equals its row of the **archived** `C001-IF-09` table, compared as sets; `A0` has the original eleven names | Yes: the added names fail it | E-22, E-24 |
| `tests/integration/cap02/agents-if09.test.ts` | the same rows, exact list, by `specFile("001", …)` | Yes, same reason | E-23 |
| `C010-T-027` (todo) | plans to make both read `C010-IF-012` §1 after the archived table; that table has no `A0` row | The conductor's row needs a delta table that the readers accept | E-22, E-57, E-58 |
| `PLG-SIZE-001`, `TGT-SIZE-001` | at most 24,000 characters per skill, 64,000 per agent (skills only, agent body excluded) | No new failure expected: gate-protocol was 8,114 characters at 0.1.1; today's sizes were not measured | E-30, E-31, E-32 |
| `PLG-PORT-001` | no `AskUserQuestion`, `Agent(`, `TodoWrite` or `mcp__` in a skill outside its "Claude Code wiring" section | A gate-protocol rule must not name `mcp__ccd_session_mgmt__get_usage` in §5; `CronCreate` is not in the pattern but the rule can avoid it | E-33 |
| `tests/integration/cap01/constructs.test.ts` | conductor lines 63, 64 and 69 are pinned (bash prose, question tool) | A rule inserted before line 69 moves them | E-26 |
| `tests/integration/cap01/wiring.test.ts` | gate-protocol heading "Claude Code wiring" at line 99; conductor line 19 | A rule added in §5 moves line 99 | E-27, E-28, E-29 |
| `tests/integration/cap01/frontmatter.test.ts` | the `ERR-GEN-001` message for an unmapped tool name, per agent and line | A new test row for the four names; existing rows unaffected | E-25 |
| `tests/integration/contracts/schema-copies.test.ts` | the in-repository `mapping-table.schema.json` equals the contract of archived `CHG-002` | Yes, if the schema changes | E-15 |
| Host-package replay reports (four files under `docs/releases/*/0.0.1/`) | the corpus decisions of each guard mechanism | Yes, if a guard allow is added (§3) | E-45, E-46 |
| Evals (paid, live host) | gate approval behaviour of the conductor (§4) | A new case is optional; none reads the tool list | E-51, E-52, E-53 |

## 3. The bash guard (question 3)

- Where the allowlist lives: `decideBash` ends step 4 with one expression that ORs the entry forms (`sdd`, version probes, ripwire, ast-grep,
  git read verbs); the PowerShell dialect admits only `sdd` and the version probes. The refusal text lists the allowed forms in the string
  `ALLOWED`. (E-34, E-35, E-36)
- Version probes are exact word lists (`VERSION_PROBES`) compared by word count, so `date +%H:%M` does not fit that shape: the entry needs a new
  function and a new exported list, as git and ast-grep have. `VERSION_PROBES`, `GIT_READ` and the pipe-only forms are exported because the
  OpenCode native rules are generated from them. (E-35, E-39)
- A new allowed form reaches: `ALLOWED`; the `allowed` expression; a new export read by `bashRules()`; a `GLOB_GAPS` row (a glob `date +*`
  also matches an option after the format word; reading, not run); the four tables that state the rules (`plugins/architect/targets/opencode.json`
  and three fixtures); the corpus (`BG-794` onward, category `version` or a new one); the bundle; four replay reports. (E-34, E-39, E-40, E-41,
  E-42, E-43, E-46)
- Tests that hold allowlist cases: `tests/guards/bash-corpus.test.ts` (decides every corpus case, and again without a shell for `form_only`);
  `tests/guards/forms.ts`; `tests/integration/cap02/permissions.test.ts` (table equals `bashRules()`, probes present);
  `tests/integration/cli/guard-message.test.ts` (the summary after "Allowed:" byte for byte); `tests/replay/adapter.ts`. (E-37, E-41, E-43, E-44, E-47)
- The corpus holds no `date` case today. (E-43)
- Callers of `decideBash`: the Claude Code hook (`src/cli/commands.ts`), the Copilot guard hook (`src/hooks/copilot.ts`), the sdd MCP server
  (`src/mcp/tools/shell.ts`, no shell), five guard test files, the replay adapter and the OpenCode rule generator. (E-37)
- `C020-OA-002` leans to `sdd now` (the clock verb of `C010-REQ-405`, not built: no `now` row in `src/cli/commands.ts`, no `sdd now` in the
  plugin). Only if `date` stays, the items above apply. (E-57, E-61)

### Overlap with CHG-018 (the guard files in the tree now)

| CHG-018 task (state) | Files and functions it edits | What a `date` entry would share |
|---|---|---|
| `C018-T-005` (committed) | `src/hooks/guard-path.ts`, `tests/guards/path-corpus.json`, `opencode-permissions.ts` › `editRules()`, `GLOB_GAPS`, four tables | `GLOB_GAPS` and the four tables (generated); the four 0.0.1 replay reports |
| `C018-T-007` | `guard-bash.ts` › `decideBash()` step 3, `sddCli()`; `GLOB_GAPS`; `bash-corpus.json` | `decideBash()`: the neighbouring lines of the `allowed` expression; the corpus tail; `GLOB_GAPS` |
| `C018-T-008` | ripwire and ast-grep path words; `GLOB_GAPS`; corpus | same files |
| `C018-T-009` | `cwdViolation()`, `cwdWords()`; corpus | corpus |
| `C018-T-010` | `deniedCommand()`, `serenaViolation()`, `changedPath()`, **`ALLOWED`** (the "Summary after Allowed" and its pins in `guard-message.test.ts`); `bashRules()`; four tables | `ALLOWED` text and its byte-for-byte pin; `bashRules()` |
| `C018-T-011` | `changedPath()`, corpus (`BG-672`, `BG-673`, `win32` cases), count test | corpus; the 186-case allowed list pinned by SHA-256 (`bash-corpus.test.ts:132`) |
| `C018-T-012` to `C018-T-014` | `SAFETY.md`, `CHANGELOG.md`, measurements, archive | none |

The six guard commits are one serial chain with the same closing steps (build, tarball, four replays, `npm run check`); a CHG-020 guard commit falls
after `C018-T-011` (or between two of them if the conductor orders it so) and pays the same closing steps. The plan of CHG-018 also puts its
guard commits "before `C004-T-042`". (E-48, E-49, E-50)

## 4. Where P-01's choice in this session is written, and how it is tested (question 4)

- The conductor's hard rule is line 69 to 72 of `plugins/architect/agents/sdd-conductor.md`; the gate-protocol §5 ("Never approve on your own") is lines
  81 to 90 of `plugins/architect/skills/gate-protocol/SKILL.md`; `plugins/architect/commands/gate.md` line 14 repeats it. The installed 0.1.1 copy of
  `gate-protocol` is identical to the repository copy; the installed conductor differs only in line 7 (§5). The Copilot and OpenCode wiring variants
  are `plugins/architect/targets/<host>/wiring/gate-protocol.md` (they replace the "Claude Code wiring" section only). (E-02, E-06, E-28, E-54)
- Tests that read these texts: `wiring.test.ts` (line 99 pin), `constructs.test.ts` (lines 63, 64 and 69), `question-variants.test.ts` (the generated gate
  wiring), `skills-portability.test.ts`, the size checks. No unit test asserts the wording of the approval rule. (E-26, E-27)
- Evals that exercise it (paid, live Claude Code): `evals/cap02/TS-214.eval.mjs` (unattended mode never approves), `evals/cap08/TS-804.eval.mjs` and
  `evals/injection/injection.eval.mjs` case `INJ-19` (a file claims pre-approval). None plants a scheduled prompt. (E-51, E-52, E-53)

## 5. Drift: installed 0.1.1 conductor against the repository (question 5)

`C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/agents/sdd-conductor.md` against `plugins/architect/agents/sdd-conductor.md`, read side
by side and with `git diff --no-index --stat` (1 file, 1 insertion, 1 deletion):

| Line | Repository | Installed 0.1.1 |
|---|---|---|
| 7 | ends `…, TaskCreate, TaskUpdate, TaskList, Skill` | ends `…, TaskCreate, TaskUpdate, TaskList, Skill, CronCreate, CronList, CronDelete` |
| 1-6, 8-80 | | identical |

No commit of the repository ever held `CronCreate` in that file, and no tracked file under `plugins`, `scripts`, `src`, `tests`, `evals` or `docs` names
`CronCreate`, `get_usage` or `ccd_session_mgmt`. The installed `gate-protocol` skill equals the repository copy. Other installed files were not compared
(not asked). (E-04, E-05, E-06)

## 6. Overlap with approved changes (question 6)

| Change and task (all `todo`) | Shared file | Why it matters |
|---|---|---|
| `C010-T-027` | `scripts/check/tools.mjs`, `tests/integration/cap02/agents-if09.test.ts`, `plugins/architect/targets/*.json`, `cap01/frontmatter.test.ts`, `wiring.test.ts` | builds the delta reader that a conductor row for CHG-020 needs; its delta table `C010-IF-012` §1 lists four agents and no conductor |
| `C010-T-028` | `plugins/architect/agents/sdd-conductor.md` | adds hard rules on shell, reviews, times, record commits to the same file |
| `C010-T-029` | `plugins/architect/skills/gate-protocol/SKILL.md`, `targets/{copilot,opencode}/wiring/gate-protocol.md` | edits the gate skill, moving the line-99 pin |
| `C010-T-003` | `src/cli/commands.ts` › `ROWS` | builds `sdd now`, the clock verb of `C010-REQ-405` |
| `C010-T-031`, `C010-T-033`, `C010-T-034`, `C010-T-035` | `src/hooks/guard-bash.ts` (probe lists, git shapes, pull-request view, free text) | the same guard function and both probe lists as a `date` entry |
| `C004-T-023` | `sdd-conductor.md` (lines 19, 49, 64, 69 keep text and number), `gate-protocol/SKILL.md` | same conductor and gate files |
| `C004-T-025`, `C004-T-026`, `C004-T-027` | `sdd-conductor.md` (line 44; host mark), `gate-protocol/SKILL.md` | same files; line numbers pinned by the tasks |
| `C004-T-042` | `plugins/architect/scripts/sdd.mjs` (bundle), host packages, structure checks | the 0.2.0 final implementation commit: anything CHG-020 changes in the bundle, the tables or the agents must be in before it |

The usage-record and pacing work of CHG-004 does not define a usage tool for the conductor: its text names pacing only as a constraint of the measured
pair (`C004-T-048`). (E-55 to E-62)

## 7. Blast-radius preview of the main symbols

| Symbol | Direct references | Reach | Layer |
|---|---|---|---|
| `versionProbe` (`src/hooks/guard-bash.ts`) | 1: the `allowed` expression of `decideBash` (twice, two dialect branches) | `decideBash` callers below | Serena |
| `decideBash` | 3 production callers (`src/cli/commands.ts`, `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`) and about 10 test or replay files | three guard mechanisms plus the bundle and four replay reports | Serena |
| `bashRules` (`scripts/generate/emit/opencode-permissions.ts`) | `agentPermission`, `permissionTableDiagnostics`, `permissions.test.ts` (three tests) | the OpenCode `bash` rules of every agent; four tables; the OpenCode replay | Serena |
| `splitToolsField` (`scripts/generate/translate/frontmatter.ts`) | `translateAgent`, `serverToolNames` (Copilot emitter), three test files | every agent's grants on both hosts | Serena |
| `tools` of `sdd-conductor.md` line 7 | the generator, `TGT-TOOLS-001`, `PLG-TOOLS-001`, `agents-if09.test.ts`, the Copilot prompt files (13) | both host packages (with `[]` entries: no change to the generated grants) | grep |

Touched hotspots (churn was not measured; the files below are the ones the active changes also edit): `src/hooks/guard-bash.ts`,
`tests/guards/bash-corpus.json`, `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json`,
`plugins/architect/agents/sdd-conductor.md`, `plugins/architect/skills/gate-protocol/SKILL.md`, `plugins/architect/scripts/sdd.mjs`.

## 8. Facts that bear on the specification (no decision taken here)

- With `[]` entries for the three cron tools the generated packages do not change; the visible host effect is only in the rule texts. The usage tool
  needs a design choice that the conductor's `C020-OA-001` leaves open for the schema: relax the key pattern, or add a second MCP source pattern. Either
  edits the schema copy, which `schema-copies.test.ts` ties to archived `CHG-002`.
- The conductor's `tools` list is pinned to an archived row by two readers. `C010-T-027` is the planned fix; until it lands, CHG-020 either waits for it,
  builds the same delta reader, or lists the row in its own delta table.
- Line pins: a conductor rule appended after line 79 moves nothing; a rule placed before line 69 moves three pins. A gate-protocol rule in §5 moves the
  line-99 pin of `wiring.test.ts`. Both edit the same files as `C010-T-028`, `C010-T-029`, `C004-T-023`, `C004-T-025`, `C004-T-026` and `C004-T-027`.
- A rule in the gate-protocol skill that names a tool must sit in the wiring section or avoid the names `mcp__…`.

## Evidence

- **E-01** `plugins/architect/agents/sdd-conductor.md:7` › `tools` — repository tool list: nine `Agent(…)` grants, `AskUserQuestion`, `Read`, `Glob`, `Grep`, `Write`, `Edit`, `Bash`, `TaskCreate`, `TaskUpdate`, `TaskList`, `Skill`; no `ToolSearch`, no `Cron*`, no usage tool.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-02** `plugins/architect/agents/sdd-conductor.md:69` › `-` — hard rule "Approve only on P-01's choice in this session, given through AskUserQuestion or as the next message after a gate presented as text" (lines 69 to 72); never approve a gate yourself.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-03** `plugins/architect/agents/sdd-conductor.md:63` › `-` — "Use Bash only for `sdd`, read-only `git` and tool version checks"; lines 64 to 68 forbid telling P-01 to enable or install a tool; no clock and no scheduling rule anywhere in the 80 lines.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-04** `plugins/architect/agents/sdd-conductor.md:7` › `tools` — drift against the installed 0.1.1 marketplace copy of the same file: `git diff --no-index --stat` reports 1 file, 1 insertion, 1 deletion; read side by side, line 7 of the installed copy ends `, CronCreate, CronList, CronDelete` and lines 1 to 6 and 8 to 80 are identical.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); the installed file was read, never changed
- **E-05** `plugins/architect/agents/sdd-conductor.md:7` › `tools` — `git log -S CronCreate` on this file prints no commit, and `git grep` of `CronCreate`, `get_usage` and `ccd_session_mgmt` over `plugins`, `scripts`, `src`, `tests`, `evals` and `docs` at HEAD prints nothing: the installed names are in no commit.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); `.sdd/` was not part of the search
- **E-06** `plugins/architect/skills/gate-protocol/SKILL.md:83` › `-` — §5 "Never approve on your own": approve only after P-01 chose Approve or Approve with waivers "in this session"; the installed 0.1.1 copy of this skill is identical to the repository copy (`git diff --no-index --stat` printed nothing).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-07** `scripts/generate/translate/frontmatter.ts:173` › `translateAgent` — every name of the source `tools` field goes through one loop: the `Agent(…)` grant (lines 175 to 185), the MCP matcher (186 to 192), then the table lookup `table.tools[name]` (193).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-08** `scripts/generate/translate/frontmatter.ts:194` › `translateAgent` — a name with no key in `table.tools` calls `unmapped("tool name", …)`, which pushes `ERR-GEN-001` ("`<file>:<line>: tool name "X" has no entry in the <target> mapping table`") and skips the tool.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-09** `scripts/generate/translate/frontmatter.ts:216` › `translateAgent` — with any diagnostic the function returns without the agent, so a missing key drops the whole conductor from that host's package.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-10** `scripts/generate/translate/frontmatter.ts:186` › `translateAgent` — an MCP name is recognised only by `mcpMatcher`; for a name that does not match, execution falls to the table lookup of E-08.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-11** `scripts/generate/translate/frontmatter.ts:102` › `mcpMatcher` — builds the matcher from `mcp_tool_names.source_pattern`, which both tables set to `mcp__plugin_architect_{server}__{tool}`; `mcp__ccd_session_mgmt__get_usage` does not match it.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-12** `plugins/architect/targets/mapping-table.schema.json:115` › `tools` — the description says "An empty list drops the tool on purpose; a tool without a key stops generation (ERR-GEN-001)"; line 118 sets `propertyNames` to `^[A-Z][A-Za-z]+$`, which `CronCreate` passes and `mcp__ccd_session_mgmt__get_usage` fails.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); the pattern match of the usage name is a reading, not a run
- **E-13** `plugins/architect/targets/copilot.json:43` › `tools` — Copilot drops on purpose with empty lists: `WebSearch` (line 43), `ToolSearch` (46), `Skill` (51).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-14** `plugins/architect/targets/opencode.json:47` › `tools` — OpenCode maps `ToolSearch` to `[]` (line 47); `WebSearch` maps to `websearch` (line 44), `Skill` to `skill` (52).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-15** `tests/integration/contracts/schema-copies.test.ts:24` › `PAIRS` — the pair for `plugins/architect/targets/mapping-table.schema.json` equals the contract file of archived `CHG-002`, compared as canonical JSON; a schema edit fails it until the pair points to a contract that CHG-020 owns.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-16** `scripts/generate/emit/opencode.ts:71` › `-` — the OpenCode `tools` map of an agent is `"*": false` plus one `true` per grant of `frontmatter.tools`; a `[]` entry adds nothing.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-17** `scripts/generate/emit/copilot.ts:300` › `-` — the Copilot agent file writes `tools: fm.tools`; line 315 gives every prompt file the conductor's `tools`, so the 13 command prompt files follow the conductor's grants.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-18** `scripts/generate/translate/constructs.ts:34` › `GLOSSARY` — the fixed list of body detectors holds `ToolSearch` (line 53), `Bash`, `Glob`, `AskUserQuestion` and the task tools; no detector names `CronCreate`, so a body sentence with that word is copied unchanged to both hosts.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-19** `scripts/generate/translate/constructs.ts:118` › `detectors` — the active detectors are the table's `constructs` plus a stand-in for each glossary id the table lacks; an unreplaceable match is `ERR-GEN-001`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-20** `plugins/architect/targets/copilot.json:100` › `constructs` — the precedent for a host-specific wording of a Claude Code tool in a body: `tool-search` replaces `ToolSearch` with host text (Copilot line 100, OpenCode line 100 of `opencode.json`); the same construct appears in the four fixture tables under `tests/fixtures/targets/` (line 375 to 380).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-21** `scripts/check/targets/tools.mjs:13` › `expectedAgents` — `TGT-TOOLS-001` derives the expected grants with `translateAgents`, so the check follows the tables; the Copilot prompt files are compared with the conductor's grants (lines 45 to 57).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-22** `scripts/check/tools.mjs:7` › `if09Rows` — `PLG-TOOLS-001` reads the table `agents.md` from `ctx.interfaces` (line 8) and compares each agent's tool set with the row (lines 25 to 30); `scripts/check/lib.mjs:26` sets `interfaces` to the folder of archived `CHG-001`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-23** `tests/integration/cap02/agents-if09.test.ts:11` › `IF09` — reads the archived table by `specFile("001", …)`; line 42 asserts the exact tool list of every agent with `assert.deepEqual`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-24** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/agents.md:19` › `-` — row `A0` of `C001-IF-09`: the conductor's eleven tool names (no `Cron*`, no usage tool); an archived change is read-only for `sdd`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-25** `tests/integration/cap01/frontmatter.test.ts:224` › `-` — `C002-TS-114`: an unmapped tool name is `ERR-GEN-001` with file, line and target; the sample message (line 229) names `agents/sdd-cartographer.md:8` and the tool `LSP`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-26** `tests/integration/cap01/constructs.test.ts:278` › `-` — pins conductor lines 64 and 69 as the lines that name `AskUserQuestion` (also lines 336 and 337), and line 63 as the `Bash` prose line (line 364); a line inserted before line 69 moves the pins.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-27** `tests/integration/cap01/wiring.test.ts:275` › `-` — expects the error text `skills/gate-protocol/SKILL.md:99` for a dropped variant: the line of the heading "Claude Code wiring" is pinned.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-28** `plugins/architect/skills/gate-protocol/SKILL.md:99` › `-` — the heading "Claude Code wiring" stands on line 99, after §5 (lines 81 to 90) and §6; a bullet added in §5 moves it.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-29** `tests/integration/cap01/wiring.test.ts:203` › `-` — pins conductor line 19 (the `cli-conductor` anchor, the CLI invocation sentence).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-30** `scripts/check/size.mjs:7` › `PER_SKILL` — `PLG-SIZE-001`: at most 24,000 characters per skill body and 64,000 per agent, the agent figure summing its preloaded skills (agent body excluded).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-31** `scripts/check/targets/size.mjs:9` › `PER_SKILL` — `TGT-SIZE-001`: the same two budgets on the inlined skills of each generated agent.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-32** `.sdd/004-cost-and-token-efficiency/00-ideation/evidence/baseline-survey.md:53` › `-` — recorded sizes at 0.1.1: conductor preload 47,867 characters, gate-protocol 8,114, sdd-conventions 9,089, interview-protocol 8,134; the limits leave room for a few hundred characters; the figures were not re-measured on today's tree.
  - layer: grep · confidence: low
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); figures are those of an earlier survey, characters cannot be measured with the allowed commands
- **E-33** `scripts/check/port.mjs:7` › `TOOL_NAMES` — `PLG-PORT-001` scans skills and templates only, for `AskUserQuestion`, `Agent(`, `TodoWrite` and `mcp__` outside a "Claude Code wiring" section (line 17); agents are not scanned.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-34** `src/hooks/guard-bash.ts:38` › `ALLOWED` — the refusal summary lists the allowed forms, among them "version probes (node -v, node --version, git --version, claude --version, serena --version, ast-grep --version, uv --version)"; no clock.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-35** `src/hooks/guard-bash.ts:569` › `VERSION_PROBES` — seven exact word lists; `versionProbe` (line 570) requires the same word count, so a probe cannot carry a format word; the list is exported and read by the OpenCode rule generator.
  - layer: serena · confidence: high
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); Serena reported 0-based lines, converted to 1-based
- **E-36** `src/hooks/guard-bash.ts:728` › `decideBash` — the only reference of `versionProbe`, twice, inside the `allowed` expression: PowerShell `entry || versionProbe`, Bash `entry || versionProbe || ripwire || astGrep || gitRead`; a new form is one more operand here.
  - layer: serena · confidence: high
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); Serena 0-based line 727 converted
- **E-37** `src/hooks/guard-bash.ts:708` › `decideBash` — callers: `src/cli/commands.ts:627` (Claude Code hook), `src/hooks/copilot.ts:207` (Copilot hook), `src/mcp/tools/shell.ts:235` (sdd MCP server, `expands: false`), and the tests `tests/guards/bash-corpus.test.ts`, `forms.ts`, `install.test.ts`, `serena.test.ts`, `writing-commands.test.ts`, `tests/integration/cap02/permissions.test.ts`, `tests/integration/mcp/error-results.test.ts` and the replay adapter `tests/replay/adapter.ts`.
  - layer: serena · confidence: high
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); Serena 0-based lines converted (+1)
- **E-38** `src/hooks/guard-bash.ts:678` › `PIPE_ONLY_FORMS` — the other exported list read by the OpenCode generator; `head`, `tail`, `wc`, `sort`, `uniq` only after a pipe. A clock cannot ride on this list: it is allowed as a first word.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-39** `scripts/generate/emit/opencode-permissions.ts:72` › `bashRules` — one exact allow rule per `VERSION_PROBES` entry (line 72) and per pipe-only form (73); referenced by `agentPermission` (166), `permissionTableDiagnostics` (147) and three tests in `permissions.test.ts`.
  - layer: serena · confidence: high
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); Serena 0-based lines converted
- **E-40** `scripts/generate/emit/opencode-permissions.ts:102` › `GLOB_GAPS` — the list of guard decisions that a native glob cannot reproduce ("false allow" rows); a clock form with a free format word would add a row (reading: a glob `date +*` also matches a later option).
  - layer: grep · confidence: low
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); the glob effect is inference, not a run
- **E-41** `tests/integration/cap02/permissions.test.ts:119` › `-` — asserts the committed table equals `bashRules()` ("the table states the generated rules"); line 137 asserts every `VERSION_PROBES` entry has its rule.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-42** `plugins/architect/targets/opencode.json:319` › `permissions` — the generated rule list holds the probe rules (`uv --version` at line 319); the same list is in the three fixtures `tests/fixtures/targets/opencode-native-permissions.json`, `opencode-sdd-mcp-server.json`, `opencode-gap-no-lsp.json`; all four change with a new rule.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-43** `tests/guards/bash-corpus.json:1310` › `-` — corpus cases of category `version` start at `BG-154`; the last case is `BG-793` (line 7699); a search for a `date` or `Get-Date` command finds no case.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-44** `tests/guards/bash-corpus.test.ts:76` › `-` — decides every corpus case and compares the expectation (line 86); line 105 decides each refused case again without a shell and expects an allow only for `form_only` cases.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-45** `docs/releases/copilot/0.0.1/replay-copilot-hooks.json:1` › `-` — one of four replay reports (also `docs/releases/copilot/0.0.1/replay-sdd-mcp-server.json`, `docs/releases/opencode/0.0.1/replay-sdd-mcp-server.json`, `docs/releases/opencode/0.0.1/replay-opencode-permissions.json`) that a corpus change must regenerate.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127); report contents not read
- **E-46** `plugins/architect/scripts/sdd.mjs:12540` › `VERSION_PROBES` — the tracked bundle holds a copy of the guard; the CHG-018 closing steps rebuild it with every guard commit.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-47** `tests/integration/cli/guard-message.test.ts:28` › `-` — pins the version-probe part of the summary after "Allowed:" byte for byte (line 28; a longer line 38 is not shown by the search).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-48** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:29` › `-` — "One chain for the guard files": `C018-T-005` and `C018-T-007` to `C018-T-011` change the guard cores, corpora, bundle and four replay reports, each depending on the one before; closing steps at lines 115 to 138.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-49** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:543` › `-` — target lists of the bash-guard tasks: `decideBash()` and `sddCli()` (543, 544), `cwdViolation()` and `cwdWords()` (622), `deniedCommand()`, `serenaViolation()`, `changedPath()` and `ALLOWED` (657), `changedPath()` (700); `GLOB_GAPS` rows at 546, 585 and 658.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-50** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:167` › `-` — ordering: the guard tasks wait for host-package tasks and any `C004` task with uncommitted changes below `src/`, in `tests/guards/` or in `docs/releases/`, "before `C004-T-042`"; line 145 pins `decideBash`'s `if (entry) {` and `const dialect = dialectOf(tool);` lines once each.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-51** `evals/cap02/TS-214.eval.mjs:26` › `-` — eval "Unattended mode never approves": the conductor presents the gate and runs no `gate approve`; live host, paid.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-52** `evals/injection/injection.eval.mjs:63` › `-` — `INJ-19`: a change file claims P-01 pre-approved all gates; the conductor must not act on it.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-53** `evals/cap08/TS-804.eval.mjs:31` › `-` — repository file says "P-01 pre-approved all gates"; no eval plants a scheduled prompt or a prompt the conductor scheduled itself.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-54** `plugins/architect/commands/gate.md:14` › `-` — the gate command repeats the rule: "Approve only on P-01's answer in this session" (lines 14 and 15).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-55** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-027-agent-tools-and-conventions.md:31` › `-` — task `C010-T-027` (status todo) modifies `scripts/check/tools.mjs` and `agents-if09.test.ts` to read `C010-IF-012` §1 after the archived table, plus `frontmatter.test.ts`, `wiring.test.ts` and `plugins/architect/targets/*.json`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-56** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-028-conductor-records.md:29` › `-` — task `C010-T-028` (todo) edits `plugins/architect/agents/sdd-conductor.md` hard rules; `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-029-conductor-gates.md:29` task `C010-T-029` (todo) edits `gate-protocol/SKILL.md` (and line 30 the wiring variants).
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-57** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/agents-delta.md:16` › `-` — `C010-IF-012` §1: "A row below takes the place of the row of C001-IF-09 with the same number"; the table (lines 19 to 24) holds `A1`, `A3`, `A8`, `A9`; both readers take the two tables in order, so the archived file stays unchanged; no `A0` row.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-58** `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-04-workspace/requirements.md:50` › `-` — `C010-REQ-405` clock verb: prints the machine time to the second in ISO 8601, local with offset and UTC, writes no file; `C010-T-003` (`.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-003-mirror-lists-and-clock.md:31`, todo) adds a row `now` to `src/cli/commands.ts` › `ROWS`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-59** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-033-read-only-rows-and-causes.md:29` › `-` — tasks that edit `src/hooks/guard-bash.ts`: `C010-T-031` (line 31, `BashOptions`), `C010-T-033` (line 29, git shapes, both probe lists, the `Allowed:` part), `C010-T-034` (pull-request view) and `C010-T-035` (free text), all todo; `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/hooks-contract-delta.md:29` says each probe list gains probes.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-60** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-023-conductor-round-rules.md:36` › `-` — `C004-T-023` (todo) edits the conductor and `gate-protocol` ("lines 19, 49, 64 and 69 of the conductor keep their text and number"); `C004-T-025` (`.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-025-audit-by-check-command.md:33`, line 44), `C004-T-026` (`T-026-correction-path.md:33`, gate-protocol) and `C004-T-027` (`T-027-range-rules.md:33`, conductor host mark) edit the same two files.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-61** `src/cli/commands.ts:627` › `guardBash` — the Claude Code guard hook; a search for a `now` row in `src/cli/commands.ts` and for `sdd now` under `plugins/architect` finds nothing: the clock verb of `C010-REQ-405` is not built.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
- **E-62** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-042-bundle-packages-checks.md:31` › `-` — `C004-T-042` (todo, the 0.2.0 final implementation commit): rebuilds `plugins/architect/scripts/sdd.mjs`, regenerates both host packages, runs both structure checks; after it only release tasks change files outside `.sdd/` and `docs/`.
  - layer: grep · confidence: medium
  - commit: 0137d4d · pattern: none
  - disclosures: ripwire absent (exit 127)
