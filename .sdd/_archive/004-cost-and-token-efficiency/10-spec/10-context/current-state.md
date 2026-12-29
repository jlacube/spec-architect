---
id: "C004-SPEC-CTX-04"
artifact: spec/context/current-state
change: "CHG-004"
phase: 10-spec
status: draft
---
# Current state

## Repository baseline (2026-11-26)

Cartographer record at commit `dec4dfc`: [`evidence/spec-evidence.md`](../evidence/spec-evidence.md) (E-70 to E-131),
continuing [`00-ideation/evidence/baseline-survey.md`](../../00-ideation/evidence/baseline-survey.md) (E-01 to E-69).
Usage figures: `docs/chg004-usage/baseline.md`.

| Area | Evidence |
|---|---|
| Living requirements that DEC-001 to DEC-005 touch (OQ-12) | evidence §1 table, E-70 to E-83 |
| Where the archived C001-NFR-106 is cited | E-84 to E-90 |
| CLI mechanics: approvals, per-ID hashes, impact, stale rule, Usage cell, ID allocation, writing commands, trace edges | E-91 to E-103 |
| Cost of an `sdd` call (not measured) | E-104 to E-108 |
| Transcripts, usage and the constitution's Version control precedent | E-109 to E-115 |
| Evals and tests that pin the texts to be edited | E-116 to E-127 |
| Post-gate defects of CHG-005 to CHG-007 | evidence §6, E-128 to E-131 |

## Implications for the spec

**Living requirements modified** (Delta MODIFIED, evidence in each requirement):

| Living requirement | Modified by | Why |
|---|---|---|
| C001-REQ-109 ID allocation | C004-REQ-401 | one call allocates a count of IDs (DEC-002) |
| C001-REQ-714 Revision reviews focus on changes | C004-REQ-206 | every re-review is scoped, by the input pack (DEC-001, DEC-002) |
| C001-REQ-715 Auditor duties | C004-REQ-213 | the auditor runs the check command; no phase dispatches it (Q-auditor-01) |
| C001-REQ-805 Approval record | C004-REQ-312 | the Usage cell holds measured totals; the row has six cells (E-80, E-98) |
| C001-REQ-812 Revise command | C004-REQ-310 | the revision kind is recorded (correction path, assignment rule) |
| C001-REQ-813 Revision impact list | C004-REQ-311 | one list per re-approved phase, from the CLI (Q-downstream-01) |

**Living requirements touched and kept unchanged:**

| Living requirement | Why it stays |
|---|---|
| C001-REQ-110 No ID reuse | binds the batch of C004-REQ-401 as it stands |
| C001-REQ-214 Specialist brief content, C001-REQ-215 Paths, not contents | the input pack is an input file named by path (C004-REQ-501) |
| C001-REQ-216 Parallel dispatch | a later fix round is one task of one author (C004-REQ-209); the first fix round keeps parallel owners |
| C001-REQ-217 Spawn allowlist | no agent is added or removed (C004-CON-06) |
| C001-REQ-219 Visible phase plan | the range is stated beside it (C004-REQ-114) |
| C001-REQ-705 Quick single-file mode | the post-write quick lint stays (E-106); authors drop only the phase lint between writes (C004-REQ-504) |
| C001-REQ-711, C001-REQ-712 Rubric-driven review, no silent pass | a re-review already applies the rubric to its set (E-123) |
| C001-REQ-713 Critic is read-only | the correction path adds no critic write |
| C001-REQ-801 Gate summary command | prints the summary of C001-IF-13 §1, which `50-interfaces/` extends with the lines of C004-REQ-117, C004-REQ-118, C004-REQ-303, C004-REQ-313 |
| C001-REQ-808 Critic blockers block approval | a correction runs no critic; open blockers of the phase still refuse (E-97) |
| C001-REQ-810 Stale detection, C001-REQ-811 Phase entry enforcement | later phases still become stale; the one gate re-approves them (Q-downstream-01 rejected keeping them approved) |
| C001-REQ-814 Per-ID hashes at approval | the baseline of the changed-IDs verb; only the last approval is needed (E-91) |
| C001-REQ-816 Opt-in commit at approval | precedent of the setting (E-115); its gate commits give the times of baseline entries (C004-REQ-111) |

**Archived C001-NFR-106:** no living file holds it (E-89), so C004-NFR-101 replaces it as a new NFR and names it. The docs
that cite it as in force (E-84, E-85) are updated by the plan; the CHANGELOG entry of 0.1.0 (E-86) and the archive of
CHG-001 (E-87) stay as history. C001-NFR-701 (archived, E-88) holds on: the Usage cell reads `unavailable` where no figure
exists (C004-REQ-312).

**Other facts the requirements rely on:** only the last approval of a phase is stored (E-91); the impact list exists only
inside `gate show` for a phase in revision (E-93, E-94); revise sets later phases stale without a content test (E-95);
the phase hash covers every non-generated file of the phase folder (E-96); IDs are allocated one per call without a lock
(E-99); `trace.json` carries no edge context (E-101); critic eval sessions cost 0.55 to 1.13 USD (E-118); no scoped
against whole-phase eval pair exists (E-117).
