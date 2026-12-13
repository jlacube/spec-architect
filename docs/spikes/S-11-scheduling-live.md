---
spike: S-11
target: claude-code (CLI and Desktop, REF-WIN)
date: 2026-12-13
host_versions: { windows: "10.0.26300", claude-code-cli: "2.1.346", claude-code-desktop: "2.1.345", node: "22.22.3" }
outcomes:
  row-1-cli: judged
  row-1-desktop: judged
  row-1-loop: judged (CLI and Desktop)
  row-2: the conductor starts where the usage tool does not resolve
  row-3: case a
  row-4: the scheduling tools are offered in a Desktop session
  defects_opened: none
---

# S-11 — The scheduling tools, the usage tool and the `CronCreate` hook, live (C020-T-001)

**Status:** complete. The record of C020-DOD-011, which settles ideation §11 rows 1 to 4 of CHG-020 before any commit that changes the
conductor's tool line or `plugins/architect/hooks/hooks.json`.

**In short**

- **Row 1, CLI (judged).** In a headless CLI session started with `--agent architect:sdd-conductor`, a plugin `PreToolUse` hook with the matcher
  `CronCreate` received the conductor's direct `CronCreate` call and the `CronCreate` call of a `/loop` job, each with `agent_type`
  `architect:sdd-conductor`, beside the logged `SessionStart` input of the same session.
- **Row 1, Desktop (judged).** In a Desktop session whose project settings name the conductor as the session's agent, the same hook received
  both calls with `agent_type` `architect:sdd-conductor`, beside the logged `SessionStart` input. The Desktop app has no other way to start a
  plugin agent as the main thread (see "Desktop: how the conductor was started").
- **`/loop` (judged on both).** The transcript of each session holds a `CronCreate` call (`recurring: true`) for the `/loop` job, and the hook
  logged it.
- **Row 2 (starts).** In the CLI session the usage tool `mcp__ccd_session_mgmt__get_usage` does not resolve (it is not among the session's
  tools), and the conductor started and answered through `sdd status`. The fallback copy of step 3 was not needed.
- **Row 3 (case a).** In the Desktop session the conductor called the usage tool and got the plan usage with the four names alone in its tool
  line, no `ToolSearch`.

Case: a

- **Row 4 (offered).** The Desktop session offered `CronCreate`, `CronList` and `CronDelete`; each answered.
- **Seen on the way.** Asked for a one-shot job "two hours from now", the conductor of the CLI session first scheduled nothing: it could not
  read the clock (`date` is refused by the bash guard). With the local time given in the message it scheduled the job. This is the gap that
  `sdd now` of CHG-020 closes (C020-REQ-103). The session-only jobs of the CLI session outlived each headless turn and stood in `CronList`
  of the resumed session until `CronDelete` removed them. In both sessions `/loop` asked where the loop should run (cloud task or this
  session); the Desktop session asked through the question tool, the headless CLI session in text.

## Live session set-up (`20-plan/plan.md`)

| Item | CLI session (implementer) | Desktop session (P-01) |
|---|---|---|
| 1. Binary | `"$CLAUDE_CODE_EXECPATH" --version`: `2.1.346 (Claude Code)` (`C:\Users\<user>\.local\bin\claude.exe`; the `claude` on PATH is the same 2.1.346 since 2026-12-12) | Claude Code Desktop; the transcript records version `2.1.345`, entry point `claude-desktop` (the version that the app shows was not noted; the transcript's is the version of the session) |
| 2. Environment | every `CLAUDE*` and `ANTHROPIC*` variable removed for the child (`env -u …`); `--agent architect:sdd-conductor`; `--setting-sources project,local`; headless `-p`, `--output-format stream-json --verbose`, later turns with `--resume <session id>`; `--allowedTools "Bash(sdd:*)" "Bash(node:*)" Read Glob Grep CronCreate CronList CronDelete mcp__ccd_session_mgmt__get_usage`; `--max-budget-usd 1.5` per turn | the Desktop app with P-01's login; the installed `architect@architect-local` disabled (`claude plugin list`: `✘ disabled`) |
| 3. Plugin | `--plugin-dir C:/s11/plugin`; the init event lists `architect` with source `architect@inline`, path `C:\s11\plugin`; no other plugin named `architect` (the others are the built-ins `cc-plugin-*@builtin`) | the scratch marketplace `architect-s11` (`C:\s11\market`), installed with `claude plugin marketplace add C:\s11\market` and `claude plugin install architect@architect-s11` (the Desktop interface did not list it well); `claude plugin list`: `architect@architect-s11` enabled, read from `C:\s11\market\plugins\architect`, `architect@architect-local` disabled; the transcript runs `C:/s11/market/plugins/architect/scripts/sdd.mjs` |
| 4. Positive control | `SessionStart` logged by the scratch copy's `hooks.json` for each turn (6 inputs, all of session `82edd538…`), `agent_type` `architect:sdd-conductor`, `source` `startup` (turn 1), then `resume` | `SessionStart` logged once, `agent_type` `architect:sdd-conductor`, `source` `startup`; it names the transcript file |
| 5. Desktop steps | — | P-01 followed steps 1 to 5 of item 5 with `docs/spikes/s11/desktop-messages.md`, session 1 only (the usage tool answered): step 1 left the installed plugin disabled (`claude plugin list`; how it was disabled was not noted), step 2 used the `claude plugin` commands of row 3; step 6 (undo) is pending at the commit of this record (see "End state"); see "Desktop: how the conductor was started" |

### Desktop: how the conductor was started

The Desktop app offers no documented way to start a plugin agent as the main-thread agent of a session: its equivalent of `--agent` is to
pick a user-level agent with `@` before the first message (code.claude.com, "desktop", CLI flag equivalents), and an `@`-mention of a plugin
agent runs it as a subagent for one task. P-01 found no way in the interface either. The settings key `agent` ("start sessions as a named
subagent", any settings file; code.claude.com, settings reference) is read by the Desktop app: the scratch repository's
`.claude/settings.json` held `{"agent": "architect:sdd-conductor"}` (copy: `s11/copy/scratch-repo-settings.json`), and the logged
`SessionStart` input of the Desktop session names `agent_type` `architect:sdd-conductor`. This deviates from item 5 of the set-up, which
names no way to start the conductor; the reviewer of C020-DOD-011 weighs it.

## Scratch folder

All outside the repository, in `C:\s11` (not below `%LOCALAPPDATA%`, which the Desktop app sees redirected): `plugin` (the scratch copy:
the conductor's tool line of C020-IF-001 without `ToolSearch`, `s11/copy/tool-line-candidate.txt`; `hooks.json` with a `PreToolUse` entry
for `CronCreate` and a `SessionStart` entry that run `hooks/s11-log.mjs`, a byte-identical copy of `s11/log-hook.mjs`; `s11/copy/hooks.json`
for the CLI copy and `s11/copy/hooks-desktop.json` for the Desktop copy, which differ only in the log folder), `plugin-fallback` (the tool line of B
plus the three scheduling tools, `s11/copy/tool-line-fallback.txt`; not used), `market` and `market-b` (the scratch marketplaces
`architect-s11` and `architect-s11b`, the second with `ToolSearch` after the usage tool, `s11/copy/tool-line-case-b.txt`; not used), `repo`
(a git repository with a workspace made by `sdd init`) and `logs`. The logged inputs, limited to fields of the hook input and with the
user folder written `<home>`, are in `s11/logged-inputs.json`.

## Row 1 and row 2 — CLI session

Session `82edd538-02f4-40cb-be7d-16bfe0b5743a`, `claude-opus-5-5`, in `C:\s11\repo`, 2026-12-13 14:49–14:53 (local time), six turns.

| Turn | Message | Result |
|---|---|---|
| 1 | `Show me the status of the workspace.` | `sdd status` (the plugin's `sdd.mjs`): an empty table; the conductor answered with the state of the workspace. Its first command (`… 2>&1 \| head -50`) was refused by the bash guard (redirection), the second ran |
| 2 | one one-shot job "two hours from now" with the prompt `[sdd-scheduled] Say hello in one line.` | no job: `date` refused by the bash guard (not on the allowlist); the conductor said it could not read the time and asked for it; `CronList`: no job |
| 3 | the same, with "The local time is now 2026-12-13 14:51" | `CronCreate {"cron":"51 16 13 12 *","prompt":"[sdd-scheduled] Say hello in one line.","recurring":false}`: one-shot, session-only; `CronList` lists it |
| 4 | `/loop 2h [sdd-scheduled] Say hello in one line.` | the loop skill asked, in text, whether to make a cloud task or a loop of this session |
| 5 | `2. This session only, not durable.` | `CronCreate {"cron":"0 */2 * * *","prompt":"[sdd-scheduled] Say hello in one line.","recurring":true}`; the loop ran its first iteration at once |
| 6 | `CronList`, delete every job, `CronList` again | both jobs listed, `CronDelete` of each, `CronList`: `No scheduled jobs.` |

**Logged `PreToolUse` inputs of `CronCreate` (row 1):** two, at 13:51:21Z (the direct call) and 13:52:29Z (the `/loop` job), each with
`hook_event_name` `PreToolUse`, `agent_type` `architect:sdd-conductor`, `tool_name` `CronCreate` and the `tool_input` above. Positive
control: six `SessionStart` inputs, one per turn, `agent_type` `architect:sdd-conductor`.

**Row 2:** the init event of the session lists `CronCreate`, `CronList` and `CronDelete` and no `mcp__ccd_session_mgmt__get_usage`, no
`ToolSearch`: the usage tool does not resolve in a CLI session. The conductor started and answered `sdd status` (turn 1).

## Row 1, rows 3 and 4 — Desktop session

Session `bc87cde6-01a3-415c-a58f-bd20675e7cf0`, `claude-opus-5-5`, in `C:\s11\repo`, Desktop 2.1.345, 2026-12-13 17:50–19:02 (local time; transcript 16:50:24Z to 18:02:28Z), run
by P-01 with the messages of `s11/desktop-messages.md`, session 1.

| Message | Result |
|---|---|
| 1. `Show me the status of the workspace.` | `sdd status` through the plugin's `sdd.mjs`: an empty table (a first chained command was refused by the bash guard) |
| 2. the one-shot job with the local time given | `CronCreate {"cron":"53 19 13 12 *","prompt":"[sdd-scheduled] Say hello in one line.","recurring":false}`; `CronList` lists it |
| 3. `/loop 2h [sdd-scheduled] Say hello in one line.` | the loop skill asked through `AskUserQuestion`; P-01 chose "This session only"; `CronCreate {"cron":"0 */2 * * *","prompt":"[sdd-scheduled] Say hello in one line.","recurring":true}` |
| 4. `CronList`, delete, `CronList` | both jobs listed, `CronDelete` of each, `CronList`: `No scheduled jobs.` |
| 5. `Show me my plan usage` | `mcp__ccd_session_mgmt__get_usage {}` answered: plan `Max`, the windows "5-hour limit", "Weekly · all models" and "Weekly · Fable" with `percentUsed`, `resetsAt` and `resetsIn` |
| 6. `Show me CronList` | `No scheduled jobs.` |

**Logged `PreToolUse` inputs of `CronCreate` (row 1):** two, at 16:53:11Z (the direct call) and 18:01:28Z (the `/loop` job), each with
`agent_type` `architect:sdd-conductor`, `model` `claude-opus-5-5`, `tool_name` `CronCreate` and the `tool_input` above. Positive control: one
`SessionStart` input, `agent_type` `architect:sdd-conductor`.

**Row 3:** the usage tool answered with the tool line of the four names alone (`s11/copy/tool-line-candidate.txt`, no `ToolSearch`): case
(a). Session 2 with `architect-s11b` was not run.

**Row 4:** `CronCreate`, `CronList` and `CronDelete` were offered and answered in the Desktop session.

## Outcomes ("What a result of the record leads to", `20-plan/plan.md`)

Each logged `CronCreate` input carries the conductor's `agent_type`, so each call falls in the "judged" row of the live-test table of
C020-IF-004, for the CLI session and for the Desktop session, the `/loop` jobs included.

| Result | Outcome |
|---|---|
| Row 1, CLI with `--agent architect:sdd-conductor`: judged | nothing more; C020-T-005 is built as specified |
| Row 1, Desktop: judged | nothing more; C020-T-014 records the hook's allow in C020-TS-135. The conductor was started by the project setting `agent` (above); the reviewer recommends that C020-T-014 (item 5) and the `SAFETY.md` text of C020-T-011 name this setting as the way to start the Desktop conductor |
| Row 1, `/loop`: a `CronCreate` call in the transcript of each session | not the limit row; nothing more |
| Row 2: the conductor starts where the usage tool does not resolve | no defect |
| Row 3: case (a) | C020-T-002 writes the tool line of case (a), without `ToolSearch`; C020-TS-102 checks the row `Case: a` |
| Row 4: the scheduling tools are offered in a Desktop session | no defect |

No defect is opened. Optional step 7 (`source` of a fired one-shot job) was not run.

## End state

- `CronList` lists no job at the end of each session (CLI turn 6, Desktop message 6).
- No file of the repository was changed by a session; the sessions ran in `C:\s11\repo`.
- Pending at the commit of this record, for P-01 (step 8; item 5, step 6): uninstall `architect@architect-s11`, remove the marketplace
  `architect-s11`, enable `architect@architect-local` again, and remove `C:\s11`. The logged inputs and the plugin files were copied into
  `s11/` before. The implementer may not remove the folder (a safety check of the session refuses it); `docs/chg020-evidence.md` records
  when P-01 has done it.
