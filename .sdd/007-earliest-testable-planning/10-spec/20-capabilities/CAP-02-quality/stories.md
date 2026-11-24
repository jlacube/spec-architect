---
id: "C007-CAP-02"
artifact: spec/stories
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Plan critique for early results"
id_block: { US: 201-299, REQ: 201-299, TS: 201-299 }
---
# C007-CAP-02 — Plan critique for early results: user stories

### C007-US-201 — The critic judges how the work is sliced
- **As a** P-01 spec owner
- **I want** the plan rubric to ask whether the first milestone is a thin end-to-end path or states a valid exception, and whether each later milestone adds a result that I can see, call or run
- **So that** a plan whose results come late is reported before I see it at G3
- **Value / outcome:** C007-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C007-CAP-02
- **Context & notes:** Today the only rubric item on milestones is P3 (E-12). The critic reports a result for every item of the plan rubric (C001-REQ-711), so a new item reaches every plan review; no test pins P1 … P7, while an eval pins the 12 rows of the requirements rubric (E-41). Lite plans are judged on their checkpoints (C007-US-108). The vertical slice is the form that the planner prefers (C007-US-102); a release or close milestone shows a command output and needs no slice (Q-reasons-01). The order of the hand-off list is judged with the demo run (C007-REQ-205).
- **Out of scope:** a numeric limit (C007-NG-02); the substance of a demo (C007-US-202)
- **Requirements:** C007-REQ-201, C007-REQ-202
- **Traces to:** ideation §4.1 (G-2), §8 (Rubric and lint); DEC-001; DEC-003

### C007-US-202 — The critic finds token demos and weak exceptions
- **As a** P-01 spec owner
- **I want** the plan rubric to ask whether each demo is visibly different from the last and whether each exception is justified
- **So that** a plan cannot pass on a token demo or an easy exception that the lint accepts
- **Value / outcome:** C007-GOAL-01, C007-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C007-CAP-02
- **Context & notes:** Ideation §9, risks 1 and 2: the lint checks presence only (C007-CON-02), so substance is judged here, against the tangible checks of C007-US-104. For a foundation milestone the critic also looks for the smallest check that runs (C007-US-103; DEC-003). The lint accepts a DoD ID in place of a scenario in any row; the critic accepts it in a release or close milestone only (Q-reldemo-01) and, in every row, asks whether the IDs are defined and are those that the demo shows or proves. The plan rubric is self-contained (glossary delta): the critic has it without the planning skill, so it says briefly what its items need, the five checks, the listed reasons and the terms included (C007-REQ-203, C007-REQ-204; for the demo run C007-REQ-205). The wording keeps the demo a strong preference: a listed reason that fits the milestone passes.
- **Out of scope:** presence and list membership (C007-US-109); whether the hand-off reaches the demo (C007-US-105, C007-REQ-205); a change to the critic's agent file, and a step that has the critic load the planning skill (CR-30; `../../10-context/scope.md` §2)
- **Requirements:** C007-REQ-203, C007-REQ-204
- **Traces to:** ideation §4.1 (G-1, G-2), §8 (Rubric and lint), §9; DEC-001; DEC-003; Q-reldemo-01
