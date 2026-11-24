---
id: "C007-SPEC-CONSTRAINTS"
artifact: spec/constraints
change: "CHG-007"
phase: 10-spec
status: draft
---
# C007 — Architecture constraints

Scope constraints C007-CON-01 … C007-CON-05: `../10-context/scope.md` §4. The constraints of the archived changes apply
unchanged; C001-CON-13 (pure lint rules), C001-CON-14 (files that only the CLI writes) and C001-CON-15 (procedures exist
once) bind this change directly.

| ID | Constraint | Source | Affects |
|---|---|---|---|
| C007-CON-06 | One row form (C007-IF-01 §2) states demo blocks, demo exceptions and checkpoint rows in both profiles, and one function reads it for the lint; no second form and no second reading rule exists, and the plan rubric, which describes in its own words what it judges, sets no other form | C007-DEC-004; Q-lite-01; C006-REQ-109; constitution, principle 2 | C007-COMP-01, C007-COMP-02, C007-COMP-04, C007-COMP-05, C007-COMP-06, C007-COMP-07, C007-COMP-09 |
| C007-CON-07 | The ID definitions of the workspace model, every existing lint rule and the approval hash keep their code and their findings; the demo table holds no milestone ID in a first cell, and task frontmatter gets no key; a global DoD item (`DOD-G-nn`) stays outside the IDs of the model and is read by C007-IF-01 §2.4 (rule 6) alone, in a `Scenarios` cell | C007-DEC-001 (a new rule beside the existing ones); C005-REQ-121; C001-CON-13; for the global item, the conductor's reading of Q-reldemo-01 (C007-IF-01 §13) | C007-COMP-05, C007-COMP-06, C007-COMP-08 |
| C007-CON-08 | The checkpoint table stays inside the level-2 section Strategy of a lite plan, so that the upgrade carries its lines with the section it moves today | C007-DEC-004; C006-REQ-109 | C007-COMP-05, C007-COMP-07 |
| C007-CON-09 | Demo evidence lies outside `.sdd/`, and no sdd subcommand reads, writes, moves or requires it | C007-DEC-004 (`sdd-implement` unchanged); C005-REQ-117; C005-REQ-121 | C007-COMP-01, C007-COMP-02, C007-COMP-08 |
| C007-CON-10 | CHG-007 adds no task kind, no hand-off line, no sdd subcommand or option, no CLI error code and no guard rule; a demo reaches the implementer only through the text of its carrier task | Q-demorun-01; C007-DEC-002; C007-NG-01 | C007-COMP-01, C007-COMP-02, C007-COMP-05, C007-COMP-06 |
| C007-CON-11 | The demo rule decides from `change.md` and one plan file of the change; it opens no task file, hand-off, approval record or constitution, starts no process and runs no step of a demo | C007-DEC-001; C001-CON-13; C001-NFR-102 | C007-COMP-06 |
