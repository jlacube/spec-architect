---
id: "C021-CAP-04"
artifact: spec/stories
change: "CHG-021"
phase: 10-spec
status: draft
capability: "packaging-safety"
id_block: { US: 401-499, REQ: 401-499, TS: 401-499 }
---
# C021-CAP-04 — packaging-safety: user stories

### C021-US-401 — Release texts that are true
- **As a** P-03 adopter
- **I want** the changelog to state which versions are released and what 0.2.0 changes in an existing workspace, and the Copilot install notes to name the commands as I type them and as the VS Code list shows them
- **So that** I know what an update changes and find the commands on my host
- **Value / outcome:** C021-GOAL-07
- **Priority:** Must · **Size hint:** S · **Capability:** C021-CAP-04
- **Context & notes:** survey E-35 to E-38; three changelog headings (Q-scope-02); both command names (Q-copilot-02), so C002-REQ-304 stays as it is; the displayed name rests on C021-AS-02.
- **Out of scope:** a check of the headings against the git tags (C021-DEC-003, rejected)
- **Requirements:** C021-REQ-402, C021-REQ-403, C021-REQ-404
- **Traces to:** ideation §4.1 (G-7), §5; C021-DEC-003

### C021-US-402 — The fixes in every package of 0.2.0
- **As a** P-03 adopter
- **I want** 0.2.1 published in the same packages as 0.2.0, with its own changelog entry
- **So that** the package I already use gets the fixes, D1 first of all
- **Value / outcome:** C021-GOAL-07
- **Priority:** Must · **Size hint:** M · **Capability:** C021-CAP-04
- **Context & notes:** packages: ideation §5; version locations: survey E-40. A new current version breaks the test of C004-TS-148, so C004-REQ-122 has to name 0.2.0 (ideation §5, §9). Publishing: C021-CON-06.
- **Out of scope:** publishing the OpenCode package (ideation §5)
- **Requirements:** C021-REQ-401, C021-REQ-405, C021-REQ-406
- **Traces to:** ideation §4.1 (G-7), §5; C021-DEC-003
