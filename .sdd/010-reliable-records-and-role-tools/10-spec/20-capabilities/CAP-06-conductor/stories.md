---
id: "C010-CAP-06"
artifact: spec/stories
change: "CHG-010"
phase: 10-spec
status: draft
capability: "conductor"
id_block: { US: 601-699, REQ: 601-699, TS: 601-699 }
---
# C010-CAP-06 — conductor: user stories

The tools and one rule of the agents (ideation §5, item 8). Terms: `../../40-domain/glossary-delta.md`.

### C010-US-601 — Tools that match the duties
- **As a** P-05 workspace agent
- **I want** the critic, the auditor, the researcher and the options analyst to have the tools that their duties need, and no tool that their description rules out
- **So that** no duty is skipped or done by the agent whose work is under review
- **Value / outcome:** C010-GOAL-04, C010-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-06
- **Context & notes:** mismatches: survey E-48, E-49 and Details 13; `C-13`, `C-32`, `D-02`. One review file per review fits the critic's Write tool (C010-DEC-001). CHG-004 changes the auditor's duties first (C004-REQ-213). The tool lists are pinned by a table of archived CHG-001 (E-123 to E-125), so the spec gives a delta of that table.
- **Out of scope:** new agents and the list of agents that the conductor may start
- **Requirements:** C010-REQ-601
- **Traces to:** ideation §5 (item 8)

### C010-US-602 — No time that was not read
- **As a** P-01 spec owner
- **I want** the agents never to state a date or a time that they did not read from a tool
- **So that** I can rely on every time in a message or a record
- **Value / outcome:** C010-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-06
- **Context & notes:** C010-DEC-002 gives the clock (C010-US-403); P-01 corrected invented times twice (`A-05`). For files that an agent writes by hand, an eval checks the rule (ideation §4.1, goal 5).
- **Out of scope:** the dates that the sdd CLI writes itself
- **Requirements:** C010-REQ-602
- **Traces to:** ideation §4.1 (goal 5), §5 (item 8)
