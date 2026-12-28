# Conductor session — tool gaps and failed calls (2026-12-12)

Working note of the conductor, made at P-01's request ("If we need to change a bit tools allowed let's review and integrate
when we will do the next spec revision"). It is no artifact of any change: no artifact cites it. To be taken up at the next spec
revision that touches the guards or the agent tool lists (candidate: the CHG-010 revision for D-002 to D-005; notifications:
CHG-011).

Source: the session transcript `0b730244-…jsonl`, 61 error results, about 31 distinct after removing duplicate records.

## Gaps to fix in the product (proposals, not decided)

| # | Gap | Seen | Proposal |
|---|---|---|---|
| G-1 | The conductor cannot read plan usage (5-hour and weekly windows). Its agent `tools:` list has no `ToolSearch` and no `mcp__ccd_session_mgmt__get_usage`, so the pacing rule of the user's memory cannot run in a conductor session | 2026-12-12, asked by P-01 | Add the usage tool (host-specific; Claude Code desktop only) to the conductor's tools, or let `sdd` print a usage line when the host gives one |
| G-1b | Root cause found 2026-12-14: the usage tool `mcp__ccd_session_mgmt__get_usage` is served by the Desktop app's session server. Session 970cfa8f (entrypoint `claude-desktop`) called it 371 times (resets of 2026-10-11 to 2026-10-20 in its results); sessions 0d25179b (implementer) and 0b730244 (conductor) run with entrypoint `cli` (Windows Terminal), where the tool is not offered. The implementer session was started by P-01 in the terminal with remote control on; its records stay `cli` throughout, so remote control does not bring the tool (as far as the records show). Nothing was removed; the host changed | 2026-12-14, P-01 | Run sessions that must pace themselves in the Desktop app (the conductor starts there through the project setting `agent`, S-11), or check `/usage` by hand in the terminal; state the host dependency in the conductor's text (CHG-020 C020-REQ-103 already covers "no usage tool: ask P-01") and in the user's memory note |
| G-2 | No clock: `date` is refused by GUARD-BASH-001, so the conductor cannot give an ETA in local clock time (memory rule) | 1 call | Allow `date` with read-only format options in the bash allowlist, or add `sdd now` |
| G-3 | The conductor cannot write the user's auto-memory folder (`~/.claude/projects/<project>/memory/`): GUARD-PATH-001 allows only `.sdd/` and `.claude/agent-memory/architect-sdd-conductor/` | 3 incidents (5 calls) | Allow the auto-memory folder of the current project, or state in the conductor prompt that its memory is the agent-memory folder |
| G-4 | `sdd status <NNN>` is refused (no per-change filter) | 2 calls | Accept an optional change number |
| G-5 | `sdd change revise <NNN> spec` is refused; the `/architect:revise` command speaks of `spec`, `plan`, `ideation` | 1 call | Accept the aliases in the CLI |
| G-6 | `sdd defect --help` (help after a group) and `sdd defect add --change` are refused | 2 calls | Accept both (`--change` as the documented alias of the positional change) |
| G-7 | `sdd id next --count` is refused | 1 call | Accept `--count <n>` to allocate a block |
| G-9 | Every tool change, even a harmless read-only one, needs a full change and a new release; hand edits to the installed copy drift from the repository (`CronCreate`, `CronList`, `CronDelete` are in the installed 0.1.1 conductor, in no commit) | 2026-12-12 | Two tiers: safety-relevant tools and guard rules stay spec-governed; a small reviewed list of read-only extras (clock, usage reading, cron for pacing) can be switched on by a project setting that the CLI records and `sdd doctor` reports, and the installed copy is checked against the release (drift check) |
| G-8 | `sdd lint` and `sdd trace` exit non-zero on findings; the host shows them as failed calls (about 12 calls) | 12 calls | Keep the exit code; add `--report` (exit 0 unless the command itself fails) for conductor use |

## Own mistakes (no product change)

- Chained shell commands, `cat`, `sed -n`, a heredoc: 6 refusals (GUARD-BASH-001/002), redone with Read, Grep, Edit.
- Edit strings not found (4 calls): invisible characters (U+FEFF, U+00A0) in the target text; redone after a Read.
- Guessed paths that do not exist (`src/gate/approve.ts`, `src/gate/critic.ts`, a `20-capabilities/` folder of a lite change): 3 incidents.
- Tool misuse: Grep `-h` parameter, a look-around in a ripgrep pattern, `git show` of a hash from another repository.
- `WebSearch` called in the conductor session (not in its tools by design; the researcher has it): 3 calls.

## Correct refusals (no change)

- `sdd gate approve` refused on lint errors (CHG-006) and on critic blockers CR-1, CR-2 (CHG-018 G1): the gate rules working.
- Two actions declined by P-01 (permission prompt).
- The planner run cut by "Login reached its time limit": subscription sign-in expiry, fixed by `/login`.

## Notifications (P-01's interest: "call me" or "talk to me" when something important happens)

Options to analyse in CHG-011 (implementation phase and coordination), with an options analysis:

1. Windows toast from a `Notification`/`Stop` hook (local, free).
2. Phone push through a self-hosted or authenticated ntfy topic, Pushover, or a Telegram bot (cheap; the message must carry no private data such as the user's email).
3. Spoken message on the PC (Windows speech through PowerShell) for "talk to me".
4. A phone call through a voice API (Twilio or similar; paid per call; needs an account and a secret kept outside the repository).

Triggers to define: gate ready, task blocked, defect opened, usage at 95 %, session stopped by a limit, change archived.

## Found during the CHG-010 revision (2026-12-14), left out by P-01's "Spec revision, gaps apart"

- The commit verb (C010-REQ-407) could commit a `HEAD` file inside an approved phase folder, which C018-REQ-107 refuses for the gate commit.
- On a scheduling host, a waiver, rejection or stop that P-01 types between gates (C010-REQ-108, C010-REQ-110, C010-REQ-214) is not confirmed
  through the question tool (CHG-020's host rule covers gate decisions, round answers and revision requests only).
- Once CHG-010 and CHG-020 are archived, C010-REQ-405 and C020-REQ-104 are two living entries with the same statement.
- C020-TS-126 rows 3–4 put `text.txt` outside the workspace; with CHG-010's file form the CLI refuses that file with ERR-CLI-034 before
  ERR-CLI-037. Settled on the CHG-010 side (2026-12-14, critic CR-51/CR-13): C010-T-004 moves the file below `.sdd/` in that test, C010-T-016
  updates the C020-TS-125 pin; CHG-020 is not revised for it.

## Transcript lessons on OpenCode and Copilot (P-01, 2026-12-13)

CHG-019 reads Claude Code transcripts only ("1 + log that we will need to address the other 2 in a later change", CHG-019 Q-scope-01).
A later change adds OpenCode (HTTP API, no documented schema) and Copilot (CLI and VS Code, undocumented formats) to its host-neutral record.

## Live view of the SDD cycle (P-01, 2026-12-12: "Yes, add to CHG-011 (Recommended)")

For CHG-011's ideation, beside the notifications: a live dashboard next to the chat with one column per change (phases as boxes coloured by
gate status), the implementer's task bar, the agents running now with what each does, and a "waiting for you" panel on top; sources
`registry.json`, `trace.json`, the task files and `git log`. A quick personal status line (one line under the chat) can be built separately in a
normal session, outside the product.
