---
id: "C004-CAP-03"
artifact: spec/requirements
change: "CHG-004"
phase: 10-spec
status: draft
capability: "gates"
---
# C004-CAP-03 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md`. A correction is open from its
revise command to the approval of its gate or to the switch, whichever comes first (glossary delta, Correction, Switch).

### C004-REQ-301 — Corrections take the correction path
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 orders a change to an approved phase, or at a gate, that meets the correction criteria, THE conductor SHALL handle it by the correction path.
- **Rationale:** DEC-001; OQ-7 (criteria in the glossary delta). Every gate stays P-01's (C004-CON-01).
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-301.1

### C004-REQ-302 — Everything else takes the full revision path
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a change ordered as a correction adds or removes an ID, adds or changes a behaviour, or sets a value that P-01 did not give, THEN THE conductor SHALL handle it by the full revision path, which for an open correction starts with the switch: the revise command with the kind `revision` on the phase that the correction revised.
- **Rationale:** DEC-001; G-2 (limits of the path); ideation §9. Also when the correction check of C004-REQ-303 fails after the author's work, or the conductor then finds a changed behaviour or a value that P-01 did not give. The switch ends the correction (critic CR-2): the full revision path dispatches the critic for its re-review (C004-REQ-306 no longer applies), and `gate show` prints no correction check afterwards (C004-IF-005 §1). The CLI side of the switch is C004-REQ-310.
- **Stories:** C004-US-302
- **Priority:** Must
- **Acceptance:** C004-AC-302.1

### C004-REQ-303 — Correction check in the gate summary
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate show` runs for a phase of a change with an open correction, THE sdd CLI SHALL print the correction check: `pass` when no phase of the change has an ID added or removed since its last approval, and otherwise each added and removed ID.
- **Rationale:** ideation §8 ("criteria the CLI can check where possible"); per-ID hashes of the last approval (E-91, E-93). Behaviour and the source of a value are judged by the conductor. The check is printed in the gate summary of every phase of the change, a phase in review included (critic CR-1); a phase never approved has no approval to compare with. After the switch no correction is open, so no check is printed (critic CR-2).
- **Stories:** C004-US-302
- **Priority:** Must
- **Acceptance:** C004-AC-303.1

### C004-REQ-304 — Revise from the earliest affected phase
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 orders a correction, THE conductor SHALL run the revise command with the kind `correction` on the earliest phase of the change in which the old value stands.
- **Rationale:** Q-downstream-01 (the old value changes in every phase it appears in); the later approved phases become stale (C001-REQ-810, unchanged). A correction ordered at the gate of a later phase also revises the earlier phase; the later phase keeps its status and is approved at the same gate (C004-REQ-308, C004-REQ-309; critic CR-1).
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-304.1

### C004-REQ-305 — One author replaces the old value everywhere
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the revise command of a correction has run, THE conductor SHALL have one author replace the old value in every artifact of the change that states it, questions logs and critic reports excepted: `sdd-spec-writer` where an artifact of `10-spec` states it, else `sdd-planner` where an artifact of `20-plan` states it, else the conductor itself.
- **Rationale:** DEC-001 (one author, a search for the old value); Q-downstream-01. The author is named by the earliest phase after the ideation that states the old value, and edits every artifact that states it, those of the ideation included (critic CR-11); the conductor is the author only where the ideation alone states it, as it authors the ideation, which CHG-004 does not change. Questions logs and critic reports keep the record of what was said.
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-305.1

### C004-REQ-306 — No critic in a correction
- **Delta:** ADDED
- **Pattern:** state-driven
- **Statement:** WHILE a correction is open, THE conductor SHALL NOT dispatch the critic.
- **Rationale:** DEC-001 ("without a critic"). The CLI never requires a critic pass (E-97); open blockers of the phase still refuse (C001-REQ-808). The correction ends at the approval of its gate or at the switch (C004-REQ-302); after the switch the full revision path dispatches the critic (critic CR-2).
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-306.1

### C004-REQ-307 — Remaining places of the old value
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a correction is ready for its gate, THE conductor SHALL run the check command and show P-01 every place of the change where the old value still stands, or state that none is left, before it presents the gate.
- **Rationale:** ideation §8 ("the old value's remaining places"); DEC-001 (lint and trace before the diff at the gate), by the check command (C004-REQ-210; critic CR-11). The questions logs and critic reports of C004-REQ-305 are listed as kept.
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-307.1

### C004-REQ-308 — One gate with the whole diff
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a correction is ready for its gate, THE conductor SHALL present one gate that shows the old value and the new value of the correction and, for every phase of the change that is in revision or stale and for the phase whose gate was open when P-01 ordered the correction, the modified IDs that the changed-IDs verb lists against that phase's last approval, or the phase's gate summary where it has no approval.
- **Rationale:** Q-downstream-01; DEC-001 ("the diff at the gate"). The sdd CLI keeps only per-ID hashes of the last approval, not the old text (E-91), so the old and new value come from the correction itself. A phase in review when P-01 orders the correction is neither in revision nor stale, because revise sets only approved phases stale (E-95), so it is named here; a phase at its first gate has no approval to compare with (critic CR-1).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-308.1

### C004-REQ-309 — One answer re-approves every affected phase
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 approves the gate of a correction, THE conductor SHALL approve, in phase order, every phase of the change that is in revision or stale and the phase whose gate was open when P-01 ordered the correction, with P-01's answer as the words of each Gate log row.
- **Rationale:** Q-downstream-01 ("with P-01's one answer recorded for each"). `sdd gate approve` re-approves a stale or in-revision phase once its predecessor is approved (E-97), hence phase order; lint must pass for each (C001-REQ-807). The phase whose gate was open is approved at the same gate, so a correction ordered at G3 needs no second gate (critic CR-1); its suspended window resumes at the re-approval of the revised phase and closes at its own approval (glossary delta, Phase window).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-309.1

### C004-REQ-310 — Revise command
- **Delta:** MODIFIED C001-REQ-812
- **Pattern:** event-driven
- **Statement:** WHEN `/architect:revise <phase> --reason "<text>"` runs, THE sdd CLI SHALL set that phase to `in-revision`, or keep it there when it already is, set every downstream approved phase to `stale`, and log the reason and the revision kind, `correction` or `revision`, in the Gate log, `revision` where no kind is given.
- **Rationale:** the kind selects the path (C004-REQ-301, C004-REQ-302), the gate (C004-REQ-308) and the revision kind of the window (C004-REQ-109). Today the row holds the reason only (E-95). The default `revision` (C004-IF-001) matches the reading of Revise rows written before this change (C004-IF-005 §2). A revise of a phase already in revision keeps its status and appends its row; when it is the switch of an open correction (C004-REQ-302), its entry, with usage reading on, closes the correction window and opens a `revision` window (C004-REQ-104; critic CR-2). A phase in review keeps its status, as when a correction is ordered at its gate (C004-REQ-309).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-310.1
- **Evidence:** E-72 — `.sdd/_living/CAP-gates.md:304` › `C001-REQ-812` (no condition on the content of the revision; layer: grep); E-95 — `src/gate/gate.ts:184` › `record` (revise sets later approved phases stale, appends a row with Usage `unavailable`; layer: grep)

### C004-REQ-311 — Revision impact list
- **Delta:** MODIFIED C001-REQ-813
- **Pattern:** event-driven
- **Statement:** WHEN the gate of a revision or a correction is presented, THE conductor SHALL present, for every phase that the gate re-approves, the IDs added, modified and removed since that phase's last approval, each with its linked IDs, as the sdd CLI lists them.
- **Rationale:** Q-downstream-01 (one gate, several phases); DEC-002 (the list comes from the changed-IDs verb, C004-REQ-402, not from reading files). Today the list covers the revised phase only, holds only the IDs whose text references a changed ID (reverse edges, one hop), and `gate show` computes it only for a phase in revision (E-93, E-94). The linked IDs go both ways (C004-IF-004 §3) and are the `Downstream` line of `sdd gate show` (C004-IF-005 §1; critic CR-11). A phase approved for the first time at the gate of a correction has no last approval and no impact list (C004-REQ-308).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-311.1
- **Evidence:** E-73 — `.sdd/_living/CAP-gates.md:322` › `C001-REQ-813` (impact list by per-ID hash; layer: grep); E-93 — `src/gate/revise.ts:19` › `impact` (reverse edges, one hop; one caller; layer: serena); E-94 — `src/gate/gate.ts:101` › `gateSummary` (impact only for `in-revision`; layer: grep)

### C004-REQ-312 — Approval record
- **Delta:** MODIFIED C001-REQ-805
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate approve <change> <phase>` succeeds, THE sdd CLI SHALL set the phase's `status: approved`, `approved_hash`, `approved_at` and `approved_by` in `change.md`, and append a Gate log row (date, gate, decision, words of approver, waivers, usage) whose Usage cell holds the total, cache reads, output and working time of the phase window that the approval closes, where usage reading is on and that window is measured and holds at least one request, and otherwise the `--usage` text or `unavailable`.
- **Rationale:** DEC-003; DEC-005 item 2. The living text lists five cells while the table has six (E-80); the cell is free text today (E-98). C001-NFR-701 (archived) holds on. A window with no request was worked on another host or not at all, so a gate on OpenCode or Copilot VS Code writes no zeros into the cell, while its usage entry still records them (C004-IF-005 §2; critic CR-12).
- **Stories:** C004-US-304
- **Priority:** Must
- **Acceptance:** C004-AC-312.1
- **Evidence:** E-80 — `.sdd/_living/CAP-gates.md:140` › `C001-REQ-805` (five cells listed; layer: grep); E-98 — `src/gate/gate.ts:171` › `approve` (sixth cell from `--usage` or `unavailable`; layer: grep); E-90 — `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/artifact-frontmatter.md:48` (column defined in the archived interface; layer: grep)

### C004-REQ-313 — Measured figures beside the range
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHERE usage reading is on, WHEN `sdd gate show` runs for a phase, THE sdd CLI SHALL print the measured total, cache reads, output and working time of the phase's open window beside the range that the estimate verb gives for it.
- **Rationale:** DEC-003 ("shown beside the estimate"); G-4. `gate show` prints no usage today (E-102).
- **Stories:** C004-US-304
- **Priority:** Must
- **Acceptance:** C004-AC-313.1
