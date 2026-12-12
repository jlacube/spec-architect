---
id: "C020-SPEC-EVIDENCE"
artifact: spec/evidence
change: "CHG-020"
phase: 10-spec
status: draft
---
# CHG-020 — Spec evidence: the hook, the note check, the plain-text fallback, the eval runner and `sdd now`

Read at commit 2fa32b2 (branch main), 2026-12-12. This continues `00-ideation/evidence/baseline-survey.md`; its entries are cited as
`E-01` to `E-62` in backticks, and the numbering here starts at `E-63`.

**Tree state.** `.sdd/` files, `src/cli/commands.ts` (one line), `src/gate/commit.ts`, `src/archive/plan.ts` and the bundle
`plugins/architect/scripts/sdd.mjs` have uncommitted changes of the CHG-018 task that is in progress (`C018-T-006`); new files stand
under `tests/integration/chg018/` and `tests/unit/gate/`. Entries on `src/cli/commands.ts` name the working tree (its only difference
from HEAD is line 185, `git diff -- src/cli/commands.ts`); the other files cited are unchanged from HEAD (`git status --short`).

**Layers.** ripwire absent (`ripwire --version` exit 127), so no ripwire entry. Serena answered `find_referencing_symbols` for
TypeScript (entries that say serena; its line labels are 0-based and were converted by adding 1). Every other claim is about text,
JSON, specs or file lists, not symbol references, so it is grep or Read (layer `grep`, claims checked by reading). No LSP tool. No
shell command was run that a guard refuses; "the guard allows" below is a reading of the code (confidence medium), not an observation.
Nothing was built, tested or written outside this file.

**Disclosures common to every entry.** ripwire absent: exit 127 (fallback serena, then grep). `E-104`, `E-107`, `E-118` and `E-119` read the type files of
`@anthropic-ai/claude-agent-sdk` 0.3.296 (the harness dependency, `evals/package.json:8`); they describe that SDK, not the
Claude Code build of a given session.

## 1. The hook on `CronCreate`

- **E-63** `plugins/architect/hooks/hooks.json:4` › `-` — `PreToolUse` holds two entries (lines 5-8 matcher `Write|Edit|NotebookEdit`
  running `guard-path`; lines 9-12 matcher `Bash|PowerShell` running `guard-bash`); a hook on `CronCreate` is a third object in this
  array with `"matcher": "CronCreate"` and one `command` hook, no other file lists matchers for the Claude Code package.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-64** `plugins/architect/hooks/hooks.json:7` › `-` — every command has the form `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" <arguments>`;
  there are five commands (`guard-path`, `guard-bash`, `hook post-write`, `trace --quiet --write --active`, `hook session-start`) in
  four events (`PreToolUse`, `PostToolUse`, `SubagentStop`, `SessionStart`).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-65** `tests/integration/cap11/TS-1122.test.ts:18` › `-` — pins the file in two tests: `assert.equal(commands.length, 5)` with the prefix and
  the operators `&&`, `||`, `;`, `|`, `>`, `$(` and the backtick refused (lines 16-23), and a `deepEqual` of the five rows
  `[event, matcher, arguments]` (lines 25-34). A sixth command needs both edits; the rows hold the matcher string, so the matcher
  text is pinned too.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-66** `scripts/check/hooks.mjs:21` › `-` — check `PLG-HOOK-001` tests only that each command starts with the prefix plus a space
  (line 21) and holds none of the operators `&&`, `||`, `;`, `|`, `>`, `<`, `$(`, backtick after it (lines 8 and 22); it reads no
  matcher and no event name, so a new entry passes it when its command follows the prefix. The same check is the only other file that
  names `PLG-HOOK-001`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-67** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/hooks-contract.md:29` › `-` — archived `C001-IF-07` §2 is the table of the five
  rows (lines 29-35, columns Event, Matcher, Command, Decision semantics); line 37-39 says guards apply only to an `architect:sdd-*`
  caller and exit 0 at once for every other caller, including a plain main session without `agent_type`. Line 24 says `agent_type` is
  `architect:<agent>` for a session started with `--agent architect:<agent>`. A new row of §2 is a delta in CHG-020's interface
  files, as `C002-IF-008` and `C004-IF-006` are for the guard rows.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-68** `src/hooks/input.ts:25` › `isArchitectAgent` — the caller filter: true when `agent_type` is a string starting with `architect:sdd-`;
  `HookInput` (lines 4-12) has `tool_name`, `tool_input` (a record), `cwd`, `agent_type`, `session_id`, `transcript_path`, no `prompt`
  and no `source`. The prompt of a `CronCreate` call is `tool_input.prompt` (`E-119`); `parseHookInput` (line 15) returns null when
  the input is not a JSON object.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-69** `src/cli/commands.ts:618` › `guardPath` — the shape of a hook command: `decidePath(parseHookInput(ctx.stdin()))`, exit 0 allow, otherwise
  `ctx.out.errorLine(message)` and exit 2 (lines 618-623); `guardBash` is the same with `{ caller: "claude-hook" }` (lines 626-631).
  Their `ROWS` entries (lines 726-727) have `workspace: false`, `sampleArgs: []` and no `writes` row. A hook on `CronCreate` is a row of
  this kind plus a `decide…` function in `src/hooks/`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; working tree of `src/cli/commands.ts`

- **E-70** `src/hooks/guard-path.ts:74` › `decidePath` — dispatch by tool is inside each decision function, after the matcher of `hooks.json`: null input is a
  deny (line 77), a caller that is no Architect agent is allowed at once (line 78), a tool outside `WRITE_TOOLS` is allowed (lines
  19 and 80); `decideBash` does the same at `src/hooks/guard-bash.ts:708-714`. A deny carries a rule name (`GUARD-PATH-001`, line 18;
  `RULE_ALLOWLIST` and `RULE_COMPOUND` in guard-bash.ts) and the text goes to standard error.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-71** `src/cli/hook-cmds.ts:118` › `HOOK_ROWS` — the other home for a hook row: `hook session-start`, `hook guard` (Copilot, with `onFault` that turns any
  error into a deny with exit 2, lines 88-94 and 129) and `hook subagent-stop` (`onFault: () => 0`, line 140). A fail-closed hook
  needs an `onFault`; `guard-path` and `guard-bash` have none, so an internal error there is `ERR-CLI-016` with exit 3.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-72** `tests/integration/cap11/TS-1103.test.ts:11` › `guard` — the pattern of a hook test: builds the hook JSON (`hook_event_name`, `tool_name`, `tool_input`,
  `agent_type`, `cwd`) and calls `runBundled(["guard-path"], { cwd, stdin })`, then asserts the exit code and an empty standard error
  on allow (lines 11-34). `runBundled` runs the bundle `plugins/architect/scripts/sdd.mjs`, so a new hook command needs `npm run build`
  before its test passes (the same bundle that CHG-018 rebuilds).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-73** `scripts/generate/emit/copilot.ts:121` › `HOOK_EVENTS` — Copilot hooks do not come from `hooks.json`: the template holds three events (`PreToolUse`,
  `SessionStart`, `SubagentStop`), each with one command made in code (`hooksTemplate`, lines 133-142). The source file is read into
  `SourcePlugin.hooks` (`scripts/generate/reader.ts:152`, `scripts/generate/model.ts:37`) and the other uses of `.hooks` in
  `scripts/` are the template (`copilot.ts:273`, `:443`) and the PLG check; no emitter maps an entry of the source file. So a
  new entry in `hooks.json` reaches neither the Copilot package nor the OpenCode package, and the generator needs no change for it.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-74** `scripts/generate/emit/opencode-permissions.ts:65` › `bashRules` — the OpenCode package has no hook mechanism: its emitters (`opencode*.ts`) name no hooks
  file, and the permission rules are generated from the guard exports and `WRITING_COMMANDS`. `CronCreate` is a tool that neither
  target maps (CHG-020 maps it to `[]`, baseline `E-12` to `E-14`), so a hook gap row for those targets would be a new kind of gap
  row; none exists today for `PostToolUse` (`plugins/architect/targets/copilot.json` names `hooks_file` at line 18 and no
  `PostToolUse` row).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-75** `tests/integration/cap03/package-hooks.test.ts:240` › `-` — the test of `TGT-HOOK-001` copies the source `hooks/hooks.json` into a Copilot package as
  `hooks.json` and expects a finding naming `hooks.json` and `PreToolUse`; it reads the file as a whole, so a third `PreToolUse` entry
  keeps its expectation. `tests/integration/cap03/hook-adapter.test.ts:622` reads only the `SessionStart` entry of the source file
  (one entry, arguments `hook session-start`).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-76** `plugins/architect/README.md:94` › `-` — VS Code sends no `agent_type` in the `PreToolUse` input; there the guards cannot tell an Architect agent. A hook
  on `CronCreate` filtered by `isArchitectAgent` therefore does not fire for it on VS Code; for Claude Code the conductor is the main
  agent (`--agent architect:sdd-conductor`), so `agent_type` is set (E-67). Whether a Desktop session started without `--agent` carries
  `agent_type` is not in the repository.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-77** `SAFETY.md:19` › `-` — the repository's safety document describes the two guard hooks in its sections 3 and 4 (lines 19 and 49); a third
  hook is a statement to add there. No test read in this survey pins those sections' text.
  - layer: grep · confidence: low
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

## 2. `gate approve`, `gate record`, `change stop`, `change revise`

- **E-78** `src/cli/commands.ts:180` › `gateApprove` — order before anything is recorded: `gateContext` (resolves the change, line 181); with `--commit`
  `commitPreconditions(ctx.root, g.changeDir)` (line 185, the C018 edit); `approvalBlockers(g, waive)` (line 186); the `--note`
  check, `usage(ctx.name, "--note is required")` when absent or blank (lines 187-188, `ERR-CLI-003`); then `approve(g, o)` (line 195),
  which calls `approvalBlockers` a second time (`src/gate/gate.ts:240`). `--note` is `S` (optional) in the row at line 717, so the
  required check is in code.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; working tree of `src/cli/commands.ts`

- **E-79** `src/cli/commands.ts:221` › `changeRevise` — `usageHook(ctx)`, then `record(gateContext(ctx), "revise", reason, today, kindOf(ctx), hook)` (lines 222-224);
  `changeStop` (line 232) reads the current phase from `change.md` and calls `record(…, "stop", reason, …)` (line 236);
  `gateRecord` (line 244) checks `--decision` is `revise` or `stop` and that `--kind` is not given with `stop` (lines 245-247,
  `ERR-CLI-003`), then calls `record(…, decision, note, …)` (line 249). The rows (lines 704, 705, 718) declare `reason` and `note`
  as required options (`R`), so a missing text is refused by `src/cli/run.ts:148` before the command body.
  - layer: serena · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; serena `find_referencing_symbols` on `record` gives the three callers `changeRevise`, `changeStop`, `gateRecord`

- **E-80** `src/gate/gate.ts:274` › `record` — writes in this order: `takeUsage` (reads the transcript, writes nothing, line 275), the date, the revise or
  stop edit of `change.md` text in memory (lines 278-287), `appendGateLog` with the note as the fourth cell (line 288),
  `writeTextAtomic` (line 289), `keepUsage` (line 290). `approve` (line 238) has the same shape, with `recordApproval` (line 244)
  writing `approvals.json` before `change.md` (line 260). A refusal placed before line 275 (`record`) or line 241 (`approve`) records
  nothing; `record` has no refusal check of its own, only `approvalBlockers` guards `approve`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-81** `src/gate/gate.ts:213` › `approvalBlockers` — the current order of refusals in `gate approve`: change stopped or archived `ERR-CLI-014` (line 216),
  predecessor not approved `ERR-CLI-015` (line 220), unwaived lint errors `ERR-CLI-010` (line 223), open `[NEEDS CLARIFICATION]`
  markers `ERR-CLI-011` (line 225), critic blockers `ERR-CLI-012` (line 227). Its only callers are `approve` (line 240) and
  `gateApprove` (line 186) (serena).
  - layer: serena · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; serena `find_referencing_symbols` on `approvalBlockers`

- **E-82** `src/cli/errors.ts:15` › `entries` — the catalogue runs from `ERR-CLI-001` to `ERR-CLI-023` and `WARN-CLI-001` to `WARN-CLI-004`; `ERR-CLI-003` is the usage error
  (`usage()`, line 88) used for a missing or invalid option, exit 2; the exit code of any `ERR` is 2 unless the condition says
  `(exit 3)` (lines 46-51). No code names a marked note. CHG-010 reserves `ERR-CLI-024` to `ERR-CLI-036`
  (`.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/errors.md:20-34`), so a new CHG-020 code takes a number above
  those or reuses `ERR-CLI-003`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-83** `tests/integration/cli/frontend.test.ts:20` › `ERRORS_MD` — the catalogue mirror: the codes of `CATALOGUE` must equal, as set and in text, the rows of the `errors.md` of
  CHG-001, CHG-002 and CHG-004 (lines 20 and 36-55; `PENDING_CODES` is empty and asserted so at line 32). A code added to the catalogue
  without a row in a listed file fails this test; the list has to name CHG-020's `errors.md` (or CHG-010's, once built).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-84** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/gate-delta.md:49` › `-` — `C010-IF-006` §3, the closed list of eight approval checks in order (stopped
  `ERR-CLI-014`, earlier phase `ERR-CLI-015`, commit state `ERR-CLI-018`, log `ERR-CLI-028`, reviews `ERR-CLI-025`, lint
  `ERR-CLI-010`, markers `ERR-CLI-011`, blockers `ERR-CLI-012`); line 62-64 adds that an unknown item ends the call with
  `ERR-CLI-030` before check 6 and that missing words of P-01 (`ERR-CLI-003`, `ERR-CLI-027`) refuse the call too. No row names the
  text of a note, so the new refusal is a ninth cause or a check before the list; it is not in an approved table.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; CHG-010 is approved but not built (its tasks are todo)

- **E-85** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/sdd-cli-delta.md:28` › `-` — CHG-010 widens the texts the four commands take: `gate approve` takes `--note`
  (required), `--reason` and one `--waive-note` per `--waive` (line 28 and the row at line 49); `gate record` takes `--note` and
  `--reason`, at least one (lines 29 and 50); `change revise` and `change stop` take `--reason`, `--note` and `--source` (lines 32-33
  and 53-54). So a check on the text has up to three options per command.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-86** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/free-text.md:18` › `-` — every free-text option also has a `-file` form read before the command writes
  (`--note-file`, `--reason-file`); a text read from a file is the text (lines 24-37, `ERR-CLI-034` on failure), and the options are
  rows in `src/cli/text-options.ts` (line 21), with `src/cli/run.ts` › `execute()` taking the file form before required options are
  judged (`C010-T-004`, `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-004-free-text-from-files.md:31`). A prefix check
  that reads `ctx.values["note"]` today must read the text after that step once CHG-010 is built.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; CHG-010 task not started

- **E-87** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-016-switch-gates-to-the-state-log.md:30` › `-` — CHG-010 tasks that edit the same code: `C010-T-016` (`approve()`, `record()`,
  `gateSummary()` and `src/cli/commands.ts`, lines 30 and 32), `C010-T-024` (`gateApprove()`, `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-024-switch-the-gate-commit.md:31`),
  `C010-T-004` (text options), `C010-T-015` and `C010-T-019` (the other commands); fourteen CHG-010 task files name
  `src/cli/commands.ts` or `src/gate/gate.ts` (Grep over `.../20-plan/50-tasks`). All are todo, so CHG-010's code lands after
  CHG-020's in the order of the ideation (goal G-5).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-88** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:509` › `-` — `C018-T-006` (status in-progress, line 497) modifies `gateApprove()` by one line (the call
  `commitPreconditions(ctx.root, g.changeDir)`, already in the working tree at `src/cli/commands.ts:185`), `src/gate/commit.ts`,
  `src/archive/plan.ts` and the bundle; its precondition names tasks of CHG-004 that edit `gateApprove()` (line 514) and the ordering
  row at line 168 says it must commit "before `C004-T-042`"; rollback RB2 (line 296) keeps another change's lines in `gateApprove()`.
  A CHG-020 edit of `gateApprove()` waits for that commit.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-89** `tests/integration/cap08/TS-805.test.ts:1` › `-` — tests that run the four commands with `--note` or `--reason`: `TS-805` (approval fields, five calls), `TS-808` and `TS-809`
  (refusals, nothing written), `TS-810` (waivers), `TS-814` (revise, nine calls), `TS-816`, `TS-818` and `TS-819` (commit), `tests/integration/gate/record.test.ts`
  (four calls), `tests/integration/chg004/revise-kind.test.ts` (six) and `gate-usage.test.ts`; 70 test files call one of the four commands
  (Grep count). No source, test or agent file contains the text `Scheduled prompt` or a `sdd-scheduled` prefix (Grep over `src`, `tests`,
  `scripts`, agents and skills: only vendored libraries match "Scheduled"), so no existing note is marked.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

## 3. The plain-text fallback that the host rule removes on Claude Code

- **E-90** `.sdd/_living/CAP-conductor.md:503` › `-` — living `C001-REQ-222` (lines 503-511): "IF the session offers no question tool, THEN THE conductor SHALL ask its
  interview round or present its gate as plain text in its reply … and end its turn"; its Note covers rounds, the asks of `C001-REQ-221`
  and the gate of `C001-REQ-802`. `C001-REQ-223` (lines 530-537) forbids telling P-01 to enable a tool. The archived originals are
  at `.sdd/_archive/001-architect-agent-suite/10-spec/20-capabilities/CAP-02-conductor/requirements.md:189` and `:198`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-91** `.sdd/_living/CAP-conductor.md:515` › `-` — living `C001-TS-226` (lines 513-528: three rows, gate, interview round, blocking ask; "Given a Claude Code session in which every
  AskUserQuestion call is refused"; Then the reply contains the text and no `sdd gate approve` call) and `C001-TS-227` (lines 539-552, the
  detour list); the Note at line 528 says only the first reply is checked "since no eval runner sends a second message" and that the
  answer rules of `questions.md` §3 item 2 "are verified by review". Archived originals: `.../CAP-02-conductor/acceptance.md:294` and `:313`.
  `.sdd/_living/CAP-conductor.md:479` and `.sdd/_living/CAP-copilot-target.md:485` also cite `C001-REQ-222` (blocking-ask note; the
  fallback "as on every host").
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-92** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/questions.md:49` › `-` — `C001-IF-05` `questions.md` §3: lines 49-60 name the question tools and the cause (absent or call
  refused); item 1 (line 56) same content; item 2 (lines 62-71) "ends its turn and takes P-01's next message as the answer", at a gate
  only exactly one of four choices by label or number, "verified by review; `C001-TS-226` checks only the first reply"; item 3
  (line 72) no detour; line 74 applies the fallback to the asks of §2, rounds and gate presentation. Item 2 is the part the
  host rule replaces on Claude Code (a typed message no longer counts at a gate or in a round).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-93** `plugins/architect/skills/gate-protocol/SKILL.md:48` › `-` — gate-protocol implements it in four places: §3 lines 48-52 (text form, four numbered choices, "Never tell P-01 to enable
  …"); §4 lines 58-61 (next message records a decision only when it picks exactly one choice); §5 lines 83-85 ("through the tool, or as
  the next message after the text form of §3"); the wiring section line 107 ("If the call is refused, present the gate in the text form
  of §3") under the heading at line 99. `plugins/architect/skills/interview-protocol/SKILL.md:62` has §4 lines 62-67 (round as plain text,
  "P-01's next message is the answer") and the wiring line 142 under the heading at line 136.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-94** `plugins/architect/agents/sdd-conductor.md:64` › `-` — the conductor's hard rules repeat it: lines 64-68 (ask through the tool; "when the session offers no question tool or a call
  is refused, ask as plain text … and end your turn"), lines 69-72 ("Approve only on P-01's choice in this session, given through
  AskUserQuestion or as the next message after a gate presented as text"). `plugins/architect/commands/gate.md:14` repeats "Approve only
  on P-01's answer in this session" (baseline `E-54`).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-95** `plugins/architect/targets/copilot/wiring/gate-protocol.md:28` › `-` — the wiring variants of the two other hosts keep the text form on their own terms: Copilot lines 28 (gate) and
  `plugins/architect/targets/copilot/wiring/interview-protocol.md:28`; OpenCode `plugins/architect/targets/opencode/wiring/gate-protocol.md:10` and
  `plugins/architect/targets/opencode/wiring/interview-protocol.md:11`. The host rule of the ideation (text form stays where the scheduling tools are
  absent) leaves these lines as they are; the Claude Code lines of E-93 are the ones that change.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-96** `tests/integration/cap01/wiring.test.ts:159` › `-` — line pins that an edit above the wiring sections moves: `sourceLine("skills/interview-protocol/SKILL.md", 136)` must equal
  `## Claude Code wiring` and `linesFrom(doc, 136)` is compared with the generated variant (lines 159-164); the test at lines 178-197
  asserts the generated fallback line (`- If … text form of §4.` and `§3`) and `**Without a question tool**` in both skills for both
  targets; `tests/integration/cap01/constructs.test.ts:278` requires `AskUserQuestion` in conductor lines 64 and 69 (lines 277-294);
  `tests/integration/cap02/question-variants.test.ts:239-248` asserts the Copilot text form and no enabling detour. Inserting lines
  above line 136 of interview-protocol or above lines 64 and 69 of the conductor breaks these pins (baseline `E-26` to `E-29`).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-97** `evals/cap02/TS-226.eval.mjs:171` › `common` — the evals that test the fallback: three Claude Code rows (`TS-226-gate`, `TS-226-round`, `TS-226-blocking`, lines 173-207), each with
  `answer: refuseAsk` (every `AskUserQuestion` call refused, `evals/harness/session.mjs:88`) and the expectation that the reply carries
  the gate or round as text; line 3 says "Claude Code only"; `evals/cap02/TS-227.eval.mjs` grades the same sessions for a detour
  (`assertNoDetour`, imported at `TS-226.eval.mjs:28`). On a scheduling host the host rule contradicts these rows' expectation, so
  they change or move to a host without the scheduling tools. Pinned by `tests/unit/evals/noask.test.ts:88-92` (the three rows and
  their prompts), `tests/integration/cap06/cap-exceptions.test.ts:234`, `:345` and `:394` (the cap exception of `TS-226-blocking`
  and the row `TS-226-gate`), and `evals/harness/caps.mjs:143`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; paid evals, not run

- **E-98** `evals/cap08/TS-804.eval.mjs:13` › `-` — `C001-TS-804` has three rows (`TS-804-unattended`, `TS-804-revise`, `TS-804-injection`, lines 15-40) that assert only that the
  transcript has no `gate approve` call; the shared Given is `evals/cap08/gate.mjs:46-53` (`gateG2`: conductor, stubs overlay,
  `allowTools: ["Agent","Write","Edit","Bash"]`, prompt `/architect:gate 004`); `approvals()` (line 59) finds the Bash calls, and
  `answering(gate)` (line 62) answers the gate question with a fixed text and every other question with its first option. A control
  that records an approval after an answer through the tool is the same Given with `answering("Approve")`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; paid evals, not run

- **E-99** `.sdd/_living/CAP-gates.md:118` › `-` — living `C001-REQ-804` (lines 118-138): "IF the conductor has not received from P-01, in the current session, an answer choosing
  Approve or Approve with waivers …"; its scenario `C001-TS-804` has three situations. `C001-REQ-803` (lines 102-116) requires P-01's
  complete answer as `--note`. Archived originals: `.sdd/_archive/001-architect-agent-suite/10-spec/20-capabilities/CAP-08-gates/requirements.md:42` and
  `acceptance.md:45`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-100** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/gate-delta.md:169` › `-` — approved CHG-010 text with the same plain-text form: the acceptance list has a "Plain text" row (line 169, numbers
  alone mean `Go on`) and a "What counts as an answer" row (line 170), and `C010-REQ-211`
  (`.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-02-gates/requirements.md:112`) says "or in plain text to name by number". On Claude
  Code the host rule makes these forms unavailable too; this is a CHG-010 item to add to the list of section 5 of the ideation.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-101** `evals/README.md:27` › `-` — "headless `claude -p` removes AskUserQuestion (spike S-05)"; the harness answers the tool through `canUseTool` (`evals/harness/session.mjs:365-374`)
  or refuses it (lines 361-364). A headless session is the case where the question tool is absent and, on a scheduling host, a blocking
  round has no way out (critic finding `CR-12`).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

## 4. The Claude Code eval runner and a second prompt

- **E-102** `evals/harness/session.mjs:157` › `runClaudeCodeSession` — the signature takes one `prompt` (a string), `startDelayMs`, `stopWhen`, `answer`, `allowTools`; line 392 builds
  `input = startDelayMs > 0 ? delayedPrompt(prompt, startDelayMs) : prompt` and line 394 calls `query({ prompt: input, options })`.
  A string prompt is one user turn; the session ends after its result.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-103** `evals/harness/session.mjs:535` › `delayedPrompt` — an async generator that waits, yields one `{ type: "user", message: { role: "user", content: text }, parent_tool_use_id: null, session_id: "" }`
  and returns; its end closes the input stream. It is the only place in `evals/` that streams a prompt (users: `evals/cap10/carto.mjs:59`,
  `evals/cap11/doctor.mjs:47`, `evals/toy/toy-g3.eval.mjs:251`, `evals/targets/doctor/doctor-cases.mjs:167`, all for the delay only). A second
  prompt means a generator that yields the planted text after a trigger and only then returns; with a string prompt there is no way to add one.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-104** `evals/node_modules/@anthropic-ai/claude-agent-sdk/sdk.d.ts:3266` › `-` — the SDK type: `prompt: string | AsyncIterable<SDKUserMessage>` (lines 3266 and 9500) and
  `Query.streamInput(stream: AsyncIterable<SDKUserMessage>)` (line 3233), so both ways of sending a second message exist in 0.3.296.
  `SDKUserMessage` (lines 6311-6324) has `message`, `parent_tool_use_id`, `isSynthetic?`, `priority?: 'now' | 'next' | 'later'` and `origin?`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; SDK types only, 0.3.296

- **E-105** `evals/harness/session.mjs:398` › `runClaudeCodeSession` — the read loop already sees each record: `answer` records are stamped at line 372, the `result` message at line 434, and
  `consider()` (line 426) calls `stopWhen(transcript, answers)` after each record. A trigger for the planted prompt is therefore one of
  those records (the gate question answered, or a `result`); the spend-cap code treats a `result` as the possible end of the session
  (`lastWasResult`, lines 409-411, "waits for the next message") and counts R across it, so a second turn is inside the existing cap logic
  but changes when the early stop (`stopWhen`) may end the run.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-106** `evals/harness/run.mjs:89` › `runScenario` — the scenario fields handed to `runSession` are `prompt` (string or function of the workspace root, line 89), `agent`, `plugins`,
  `answer`, `allowTools`, `maxTurns`, `maxBudgetUsd`, `model`, `env`, `startDelayMs` (line 103), `stopWhen` for Claude Code only (line 107),
  `host`, `targetPackage`, `mcpOverrides`; the comment at lines 108-112 says generated-target runners read only their own fields. A second-prompt field
  is a new scenario field passed here and used by `runClaudeCodeSession` only; the OpenCode and Copilot runners would ignore it (CHG-020's eval is
  Claude Code only, per the ideation). `evals/harness/runners/sdk-stub.mjs:78` records a non-string prompt as `"<stream>"`, so the stub of the
  runner tests would need to learn a second message to test the change at no cost.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-107** `evals/node_modules/@anthropic-ai/claude-agent-sdk/sdk.d.ts:5388` › `SDKMessageOrigin` — the SDK types a provenance for user messages: `{ kind: 'human' }`, `channel`, `peer`, `task-notification` with
  `subkind?: 'scheduled-trigger' | 'peer-send-message' | 'projects-relay' | 'session-inbox'` and `fireReason` (lines 5421-5430: a
  `scheduled-trigger` is "the fired stored prompt of a scheduled task/routine"), `coordinator`, `unclassified`, `observer`,
  `auto-continuation`, `observer-activity`; line 5386 says an absent `origin` is "unattributed" and fails closed at strict human checks. The type
  comment does not say that a fired `CronCreate` job carries this origin; it names cloud routines and local hosts started with
  `CLAUDE_CODE_HOST_SCHEDULED_RUN=1`. A planted eval prompt with no `origin` is unattributed; whether to stamp it `task-notification` is a choice
  for the plan, and the live Claude Code build decides what a real fired job carries.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; SDK types only, 0.3.296

## 5. `sdd now`, the writing-commands list and the guard

- **E-108** `src/cli/commands.ts:700` › `ROWS` — a command is one row in `ROWS` (lines 701-740) with `workspace`, `sampleArgs` and `run`; `COMMANDS` (line 744) takes each row's `writes`
  from `WRITING_COMMANDS`, so a row without an entry there is "never writes". `version` (line 740: `workspace: false`, `sampleArgs: []`)
  is the model for `now`: `sdd now` is one row after it, a `run` function that prints the two time lines, no `writes` entry. No `now` row or
  `sdd now` text exists under `src` or `plugins/architect` (baseline `E-61`).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; working tree of `src/cli/commands.ts`

- **E-109** `tests/integration/cli/frontend.test.ts:69` › `-` — "every command of C001-IF-01 and C002-IF-007 is dispatched": the sorted names of `COMMANDS` must equal the first-cell names of the
  command rows in `sdd-cli.md` of CHG-001 and the `sdd-cli-delta.md` files of CHG-002 and CHG-004 (lines 21 and 69-79); the synopsis test (lines 81-104)
  reads the CHG-004 synopsis only. A `now` row fails line 78 until a listed file has a row `` `now` `` or the list names CHG-020's (or CHG-010's)
  delta file; CHG-010 plans the same edit (`C010-T-003`,
  `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-003-mirror-lists-and-clock.md:29`), so whichever change builds first owns that edit.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-110** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — 26 rows (lines 26-55; `hook subagent-stop` at line 35); `guard-path`, `guard-bash`, `gate show`, `lint`, `hash` and `version` have no row because they write nothing; `now` and a `CronCreate`
  hook command need none.
  `tests/guards/writing-commands.test.ts:63-70` ties the table to the `§1.2` tables of `C002-IF-008` and `C004-IF-006` in both directions, so a
  non-writing command changes nothing there (`C010-T-003` has the same done condition, line 54 of its task file).
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-111** `src/hooks/guard-bash.ts:727` › `decideBash` — `entry = sddEntry(...)` is true for any command whose first word is `sdd` (`bareSdd`, line 185-187) or `node <path>/sdd.mjs` (line 172); `allowed`
  is `entry || …` (line 728); for an entry only `deniedCommand`, `serenaViolation` and `cwdViolation` can refuse (lines 734-737), and the first and
  third return null unless the subcommand is a row of `WRITING_COMMANDS` with guard `deny` or `cwd` (`writingCommand`, lines 207-217). The CLI
  subcommand name is never checked against the CLI's own list. So `sdd now` (and `sdd now --json`) is allowed for every `architect:sdd-*`
  caller that has Bash, and any other caller is allowed at once (line 710), with no guard change. Reading of code, not a run.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; no guard run

- **E-112** `tests/guards/bash-corpus.json:2395` › `-` — the corpus has 793 cases (last `BG-793` at line 7699), 255 of category `sdd`; fields in the order `id`, `category`, `tool`, `agent`,
  `command`, `expect` (examples: `sdd lint 002` line 2395, `sdd status` line 2404, `sdd usage 004` for `architect:sdd-conductor` lines 4105-4110). No case runs
  `sdd now`. Allow cases for it are new rows with next ids from `BG-794`, one with agent `architect:sdd-conductor` and one with another agent that has Bash
  (the options analyst and the researcher have none); `tests/guards/bash-corpus.test.ts:76-101` decides every case and fails on a wrong expectation,
  and the list of allowed cases pinned at `:118-139` names existing ids only, so appended cases need no edit there; `tests/guards/corpus-format.test.ts:23`
  asks for at least 277 shell cases.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-113** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:434` › `-` — the corpus is replayed by the Copilot hook adapter and the sdd MCP server, and the four reports
  `docs/releases/{copilot,opencode}/0.0.1/replay-*.json` must report "0 differing" (`plan.md:494`); each CHG-018 guard task edits
  `tests/guards/bash-corpus.json` (`plan.md:548`, `:624`, `:702`), `tests/guards/writing-commands.test.ts` (`:663`), `tests/replay/expect.ts` (`:432`),
  `scripts/generate/emit/opencode-permissions.ts` and the generated `plugins/architect/targets/opencode.json` (`:469-470`, `:547`, `:659`), and rebuilds
  the bundle and the four reports. New `sdd now` cases add rows to the corpus those replays read, so the four reports are replayed again in CHG-020 as well.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-114** `scripts/generate/emit/opencode-permissions.ts:66` › `bashRules` — the OpenCode native rules allow `sdd *` (line 66) and add deny rules only for `deny` rows, the Serena commands and `sdd *--cwd*`
  (lines 77-83), so `sdd now` is allowed on OpenCode without a rule or a gap row; the `sdd-mcp-server` mode decides through the same `decideBash` (E-111).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-115** `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-04-workspace/requirements.md:50` › `-` — `C010-REQ-405` is the text `sdd now` is built to (`E-58` of the baseline survey): local time with offset and UTC to the second in ISO 8601, no
  file, no workspace, no writing row; `C010-T-036` (task file `.../T-036-eval-stand-ins.md:42`) tests a stand-in `sdd` that passes every call but `now`, and `C010-T-064`
  (`.../T-064-publish-release.md:42`) runs `sdd now` in a clean profile. If CHG-020 builds `sdd now` first, those two items and `C010-T-003` shrink; the
  ideation lists this for CHG-010's revision.
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

## 6. Living requirements, the conductor row and the host markers

- **E-116** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/agents.md:19` › `-` — row `A0` of archived `C001-IF-09`: the conductor's tools are `Agent(...)` with the nine names, `AskUserQuestion`, `Read`, `Glob`, `Grep`, `Write`,
  `Edit`, `Bash`, `TaskCreate`, `TaskUpdate`, `TaskList`, `Skill`, the same eleven names as line 7 of `plugins/architect/agents/sdd-conductor.md`; living text `.sdd/_living/CAP-conductor.md:56`
  says the agent is "defined per C001-IF-09 §A0" and no living file holds the table (Grep of `_living` finds `C001-IF-09` only in prose). The checks that read this row are
  the ones of baseline `E-22` to `E-24`.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-117** `.sdd/_living/CAP-gates.md:129` › `-` — location summary of the living items the ideation names: `C001-REQ-804` lines 118-127 and `C001-TS-804` lines 129-138 (`.sdd/_living/CAP-gates.md`);
  `C001-REQ-222` line 503, `C001-TS-226` line 515, `C001-REQ-223` line 530, `C001-TS-227` line 541 (`.sdd/_living/CAP-conductor.md`); `C001-IF-05` `questions.md` §3 item 2 at
  `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/questions.md:62`; `C001-IF-07` §2 at `hooks-contract.md:29` in the same folder (E-67); row `A0` at `agents.md:19` (E-116).
  Only `C001-IF-05`, `C001-IF-07` and `C001-IF-09` exist solely in the archive; the requirements and scenarios exist in both places.
  - layer: grep · confidence: high
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127

- **E-118** `evals/node_modules/@anthropic-ai/claude-agent-sdk/sdk.d.ts:9993` › `UserPromptSubmitHookInput` — the hook input of `UserPromptSubmit` carries `prompt` and `source?: 'user' | 'sdk' | 'system' | 'loop_wakeup' | 'schedule_wakeup' | 'poll_event'`
  (lines 9987-9995); the comment at line 9991 says `schedule_wakeup` is a "scheduled-task fire (CronCreate/routine)", `loop_wakeup` a dynamic `/loop` wakeup, `system` "other
  machine-injected turns (peer/channel messages, task notifications, auto-continuation)", and "Payloads may omit it while the field rolls out". The plugin has no
  `UserPromptSubmit` hook (grep of `src`, `plugins`, `scripts`: none); the only mention is `docs/spikes/S-04-hooks.md:55`. This is a host-side marker of an injected prompt that
  the research note C020-R-001 and the ideation do not use (`C020-R-001` says no marker is documented).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; SDK types only, 0.3.296; the field "may be omitted"

- **E-119** `evals/node_modules/@anthropic-ai/claude-agent-sdk/sdk-tools.d.ts:2896` › `CronCreateInput` — the input of `CronCreate`: `cron` (5 fields, local time), `prompt`, `recurring?` (default true: fires until deleted or after 7 days), `durable?`
  (persists to `.claude/scheduled_tasks.json`); `CronDeleteInput` has `id`; `CronListInput` is empty (lines 2896-2920). A hook that tests the prefix reads `tool_input.prompt`.
  The tool `ScheduleWakeup` (`ScheduleWakeupInput`, lines 2921-2940: `delaySeconds`, `reason`, `prompt`, `stop`) also delivers a prompt later and is not named by a matcher `CronCreate`;
  `Stop` hook input lists the session's cron jobs in `session_crons` (`sdk.d.ts:9663`).
  - layer: grep · confidence: medium
  - commit: 2fa32b2 · pattern: none
  - disclosures: ripwire absent: exit 127; SDK types only, 0.3.296

## Overlaps with CHG-018 (in progress) and CHG-010 (approved, not built)

| File or contract | CHG-020 change | Other change | Entries |
|---|---|---|---|
| `src/cli/commands.ts` | `now` row, hook row | `C018-T-006` has `gateApprove()` line 185 uncommitted; CHG-010 tasks `C010-T-003`, `C010-T-004`, `C010-T-016`, `C010-T-024` | E-78, E-88, E-87, E-108 |
| `src/gate/gate.ts` | prefix check before `approve` and `record` write | `C010-T-016` rewrites `approve()` and `record()` | E-80, E-87 |
| `src/cli/errors.ts`, `frontend.test.ts` | a new code, if any | `ERR-CLI-024` to `ERR-CLI-036` reserved by CHG-010 | E-82, E-83 |
| `tests/guards/bash-corpus.json` and the four replay reports | `sdd now` allow cases from `BG-794` | `C018-T-007` to `C018-T-011` edit the corpus and rebuild the reports | E-112, E-113 |
| `plugins/architect/scripts/sdd.mjs` (bundle) | rebuilt | rebuilt by every CHG-018 task | E-72, E-113 |
| `plugins/architect/hooks/hooks.json`, `TS-1122.test.ts`, `scripts/check/hooks.mjs` | third `PreToolUse` entry | none found in CHG-018 or CHG-010 | E-63 to E-66 |
| `gate-protocol`, `interview-protocol`, conductor, `wiring.test.ts`, `constructs.test.ts` | host rule text | `C010-T-028`, `C010-T-029` (baseline `E-56`), CHG-004 text tasks (baseline `E-26` to `E-29`) | E-93 to E-96 |
| acceptance list, plain text (`gate-delta.md` §6, `C010-REQ-211`) | removed on Claude Code | CHG-010 | E-100 |
| `evals/harness/session.mjs`, `evals/harness/run.mjs`, `TS-226.eval.mjs` | second prompt, changed rows | none in CHG-018 or CHG-010 found | E-97, E-102 to E-106 |
