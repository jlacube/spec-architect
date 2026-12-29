---
id: "C004-CAP-04"
artifact: spec/requirements
change: "CHG-004"
phase: 10-spec
status: draft
capability: "workspace"
---
# C004-CAP-04 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md`. Writing subcommands get their
rows by C004-CON-05.

### C004-REQ-401 — ID allocation
- **Delta:** MODIFIED C001-REQ-109
- **Pattern:** event-driven
- **Statement:** WHEN `sdd id next <TYPE>` runs inside a change with a count n, n being 1 when no count is given, THE sdd CLI SHALL persist the n allocations in that change's `ids.json` before printing the n allocated full-form IDs on standard output, one per line in ascending order.
- **Rationale:** DEC-002 (batched allocation). Today one ID per call (E-99). C001-REQ-110 (no reuse) binds the batch unchanged. The call keeps its read-modify-write without a lock (E-99), so authors do not allocate in parallel calls.
- **Stories:** C004-US-401
- **Priority:** Must
- **Acceptance:** C004-AC-401.1
- **Evidence:** E-76 — `.sdd/_living/CAP-workspace.md:254` › `C001-REQ-109` (one ID per call, persisted first; layer: grep); E-99 — `src/workspace/ledger.ts:125` › `nextId` (one ID per call, no lock, callers; layer: serena)

### C004-REQ-402 — Changed IDs since a baseline
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the changed-IDs verb runs for a phase against a baseline, THE sdd CLI SHALL print the IDs added, modified and removed in that phase since the baseline, each with its linked IDs.
- **Rationale:** DEC-002 consequences. Baselines: the phase's last approval (E-91), a git commit, or its review baseline (C004-REQ-403). Linked IDs come from the graph with the edge context, which `trace.json` lacks (E-101); reverse and forward edges both count (E-93 lists reverse edges only). Read-only.
- **Stories:** C004-US-402
- **Priority:** Must
- **Acceptance:** C004-AC-402.1

### C004-REQ-403 — Review baseline
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the review-baseline verb runs for a phase, THE sdd CLI SHALL store the content hash of every ID defined in that phase as its review baseline, in place of any earlier one.
- **Rationale:** a first-pass re-review needs the state at its critique (DEC-001); agents cannot commit (C001-REQ-816 rationale). Hash as for approvals (E-92).
- **Stories:** C004-US-402
- **Priority:** Must
- **Acceptance:** C004-AC-403.1

### C004-REQ-404 — Missing baseline
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the baseline named to the changed-IDs verb or the input-pack verb does not exist, THEN THE sdd CLI SHALL refuse with an error that names the missing baseline.
- **Rationale:** a phase never approved, an unknown commit or no review baseline; today `gate show` prints "unknown" for a missing baseline (E-94), which a pack cannot use.
- **Stories:** C004-US-402
- **Priority:** Must
- **Acceptance:** C004-AC-404.1

### C004-REQ-405 — Input pack
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the input-pack verb runs for a phase against a baseline, THE sdd CLI SHALL write one input pack that holds the text, file and line of every added or modified ID and of every ID linked to them, the removed IDs without their linked IDs, and the open findings of the phase's critic report.
- **Rationale:** DEC-002 ("changed or affected IDs, their text, linked IDs by trace, findings"). A removed ID has no text, and the IDs linked only to it are not packed (C004-IF-004 §3, §4); the changed-IDs verb lists them. The pack is named by path in a brief (C004-REQ-501), so C001-REQ-215 stays unchanged.
- **Stories:** C004-US-403
- **Priority:** Must
- **Acceptance:** C004-AC-405.1

### C004-REQ-406 — Input packs outside the approval hash, lint and trace
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL treat input packs as generated files, outside every phase approval hash, every stale check, the lint and the trace.
- **Rationale:** the phase hash covers every file of the phase folder except generated files (E-96; C005-REQ-121, unchanged); the list of generated files in C001-IF-13 §2 is extended in `50-interfaces/`. A pack copies ID definitions; the workspace model does not read it (C004-IF-004 §4), so the lint finds no duplicate definition and the trace no node in it.
- **Stories:** C004-US-403
- **Priority:** Must
- **Acceptance:** C004-AC-406.1
