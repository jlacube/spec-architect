---
id: "C004-CAP-05"
artifact: spec/requirements
change: "CHG-004"
phase: 10-spec
status: draft
capability: "conductor"
---
# C004-CAP-05 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md`. C001-REQ-214 and C001-REQ-215
stay unchanged: the input pack is an input file named by path (E-77, E-78).

### C004-REQ-501 — Input pack in the brief
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the conductor dispatches a fix round, an alignment or a re-review, THE conductor SHALL name in the brief the input pack that it generated for that dispatch.
- **Rationale:** DEC-002 ("a generated input pack for fix, alignment and re-review dispatches"). The pack is generated against the review baseline in a first pass and against the last approval in a revision (C004-REQ-405).
- **Stories:** C004-US-501
- **Priority:** Must
- **Acceptance:** C004-AC-501.1

### C004-REQ-502 — Review baseline before a critique
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the conductor dispatches a critique of a phase, THE conductor SHALL record the review baseline of that phase before the dispatch.
- **Rationale:** in a first pass, the re-review after the next fix round is scoped to what changed since this critique (C004-REQ-206, C004-REQ-403). In a revision the pack is taken against the last approval (C004-REQ-501), so the record is not read there (critic CR-11).
- **Stories:** C004-US-501
- **Priority:** Must
- **Acceptance:** C004-AC-502.1

### C004-REQ-503 — Authors allocate IDs in one call per type
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN an author agent allocates IDs of one type and block for a step of its dispatch, THE author agent SHALL allocate them in one `sdd id next` call with their count.
- **Rationale:** DEC-002; C004-REQ-401. Today the skills say one call per ID (critic CR-5).
- **Stories:** C004-US-502
- **Priority:** Must
- **Acceptance:** C004-AC-503.1

### C004-REQ-504 — Authors lint once at the end
- **Delta:** ADDED
- **Pattern:** state-driven
- **Statement:** WHILE an author agent has files of its dispatch still to write, THE author agent SHALL NOT run the lint of the phase.
- **Rationale:** DEC-002 ("authors lint once at the end"). The post-write hook still lints each written file (C001-REQ-705, unchanged; E-106); the phase lint after the last write, and again after fixing its findings, stays.
- **Stories:** C004-US-502
- **Priority:** Must
- **Acceptance:** C004-AC-504.1
