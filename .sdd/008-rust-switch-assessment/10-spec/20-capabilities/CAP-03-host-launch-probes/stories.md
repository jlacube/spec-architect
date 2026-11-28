---
id: "C008-CAP-03"
artifact: spec/stories
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Host launch and fail-safe probes"
id_block: { US: 301-399, REQ: 301-399, TS: 301-399 }
---
# C008-CAP-03 — Host launch and fail-safe probes: user stories

Runs that show whether the hosts launch a native guard, what they do when it cannot run, and how Windows treats the
unsigned binaries; the minimal Rust sdd-mcp server as the stretch step. Scope: `../../10-context/scope.md`; current code
and evidence references: `../../10-context/current-state.md`.

### C008-US-301 — The native guard launched as a hook command
- **As a** P-01 spec owner and maintainer
- **I want** to run Claude Code and Copilot CLI on REF-WIN with the Rust guard, and the Bun arm, wired by hand as their PreToolUse hook command in place of `node sdd.mjs`, and record whether each host starts it, passes it the hook input and applies its allow or deny
- **So that** the claim that the hosts can launch a native guard rests on a run, not on documentation without an example
- **Value / outcome:** C008-GOAL-04
- **Priority:** Must · **Size hint:** M · **Capability:** C008-CAP-03
- **Context & notes:** Documented launch shapes: Claude Code exec and shell forms with `${CLAUDE_PLUGIN_ROOT}`, Copilot CLI `exec` and `args`, `bash`, `powershell`, `command`; rated low for a bundled native binary, with no documented example (C008-R-001 §A, §B, follow-up question 1). Wired by hand outside the shipped plugin, in a scratch project (C008-CON-01; ideation survey §8.1; glossary delta). Each probe records the host version and the launch form used. On Copilot CLI the hook command is edited by hand with no generator change (Q-scope-01), and the Copilot hook input is not mapped by the Claude Code guard forms (spec evidence E-15, E-16), so the probe there shows the launch and the handling of the exit codes. The Bun arm is probed too, because every go needs a launch on both hosts (Q-thresholds-01). REF-WIN only (constitution principle 6); the report states that launch on macOS and Linux is not probed.
- **Requirements:** C008-REQ-301, C008-REQ-302
- **Traces to:** ideation §4.1 item 4; C008-R-001 follow-up questions

### C008-US-302 — What each host does when the guard cannot run
- **As a** P-01 spec owner and maintainer
- **I want** to record, for Claude Code and Copilot CLI, whether the guarded tool call is allowed or denied when the guard binary cannot start (missing or not executable), is blocked by Windows (Smart App Control, Defender), ends with an exit code other than 0 and 2, or exceeds the host's hook timeout
- **So that** the report knows whether a native guard can open a safety hole, not only whether it is faster
- **Value / outcome:** C008-GOAL-06
- **Priority:** Must · **Size hint:** M · **Capability:** C008-CAP-03
- **Context & notes:** Ideation §9 row 3. Copilot CLI documents that hook timeouts fail open for every event, `preToolUse` included (C008-R-001 §B), and was observed failing closed on exit 2 (spec evidence E-38); what Claude Code does in any of these cases is not stated (spec evidence E-39). No hook entry sets a timeout today, so the host default applies (spec evidence E-36; defaults in C008-R-003). The Node guard ends with exit 3 on an internal fault (spec evidence E-5) and a Rust guard can end abnormally too, hence the abnormal-exit case. The same cases run with `node sdd.mjs` show whether a behaviour is new with a native binary or exists today. How a block is produced on REF-WIN is set in the plan. On OpenCode the guard runs inside the sdd-mcp server: covered only with the stretch step (C008-US-305).
- **Requirements:** C008-REQ-303, C008-REQ-304, C008-REQ-305
- **Traces to:** ideation §4.1 item 6, §9 row 3; C008-DEC-002 consequences; C008-R-001 follow-up questions

### C008-US-303 — Windows security behaviour of the unsigned binaries
- **As a** P-01 spec owner and maintainer
- **I want** to record what Defender, SmartScreen and Smart App Control do on REF-WIN when the unsigned Rust binary and the unsigned Bun executable run for the first time, with the way each file arrived on the machine
- **So that** the report weighs the reputation and blocking risk of each route before signing is decided in a migration
- **Value / outcome:** C008-GOAL-06, C008-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-03
- **Context & notes:** Q-signing-01; C008-CON-05; C008-DEC-002 consequences. Facts and gaps: unsigned files start with no reputation, Smart App Control blocks unsigned files without a positive reputation, whether Mark of the Web is set depends on how the file arrives (git, curl and npm unverified), and machine-learning detections are reported on Rust binaries (C008-R-001 §D). The Smart App Control state of REF-WIN is recorded with the result.
- **Requirements:** C008-REQ-306, C008-REQ-307
- **Traces to:** ideation §9 rows 2 and 3; Q-signing-01

### C008-US-304 — A minimal Rust sdd-mcp server (stretch step)
- **As a** P-01 spec owner and maintainer
- **I want** a Rust sdd-mcp server that completes the MCP stdio handshake and serves one tool that calls the ported guard code
- **So that** the MCP side of a rewrite and the Rust MCP SDK are tried before a migration
- **Value / outcome:** C008-GOAL-04
- **Priority:** Could · **Size hint:** M · **Capability:** C008-CAP-03
- **Context & notes:** C008-DEC-002, Q-spikesize-01: built only when the guard finishes within its time box (C008-CON-07). The current server and its tools `write_file`, `replace_text` and `run_command`: ideation survey E-10; `write_file` calls the path guard core and `run_command` the bash guard core (ideation survey E-11, E-12). Rust MCP SDK facts and soft spots: C008-R-002. The stretch serves `write_file` (C008-REQ-309).
- **Out of scope:** the other tools and the `files` and `shell` profiles of the current server.
- **Requirements:** C008-REQ-308, C008-REQ-309
- **Traces to:** ideation §5 (in scope); C008-DEC-002; Q-spikesize-01

### C008-US-305 — OpenCode launches the Rust sdd-mcp server (stretch step)
- **As a** P-01 spec owner and maintainer
- **I want** OpenCode, configured by hand, to start the Rust sdd-mcp server of C008-US-304 and run its tool, and the start-failure case of C008-US-302 repeated for that server
- **So that** the launch and fail-safe facts also cover the host that reaches the guard only through the server
- **Value / outcome:** C008-GOAL-04, C008-GOAL-06
- **Priority:** Could · **Size hint:** S · **Capability:** C008-CAP-03
- **Context & notes:** Ideation §4.1 item 4 (OpenCode is covered only if the stretch step is reached); C008-CON-07. Copilot VS Code also runs the guard inside the sdd MCP server (glossary, "Copilot hooks fallback"); the ideation names only OpenCode for this probe.
- **Requirements:** C008-REQ-310, C008-REQ-311
- **Traces to:** ideation §4.1 items 4 and 6; C008-DEC-002
