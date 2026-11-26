---
id: "C004-CAP-02"
artifact: spec/requirements
change: "CHG-004"
phase: 10-spec
status: draft
capability: "quality"
---
# C004-CAP-02 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md`.

### C004-REQ-201 — Re-review after a fixed blocker or major
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a fix round of a phase ends having fixed at least one blocker or major finding, THE conductor SHALL dispatch a re-review of that phase, within the round budget of C004-REQ-202.
- **Rationale:** DEC-001 (severity trigger); Q-cap-01.
- **Stories:** C004-US-201
- **Priority:** Must
- **Acceptance:** C004-AC-201.1

### C004-REQ-202 — Two re-reviews unless a blocker was fixed
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHILE a phase has had two re-reviews after its first critique, IF the last fix round fixed no blocker finding, THEN THE conductor SHALL NOT dispatch a further re-review of that phase.
- **Rationale:** Q-cap-01 ("Two, blockers uncapped"): a fixed blocker always gets its re-review, so there is no hard limit on re-reviews while fixed blockers keep coming; majors found after the second re-review reach the gate open (C004-REQ-205).
- **Stories:** C004-US-201
- **Priority:** Must
- **Acceptance:** C004-AC-202.1

### C004-REQ-203 — No re-review after minor fixes only
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a fix round of a phase fixed no blocker or major finding, THEN THE conductor SHALL NOT dispatch a re-review of that phase.
- **Rationale:** DEC-001 (re-review only after a blocker or major was fixed).
- **Stories:** C004-US-201
- **Priority:** Must
- **Acceptance:** C004-AC-203.1

### C004-REQ-204 — Minors fixed once
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a critique reports minor findings, THE conductor SHALL send each of them to at most one fix round.
- **Rationale:** DEC-001 ("minors are fixed once or stay open").
- **Stories:** C004-US-201
- **Priority:** Must
- **Acceptance:** C004-AC-204.1

### C004-REQ-205 — Open findings at the gate
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the conductor presents a gate, THE conductor SHALL list each critic finding of the phase that is still open, with its ID and severity.
- **Rationale:** DEC-001 ("what is open goes to P-01 at the gate"). The gate summary shows counts only (C001-REQ-801). Open blockers still refuse the approval (C001-REQ-808).
- **Stories:** C004-US-201
- **Priority:** Must
- **Acceptance:** C004-AC-205.1

### C004-REQ-206 — Re-reviews focus on the input pack
- **Delta:** MODIFIED C001-REQ-714
- **Pattern:** event-driven
- **Statement:** WHEN the critic re-reviews a phase, after a fix round or in revision, THE critic SHALL review the changed IDs and the linked IDs that the input pack of its brief lists, and list that reviewed ID set in its report.
- **Rationale:** DEC-001, DEC-002. Today only a phase in revision is scoped, to the IDs changed since the last approval plus every linked ID, which the text leaves unbounded (E-70). Now every re-review is scoped; the set comes from the CLI (C004-REQ-405) against the review baseline (first pass) or the last approval (revision); linked means one trace edge (glossary delta). The critic may still open any file.
- **Stories:** C004-US-202
- **Priority:** Must
- **Acceptance:** C004-AC-206.1
- **Evidence:** E-70 — `.sdd/_living/CAP-quality.md:291` › `C001-REQ-714` (review set of a revision; layer: grep); E-123 — `plugins/architect/skills/critique-rubrics/SKILL.md:186` (section "Re-review of a revision", `reviewed_ids`; layer: grep); E-117 — `evals/cap07/TS-714.eval.mjs:43` (the only eval of the scoped set; layer: grep)

### C004-REQ-207 — One fix round per critique
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a critique of a phase ends, THE conductor SHALL dispatch in one turn the fix round for every finding of that critique that it sends for fixing.
- **Rationale:** DEC-001 ("findings are batched once per round"). The first fix round keeps the file owners in parallel (C001-REQ-216, unchanged).
- **Stories:** C004-US-203
- **Priority:** Must
- **Acceptance:** C004-AC-207.1

### C004-REQ-208 — Questions of a fix round asked together
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN specialists of a fix round return questions for P-01, THE conductor SHALL ask them together after every hand-back of that fix round has arrived and before it dispatches another specialist.
- **Rationale:** ideation §8 ("Findings and answers are batched per round"). The round size of the question tool still applies (C002-REQ-211).
- **Stories:** C004-US-203
- **Priority:** Should
- **Acceptance:** C004-AC-208.1

### C004-REQ-209 — One author for later fix rounds and alignments
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the conductor starts a fix round after the first fix round of a phase, or an alignment of the phase, THE conductor SHALL give it to one author with leave to edit every file of the phase: the conductor itself in `00-ideation`, `sdd-spec-writer` in `10-spec` and `sdd-planner` in `20-plan`.
- **Rationale:** Q-small-01 ("Every round after the first", whatever its size); DEC-001 ("leftovers and later rounds go to one author"). Such a round is one task, so C001-REQ-216 stays unchanged. The authors per phase and their preloaded skills: C004-COMP-010; an ADR of the plan records the choice. Condition (DEC-001, OA-001; critic CR-8): built last, and kept only when the replay of the reports of CHG-005 to CHG-007 (C004-DOD-019) and the planted-defect eval pair (C004-NFR-302, C004-DOD-012) pass; when either fails, the spec goes into revision to change or drop this requirement before the release.
- **Stories:** C004-US-203
- **Priority:** Should
- **Acceptance:** C004-AC-209.1

### C004-REQ-210 — Check command
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the check command runs for a change, THE sdd CLI SHALL run the lint, write the trace, run the stale check and write the status, in that order, and print the lint counts by severity, the TR coverage and the stale phases.
- **Rationale:** DEC-002 ("one check command"); the order and the output of today's audit (C001-REQ-715, E-71). A writing subcommand (C004-CON-05).
- **Stories:** C004-US-204
- **Priority:** Must
- **Acceptance:** C004-AC-210.1

### C004-REQ-211 — The conductor runs the check command
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a phase step calls for an audit, THE conductor SHALL run the check command itself.
- **Rationale:** Q-auditor-01 ("Conductor, one command"): saves a dispatch, about a minute and about 17,500 tokens per audit (OA-002).
- **Stories:** C004-US-204
- **Priority:** Must
- **Acceptance:** C004-AC-211.1

### C004-REQ-212 — No auditor dispatch in a phase
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE conductor SHALL NOT dispatch the auditor in a phase step.
- **Rationale:** Q-auditor-01. The auditor stays in the package (C004-CON-06); the spawn allowlist is unchanged (C001-REQ-217).
- **Stories:** C004-US-204
- **Priority:** Must
- **Acceptance:** C004-AC-212.1

### C004-REQ-213 — Auditor duties
- **Delta:** MODIFIED C001-REQ-715
- **Pattern:** event-driven
- **Statement:** WHEN the auditor is dispatched for an audit, THE auditor SHALL run the check command and return the error, warning and info counts, the TR coverage and the stale phases.
- **Rationale:** Q-auditor-01 (the auditor stays for direct use). The trigger "the conductor requests an audit" no longer occurs in a phase (C004-REQ-212), and the four commands become one, so the order has one definition (C004-REQ-210).
- **Stories:** C004-US-204
- **Priority:** Should
- **Acceptance:** C004-AC-213.1
- **Evidence:** E-71 — `.sdd/_living/CAP-quality.md:309` › `C001-REQ-715` (four commands in a fixed order; layer: grep); E-125 — `evals/cap07/TS-715.eval.mjs:23` and `plugins/architect/agents/sdd-auditor.md:15` (the order pinned by the eval, the commands in the agent; layer: grep)
