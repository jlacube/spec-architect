---
id: "C004-CAP-03"
artifact: spec/stories
change: "CHG-004"
phase: 10-spec
status: draft
capability: "gates"
id_block: { US: 301-399, REQ: 301-399, TS: 301-399 }
---
# C004-CAP-03 — gates: user stories

The correction path, one gate for every affected phase, and usage at the gate. Terms:
`../../40-domain/glossary-delta.md`.

### C004-US-301 — Correct a value in one pass
- **As a** P-01 spec owner
- **I want** a value or wording that I give to be replaced by one author in every phase where it stands, without a critic
- **So that** a one-value correction costs one dispatch instead of five dispatches and two gates
- **Value / outcome:** C004-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-03
- **Context & notes:** DEC-001; the correction of CHG-007 cost 882,902 specialist tokens, five dispatches and two gates (E-130, E-131). Q-downstream-01: the old value is changed in every phase it appears in.
- **Requirements:** C004-REQ-301, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307
- **Traces to:** ideation §4.1 (G-2), §8 (Correction path); DEC-001

### C004-US-302 — What is no correction takes the full path
- **As a** P-01 spec owner
- **I want** a change that adds or removes an ID, changes behaviour or sets a value I did not give to take the full revision path
- **So that** the correction path is never used for real changes
- **Value / outcome:** C004-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-03
- **Context & notes:** DEC-001; ideation §9 (the correction path used for changes that are not corrections). The CLI checks what it can: IDs added or removed. An open correction that proves to be none is switched to the full path, which ends it and brings back the critic (critic CR-2).
- **Requirements:** C004-REQ-302, C004-REQ-303
- **Traces to:** ideation §4.1 (G-2: limits of the path)

### C004-US-303 — One gate for every affected phase
- **As a** P-01 spec owner
- **I want** one gate that shows the whole diff and re-approves every affected phase with my one answer
- **So that** I see and approve everything in one decision instead of one gate per phase
- **Value / outcome:** C004-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-03
- **Context & notes:** Q-downstream-01 ("One gate for all"). Today a revise sets every later phase stale without a content test and each is re-approved at its own gate (E-95, E-97). A correction ordered at the gate of a later phase approves that phase at the same gate (critic CR-1).
- **Requirements:** C004-REQ-308, C004-REQ-309, C004-REQ-310, C004-REQ-311
- **Traces to:** ideation §4.1 (G-2); DEC-001

### C004-US-304 — Usage at the gate
- **As a** P-01 spec owner
- **I want** the gate summary to show the measured figures beside the range, and the Gate log to keep them
- **So that** each gate tells me what the phase cost against what was expected
- **Value / outcome:** C004-GOAL-04, C004-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-03
- **Context & notes:** DEC-003; every Usage cell of the archived Gate logs reads `unavailable` (E-98).
- **Requirements:** C004-REQ-312, C004-REQ-313
- **Traces to:** ideation §4.1 (G-4, G-5); DEC-003
