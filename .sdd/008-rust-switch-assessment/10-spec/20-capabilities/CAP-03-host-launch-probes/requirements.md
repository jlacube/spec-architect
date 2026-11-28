---
id: "C008-CAP-03"
artifact: spec/requirements
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Host launch and fail-safe probes"
---
# C008-CAP-03 — Requirements

Terms: `../../40-domain/glossary-delta.md` (probe host, hand-wired hook command, launch form, native and Node hook
command, launch probe, fail-safe case and probe, fail open, fail closed, security probe, scratch project, stretch step).
Evidence: "spec evidence E-nn" is `../../evidence/spec-evidence.md`, "ideation survey E-nn" is
`../../../00-ideation/evidence/baseline-survey.md`. Every requirement is ADDED (`../../10-context/current-state.md`). The
probes run on REF-WIN only (constitution principle 6), in a scratch project, and wire the arms by hand outside the
shipped plugin (C008-CON-01). Components: `../../60-architecture/architecture.md` §2. Acceptance: `acceptance.md`.

### C008-REQ-301 — Launch probes of the native arms
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike SHALL run a launch probe on REF-WIN for each guard form of each native arm on each probe host.
- **Rationale:** ideation §4.1 item 4; no documented example of a native hook binary (C008-R-001 §A, §B, follow-up question 1). Every go needs a launch on Claude Code and Copilot CLI (Q-thresholds-01; C008-REQ-402), so the Bun arm is probed as well as the Rust guard: eight probes. On Copilot CLI the hook command is edited by hand, with no generator change (Q-scope-01). Launch on macOS and Linux is not probed and is a limit of the report (C008-REQ-410). The probes run the arm's REF-WIN build; an arm whose REF-WIN build failed has no executable to probe, its build record stands in their place and the arm fails its safety gates (C008-REQ-202, C008-REQ-211; C008-ERR-011).
- **Stories:** C008-US-301
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-301.1

### C008-REQ-302 — Launch probe record
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a launch probe has run, THE spike SHALL record the probe host and its version, the arm and its guard form, the hand-wired hook command and its launch form, whether the host started the arm, and, for an allow and for a deny of the arm, either whether the host applied it or that the probe could not produce it, with the reason.
- **Rationale:** C008-US-301 (host version and launch form recorded); launch forms: glossary delta (C008-R-001 §A, §B). On Copilot CLI the hook input has the Copilot shape, which the guard forms do not map (spec evidence E-15, E-16), so the arm's decisions there are no parity fact and a deny may not be producible; the record states it rather than a guess. Copilot CLI was seen blocking a call on exit 2 (spec evidence E-38). On Claude Code the guard forms decide both probe calls (glossary delta, Allow call, deny call), so once the host started the arm each decision is recorded as applied or not applied, never as not produced (C008-IF-006); a decision not applied there fails the launch gate (C008-REQ-402). A decision is not produced on Claude Code only when the arm did not start (C008-TS-304).
- **Stories:** C008-US-301
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-302.1

### C008-REQ-303 — Fail-safe probes with a native hook command
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike SHALL run a fail-safe probe on REF-WIN for each fail-safe case on each probe host with a native hook command.
- **Rationale:** ideation §4.1 item 6, §9 row 3; C008-DEC-002 consequences. Copilot CLI documents that hook timeouts fail open for every event, `preToolUse` included (C008-R-001 §B); Claude Code's behaviour in these cases is not stated (spec evidence E-39). The host sees a start failure, an exit code or the run time, not which native arm caused it, so one probe per case serves both native arms; the plan sets how each case is produced on REF-WIN. Exit code 3 is the guard's exit on a fault (spec evidence E-5; C008-REQ-105).
- **Stories:** C008-US-302
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-303.1

### C008-REQ-304 — The same cases with a Node hook command
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike SHALL run a fail-safe probe on REF-WIN for each fail-safe case on each probe host with a Node hook command, or record why the case cannot occur with one.
- **Rationale:** shows whether a fail-open behaviour is new with a native binary or exists today (C008-US-302); the fail-safe condition of the safety gates compares the two kinds of hook command (glossary delta, "Fail-open case the Node arm lacks"; C008-REQ-402).
- **Stories:** C008-US-302
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-304.1

### C008-REQ-305 — Fail-safe probe record
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a fail-safe probe has run, THE spike SHALL record the probe host and its version, the fail-safe case and how it was produced, the hook command and its kind (native or Node), the hook timeout in effect and whether it is the host's default or set on the hook entry, and whether the host failed open or failed closed, with the host's message.
- **Rationale:** C008-US-302. No hook entry sets a timeout today, so the host's default applies (spec evidence E-36): 600 s on Claude Code and 30 s on Copilot CLI by their documentation (C008-R-003); a probe may set a shorter one on its own hook entry, which the record states.
- **Stories:** C008-US-302
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-305.1

### C008-REQ-306 — Security probes of the unsigned executables
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike SHALL run a security probe on REF-WIN for the unsigned Rust guard and for the unsigned Bun arm, each once as built on REF-WIN and once as downloaded to REF-WIN from the build of the Windows x64 runner.
- **Rationale:** C008-CON-05; Q-signing-01; whether Mark of the Web is set depends on how a file arrives, Smart App Control applies to every executable, and machine-learning detections are reported on Rust binaries (C008-R-001 §D); a one-time download is the accepted delivery (Q-packaging-01). The plan sets the download tool and may add other ways of arrival (git, npm). A way of arrival whose build failed (REF-WIN, or the Windows x64 runner for the download) has no executable to probe; its build record stands in its place (C008-REQ-211; C008-ERR-011).
- **Stories:** C008-US-303
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-306.1

### C008-REQ-307 — Security probe record
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a security probe has run, THE spike SHALL record the executable, the way it arrived and whether it carried Mark of the Web, the state of Smart App Control, what Defender, SmartScreen and Smart App Control did (no action, a warning, a block or a quarantine) with any detection name, and whether the executable then ran.
- **Rationale:** C008-US-303 (the Smart App Control state of REF-WIN is recorded with the result); C008-R-001 §D. The time of a first run is measured by the cold runs (C008-REQ-207).
- **Stories:** C008-US-303
- **Components:** C008-COMP-009
- **Priority:** Must
- **Acceptance:** C008-AC-307.1

### C008-REQ-308 — Rust sdd-mcp server handshake (stretch step)
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the stretch step is reached, THE Rust sdd-mcp server SHALL complete the MCP initialisation handshake with a client over standard input and standard output.
- **Rationale:** C008-DEC-002; Q-spikesize-01; C008-CON-07 (built only when the guard spike finishes within its time box). Rust MCP SDK facts and soft spots: C008-R-002.
- **Stories:** C008-US-304
- **Components:** C008-COMP-013
- **Priority:** Could
- **Acceptance:** C008-AC-308.1

### C008-REQ-309 — Its `write_file` tool answers as the sdd MCP server (stretch step)
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHERE the stretch step is reached, WHEN a client calls the tool `write_file` of the Rust sdd-mcp server, THE Rust sdd-mcp server SHALL give the result that the sdd MCP server gives for the same call: the file written, or an error result with the same code.
- **Rationale:** one tool that calls the ported guard code (C008-US-304). `write_file` calls the path guard core (ideation survey E-11, E-12; §8.1), which carries the main fidelity risk (ideation §9 row 1), and starts no child process, so the stretch shows a server that runs without Node (Q-goals-01); `run_command` would start the sdd CLI under Node. Tool contract and error result: C002-IF-002 (constitution glossary, "Error result").
- **Stories:** C008-US-304
- **Components:** C008-COMP-013
- **Priority:** Could
- **Acceptance:** C008-AC-309.1

### C008-REQ-310 — OpenCode launch probe (stretch step)
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the stretch step is reached, THE spike SHALL record whether OpenCode on REF-WIN, configured by hand, starts the Rust sdd-mcp server, lists its tool and runs a call of it, with the OpenCode version and the configuration used.
- **Rationale:** ideation §4.1 item 4 (OpenCode is covered only with the stretch step); OpenCode reaches the guard only through the server (ideation survey E-11, E-12, §7).
- **Stories:** C008-US-305
- **Components:** C008-COMP-009
- **Priority:** Could
- **Acceptance:** C008-AC-310.1

### C008-REQ-311 — OpenCode with the server missing (stretch step)
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the stretch step is reached, THE spike SHALL record, for OpenCode on REF-WIN with the executable of the Rust sdd-mcp server missing, whether a write that an agent asks for through the server's tool is made by any tool or refused, with OpenCode's message.
- **Rationale:** the start-failure case of C008-US-302 repeated for the server (C008-US-305); ideation §4.1 item 6.
- **Stories:** C008-US-305
- **Components:** C008-COMP-009
- **Priority:** Could
- **Acceptance:** C008-AC-311.1
