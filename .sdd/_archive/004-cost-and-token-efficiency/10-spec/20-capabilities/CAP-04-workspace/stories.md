---
id: "C004-CAP-04"
artifact: spec/stories
change: "CHG-004"
phase: 10-spec
status: draft
capability: "workspace"
id_block: { US: 401-499, REQ: 401-499, TS: 401-499 }
---
# C004-CAP-04 — workspace: user stories

CLI verbs that replace model reading: batched IDs, the changed IDs since a baseline, and the input pack. Terms:
`../../40-domain/glossary-delta.md`.

### C004-US-401 — Several IDs in one call
- **As a** P-05 workspace agent
- **I want** to allocate several IDs of one type in one `sdd id next` call
- **So that** a draft needs one CLI call per type instead of one per ID
- **Value / outcome:** C004-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-04
- **Context & notes:** DEC-002; one ID per call today (E-99); 1,258 specialists' `sdd` calls in the twelve baseline windows, about 13 s each (E-107).
- **Requirements:** C004-REQ-401
- **Traces to:** ideation §4.1 (G-3), §8 (CLI)

### C004-US-402 — What changed since a baseline
- **As a** P-05 workspace agent
- **I want** the CLI to list the IDs changed since an approval, a commit or a review baseline, with their linked IDs
- **So that** the conductor and the critic know the scope of a re-review or a correction without reading the phase
- **Value / outcome:** C004-GOAL-01, C004-GOAL-02, C004-GOAL-03
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-04
- **Context & notes:** DEC-002 consequences ("missing today"). Only the last approval is stored (E-91); the impact list exists only inside `gate show` for a phase in revision (E-93, E-94); a first-pass re-review has no approval to compare with, hence the review baseline.
- **Requirements:** C004-REQ-402, C004-REQ-403, C004-REQ-404
- **Traces to:** ideation §8 (CLI)

### C004-US-403 — An input pack for a scoped dispatch
- **As a** P-05 workspace agent
- **I want** one generated file with the text of the changed and linked IDs and the open findings
- **So that** a fix, alignment or re-review dispatch reads one file instead of the whole phase
- **Value / outcome:** C004-GOAL-03
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-04
- **Context & notes:** DEC-002; files read are 81.7 % of the tool-result characters in specialists' contexts (DEC-002 context). An agent may still open any file.
- **Requirements:** C004-REQ-405, C004-REQ-406
- **Traces to:** ideation §4.1 (G-3), §8 (CLI)
