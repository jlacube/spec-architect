---
id: "C007-CAP-03"
artifact: spec/stories
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Upgrade of lite checkpoints"
id_block: { US: 301-399, REQ: 301-399, TS: 301-399 }
---
# C007-CAP-03 — Upgrade of lite checkpoints: user stories

### C007-US-301 — The upgrade to full carries the lite checkpoint
- **As a** P-01 spec owner
- **I want** `sdd change profile <NNN> full` to carry the checkpoint of a lite plan into the demo block of the full plan
- **So that** a change that grows keeps the demos already planned
- **Value / outcome:** C007-GOAL-05
- **Priority:** Must · **Size hint:** M · **Capability:** C007-CAP-03
- **Context & notes:** One row of the checkpoint table becomes one demo block (Q-lite-01; OQ-6), which names no milestone until the planner gives it one (C007-IF-01 §9). The upgrade preserves every ID and text (C001-REQ-119) and maps a fixed set of sections and fields (E-25); a full milestone has an ID and a lite plan has none (current-state, implication 6). The architect expects no code change for it (C007-IF-01 §9): the story is proven by tests of the upgrade. The demo entries and the "Try it" lines of lite tasks stay in the task text (E-119). Edge case: a lite plan without a checkpoint table, written before CHG-007 (C007-US-110).
- **Out of scope:** a downgrade to lite (C001-REQ-120)
- **Requirements:** C007-REQ-301, C007-REQ-302
- **Traces to:** ideation §4.1 (G-5); DEC-004; OQ-6; Q-lite-01
