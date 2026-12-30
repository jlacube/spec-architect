---
id: "C021-CAP-01"
artifact: spec/stories
change: "CHG-021"
phase: 10-spec
status: draft
capability: "gates"
id_block: { US: 101-199, REQ: 101-199, TS: 101-199 }
---
# C021-CAP-01 — gates: user stories

"Overlap" is defined in C021-OA-001, section Problem.

### C021-US-101 — Figures of a later phase during a correction
- **As a** P-01 spec owner
- **I want** `sdd estimate` and `sdd gate show` of a later phase to show what that phase has used while an earlier phase is corrected
- **So that** I do not judge the later phase on a missing or too low figure
- **Value / outcome:** C021-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C021-CAP-01
- **Context & notes:** D2; only with usage reading on. The Measured line and the Target lines are both affected (survey E-15, E-16). The time from which a window counts: ideation §8, D2.
- **Out of scope:** the output of `sdd usage` (C021-NG-06)
- **Requirements:** C021-REQ-101
- **Traces to:** ideation §4.1 (G-2), §8 (D2)

### C021-US-102 — A Stop counts once, for the current phase, and lasts
- **As a** P-01 spec owner
- **I want** a Stop to be recorded once, under the phase the change is in, and a stopped change to take no later revise or stop
- **So that** the Gate log and the usage record show what I decided, and no phase is reopened that can never be approved
- **Value / outcome:** C021-GOAL-03, C021-GOAL-04
- **Priority:** Must · **Size hint:** M · **Capability:** C021-CAP-01
- **Context & notes:** D3 and D4, in one story because their fixes ship together (C021-CON-03). C021-DEC-002 sets the result of each command, on an `archived` change too. A Stop during a correction of an earlier phase: survey E-21.
- **Out of scope:** resuming a stopped change (C021-NG-01); the other writing commands (C021-NG-05)
- **Requirements:** C021-REQ-102, C021-REQ-103, C021-REQ-104, C021-REQ-105
- **Traces to:** ideation §4.1 (G-3, G-4), §8 (D3 and D4); C021-DEC-002

### C021-US-103 — An overlap is visible at the gates
- **As a** P-01 spec owner
- **I want** the gate summary of the spec and of the plan to show each overlap with another active change
- **So that** I can plan the order of the archives and the text of the requirements before either change is archived
- **Value / outcome:** C021-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C021-CAP-01
- **Context & notes:** C021-DEC-001: a line only when there is an overlap, seen from both sides, so a change that only renames the requirement gets it too. Added requirement: C021-CON-05. The warning at archive is C021-US-201.
- **Out of scope:** a lint finding for an overlap (C021-NG-03)
- **Requirements:** C021-REQ-106
- **Traces to:** ideation §4.1 (G-5), §8 (Overlap); C021-DEC-001
