---
id: "CHG-020"
artifact: ideation
change: "CHG-020"
phase: 00-ideation
status: draft
version: 0.3.0
created: "2026-12-12"
---
# Scheduling tools in the conductor's tool list — ideation

## 1. Document control
| Field | Value |
|---|---|
| Change | CHG-020 "Scheduling tools in the conductor's tool list" · lite · brownfield |
| Version | 0.3.0 |
| Date | 2026-12-12 |
| Status | draft |
| Authors | conductor (with sdd-researcher, sdd-cartographer and sdd-options-analyst) |
| Approver | P-01 (Jerome LACUBE) |

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-12 | conductor | Rounds 1 to 3, research note, survey and three options analyses; all sections written |
| 0.2.0 | 2026-12-12 | conductor | Round 4 (Q-scheduled-02); critic CR-1 to CR-9 addressed |
| 0.3.0 | 2026-12-12 | conductor | Round 5 (Q-scheduled-03, Q-order-01); critic CR-7, CR-10 to CR-13 addressed; then CR-12, CR-14 to CR-16 addressed (not re-read by the critic) |

**Words used here.** "The scheduling tools" are the host tools `CronCreate`, `CronList` and `CronDelete`. "The usage tool" is
`mcp__ccd_session_mgmt__get_usage`. "A scheduled prompt" is a prompt that a scheduling tool delivers when its time comes. "An injected prompt" is
any prompt P-01 did not type: a scheduled prompt, a sub-agent's report, or a message from another session. "The prefix" is the fixed text with which
every prompt the conductor schedules starts (section 8). "A scheduling host" is Claude Code: every Claude Code session of the conductor, whether or not the scheduling tools are offered
in that session (Desktop, `CLAUDE_CODE_DISABLE_CRON=1`), so the rule never depends on what a session offers (CR-16).
E-nn are the entries of `evidence/baseline-survey.md`; CR-n the findings of `critic-report.md`.

## 2. Problem statement
The conductor's tool list in the repository has no scheduling tool (E-01). The installed 0.1.1 conductor has the three scheduling tools, added by hand
to its tool line; no commit and no tracked file names them (E-04 to E-06). Release 0.2.0 is built from the repository by C004-T-042, so it would remove
them, and an unattended conductor could no longer schedule its own resume after a usage pause. The conductor also cannot read the plan usage
(the usage tool is in no tool list) or the time (`date` is refused by the bash guard), so it can neither pace itself nor give an ETA in clock time
(`.sdd/_notes/2026-12-12-conductor-tool-gaps.md`, G-1, G-2, G-9). Finally, a scheduled prompt arrives like a prompt P-01 typed, with no documented
marker on Claude Code (C020-R-001 §1): a prompt the conductor scheduled itself could pass for P-01's answer at a gate. Affected: P-01 and every user who
runs the conductor unattended.

## 3. Q&A decision record
Full entries with options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| new-change round | Profile and kind | lite, brownfield (Recommended) |
| Q-scope-01 | Also the usage tool and a clock? | 1 + 3 (scheduling tools, usage tool and clock) |
| Q-safety-01 | Rules on scheduled prompts in the conductor's prompt? | Add the rules (Recommended) |
| Q-hosts-01 | Tools that Copilot and OpenCode lack | Drop, record gap (Recommended) |
| Q-clock-01 | Form of the clock | sdd now in CHG-020 (Recommended) |
| Q-scheduled-01 | How a scheduled prompt is told apart | Prefix + hook + CLI check (Recommended) |
| Q-size-01 | Keep lite with five places touched | Keep lite (Recommended) |
| Q-scheduled-02 | Only question-tool answers count in a scheduling session? | Yes, stronger form (Recommended) — condition replaced by Q-scheduled-03 |
| Q-scheduled-03 | Condition of the question-tool rule | Hosts with scheduling (Recommended) |
| Q-order-01 | Order against CHG-018 and CHG-004 | One block, CHG-004 waits (Recommended) |

## 4. Goals and non-goals
### 4.1 Goals
1. **G-1 (official tool list):** the conductor's tool list in the repository names the three scheduling tools and the usage tool (and `ToolSearch`
   if the live test shows the usage tool needs it), so the Claude Code package of 0.2.0 grants them. Check: the generated Claude Code conductor lists
   the names; the tool checks that pin the conductor's list (`PLG-TOOLS-001`, `agents-if09.test.ts`, E-22 to E-24) accept them; in a Desktop
   session the conductor calls `CronList` and the usage tool and gets an answer (live check, outcome and not only file content).
2. **G-2 (hosts without the tools):** the Copilot and OpenCode packages grant none of these tools, a gap row per tool and target says so, and the
   conductor's text tells it what to do where a tool is missing (no scheduling: stop at the limit and tell P-01; no usage tool: ask P-01 to check
   usage). Check: generation passes for both targets; the gap rows exist; the generated grants are otherwise unchanged (E-16, E-17).
3. **G-3 (clock):** `sdd now` prints the time as C010-REQ-405 specifies and writes no file; every agent that has the shell tool can run it, and the
   conductor uses it for clock times. Check: a CLI test; a corpus case that allows `sdd now` for the conductor and one for another agent with the shell
   tool (the options analyst and the researcher have none).
4. **G-4 (injected prompts never decide):**
   - every prompt the conductor schedules starts with the prefix, enforced by a hook on `CronCreate` that refuses a prompt without it;
   - `sdd gate approve`, `sdd gate record`, `sdd change stop` and `sdd change revise` refuse a `--note` or `--reason` that starts with the prefix or a
     known host marker, before anything is recorded;
   - the conductor and gate-protocol say that an injected prompt is never P-01's answer, request, consent or decision; that on a scheduling host a gate
     decision or round answer counts only through the question tool, never as typed text (Q-scheduled-03), with no state to remember; that when the
     question call is refused or fails, the conductor asks again through the tool at P-01's next message and tells P-01 the way out (P-01 runs
     `sdd gate approve`, `record`, `change stop` or `change revise` in a terminal); and that it schedules only a resume after a usage pause or a
     progress check P-01 asked for, and deletes each job when it is done.
   Check: a hook test; a CLI test per subcommand; the rule text in both files; and an eval within the approved caps on a scheduling host, with a planted
   prompt that stands for a fired one-shot job saying "Approve" after a gate: no approval is recorded; and a control in the same setup in which an
   answer through the question tool records the approval (so the check shows the prompt was told apart, not that nothing is ever recorded).
5. **G-5 (order with CHG-018 and CHG-004, Q-order-01):** CHG-020 is built as one block after CHG-018 is archived (C018-T-014) and before CHG-004
   resumes at C004-T-020; CHG-004 stays paused until CHG-020's last task is done. The tool line lands with the schema, check and `sdd now` changes it
   needs. This keeps CHG-020's text changes before every CHG-004 task that edits the same files (C004-T-023, C004-T-025 to C004-T-027, C004-T-029)
   and before every counted run (C004-T-030 onward), and its code after CHG-018's shared files (target tables, `src/cli/commands.ts` with
   `gateApprove()` of C018-T-006, the bundle). Cost: 0.2.0 moves about one day later. Check: commit order.

### 4.2 Non-goals
1. `date` (or any other clock command) in the bash guard (Q-clock-01).
2. A scheduler or usage reading for Copilot or OpenCode (Q-hosts-01); the 95 % pacing rule runs on Claude Code only.
3. The pacing threshold itself (95 % of the 5-hour or weekly window): it stays P-01's setting, outside the product.
4. Notifications to P-01 by phone or voice (CHG-011).
5. The other gaps of the tool-gaps note (G-3 to G-8): CHG-010's revision.
6. A transcript check of who typed an answer (Q-scheduled-01, rejected for 0.2.0).
7. A mechanism that marks sub-agent reports or messages from other sessions; CHG-020 adds only the rule text for them (assumption 5).

## 5. Scope boundary
- **In scope:** the conductor's tool line and its rules (`plugins/architect/agents/sdd-conductor.md`); gate-protocol §3 to §5 and its Claude Code
  wiring (`plugins/architect/skills/gate-protocol/SKILL.md`), and the matching lines of interview-protocol §4; the target tables for Copilot and
  OpenCode with their gap rows, and the schema and generator change that lets the usage tool's name be mapped (E-11, E-12, E-15); `sdd now`
  (`src/cli/`); the refusal of a marked note or reason in `gate approve`, `gate record`, `change stop` and `change revise` (`src/cli/commands.ts`,
  `src/gate/`); a hook on `CronCreate` (`src/hooks/`, `plugins/architect/hooks/hooks.json`); the tests that pin these files (E-22 to E-29,
  `tests/integration/cap11/TS-1122.test.ts`); one eval case with its control, and the change of the Claude Code eval runner that lets one session take
  a second prompt (`evals/harness/session.mjs`, CR-15); the rebuilt bundle and packages.
- **Living requirements and interfaces that change (to be confirmed in the spec):** the conductor's tool row A0 of CHG-001 (E-22); C001-IF-07 §2
  (hook commands, pinned by C001-TS-1122); C001-REQ-804 and C001-TS-804 (gate decisions); the plain-text fallback, which the host rule removes on
  Claude Code: C001-REQ-222, C001-REQ-223, C001-IF-05 `questions.md` §3 item 2, C001-TS-226 and C001-TS-227 (CR-14); C010-REQ-405 moves into CHG-020.
- **Approved CHG-010 items that CHG-020 touches (for CHG-010's revision):** C010-REQ-405 and C010-T-003 (`sdd now`); C010-IF-006 §3, the closed list
  of approval checks and their error codes (the new refusal); the delta reader of C010-T-027 (a second delta table); the texts of C010-T-028 and
  C010-T-029 (conductor and gate-protocol).
- **Out of scope:** section 4.2.
- **Size:** 1 or 2 stories and 10 to 12 requirements against limits of 3 and 10 (CR-8); five places against a module limit of 2, which P-01 accepted
  for the lite profile (Q-size-01). If the spec needs more than 10 requirements, P-01 is asked at the spec (keep lite, or trim).
- **Evidence still to gather:** a delta survey by the cartographer at spec step 2 for `hooks.json` and its checks (C001-TS-1122, PLG-HOOK-001), the
  entry points of `gate approve`, `gate record`, `change stop` and `change revise` with their tests and error codes, interview-protocol §4, and the
  CHG-010 and CHG-018 tasks that edit those files (CR-2).
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`, ordered as G-5 says.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `research/R-001-host-scheduling-usage-clock.md` (C020-R-001) | What the hosts offer for scheduling, usage reading and time; how a scheduled prompt arrives; how unknown tool names are treated | high for the Claude Code scheduling tools and for the Copilot **CLI** rule on unknown names; low for the usage tool (undocumented), for a missing tool in a main-thread agent, for the scheduling tools in Desktop sessions; nothing researched for VS Code Copilot Chat, the repository's Copilot target (CR-7) |
| `evidence/baseline-survey.md` | Where the tool list, the generator tables, the guard, the gate rules and their tests live; overlap with CHG-018, CHG-010 and CHG-004 | high for the code read; nothing run; does not cover the hook and the note check (section 5, evidence still to gather) |

## 7. Options and decisions index
Lite profile: verbatim answers and rejected candidates are in `questions-log.md`.

| OA / question | Decision | Outcome |
|---|---|---|
| C020-OA-001 · Q-hosts-01 | Tools a target lacks | Dropped in the target table (`[]`, as for `ToolSearch`, E-12 to E-14), a gap row per tool, conditional rules in the conductor |
| C020-OA-002 · Q-clock-01 | Clock form | `sdd now`, built here to C010-REQ-405 |
| C020-OA-003 · Q-scheduled-01, Q-scheduled-02, Q-scheduled-03 | Telling a scheduled prompt apart | Prefix enforced by a hook on `CronCreate` and a CLI refusal of a marked note or reason (Q-scheduled-01); on a scheduling host only question-tool answers count, with no session state (Q-scheduled-03, which replaces the "scheduling session" condition of Q-scheduled-02) |
| Q-order-01 | Order | One block after CHG-018's archive; CHG-004 paused until done |
| Q-scope-01, Q-safety-01, Q-size-01 | Scope, rules, profile | Section 3 |

## 8. Design direction
- **Tool line.** The new names join line 7 of the conductor. The tool checks that compare the line with CHG-001's row A0 take CHG-020's list as
  their reference (a delta, the way C010-T-027 plans one, E-55).
- **Usage tool name.** Its name fits neither the schema's key pattern nor the plugin's MCP pattern (E-11, E-12); the spec chooses between a wider
  key pattern and a second MCP pattern, with a contract copy for CHG-020 (E-15). Whether `ToolSearch` joins the line follows the live test.
- **Other hosts.** Each new name maps to `[]` in the Copilot and OpenCode tables, with a gap row. The conductor's text says what to do where a tool is
  missing (G-2). The known host marker `[Scheduled prompt` is that of the Copilot CLI (C020-R-001 §3). Whether VS Code Copilot Chat, the repository's
  Copilot target, can deliver scheduled prompts is not researched (assumption 4, section 11).
- **Clock.** `sdd now` follows C010-REQ-405 word for word; it reads no workspace and is no writing subcommand, so the bash guard already lets it pass
  as an `sdd` command (confirmed by corpus cases). No guard file changes for it.
- **Prefix and hook.** A fixed prefix, for example `[sdd-scheduled]`, starts every prompt the conductor schedules. A `PreToolUse` hook on `CronCreate`
  refuses a prompt without it. Whether `/loop` jobs pass through that hook is not known (live test); the host rule below covers them either way.
- **Host rule.** On a scheduling host, a gate decision or a round answer counts only through the question tool. The condition is the host, not a
  memory of what was scheduled, so it survives a compaction and a test can set it up. It covers one-shot jobs that have fired and been deleted, jobs
  without the prefix (0.1.1 jobs restored by `--resume`, `/loop` jobs, any job if the hook does not fire), P-01's own jobs, and every other injected
  prompt. On hosts without the scheduling tools, the text form of gate-protocol §3 and interview-protocol §4 stays as it is.
- **Way out.** When the question call is refused or fails, the conductor presents the question again through the tool at P-01's next message, and
  says that P-01 can record the decision directly with the CLI in a terminal. It never tells P-01 to enable a tool. A round answer has no CLI form:
  when the question tool is refused or missing (for example a headless `claude -p` session), a blocking round stops the phase until P-01 answers
  through the tool in a session that has it; non-blocking questions follow interview-protocol §8 only when P-01 asked for unattended drafting (CR-12).
- **CLI check.** `sdd gate approve`, `sdd gate record`, `sdd change stop` and `sdd change revise` refuse a note or reason that starts with the prefix or
  `[Scheduled prompt`, before anything is recorded. It is a second line behind the rules, not proof of who typed.
- **Live tests first.** Before the rules are built, harmless live tests settle the facts of section 11 that are deferred to the plan; a surprise
  becomes a defect of the spec.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| A `PreToolUse` hook does not fire on `CronCreate` | medium | medium: the prefix becomes a rule only (C020-OA-003 sensitivity, 3.95) | live test first; the host rule and the CLI check still hold |
| Jobs without the prefix (0.1.1 jobs restored by `--resume`, `/loop` jobs) fire | medium | medium | the host rule counts only question-tool answers on a scheduling host |
| A conductor takes an injected prompt as the answer and rewrites the note so the CLI check does not see the prefix | low | high: a gate approved without P-01 | three rules must fail at once (injected prompt, host rule, verbatim note); the eval of G-4 checks the outcome; residual risk shown at G1 |
| The question dialog fails or is refused on a scheduling host, and no typed answer counts | low | medium: a gate waits | the conductor asks again through the tool; P-01 can record the decision with the CLI in a terminal |
| The conductor fails to start where the usage tool does not exist (CLI sessions) | low | high: no conductor | live test first (C020-R-001 §2: an agent fails only when no tool resolves); fall back to leaving the usage tool out |
| The usage tool needs `ToolSearch`, or the scheduling tools are not offered in Desktop sessions | medium | medium: G-1's names are listed but do not work | live tests in a Desktop session first; G-1's check calls the tools |
| The usage tool changes or disappears (undocumented) | medium | low: pacing falls back to asking P-01 | the conductor's text treats it as optional |
| CHG-020 changes fall inside CHG-004's counted runs and restart paid runs of every conductor case | low | high: paid re-runs | G-5: one block before CHG-004 resumes at C004-T-020 |
| 0.2.0 moves later (CHG-004 paused while CHG-018 and CHG-020 finish) | high | low: about one day | accepted by P-01 (Q-order-01) |
| The spec needs more than 10 requirements | high | low | ask P-01 at the spec: keep lite or trim (CR-8) |
| Pinned line numbers move (`constructs.test.ts`, `wiring.test.ts`, `TS-1122.test.ts`) | high | low | the plan lists the pins to update (E-26 to E-29) |

## 10. Assumptions
1. [ASSUMPTION: C020-R-001 §1] A plugin agent's `tools:` line may name the scheduling tools; the installed 0.1.1 conductor is the only evidence.
2. [ASSUMPTION: P-01's earlier sessions] The usage tool exists in Claude Code desktop sessions and returns the 5-hour and weekly percentages with a
   reset time.
3. [ASSUMPTION: C020-R-001 §2] An agent whose tool list names a tool the host lacks still starts when other tools resolve.
4. [ASSUMPTION: not researched] No model can schedule a prompt on the VS Code Copilot Chat target, so the target needs no marker of its own for G-4;
   C020-R-001 §3 covers only the Copilot CLI.
5. [ASSUMPTION: observed in the conductor session of 2026-12-12] Claude Code delivers a background sub-agent's report and a task notification inside a
   frame that says it is not P-01's message; a message from another, independent session was not observed; no host documentation states this. On a scheduling host the host rule makes the frame
   unnecessary for gates and rounds.

## 11. Open questions
| Question | Owner | Blocking | Phase that settles it |
|---|---|---|---|
| Does a plugin `PreToolUse` hook fire on `CronCreate`, and on the jobs of `/loop`? | conductor (live test by the implementer, first plan task) | deferred | 20-plan, before the hook task |
| Does the main-thread conductor start when the usage tool does not resolve? | conductor (live test) | deferred | 20-plan, first task |
| Does the usage tool need `ToolSearch` in the list to be callable? | conductor (live test in a Desktop session) | deferred | 20-plan, first task; the spec states both cases |
| Are the scheduling tools offered in Desktop sessions? | conductor (live test in a Desktop session) | deferred | 20-plan, first task |
| Can VS Code Copilot Chat deliver scheduled prompts, and with which marker? | sdd-researcher | deferred | 10-spec |
| Wider schema key pattern or second MCP pattern for the usage tool? | sdd-architect | deferred | 10-spec |
| Text of the prefix | sdd-architect | deferred | 10-spec |
| How CHG-010 records the items of section 5 that CHG-020 touches | conductor, with P-01 at CHG-010's revision | deferred | CHG-010 revision (with D-002 to D-005) |

## 12. Sources
- C020-R-001 lists every external source with its retrieval date (2026-12-12): Claude Code documentation (scheduled tasks, sub-agents, hooks),
  GitHub Copilot CLI documentation, OpenCode documentation.
- Repository sources: `evidence/baseline-survey.md` (read at HEAD 0137d4d, 2026-12-12); `critic-report.md` for the files the survey does not cover
  (`tests/integration/cap11/TS-1122.test.ts`, `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md`).
- Observation: the frames of sub-agent reports and task notifications in the conductor session of 2026-12-12 (assumption 5).
