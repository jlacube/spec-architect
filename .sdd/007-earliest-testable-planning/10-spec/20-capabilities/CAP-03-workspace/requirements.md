---
id: "C007-CAP-03"
artifact: spec/requirements
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Upgrade of lite checkpoints"
---
# C007-CAP-03 — Requirements

Terms: `../../40-domain/glossary-delta.md`.

### C007-REQ-301 — Checkpoint table carried by the upgrade to full
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` runs on a lite change whose `20-plan/plan.md` holds a checkpoint table, THE sdd CLI SHALL move the table, its lines unchanged, into `20-plan/10-strategy.md`, as rows of the demo table that C007-IF-01 §2.4 reads there.
- **Rationale:** C007-DEC-004; ideation §4.1 G-5; Q-lite-01 ("one row becomes one demo block at the upgrade to full"). C006-REQ-109 keeps the lines of the moved lite text unchanged and stays as stated. It therefore binds C007-IF-01: its reading rule takes the line of a checkpoint row as a demo block or a demo exception. C001-REQ-119 stays as stated too: it names no checkpoint, the upgrade refuses a new ID (E-121) and a lite plan has no milestone ID (E-110), so a carried row names no milestone until the planner gives it one in the full plan (C007-REQ-101; C007-IF-01 §9). The table is part of the section Strategy, which the upgrade moves today (E-112, E-113; C007-CON-08), so C007-IF-01 §9 expects no change of `src/workspace/upgrade.ts`: the requirement is verified by tests, and the code changes only if one of them shows that it must (C007-DEC-004 has the file in scope). A table in another level-2 section would go to `20-plan/00-index.md` (E-115). The demo-run steps, the demo-run entries and the `Try it` lines of lite tasks stay in the bodies of the task files (E-119).
- **Stories:** C007-US-301
- **Priority:** Must
- **Acceptance:** C007-AC-301.1

### C007-REQ-302 — Upgrade of a lite plan without a checkpoint table
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` runs on a lite change whose `20-plan/plan.md` holds no checkpoint table, THE sdd CLI SHALL write a full plan that holds no demo block and no demo exception.
- **Rationale:** lite plans scaffolded or approved before CHG-007 hold no checkpoint table (E-108; C007-US-110). They are upgraded as today (C001-REQ-119); the CLI invents no demo, and the planner states the demos in the full plan when it is open (C007-REQ-101, C007-REQ-122).
- **Stories:** C007-US-301
- **Priority:** Must
- **Acceptance:** C007-AC-302.1
