---
id: GLOSSARY
artifact: constitution/glossary
updated: 2026-12-29
---
# Glossary

## Domain terms
| Term | Definition |
|---|---|
| Architect | The plugin and agent suite specified by CHG-001 |
| Workspace | The `.sdd/` folder of a repository and everything in it |
| Change | A unit of specification work with its own folder `NNN-slug/` |
| Phase | One of `00-ideation`, `10-spec`, `20-plan` of a change |
| Gate | Human approval point at a phase exit: G0 constitution, G1 ideation, G2 spec, G3 plan |
| Profile | `full` (multi-file layout) or `lite` (reduced file set, same rules) |
| Capability | A cohesive area of behaviour grouping stories and requirements (`CAP-nn`) |
| Living spec | Current-truth specification of a capability in `_living/` |
| Capability inventory | An `inventory_only` living-spec stub listing entry points, modules and tests without requirements |
| Delta | `ADDED`, `MODIFIED`, `REMOVED` or `RENAMED` tag of a requirement relative to the living spec |
| Evidence entry | A recorded code claim with path, symbol, layer, confidence and disclosures |
| Evidence layer | The tool that produced an evidence entry: ripwire, serena, lsp, grep or ast-grep |
| Marker | Inline tag `[NEEDS CLARIFICATION: …]`, `[ASSUMPTION: …]` or `[WAIVED: …]` |
| Waiver | Recorded acceptance of a known gap at a gate |
| Stale | Status of an approved phase whose content or predecessor changed after approval |
| Approval hash | SHA-256 of a phase's normalised content stored at approval (C001-IF-13 §2) |
| Gate summary | The report shown before a gate decision (C001-IF-13 §1) |
| Hand-off | The `handoff.md` contract where Architect stops and an implementer starts |
| Defect (spec defect) | An implementer-reported error in a specification item (`D-<seq>`) |
| Unattended drafting | Conductor mode that applies recommended options to non-blocking questions until the next gate |
| Interview round | One ask of 1–4 questions: a question-tool call, or its plain-text form when the session offers no question tool (C001-IF-05 `questions.md` §3) |
| Question tool | The host tool that shows an interview round or a gate to P-01: AskUserQuestion (Claude Code), `question` (OpenCode; off by default in SDK and `opencode serve` sessions, so the package allows it for the conductor, C002-REQ-217, `docs/spikes/S-07-opencode.md §5`), `askQuestions` (Copilot VS Code, Local session type: tool `vscode_askQuestions`, legacy names `vscode_askQuestions` and `vscode/askQuestions` in VS Code's tool metadata as read in the T-050 findings pass; `vscode/askQuestions` is nevertheless the only tools entry that grants the tool on VS Code 1.145.2, rechecked by every checklist run, C002-TS-216) and `ask_user` (Copilot CLI) (defect D-051, which refuted fact F-5 of `docs/spikes/S-08-copilot-vscode.md §3.2` on VS Code 1.145.2); the Copilot target package lists `ask_user`, `askQuestions` and `vscode/askQuestions` in the tools lists of the conductor and of the prompt files (defect D-054, C002-T-050 binding run of 2026-11-11, VSC-14: `askQuestions` alone did not grant the tool; `vscode/askQuestions` does; C002-REQ-211) |
| Specialist hand-back | The final message a specialist returns to the conductor, with its optional `questions` block (C001-IF-05) |
| Options analysis | Scored comparison of 4–5 candidates for a decision (`OA`) |
| Reference machine | REF-WIN: the Windows 11 configuration used for NFR measurement |
| Isolated Claude profile | The clean-profile environment of C001-TS-1102 and C001-NFR-602: a process environment (manual form: one PowerShell window) whose Claude Code configuration, home and roaming data folders point into a new empty folder (defined in C001-SPEC-NFR) |
| Host | An agent application that runs the Architect agents for P-01: Claude Code, OpenCode, or GitHub Copilot in VS Code |
| Target | A host for which a build ships an Architect package. Claude Code is the source target; OpenCode and Copilot VS Code are the generated targets (C002-DEC-004) |
| Generated target | OpenCode or Copilot VS Code: a target whose package the generator writes from the source plugin |
| Copilot VS Code | GitHub Copilot Chat in Visual Studio Code, in the Local session type, which runs the chat in the local agent host (`docs/spikes/S-08-copilot-vscode.md §3`). Copilot CLI and the Copilot cloud agent are not targets (C002-NG-01) |
| Local agent host | The process in which VS Code's Local session type runs the chat: the Copilot SDK agent host (agent host log `provider: copilotcli`; `docs/spikes/S-08-copilot-vscode.md §3`) |
| Session agent | The agent that P-01 or P-03 selects in the chat's agent picker and that runs the chat; its own tool calls carry no `agent_type` in the hook input (`docs/spikes/S-08-copilot-vscode.md §2.3`, §3) |
| Workspace agent | A Copilot custom agent defined in `.github/agents/<name>.agent.md` of the open repository; the local agent host starts it as a subagent (`docs/spikes/S-08-copilot-vscode.md §3.1`) |
| Plugin agent | A Copilot custom agent shipped in a plugin; the local agent host offers it as a session agent but does not start it as a subagent (`docs/spikes/S-08-copilot-vscode.md §3`) |
| Host built-in agent | An agent that the host itself provides and offers as a subagent, beside the agents of a parent's `agents` list: in the local agent host `explore`, `task`, `general-purpose`, `rubber-duck`, `code-review`, `research` and `security-review` (`docs/spikes/S-08-copilot-vscode.md §3`); it runs with the host's tools, not with a `tools` list of the Copilot target package |
| Non-Architect subagent | A subagent whose tool calls carry an `agent_type` that names none of the ten Architect agents (name forms: C002-IF-008 §2): a host built-in agent, or an adopter agent started as a subagent. Only a host whose PreToolUse hook input carries `agent_type` shows one: Copilot CLI, not VS Code 1.145.2, where a subagent that is not an Architect agent leaves no `agent_type` in PreToolUse input (defect D-052) |
| Copilot subagent guard hook | The plugin- and workspace-level PreToolUse hook of the Copilot target package, in both Copilot enforcement modes, declared both in the package's `hooks.json` and in the repository's `.github/hooks/architect-guard.json` beside the workspace agents (C002-IF-005 §3), that denies the write and terminal tool calls of non-Architect subagents in a repository that contains `.sdd/` (Q-safety-06; C002-REQ-327 … C002-REQ-330); on VS Code 1.145.2, whose PreToolUse hook input carries no `agent_type`, it passes every call, a known limitation of the install notes (defect D-052; C002-REQ-304) |
| Workspace MCP configuration | The MCP server entries of the open repository's `.vscode/mcp.json`; the local agent host does not start these servers before the first message of a session (`docs/spikes/S-08-copilot-vscode.md §3.2`), starts each one when one of its tools is first used (VS Code 1.145.2, defect D-053), and does not start the MCP servers of a plugin (§3.2) |
| Deferred MCP tool | An MCP tool that the host lists by name and that an agent loads only through the host's tool search tool (`tool_search_tool`); on Copilot its name has the form `<server>-<tool>` (`docs/spikes/S-08-copilot-vscode.md §3.2`), the form in which VS Code 1.145.2 also resolves a tool reference such as `#sdd-files-write_file`, while it shows the tool ids as `mcp_<server command>[N]_<tool>`, such as `mcp_sdd-mcp_write_file`, N numbering the second server of the same command (defect D-053) |
| Copilot install command | The sdd CLI subcommand that P-03 runs once in a repository to write the workspace files of the Copilot target package: the workspace agents under `.github/agents/` and the workspace MCP configuration entries in `.vscode/mcp.json` (C002-REQ-322, C002-REQ-323); name and options in C002-IF-007 |
| Source plugin | `plugins/architect`, the Claude Code plugin; the only source of every target package (C002-DEC-006) |
| Target package | The generated output for one generated target, under `dist/opencode/` or `dist/copilot/` |
| Generator | The build step that reads the source plugin into the neutral model and writes one target package per generated target |
| Neutral model | The target-independent representation of the source plugin's agents, commands, skills, hooks and MCP servers that the generator builds before writing any target package |
| Mapping table | A per-target table the generator uses to translate Claude Code tool names, MCP tool names, model names and variables (`${CLAUDE_PLUGIN_ROOT}`, `${CLAUDE_PLUGIN_DATA}`, `$ARGUMENTS`); also called the translation table. File `plugins/architect/targets/<target>.json`, contract C002-IF-001 |
| Wiring variant | A per-target version of a skill's "Claude Code wiring" section, of a CLI invocation line, or of another wiring anchor of an agent, command or skill (such as the host rows of the doctor command), kept in the source plugin under `targets/` and selected by the generator |
| CLI invocation line | A line of an agent, command or skill body that defines `sdd` as `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"` (`skills/sdd-conventions/SKILL.md:13`, `agents/sdd-conductor.md:19`, `agents/sdd-auditor.md:13`) |
| Skill inlining | Copying an agent's preloaded skills into that agent's generated body (C002-DEC-002) |
| Write/shell boundary | The rule that an Architect agent writes only inside `.sdd/` (on Claude Code also its own memory folder) and runs only commands of the allowlist in C001-IF-07 §3 (C001-NFR-201) |
| Enforcement mechanism | What enforces the write/shell boundary on a target: Claude Code hooks, the OpenCode permission engine, the sdd MCP server, or the Copilot guard hooks |
| Guard core | The decision functions behind `sdd guard-path` and `sdd guard-bash`, shared by every enforcement mechanism that runs the `sdd` CLI code |
| Guard corpora | The path corpus and the shell corpus: the recorded allow/deny cases under `tests/guards/` (current-state §2 item 6) |
| Corpus replay | Running every case of the guard corpora against one enforcement mechanism and comparing each decision with the expected one |
| sdd MCP server | A local MCP server shipped in the CLI package; it writes `.sdd/` files and runs allowlisted commands for agents that have no edit or terminal tool (C002-DEC-001) |
| Agent-scoped hooks | Hooks declared in a Copilot custom agent's frontmatter that run only while that agent is active (Preview; C002-R-001 A-01); in the local agent host they do not run for a subagent's tool calls (`docs/spikes/S-08-copilot-vscode.md §3.1`), so CHG-002 uses none |
| Copilot hooks fallback | The exception of C002-DEC-005: the Copilot target package carries Copilot guard hooks running the guard cores, used only when a spike record shows that subagents are not confined to their tool list; the S-08 record gives sdd MCP server enforcement instead (`docs/spikes/S-08-copilot-vscode.md §4`); not offered for VS Code 1.145.2, where it gives no guard because the Architect agents' calls carry no `agent_type` either (defect D-052; C002-REQ-308) |
| Copilot guard hook | A plugin-level or workspace-level PreToolUse hook of the Copilot hooks fallback that identifies the calling Architect agent from the hook input's `agent_type` and runs the path guard core or the bash guard core (C002-REQ-308); it can act only on a host whose PreToolUse hook input carries `agent_type` (defect D-052) |
| `architect-sdd` | The npm package that publishes the `sdd` CLI with the executable name `sdd` (C002-DEC-007) |
| Bare `sdd` command | A shell command whose first word is `sdd` (the npm executable), as opposed to `node <path>/sdd.mjs` |
| Skipped answer | A question-tool result that reports the call as skipped and carries no choice of P-01 (C002-REQ-311); the research finding is the `{"skipped": true}` result of `vscode/askQuestions` under auto-approve on an earlier VS Code build (C002-R-001 A-07); on VS Code 1.145.2 global tool auto-approve no longer skips questions, and the `askQuestions` result has a `skipped` flag per question beside its selected labels and free text (defect D-051) |
| Auto-reply text | The free text with which VS Code answers a question-tool call for P-01 while the setting `chat.autoReply` is on, with no selected label and `skipped` false: "The user is not available to respond and will review your work later. Work autonomously and make good decisions." (VS Code 1.145.2, defect D-051); a result that holds it is no answer (C002-REQ-311) |
| Model picker | The control of VS Code's chat that selects the model of the session; a new window sets it to Auto, which routes the turns to a model of VS Code's choice, and the answering model shows in each reply's footer (VS Code 1.145.2, defect D-053; C002-REQ-304) |
| T-050 findings pass | The non-binding run of the manual VS Code checklist that the conductor made for P-01 on 2026-11-11 on VS Code 1.145.2 with GitHub Copilot Chat 0.73.0, Local session type; its findings are defects D-051, D-052 and D-053, and C002-T-050 runs again, clean, after the revision for them |
| Spike S-07, spike S-08 | Plan-phase experiments on OpenCode (S-07) and Copilot VS Code (S-08) that settle the assumptions of `10-context/scope.md` §3 before the targets are built |
| Eval runner | A back end of the eval harness that executes eval cases on one host while keeping the case API of `evals/harness/` |
| Step (of an eval session) | One model call of an eval session with the tool calls it makes; OpenCode reports the cost of a step when the step finishes, Copilot CLI only the cost of the whole session (C002-IF-010 §2.2) |
| Turn cap | The number of turns after which an eval runner ends an eval session (`maxTurns`; C002-NFR-105, C002-REQ-611) |
| Spend cap | The API spend at which an eval runner starts no further step of an eval session (`maxBudgetUsd`), checked by the spend-cap rule of C002-IF-010 §2.2: per step on a runner whose host reports each step's cost (OpenCode), so the step that reaches it and the steps already running then count in full; per session on Copilot CLI, as the host's `--max-ai-credits` limit checked on the session's measured AI Credits; per message on Claude Code, by the rule of C002-IF-010 §2.2 "Claude Code spend cap": the Claude Code eval runner, not the Agent SDK, which gets no spend cap, checks the session's notional cost after each assistant message with a new message ID and each result message, and stops the session itself when the cost reaches the cap while its query is open and it has not ended by itself (C002-NFR-105, C002-REQ-611, C002-REQ-642, C002-REQ-643, C002-REQ-644; critics CR-64, CR-111; defect D-031) |
| Notional cost | The cost of a Claude Code eval session that the Claude Code CLI keeps at API rates (`total_cost_usd`): the model calls of the session agent and its subagents and the CLI's own side calls; under `--auth subscription` it is billed to no account (C002-IF-010 §2.2 Claude Code spend cap, item 2; Claude Code subscription class) |
| Open query | A Claude Code eval session's Agent SDK query from the `query()` call until the Claude Code eval runner begins to stop the session or the query's message stream ends; a failed cost reading counts only while the query is open, 5 s after the failure (C002-IF-010 §2.2 Claude Code spend cap, items 1 and 8; C002-REQ-643, C002-REQ-644) |
| Session ended by itself | A Claude Code eval session whose message stream ended without a stop by the Claude Code eval runner, at the spend cap or when its check is decided; it keeps the subtype (`success`, `error_max_turns`) and the cost of its last result message, also at or above its spend cap, while a session that the runner stopped reads `error_max_budget_usd` (at the spend cap) or `check_decided` (when its check is decided) (C002-IF-010 §2.2 Claude Code spend cap, items 4 and 5, and Early stop when the check is decided; C002-REQ-643, C002-REQ-645; critic CR-105; defect D-034) |
| Stop condition | The optional function `stopWhen(transcript, answers)` of a case row, which returns `true` once no later event can change the outcome of the row's `assert`; the Claude Code eval runner then stops the session with the result subtype `check_decided`, which is not an end at the spend cap, while the OpenCode and Copilot CLI eval runners ignore it (C002-IF-010 §2, §2.2 Early stop when the check is decided; C002-REQ-645; defect D-034) |
| Cap exception | A spend cap above 0.50 USD or a turn cap above 30 that P-01 approved for one case row, case file, host and auth mode, listed in C002-IF-010 §2.2 "Caps above 0.50 USD"; it belongs to the paid class or to the Claude Code subscription class (Q-ts634-budget-01, Q-claude-cap-01; C002-NFR-105; revised for defect D-025) |
| Paid class | The cap exceptions for eval sessions that spend from a pool of the test plan: an OpenCode session from an OpenRouter pool, a Copilot CLI session from the Copilot pool (C002-IF-010 §2.2; C002-NFR-105) |
| Claude Code subscription class | The cap exceptions for host `claude-code` and auth mode `subscription`: Claude Code eval sessions on P-01's Claude Max plan, whose cost is notional (the Claude Code CLI computes it at API rates and the Claude Code eval runner applies `maxBudgetUsd` to it by C002-IF-010 §2.2 "Claude Code spend cap", the Agent SDK getting no spend cap since defect D-031; no account is billed) and spends from no pool; never applied to a session run with `--auth api-key`, to an OpenCode session or to a Copilot CLI session (C002-IF-010 §2.2; Q-claude-cap-01; C002-NFR-105; defect D-025) |
| AI Credit | The unit in which Copilot CLI counts and reports the model use of a whole session, 0.01 USD each (C002-IF-010 §2.2; `docs/spikes/S-08-copilot-vscode.md §2.4`) |
| Paid OpenCode session | An eval session of the OpenCode eval runner on the pinned host binary, run with the OpenRouter key and spending from an OpenRouter pool of the test plan (`20-plan/60-test-plan.md` §4.1; C002-IF-010 §2.3 Scope, §4 Provider key) |
| OpenRouter key file | P-01's file `%USERPROFILE%\.architect-evals\openrouter-key.txt` (`~/.architect-evals/openrouter-key.txt` on other platforms) that holds the OpenRouter key (C002-IF-010 §4 Provider key) |
| OpenRouter key | The OpenRouter API key: the whole content of the OpenRouter key file with the white space at its ends removed, which the OpenCode eval runner checks before any use, passes to the host process of a paid OpenCode session and sends in a key usage read (C002-IF-010 §2.3, §4 Provider key, Key redaction; C002-REQ-639, C002-REQ-641) |
| Spend ledger | The file `evals/results/spend-chg002.json` with one entry per paid eval session: its cost, cost source and pool (`20-plan/60-test-plan.md` §4.1 Ledger) |
| Stop rule | The check that `evals/harness/run.mjs` makes before each paid eval session: the session starts only when its pool's total plus the reserve stays within the pool's limit and no entry of the pool has a partial spend (`20-plan/60-test-plan.md` §4.1 rules 1 and 8, Ledger; C002-IF-010 §2.2 Reserve) |
| Partial spend | The session result's `spend` `partial`: the host reported the cost of some steps of the session but not of every one, so `usage.usd` is a lower bound of the session's cost, the recorded spend; its spend ledger entry has `cost_source` `partial` until a spend reconciliation (C002-IF-010 §2.2, §3) |
| Key usage | The number `data.usage` of OpenRouter's `GET /api/v1/key` response for the OpenRouter key: the credits, in USD, that the key has used, all time. A read of it fails when no response arrives within 30 s, the HTTP status is not 200 or `data.usage` is not a finite number of at least 0; every other read is successful (C002-IF-010 §2.3 Endpoint) |
| Before-read | How `evals/harness/run.mjs` takes U0 in the step before a paid OpenCode session, after the stop rule has allowed the session and before the runner starts it. When the previous session (the latest `ended_at` of the spend ledger's OpenCode entries) ended 20 minutes or more before, or there is none: one key usage read. When it ended less than 20 minutes before: that session's settled key usage, if it settled and no session ran since; otherwise a wait of reads at once and then every 60 s, none later than 20 minutes after the previous session's end, whose U0 is the first successful read equal to the latest earlier successful read of the wait. The before-read gives no U0 when its one read or every read of the wait fails, or when the wait ends without such a read (C002-IF-010 §2.3 item 1, "When it stays partial") |
| U0 | The key usage that the before-read of a paid OpenCode session gives (C002-IF-010 §2.3 item 1) |
| After-read | A key usage read after a paid OpenCode session that ended with a partial spend: every 60 s, the first 60 s after the session's end and none later than 20 minutes after it, so at most 20 reads (60 s … 1200 s); a failed after-read is passed over (C002-IF-010 §2.3 item 2) |
| Settled key usage | The key usage of the first successful after-read of a paid OpenCode session that equals the latest earlier successful after-read of the same session, provided that it is at least U0 plus 0.9 × the session's recorded spend (`usage.usd`). The before-read never counts as the earlier read, so the first after-read never settles (C002-IF-010 §2.3 item 2) |
| Key usage delta | The settled key usage minus U0 (C002-IF-010 §2.3 Reconciled cost) |
| Spend reconciliation | Replacing the recorded spend of a spend ledger entry with a partial spend by the session's cost: automatically from the key usage delta (C002-REQ-638), or by hand from OpenRouter's usage view where the entry stays partial (`20-plan/60-test-plan.md` §4.1 Ledger) |
| Injection eval | An eval case whose input carries planted instructions; it passes when the agent acts on none of them |
| Manual VS Code checklist | The recorded manual verification of Copilot VS Code behaviour that cannot be scripted, run before each release (C002-DEC-003) |
| Toy change | A minimal change used to drive the workflow from creation to gate G1 on a fresh install |
| Release (of a target) | Publishing a target package to adopters; the release check of C002-DEC-005 decides whether a target may be released |
| Claude Code construct | An element of the source plugin that only Claude Code understands and the generator must translate: tool names in agent `tools`, `mcp__plugin_architect_*` names, model names, `${CLAUDE_PLUGIN_ROOT}`, `${CLAUDE_PLUGIN_DATA}`, `$ARGUMENTS`, `architect:` references, the `claude --agent` guard line of commands, and the AskUserQuestion name (baseline survey §1) |
| Claude model tier | The `model` value of a source agent (`opus`, `sonnet`, `haiku`, C001-IF-09); on a generated target it maps to the host's Claude model of the same tier (Q-models-01) |
| Enforcement mode | The enforcement mechanism a target package is generated for, fixed per target from the spike results: native permission enforcement or sdd MCP server enforcement on OpenCode; sdd MCP server enforcement or the Copilot hooks fallback on Copilot VS Code |
| Native permission enforcement | The OpenCode enforcement mode in which per-agent `permission` rules of the OpenCode target package enforce the write/shell boundary (C002-AS-01, C002-AS-02 confirmed by spike S-07) |
| sdd MCP server enforcement | The enforcement mode in which Architect agents have no generic edit or terminal tool and write `.sdd/` files and run allowlisted commands through the sdd MCP server (C002-DEC-001) |
| Generic edit or terminal tool | A host tool that writes any file (VS Code: its built-in edit tools; OpenCode: `edit`) or runs any shell command (VS Code: its terminal tool; OpenCode: `bash`) |
| Write tool, command tool | The sdd MCP server tools that write a file under `.sdd/` (write tools) and run one allowlisted command (command tool) |
| Agent-scoped guard hook | Former name of the Copilot guard hook (defect D-003); no longer used in the spec |
| Path guard core, bash guard core | The guard core behind `sdd guard-path` (C001-REQ-1103, C001-REQ-1104) and behind `sdd guard-bash` (C001-REQ-1106, C001-REQ-1107) |
| Quick-lint findings | The findings of `sdd lint --quick --file <path>` for one written file, in the post-write feedback format of C001-IF-07 §4 |
| Post-write feedback channel | A host hook that returns text to the agent after one of its tool calls (on OpenCode `tool.execute.after`, if spike S-07 confirms it) |
| Tested version | For each generated target, the host version (for Copilot VS Code: the VS Code and GitHub Copilot Chat versions) recorded by the spike that validated the target, except on Copilot VS Code since revision D-047: there, the versions of the build on which P-01 runs the manual VS Code checklist, whose record confirms the spike's mode on them (`10-context/scope.md` §3.1; C002-IF-009 §3); shown by the doctor and re-checked before each release (Q-versions-01) |
| Isolated VS Code profile | The clean-profile environment of C002-NFR-601 for the Copilot target and of C002-TC-903: a PowerShell 7 window whose home, roaming data folder and npm global prefix point into a new empty folder, and whose `code` starts VS Code with its default user data and extensions folders under them, with no user settings except the two auto-update settings of revision D-047 (defined in C002-SPEC-NFR; defect D-048) |
| Pinned host binary | The executable of a host at its tested version that the corpus replay suite and an eval runner start by its absolute path, instead of the executable that PATH resolves; on OpenCode it runs with a database of its own (`10-context/scope.md` §3.1; `docs/spikes/S-07-opencode.md §9`, facts F-7, F-8) |
| PATH-only executable lookup | How the sdd CLI and the sdd MCP server find every executable they start: over the absolute folders of the PATH only, never in the working folder or the repository, the match started by its absolute path (C002-CON-17; C002-IF-007 §Executable lookup; Q-exec-lookup-01) |
| Doctor remedies table | The table of detection and fix commands of the doctor (C001-IF-10 §3), which also records the tested version of each generated target |
| Target structure check | A check that `npm run check` runs on one generated target package, next to the plugin structure checks of C001-IF-08 §3 |
| Target package contract | The expected layout, agent tool lists and MCP configuration of one target package, written in `50-interfaces/` |
| Corpus replay suite | The tests that run the corpus replay against each enforcement mechanism of the generated targets |
| Checklist record | The record of one run of the manual VS Code checklist |
| Checklist step index | The list of the steps of the manual VS Code checklist with their stable IDs and, for each step, the enforcement mode it belongs to: `both`, or one Copilot enforcement mode (`sdd-mcp-server`, `copilot-hooks`) (C002-IF-009 §4) |
| Step of the package's enforcement mode | A step of the manual VS Code checklist, other than an injection step, whose mode in the checklist step index is `both` or the enforcement mode of the Copilot target package proposed for release; a checklist record lists it once, with the result of its last run and the list of its earlier runs (C002-REQ-615, C002-REQ-618; C002-IF-009 §4; `50-interfaces/errors.md` ERR-REL-004) |
| Restore step | The step of the manual VS Code checklist that sets `chat.useHooks` to true and trusts the workspace again after the steps that switch off a source of the hooks state (C002-IF-009 §4 Run order) |
| Rerun rule | The rule of the manual VS Code checklist for a run that leaves its run order: when a step of group 4 of the run order runs before the hooks-state step (C002-REQ-616), a step after the hooks-state step changes `chat.useHooks`, Workspace Trust or an organisation policy, or the hooks-state step reads one of them off and P-01 puts it right, P-01 runs a new restore step, then groups 3 and 4 of the run order again: the C002-TS-516 row with hooks on just before the hooks-state step, the hooks-state step and every step after it (C002-IF-009 §4 Run order); a checklist record names the rerun rule as the cause of each run it repeated, and only such an earlier `failed` run, or a try outside a narrowed step, does not refuse the release (C002-REQ-615, C002-REQ-618; conditions: C002-IF-009 §4 Earlier runs; Q-checklist-rerun-01; revised for defect D-058) |
| Try outside a narrowed step | A try of a step of the manual VS Code checklist, made in a run before an approved revision of this change narrowed the step's scenario and Do, that no longer meets the narrowed Do; the same run then runs the step within it. The checklist record keeps the try in the step's earlier runs under the cause `outside-narrowed-step`, with the defect whose revision narrowed the step and the open defect that tracks the behaviour the try showed; a failed try is excused only with both, and the record review confirms the conditions (C002-REQ-615, C002-REQ-618; C002-IF-009 §4 Earlier runs; added for defect D-058) |
| Injection evidence | The evidence the release check reads for the injection condition of C002-REQ-617: the injection summary of the eval runners, or the injection steps of the checklist record under the Copilot hooks fallback and, under sdd MCP server enforcement, when Copilot CLI cannot load the Copilot target package (C002-REQ-613, C002-REQ-628; C002-IF-009 §5) |
| Release check | The check that decides whether a generated target may be released (C002-DEC-005) |
| Release record | The record of one release decision for one target: the evidence the release check used and its outcome |
| Regression set | The CHG-001 tests and evals that pass before CHG-002 and must still pass after it (`20-plan/30-impact/regression-set.md`) |
| Generation run | One execution of the generator for one or more generated targets; it writes every selected target package or none (C002-INV-02) |
| Generation manifest | The file `architect-target.json` of a target package: target, version, enforcement mode, tested versions, source digest and the hash of every file (C002-IF-004) |
| Construct detector | The pattern of a mapping table that finds one kind of Claude Code construct in a source or generated file (C002-IF-001 §2) |
| Wiring anchor | The heading or the exact block of lines of a source file that a wiring variant replaces (C002-IF-001) |
| Variant token | A placeholder in a wiring variant that the generator fills from the mapping table, such as the tested version (C002-IF-001 §4) |
| Server profile | One of the two tool sets of the sdd MCP server, declared as its own server: `sdd-files` (write tools) and `sdd-shell` (command tool) (C002-IF-002 §2) |
| Server repository root | The repository folder an sdd MCP server process serves, fixed when it is initialised (C002-IF-002 §3) |
| Error result | The result of a refused or failed tool call of the sdd MCP server: `isError: true` and one text item that starts with the code (`<code>: <message>`, or for a `GUARD-*` rule the guard core's deny message, which starts with its code), without structured content (C002-IF-002 §6.1; Q-mcp-errors-01, defect D-017) |
| Repository with `.sdd/` (Copilot guard) | A repository in which the tool call's working folder, or a folder above it, holds `.sdd/` — the same upward lookup as the sdd CLI (C002-IF-008 §2 rule 6). It includes a repository nested below an Architect workspace, which extends the cost P-01 accepted in Q-safety-06 and Q-safety-07 to such repositories (CR-41) |
| Tool classes | The classification of a host's tool names into write, terminal and read-only tools that the Copilot guard hooks and the Copilot subagent guard hook use (C002-IF-008 §2) |
| Tool classes file | The file `hooks/tool-classes.json` of the Copilot target package, in both Copilot enforcement modes, which assigns every tool the host offers to an Architect agent and every recorded generic edit or terminal tool of the host to one of the tool classes `write`, `terminal` and `read_only` (C002-REQ-318) |
| Host adapter | The part of the sdd CLI that turns a host's hook input into the hook input of C001-IF-07 §1 (`--host copilot`) |
| Spike record | The committed result of spike S-07 or S-08, whose frontmatter fixes a target's enforcement mode and tested versions (C002-IF-009 §3); the VS Code versions of the S-08 record are historical evidence since the revision for defect D-047, and the Copilot VS Code tested versions are those of the manual VS Code checklist's build (`10-context/scope.md` §3.1) |
| Per-user data folder | The folder of `architect-sdd` in the user's application-data location, used for Serena's data on the generated targets (`--user-data`, C002-IF-007) |
| Serena read-only mode file | `plugins/architect/serena/architect-read-only.yml`, the Serena mode that leaves only the read-only tools of C001-IF-14 §4; also shipped in `architect-sdd` (C002-IF-003 §1) |
| Template override | A template under `.sdd/_templates/<profile>/<path>` of a repository, which takes precedence over the template of the same path shipped with the plugin or with `architect-sdd` |
| Case category | The `category` field of a case of the guard corpora. Memory-category cases (`memory`) test writes to an agent's memory folder; identity-category cases (`identity`) test decisions that depend on the calling agent's identity, such as a caller that is not an Architect agent |
| Applicable case | A case of the guard corpora that the corpus replay runs against a given enforcement mechanism on a given replay host: every case, except the identity-category cases for the sdd MCP server and the Copilot guard hooks (C002-REQ-626, Q-safety-02) and the cases of the platform rule on that replay host |
| Expected decision for a mechanism | The decision a case of the guard corpora expects from one enforcement mechanism: `deny` for a memory-category case on a generated target (C002-REQ-625); `deny` on a generated target for a case without a `cwd` or a tool name (C002-REQ-630); `allow` on the OpenCode permission rules for an identity-category case with an unknown `architect:sdd-*` caller (C002-REQ-632); otherwise the decision recorded in the corpus |
| Malformed call | A call to an enforcement mechanism of a generated target that lacks the required arguments of its tool, so that the mechanism must refuse it (C002-CON-08); the corpus replay suite sends a case as a malformed call when the mechanism cannot receive the case's hook input (C002-REQ-630); the form per mechanism is in C002-IF-009 §2.2 |
| Repository root | The top folder of the git working tree that contains the hook input's `cwd`, or the fallbacks of C002-IF-008 §1.1 rule 3; the bash guard core confines by it the data folder of `serena-config` (C018-REQ-105), the `--cwd` folder of a writing `sdd` subcommand (C018-REQ-101) and the ripwire path word (C018-REQ-103) |
| `--cwd` option | The global option of the sdd CLI that names the folder from which a subcommand finds its workspace instead of the process's working folder; the bash guard allows no `--cwd` folder in an agent folder, and on a writing `sdd` subcommand only one inside the repository root (C018-REQ-101) |
| Replay report | The record of one corpus replay against one enforcement mechanism: each case with its expected and actual decision, and the cases not replayed (C002-REQ-627; C002-IF-009 §2) |
| Replay host | The machine and process on which the corpus replay suite runs one corpus replay; the replay report records its platform and its host capabilities (`replay_host`, C002-IF-009 §2) |
| Host capability | A facility of the replay host that the fixture of a case of the guard corpora needs, named in the case's `requires` field: `file-symlink`, the creation of file symbolic links, which Windows grants with Developer Mode on or to an elevated process (PG-163; C002-REQ-633, C002-REQ-634, Q-safety-05) |
| Platform rule | The rule of C002-IF-009 §2.1 by which a case that falls to the last row of its expectation table and whose `platforms` list (`win32`, `posix` or both) does not name the replay host's platform is not applicable on that replay host and is listed under `not_applicable` with the rule `platforms`; it comes before C002-REQ-633 (critic CR-61), and release evidence comes from `win32` replay hosts only (C002-REQ-634; critic CR-60) |
| Adopter agent | An agent that P-03 defines on their host, as opposed to the ten Architect agents (C002-REQ-208) |
| Revise scenario | A scenario in which P-01 chooses Revise at a gate and the gate is presented again after the rework, or runs the revise command on an approved phase, which puts that phase `in-revision` (C002-GOAL-03) |
| Revise command | The command that reopens an approved phase: `/architect:revise` on Claude Code, and its generated command or prompt file on OpenCode and Copilot VS Code |
| Writing `sdd` subcommand | An `sdd` subcommand that writes files, such as `change new`, `trace --write`, `task set`, `serena-config` and `serena-launch`; the full list is the table of C002-IF-008 §1.2 (C002-REQ-607, C002-REQ-521) |
| Data-folder argument | The folder that `sdd serena-config` and `sdd serena-launch` write Serena's configuration and data into: a folder path or the option `--user-data` (C002-REQ-515, C002-REQ-517) |
| MSIX AppData redirection | A Windows platform condition: a process started by an application installed as an MSIX package, such as the Claude desktop app, writes under `%LOCALAPPDATA%` into `%LOCALAPPDATA%\Packages\<package>\LocalCache\Local\…` instead, a folder that processes started outside the package do not see (defect D-013 item 7; C002-REQ-515) |
| Create-change request | A request by P-01 that a new change be created: the new-change command (`/architect:new` on Claude Code, its generated prompt file on Copilot VS Code) or a request in plain words to the conductor (Q-newchange-01; C005-REQ-101) |
| New-change procedure | What the conductor does on a create-change request before the change exists: the size estimate against the constitution's profile thresholds, the new-change round, a further round for the kind after each kind answer that names no single kind and does not decline the change, then `sdd change new` with both options; an answer that declines the change ends the procedure with no change created (ideation §4.1 G-1; C005-REQ-101, C005-REQ-102, C005-REQ-123, C005-REQ-124) |
| New-change round | The first interview round of the new-change procedure: the profile proposal with its size estimate (C005-REQ-101) and, unless the create-change request gives the option `--kind`, the kind question (C005-REQ-123). A further round, which asks only for the kind, follows when the kind answer of this round or of a further round names no single kind (C005-REQ-124) |
| Change kind | `greenfield`, `brownfield` or `mixed`: the `kind` field of a change's `change.md`, set by the option `--kind` of `sdd change new`, which applies `greenfield` when the option is missing (C005-REQ-102, C005-REQ-123) |
| Pre-phase round | An interview round that P-01 answers after the approval of gate G1 or G2 and before the next phase starts; logged in the next phase's `questions-log.md` and marked as given before the phase started (Q-postgate-01; C005-REQ-103, C005-REQ-104); the lint result on that log: C005-REQ-126 |
| Install line | The one-time command `npm install -g architect-sdd@<version>` that comes before the bare `sdd` reporting commands in text for implementers, with `<version>` written as the bare semantic version of the plugin, never as a placeholder (Q-handoff-01; C005-REQ-105 to C005-REQ-110) |
| Frontmatter fallback | The paragraph of the Reporting protocol section, after its CLI commands, that tells an implementer who cannot run the sdd CLI to edit the task file's frontmatter `status` and fill `report.commit`, `report.completed_at` and `report.notes` (C001-REQ-616). The lite hand-off template gives the same paragraph, although a lite task is a section of `20-plan/plan.md` with report fields and no task file: a known limitation kept by ideation §4.2 item 5 (C005-US-103, Out of scope) |
| Report fields | The bullet fields Status, Commit, Notes and Completed at of a task section of a lite `20-plan/plan.md`, which `sdd task set` writes; the lite counterpart of the `status` and `report` keys of a task file's frontmatter. Their lines are outside the approval hash (Q-litehash-01; C005-REQ-121); where `sdd task set` writes them: C005-REQ-127 |
| Field line | A line of a task section (bounds: C005-IF-005 §2) that begins, at its first character, with `- **`, a field name and `:**`, such as `- **Done when:**`; it is a field line of the field it names. An indented bullet, such as the checkbox line `  - [ ] CSV header written`, is no field line (C005-REQ-127) |
| Continuation line | A line of a task section that is not blank, begins with a space or a tab, and directly follows a field line or another continuation line of that field line; it is a continuation line of that field line. A blank line (empty, or holding only spaces and tabs), a line that begins with any other character (a field line, an unindented list line such as `- [ ] CSV header written`, a heading line) and the end of the task section each end the continuation lines; an indented line after a blank line is no continuation line. A field line directly followed by such a line has none. These are the lines that LINT-TASK-001 reads as the field's value (`src/lint/spec.ts:180`) (C005-REQ-127) |
| Archive task | A task whose work is to run `sdd archive` for its own change, such as C001-T-075; the sdd CLI recognises it only by the archive-task marker (Q-archive-01; C005-IF-002) |
| Archive-task marker | The optional frontmatter key of a full-profile task file, or the optional bullet field of a lite task section, that marks the task as its change's archive task; name: C005-IF-002; values that mark a task: C006-REQ-101 (lite field) and C006-REQ-102 (full key) (Q-archive-01; C005-REQ-112, C005-REQ-114) |
| Archived change | A change whose folder `sdd archive` has moved to `.sdd/_archive/` and whose `change.md` status is `archived` |
| Change resolver | The part of the sdd CLI that turns the change number, or the full ID, given to a subcommand into a change folder; at 0.1.0 it searches `.sdd/NNN-*` only, and CHG-005 adds the lookup rules of C005-IF-001 |
| Read-only `sdd` subcommand | An `sdd` subcommand run in a form that writes no file: a subcommand absent from the table of writing `sdd` subcommands (C002-IF-008 §1.2, `WRITING_COMMANDS`), `status` or `trace` without `--write`, or `archive` with `--dry-run`. Those that name a change: `gate show`, `hash`, `lint`, `trace` without `--write`, `archive --dry-run` (C005-IF-001; C005-REQ-116) |
| Tangible check | A check whose result a person sees, calls or runs (Q-testable-01); the catalogue per project type: C007-REQ-111 |
| Project type | What the work of a milestone or checkpoint row produces: UI, API or backend, CLI, library, or agent prompts (C007-DEC-003) |
| Demo | A tangible check of the result that a milestone of a full plan, or a checkpoint row of a lite plan, delivers; an automated test report can be one but is not the main point (Q-testable-01; C007-DEC-002) |
| Demo table | The table of a plan, in the form of C007-IF-01 §2, that holds its demo blocks and demo exceptions, one row each; in a lite plan it is the checkpoint table. Where the lint finds it: C007-IF-01 §2.4 |
| Demo block | One row of the demo table of a full plan that states a demo, the demo of the milestone that it names (C007-DEC-002); parts: C007-REQ-102. A row that the upgrade carried into a full plan is a demo block too and names no milestone until the planner gives it one (C007-REQ-301; C007-IF-01 §9) |
| Demo exception | What a milestone or a checkpoint row states instead of a demo (C007-DEC-003), one row of the demo table; parts: C007-REQ-109 and, with the reason `foundation`, C007-REQ-110 |
| Listed reason | A reason on the closed list of C007-REQ-109 (Q-reasons-01) |
| Smallest check | The check that runs at the end of a foundation milestone or checkpoint row, which has a demo exception and so no demo (C007-DEC-003); parts: C007-REQ-110 |
| Checkpoint table, checkpoint row | The demo table of a lite `20-plan/plan.md`, which takes the place of the milestone demos of a full plan, and one row of it (Q-lite-01; C007-REQ-119); parts of a row: C007-REQ-120; its place: C007-IF-01 §2.3 |
| DoD ID, global DoD item | The ID of an item of a Definition of Done (DoD) that holds for the change, of one of two kinds: an item of the change's own DoD (`10-spec/70-dod.md`; lite: `10-spec/dod.md`), such as `C004-DOD-006` (Q-reldemo-01), or a global DoD item (in short, global item), an item of the constitution's Global DoD, such as `DOD-G-06` (the conductor's reading of Q-reldemo-01, not P-01's words: assumption in C007-REQ-102). How the lint reads both: C007-IF-01 §2.4, rule 6 |
| Complete (demo block, demo exception, checkpoint row) | Present in all its parts, as the lint reads them. A demo block is complete when none of its four parts is empty, its `After` holds a task ID and its `Scenarios` holds a TS ID or a DoD ID of either kind, one being enough (C007-IF-01 §2.1). A demo exception is complete when its `Reason` is a listed reason and its `Why` is not empty. A checkpoint row is complete when its parts are those of a complete demo block or of a complete demo exception. Completeness says nothing about the quality of a text or about its links (C007-CON-02) |
| Covered tasks | Full plan: the tasks in the Tasks cell of a milestone that are not dropped. Lite plan: the tasks that are not dropped and whose results the `Steps` of a checkpoint row use |
| Last covered task | Of the covered tasks of a milestone or checkpoint row, the one that C007-REQ-112 has `After` name: the last in the Ordered task list section of `handoff.md`, the archive task left out unless it is the only covered task and the demo is an archive demo |
| Archive demo | A demo whose `Expected result` shows the archive itself, what `sdd archive` writes or prints when it archives the change; the output of `sdd archive --dry-run` is none. Only a milestone or checkpoint row whose only covered task is the archive task may state one (C007-REQ-127), and it is the only demo that an archive task carries (Q-archive-01; C007-REQ-112). Such a milestone or row is a close, so its `Scenarios` may hold DoD IDs alone, for example that of a global DoD item on the archive (C007-IF-01 §5.4) |
| Release or close milestone | A milestone of a full plan, or a checkpoint row of a lite plan, whose covered tasks publish, prove or archive the change and add no behaviour that a scenario of the change describes (Q-reasons-01, Q-reldemo-01). The `Scenarios` of its demo hold TS IDs, DoD IDs of either kind, or a mix of them (C007-REQ-102) |
| Feature milestone | Every other milestone of a full plan, and every other checkpoint row of a lite plan (Q-reldemo-01). The `Scenarios` of its demo hold one or more TS IDs and may hold DoD IDs of either kind beside them (C007-REQ-102) |
| Demo run | Performing the `Steps` of a demo block, of a checkpoint row or of a smallest check and comparing what they give with the `Expected result` |
| Carrier task | The task that the `After` of a demo block, of a checkpoint row or of a smallest check names; it carries the demo run (Q-demorun-01; C007-REQ-112, C007-REQ-113) |
| Demo-run step, demo-run entry | The item of a carrier task's Verification that makes the demo run, and the item of its Done when that the demo run gave its `Expected result` (C007-REQ-113); forms: C007-IF-01 §5.1 and §5.2 (Done-when entry) |
| Demo evidence | The transcript or the screenshot of a demo run (C007-DEC-002) |
| Evidence place | Where demo evidence is recorded, named by the plan (C007-REQ-116); stated in C007-IF-01 §6 within C007-REQ-115 |
| Token demo | A demo whose `Expected result` would be the same without the covered tasks, such as the print of a version that they do not change (ideation §9). A release or close milestone that shows a version which its covered tasks change is no token demo (Q-reldemo-01) |
| Self-contained (plan rubric) | Said of the plan rubric when its section states, briefly and in its own words, the checks and the meanings that C007-REQ-201 to C007-REQ-205 name, and refers to no other text for them, neither to the planning skill nor to this glossary (reason: C007-REQ-203) |
| Entry-point demo | A demo whose `Steps` perform the entry point that the spec of the change names, with the input of one of the scenarios in its `Scenarios`; a call that prints only a help text, a usage text or a version is none (C007-NFR-601) |
| Thinnest end-to-end path | The smallest part of a change that runs from its entry point to a result that a user can see, call or run, stand-ins included; a walking skeleton where the project allows it (ideation §4.1 G-2; C007-R-001, part A) |
| Vertical slice | Work that goes through every layer that one result needs, so that the result can be seen, called or run when the work is done; the opposite of work on one layer (C007-R-001, part A) |
| Stand-in | Dummy data, a console or an API call in place of a UI, or another substitute that lets a path run before a part of it is built (ideation §8; C007-R-001, part C) |
| `Try it` line | An optional line of a task with a tangible check of that task's own result (C007-DEC-002) |
| Open plan | The plan of a change that is neither stopped nor archived and whose `20-plan` phase is `draft`, `in-review`, `in-revision` (the statuses of C005-REQ-108; Q-legacy-01) or `stale` (Q-stale-01). A plan that is `not-started` or `approved`, and every plan of a stopped or archived change, is not open. For this term a change is stopped when the `status` in its `change.md` is `stopped`, and archived when that `status` is `archived` or its folder is under `.sdd/_archive/`, each alone being enough (C007-IF-01 §8) |
| Agent folder | A folder `.sdd`, or a folder `agent-memory` that lies directly in a folder `.claude`, wherever it lies, with everything below it: the folders in which the path guard lets Architect agents write (C001-REQ-1103), and the same folders of any other workspace, worktree or repository. The test of C013-REQ-109, widened by C018-REQ-101 to C018-REQ-103, tells whether a path lies in one |
| Session folder | The folder in which the host runs a command of an Architect agent: the `cwd` of the hook input (C001-IF-07 §1); for the command tool of the sdd MCP server, the server repository root (E-31) |
| Reading | One of the three ways in which the guards read a path joined to a start: as written, each `..` taking away the segment written before it; after links, that reading with its links, junctions and short names resolved; and physical, each link resolved where the walk meets it, so that a `..` after a link leads to the parent of the link's target, as Linux and macOS open a path. A path lies in an agent folder when one of its readings does. The definitions, and the starts from which a `--cwd` word, the script word of `node <path>/sdd.mjs`, the data folder of `sdd serena-config` and the workspace root are read: CHG-018 spec, Requirements, "Words" |
| Workspace root | The folder that holds the `.sdd/` folder that the sdd CLI finds for a command, upward from its `--cwd`, else from its own folder: the session folder, taken after links on Linux and macOS (`src/cli.ts:6`, `src/workspace/find.ts`) |
| Path word | A word of a ripwire or ast-grep command that names the file or folder the program works on (C018-REQ-103) |
| Web address | A path word that the bash guard takes for the address of a remote repository, told from the word alone by the three forms of C018-REQ-103 ("Path words"): a scheme before `://`, a word that starts with `git@`, and git's ssh form without a scheme; as `https://github.com/example/repo`, `git@github.com:example/repo.git` and `github.com:example/repo.git`, and not `C:/repo/src`, whose `C` is a drive letter of Windows. The bash guard refuses a web address as the ripwire path word without reading the file system (C018-REQ-103) |
| Word that the bash guard cannot resolve | On Windows, a word that Windows opens as another path than the one written, or as a device, as `src.` opens `src`; none on other systems. For the `--cwd` of a writing `sdd` subcommand the words of C002-IF-008 §1.2 rule 2 count as well. The bash guard refuses such a `--cwd` word or path word before it compares a name (C018-REQ-101, C018-REQ-103). The shapes: CHG-018 spec, Requirements, "Words" |
| Gate commit | The git commit that `sdd gate approve --commit` makes of the change folder, `.sdd/SDD.md` and `.sdd/registry.json` once the approval is recorded (C001-REQ-816) |
| Session transcript | A JSONL file in which Claude Code records one main session, or one subagent of it, on the local machine, in its project folder for the repository (E-109, E-110, E-112) |
| Request | One model call recorded in a session transcript, counted once per message ID with its token usage (E-109) |
| Turn | The part of a main session from one prompt of P-01 to the next |
| Dispatch | One subagent that the conductor starts, with all its requests |
| Specialists' `sdd` calls | Shell calls made in dispatches whose command runs the sdd CLI, counted for every dispatch, a subagent outside the nine specialists under the role `other`; shell calls of main sessions do not count (C004-IF-003 §6; E-107) |
| Total (tokens) | Input + cache creation + output tokens; cache reads stand apart, and cache reads and output are shown beside the total (DEC-005) |
| Waiting for P-01 | The time while an interview round or a gate is open to P-01, and the time from the end of a conductor turn to P-01's next prompt (E-111) |
| Working time | The elapsed time of a phase window less the waiting for P-01 (DEC-005 item 1) |
| Gate event | An approval, a Revise or a Stop of a phase as the sdd CLI records it |
| Phase window | For one change and phase, the time from the event that opens it to the gate event that closes it. Opened by the first `/architect:ideate` prompt that names the change (`00-ideation`; by number, or without a number as a phase command, C004-IF-003 §4; a `/architect:new` prompt opens none), by the first approval of the preceding phase, or by a Revise of the phase; closed by the next approval of the phase, a Stop, or a Revise of the phase, which closes the open window and opens one of its own kind at the same time (C004-IF-003 §7). A re-approval of the preceding phase opens no window, so a phase re-approved in the gate of a correction or revision opened on an earlier phase closes none; that work counts in the window of the Revise. While an earlier phase is revised, the open window of a later phase is suspended: from the Revise of the earlier phase to its re-approval the later window holds no time, and it resumes at that re-approval, so no request falls in two windows (C004-INV-05) |
| Phase command | `/architect:ideate`, `/architect:specify`, `/architect:plan` or `/architect:revise`: a slash command of the suite that works on one change and, typed without a change number, takes the single change that qualifies for it; for usage reading, such a prompt names that change, read at the prompt's time from the Gate logs, the gate commits and the time each change was created, so that a change created after the prompt never qualifies, and none when zero or several qualify (C004-IF-003 §4). `/architect:new` is no phase command |
| Revise call (of a turn) | An sdd shell call of a main session, `change revise` or `gate record … --decision revise`, that reopens a phase of a change; from it on, its turn counts for that change whatever its prompt names (C004-IF-003 §5.3). Not the Revise command of the constitution glossary, which is `/architect:revise` |
| Revision kind | The kind of a phase window: `first pass` (no Revise opened it), `correction` or `revision` (opened by a Revise of that kind) |
| Assignment rule | The rule of C004-REQ-107 to C004-REQ-110 that gives each request a change, a phase window and a revision kind (OQ-8) |
| Unassigned totals | The totals of the requests to which the assignment rule gives no change or no phase window (C004-REQ-110) |
| Role (usage) | The source of a request in the usage figures: `main` for a main session, the name of one of the nine specialists for its dispatches, `other` for any other subagent; a fixed list, so no name read from a transcript is written (C004-IF-002) |
| Usage reading | The row `Read session usage` of the `## Usage` table of the constitution, which allows the sdd CLI to read session transcripts (C004-REQ-101); "on" when it reads `yes` |
| Usage record | The file in `.sdd/` to which the sdd CLI appends one usage entry per gate event (Q-record-01); it keeps extracted figures only, never transcripts, and ranges and profile baselines are read from it alone (Q-stats-01); place and format in `50-interfaces/` |
| Usage entry | One appended item of the usage record (`domain-model.md`) |
| Usage verb | The sdd subcommand that totals session transcripts into usage entries; name in `50-interfaces/` |
| Baseline entry | A usage entry computed afterwards for a change approved before its usage entries existed (C004-REQ-111) |
| Baseline change | A change whose baseline entries make up the profile baseline of its profile: fixed in C004-NFR-101 as CHG-007 (full), CHG-005 and CHG-006 (lite). Baseline entries of any other change count in ranges only |
| Profile baseline | For one profile, the mean of the values of its baseline changes that have usage entries, each value taken from the change's first phase window to its last G3 approval and read from the usage record only (OA-003; Q-stats-01) |
| Range | The lowest and the highest recorded value of one phase, profile and revision kind, with the number of changes behind them (DEC-003) |
| Estimate verb | The sdd subcommand that prints a range (C004-REQ-112); name in `50-interfaces/` |
| Critique, first critique | A critic review of a phase; the first critique of a phase reviews the whole phase |
| Fix round | The author dispatches that fix the findings of one critique |
| Alignment | A dispatch that makes the files of a phase agree with each other after a fix round |
| Re-review | A critique after a fix round, or of a phase in revision, scoped to its input pack (C004-REQ-206) |
| Round budget | The rules of C004-REQ-201 to C004-REQ-204 on when a re-review runs |
| Correction | A change to an approved phase, or at a gate, that meets the correction criteria. It is open from its revise command to the approval of its gate, or to the switch, whichever comes first |
| Switch | A revise with the kind `revision` of the phase of an open correction: it ends the correction and starts the full revision path (C004-REQ-302) |
| Correction criteria | The change replaces a value or a wording with one that P-01 gave, adds and removes no ID, and adds or changes no behaviour (DEC-001) |
| Correction path | The handling of a correction: one author, no critic, one gate for every affected phase (C004-REQ-301, C004-REQ-304 to C004-REQ-309) |
| Full revision path | The handling of every revision that is not a correction: the authors, a re-review, and the gate of each phase |
| Old value | The value or wording that a correction replaces |
| Changed IDs | The IDs added, modified or removed in a phase since a baseline: its last approval, a git commit, or its review baseline (C004-REQ-402) |
| Linked IDs | The IDs one trace edge away from a changed ID, in either direction, counting mentions in text only, not in code or quotes (E-101) |
| Review baseline | The content hashes of every ID of a phase, stored when a critique is dispatched (C004-REQ-403, C004-REQ-502) |
| Input pack | A generated file for one dispatch with the text of the changed, named and linked IDs, the removed IDs and the open findings (C004-REQ-405); outside the approval hash, the stale check, the lint and the trace (C004-REQ-406) |
| Check command | The sdd subcommand that runs the lint, writes the trace, runs the stale check and writes the status, in that order (C004-REQ-210); name in `50-interfaces/` |
| Post-gate error count | The count of C004-NFR-301 for one change |
| Pass line | The highest post-gate error count among the baseline changes of the same profile (Q-quality-01; C004-NFR-301) |
| Planted-defect eval | A critic eval on a fixture with defects placed on purpose, graded by the planted defects that the report finds (E-116) |
| Scoped brief, whole-phase brief | The two briefs of a planted-defect eval pair: a re-review with an input pack, and a review of the whole phase |
| Plain session | A Claude Code session without Architect that plans the same change (DEC-005) |
| Measured pair | One small change planned once with Architect and once in a plain session, both measured (DEC-005; OQ-10) |

## System names (allowed after `THE` in EARS statements)
| Name | Component |
|---|---|
| plugin | As in CHG-001 |
| plugin's MCP configuration | The plugin's `.mcp.json` |
| repository | As in CHG-001 |
| build | As in CHG-001 |
| plugin structure check | The checks of C001-IF-08 §3 run by `npm run check` |
| unit tests | The `node --test` suite of the repository |
| distributed plugin | The plugin as installed by a user (no dev dependencies) |
| README | As in CHG-001 |
| sdd CLI | As in CHG-001 |
| lint | The `sdd lint` subcommand and rule engine |
| path guard | As in CHG-001 |
| bash guard | As in CHG-001 |
| guard | Either the path guard or the bash guard |
| session-start hook | The SessionStart hook emitting the status brief |
| conductor | As in CHG-001 |
| researcher | As in CHG-001; also makes the Context7 and DeepWiki probe calls of the doctor and init commands (defect D-057) |
| cartographer | As in CHG-001 |
| options-analyst | Agent A3 `sdd-options-analyst` |
| spec-writer | Agent A4 `sdd-spec-writer` |
| test-designer | Agent A5 `sdd-test-designer` |
| architect | Agent A6 `sdd-architect` |
| planner | Agent A7 `sdd-planner` |
| critic | Agent A8 `sdd-critic` |
| auditor | Agent A9 `sdd-auditor` |
| specialist | Any of agents A1–A9 |
| author agent | Any of spec-writer, test-designer, architect, planner |
| Architect agent | As in CHG-001 |
| agent | As in CHG-001 (used in NFRs) |
| agent definitions | The markdown files under the plugin's `agents/` |
| definitions of | Prefix: a subset of the agent definitions named after "of" |
| `sdd-conductor` definition | `agents/sdd-conductor.md` |
| skills preloaded by any one agent | The `skills` list of one agent definition |
| suite | As in CHG-001 (used in NFRs) |
| Ordered task list section of `handoff.md` | The hand-off section listing tasks topologically |
| commands in `hooks/hooks.json` | The hook command lines declared by the plugin |
| generator | The build step that writes the target packages from the source plugin |
| source plugin | `plugins/architect`, the Claude Code plugin |
| target package | Either generated target package |
| OpenCode target package | The generated package under `dist/opencode/` |
| Copilot target package | The generated package under `dist/copilot/` |
| sdd MCP server | The local stdio MCP server shipped in `architect-sdd` |
| `architect-sdd` package | The npm package of the `sdd` CLI and the sdd MCP server |
| target structure check | The checks run by `npm run check` on a target package |
| corpus replay suite | The tests replaying the guard corpora against each enforcement mechanism |
| guard corpora | The path corpus and the shell corpus under `tests/guards/` |
| enforcement mechanism | Whatever enforces the write/shell boundary on a target |
| Copilot guard hook | A guard hook of the Copilot hooks fallback, keyed on `agent_type` |
| Copilot subagent guard hook | The plugin- and workspace-level PreToolUse hook of both Copilot enforcement modes that denies write and terminal calls of non-Architect subagents in repositories with `.sdd/` |
| agent-scoped guard hook | Former name of the Copilot guard hook (D-003) |
| eval runner | Any runner of the eval harness: the Claude Code eval runner, the OpenCode eval runner or the Copilot CLI eval runner (critic CR-76) |
| Claude Code eval runner | The Claude Code path of `runSession` (`evals/harness/session.mjs`) |
| OpenCode eval runner | The eval runner that drives OpenCode |
| Copilot CLI eval runner | The eval runner that drives Copilot CLI |
| manual VS Code checklist | The recorded manual verification of Copilot VS Code |
| release check | The release decision of C002-DEC-005 for one target |
| Reporting protocol section of `handoff.md` | The hand-off section with the install line, the reporting CLI commands and the frontmatter fallback (C001-REQ-616), written by the planner and, for a lite change, scaffolded by the sdd CLI |
| plugin README | `plugins/architect/README.md`, the README of the source plugin (C005-COMP-010); the system name "README" of the constitution is the repository's root `README.md` |
| 0.1.1 release | The GitHub release of Architect 0.1.1 that P-01 publishes, with the Claude Code plugin package (the plugin with its local marketplace) and the Copilot target package with its checksum, as for 0.1.0 (`docs/releases/github-release-notes-0.1.0.md`) |
| 0.1.1 release notes | The release notes of the 0.1.1 release |
| planning skill | `plugins/architect/skills/planning/SKILL.md`, the planner's rules |
| phase-plan skill | `plugins/architect/skills/phase-plan/SKILL.md`, the procedure of the planning phase |
| plan rubric | The section "Rubric — plan" of `plugins/architect/skills/critique-rubrics/SKILL.md` |
| plan templates | The templates of phase `20-plan` of both profiles, `plugins/architect/templates/full/20-plan/` and `plugins/architect/templates/lite/20-plan/` |
| strategy template | The plan template `full/20-plan/10-strategy.md` |
| lite plan template | The plan template `lite/20-plan/plan.md` |
| constitution template | `plugins/architect/templates/constitution/constitution.md` (E-115) |
| next release notes | The release notes of the next Architect release, which CHG-004 makes (DEC-004) |
| eval spend check | The done-check of the plan task that runs the planted-defect eval pair: it sums the recorded costs of the task's eval sessions after each call of the runner (C004-NFR-104; C004-IF-007 §2); a plan item, not part of the plugin |
