---
id: "C004-CAP-02"
artifact: spec/stories
change: "CHG-004"
phase: 10-spec
status: draft
capability: "quality"
id_block: { US: 201-299, REQ: 201-299, TS: 201-299 }
---
# C004-CAP-02 — quality: user stories

Review rounds with a budget, scoped re-reviews, one author for later rounds, and one check command. Terms:
`../../40-domain/glossary-delta.md`.

### C004-US-201 — Review rounds with a budget
- **As a** P-01 spec owner
- **I want** a re-review only after a blocker or major was fixed, at most two of them after the first critique unless a blocker was fixed, and minors fixed once
- **So that** a phase stops spending review rounds that find nothing that matters
- **Value / outcome:** C004-GOAL-01
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-02
- **Context & notes:** Q-cap-01 ("Two, blockers uncapped"); DEC-001. The phase skills say "re-run until" without a limit (ideation §2). What stays open goes to P-01 at the gate. 45.6 % of the specialists' spec and plan tokens of CHG-007 came after the first critique (OA-001).
- **Requirements:** C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-205
- **Traces to:** ideation §4.1 (G-1), §8 (Review policy); DEC-001

### C004-US-202 — A re-review reads what changed
- **As a** P-01 spec owner
- **I want** each re-review to get the changed IDs, their linked IDs and the findings as an input pack
- **So that** a re-review costs a fraction of a first critique and still sees what the fix touched
- **Value / outcome:** C004-GOAL-01, C004-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-02
- **Context & notes:** DEC-001, DEC-002. The critic may still open any file (DEC-002). Proved by C004-NFR-302 before it is relied on (OA-002).
- **Requirements:** C004-REQ-206
- **Traces to:** ideation §4.1 (G-1, G-3), §8 (Review policy)

### C004-US-203 — Findings once per round, one author for later rounds
- **As a** P-01 spec owner
- **I want** all findings of a critique fixed in one round, the authors' questions asked together, and every later round given to one author
- **So that** a phase needs fewer dispatches and fewer interview rounds
- **Value / outcome:** C004-GOAL-01
- **Priority:** Must · **Size hint:** M · **Capability:** C004-CAP-02
- **Context & notes:** DEC-001; Q-small-01 ("Every round after the first"). Built last, after the replay and the evals pass (OA-001; C004-DOD-019, C004-DOD-012; condition in C004-REQ-209); risk: one author breaks another role's conventions (ideation §9).
- **Requirements:** C004-REQ-207, C004-REQ-208, C004-REQ-209
- **Traces to:** ideation §4.1 (G-1), §8 (Review policy)

### C004-US-204 — One check command, run by the conductor
- **As a** P-01 spec owner
- **I want** the conductor to run one check command instead of dispatching the auditor for four commands
- **So that** each audit saves a dispatch, about a minute and about 17,500 tokens
- **Value / outcome:** C004-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-02
- **Context & notes:** Q-auditor-01; DEC-002. The auditor stays in the package for direct use (C004-CON-06).
- **Requirements:** C004-REQ-210, C004-REQ-211, C004-REQ-212, C004-REQ-213
- **Traces to:** ideation §4.1 (G-3); OQ-3
