---
id: "C021-CAP-01"
artifact: spec/requirements
change: "CHG-021"
phase: 10-spec
status: draft
capability: "gates"
---
# C021-CAP-01 — Requirements

D1 to D4 are named in ideation §1. "Survey" is `00-ideation/evidence/baseline-survey.md` (E-01 to E-40); entries from E-41 on are in
`evidence/spec-evidence.md`. The current phase of a change is the `phase` field of its `change.md` (C004-IF-003 §7).

### C021-REQ-101 — Figures of a suspended window
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHERE usage reading is on, WHEN `sdd estimate` or `sdd gate show` runs for a phase of an active change whose phase window is suspended, THE sdd CLI SHALL count that window as the phase's open window in the `Measured` line and, for `20-plan`, in the `Target` lines.
- **Rationale:** D2; ideation §4.1 (G-2). The living statements are right and stay: C004-REQ-313, C004-REQ-116 and C004-REQ-117 speak of the open window, and a suspended window is open (C004-IF-003 §5; E-46 to E-49). The code departs from them in this one case (survey E-15, E-16), and none of their scenarios covers it. An added requirement gives the case a criterion and tests; a MODIFIED one would replace three true entries only to add a scenario. The figures are those of the window's own active intervals, from its opening on (survey E-18), so the time of the correction stays in the window of the correction (C004-INV-05). The `Target` lines take the earlier phase's window from its approval on, as before (C004-IF-005 §1, "Value of the change"). `sdd usage` does not change (C021-NG-06).
- **Stories:** C021-US-101
- **Priority:** Must
- **Acceptance:** C021-AC-101.1

### C021-REQ-102 — Phase of a Stop
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate record --decision stop` or `sdd change stop` stops an active change, THE sdd CLI SHALL give the Stop the change's current phase, whichever phase the command names, in the Gate log row, in the usage entry and in the printed result of `sdd gate record`.
- **Rationale:** D3; ideation §4.1 (G-3). No living requirement states the phase of a Stop; only the contract does (E-44, E-45), so C004-REQ-104 stays true and this is ADDED. It also settles the open point of ideation §11: the result line of `sdd gate record` keeps its form and shows the phase that was recorded, not the one that was typed; `sdd change stop` takes no phase and prints none. A suspended window of a later phase stays unclosed by the Stop (C004-IF-003 §7; survey E-21). With usage reading off there is no usage entry (C004-REQ-104).
- **Stories:** C021-US-102
- **Priority:** Must
- **Acceptance:** C021-AC-102.1

### C021-REQ-103 — Revise command of an active change, confirmed through the question tool on a scheduling host
- **Delta:** MODIFIED C020-REQ-113
- **Pattern:** complex
- **Statement:** WHILE a change has the status `active`, WHEN `/architect:revise <phase> --reason "<text>"` runs for it and, for an approved or stale phase on a scheduling host, P-01 has chosen `Revise` through the question tool in the confirmation of C020-IF-006 §4, THE sdd CLI SHALL set that phase to `in-revision`, or keep it there when it already is, set every downstream approved phase to `stale`, and log in the Gate log the reason, where that confirmation was asked as C020-IF-006 §4 point 3 sets it, and the revision kind, `correction` or `revision`, `revision` where no kind is given.
- **Rationale:** D4; C021-DEC-002. **Changed:** only the condition on the status. The replaced statement reopens a phase whatever the status of the change (E-43), so the refusal of C021-REQ-104 would make it false for a stopped change. **From C020-REQ-113, unchanged:** a phase already in revision keeps its status and gets its row; the kind selects the path (C004-REQ-301, C004-REQ-302), the gate (C004-REQ-308) and the revision kind of the window (C004-REQ-109); the default `revision` matches the reading of the Revise rows written before the kind existed; the switch of an open correction (C004-REQ-302), with usage reading on, closes the correction window and opens a `revision` window (C004-REQ-104); a phase in review keeps its status, as when a correction is ordered at its gate (C004-REQ-309). On a scheduling host the revise command reopens an approved or stale phase, through `sdd change revise`, only after P-01's confirmation; a phase already in revision, the switch of an open correction included, needs none (C020-IF-006 §4 point 1). The confirmation goes through the question tool (C020-REQ-108; C020-IF-006 §4); without it in the trigger, the living entry would promise a reopened phase where the rows "Keep approved" and "dismisses" of C020-TS-138 show none. On OpenCode, which is no scheduling host, the command runs on P-01's request (C020-IF-006 §2, row OpenCode; C020-TS-137). The reason is the one that the confirmation can give (C020-IF-006 §4 point 3). What counts as the confirmation and what happens without it stand in C020-REQ-108 and C020-REQ-110; the confirmation is checked by C020-TS-137 and C020-TS-138.
- **Stories:** C021-US-102
- **Priority:** Must
- **Acceptance:** C021-AC-103.1
- **Evidence:** E-43 — `.sdd/_living/CAP-gates.md:342-427` › `C020-REQ-113` (no condition on the change status; layer: grep); survey E-24 — `src/gate/gate.ts:274-291` › `record()` (no status check; layer: grep)
### C021-REQ-104 — Revise or Stop refused on a change that has ended
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a revise by `sdd change revise` or `sdd gate record` names a change with the status `stopped` or `archived`, or a Stop by `sdd gate record` or `sdd change stop` names a change with the status `archived`, THEN THE sdd CLI SHALL refuse the command with ERR-CLI-014 and exit code 2 and write no file.
- **Rationale:** D4; C021-DEC-002; C001-INV-06. The status `archived` means here an interrupted archive, whose folder still lies outside `.sdd/_archive/`; the refusal leaves it as it is, so that C001-REQ-924 can complete it. Folders under `.sdd/_archive/` stay with C005-REQ-117 (E-53, E-73). "No file" includes the usage record: the check runs before the usage reading (C021-DEC-002). A marked note or reason is still refused first, with ERR-CLI-037 (E-74). A Stop of a `stopped` change: C021-REQ-105.
- **Stories:** C021-US-102
- **Priority:** Must
- **Acceptance:** C021-AC-104.1

### C021-REQ-105 — Repeated Stop
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate record --decision stop` or `sdd change stop` names a change with the status `stopped`, THE sdd CLI SHALL print that the change is already stopped, write no file and end with exit code 0.
- **Rationale:** D4; C021-DEC-002; C021-CON-03. The shipped Stop procedure runs both commands, so the second one always meets a stopped change (survey E-22, E-27). A marked note or reason is still refused first, with ERR-CLI-037 (C020-REQ-107; C021-TS-127). Since no file is written, the first reason and date, one Stop row and one usage entry remain. C001-REQ-815 stays true and is not modified, unlike ideation §5 expected: it states what P-01's choice of Stop at a gate does, and says nothing about a second Stop (E-42).
- **Stories:** C021-US-102
- **Priority:** Must
- **Acceptance:** C021-AC-105.1

### C021-REQ-106 — Overlap line in the gate summary
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate show` runs for `10-spec` or `20-plan` of an active change, and that change and another active change each cite the same living requirement as MODIFIED, REMOVED or RENAMED, at least one of them as MODIFIED or REMOVED, THE sdd CLI SHALL print an overlap line that names the living requirement, the other change and the citing requirement of each change.
- **Rationale:** C021-DEC-001; ideation §4.1 (G-5). The condition is the overlap of C021-OA-001 taken from both sides, because the order of the archives is still open at a gate: a change that only renames the requirement gets the line too. When both only rename it, its ID stays and neither archive breaks the other (survey E-30). A change with the status `stopped` or `archived` is not active. In every other case the summary has no overlap line (C021-DEC-001; C021-TS-130). The citations are the `Delta` lines of the change folders in any phase state, not the archive plan (ideation §8, Overlap). ADDED, not a change of C001-REQ-801: C021-CON-05 (E-56, E-63); CHG-010 has to keep the line when it rewrites the summary.
- **Stories:** C021-US-103
- **Priority:** Must
- **Acceptance:** C021-AC-106.1
