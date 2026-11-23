---
id: "C006-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-006"
phase: 10-spec
status: draft
---
# CHG-006 — Questions log (10-spec)

## Round 1 — 2026-11-22

### Q-livingif-01 — Where do the amended C005-IF-002 marker rule and C005-IF-005 step 2a clause live after the archive?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (spec-writer, inline analysis)
- **Why it matters:** sets the form of the step 3 requirements: requirements that state the rules themselves, or requirements that point to an Interfaces entry. Without a living home, the contract and the code can drift apart again after the archive (ideation §9 row 3). The archive copies only requirements into `_living/`, never interface contracts (E-46 … E-49).
- **Options:**
  1. Rules in ADDED requirements (Recommended) — 4.60: both rules become EARS requirements with acceptance scenarios that `sdd archive` writes into `_living/` (target file set by the spec's `capability` frontmatter key, `src/archive/plan.ts:143-144`); ADDED rather than MODIFIED keeps the living C005-REQ-121 and its scenarios C005-TS-167 … C005-TS-169.
  2. Archived delta, glossary repointed — 4.10: the amended clauses stay in this spec's Interfaces section as deltas, as CHG-005 amended C001-IF-13; the current text stays in `_archive/`, one hop from the living specs.
  3. Rule text in the glossary — 3.95: the glossary definitions state the rules and merge into the living glossary; the glossary then holds procedures with no acceptance scenario.
- **Rejected:** Extend `sdd archive` to merge interface contracts into `_living/` (3.70) — a new CLI feature outside Q-scope-01 and ideation §5; Hand-written living interface file (3.35) — `_living/` is written only by `sdd archive` (C001-REQ-914 … C001-REQ-920), so a hand-kept copy can drift the same way.
- **Sources:** ideation §11 OQ-1, §9 row 3; E-39, E-46 … E-49 (`evidence/spec-evidence.md`); C001-REQ-914, C001-REQ-915, C001-REQ-919, C005-REQ-121, C005-IF-005; `src/archive/plan.ts:143-144`
- **Answer:** Rules in ADDED requirements (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-23

### Q-g2lint-01 — How are the 13 lint errors that refuse a plain Approve of G2 handled?
- **Blocking:** yes · **Material:** no · **Candidates considered:** 3 (conductor)
- **Why it matters:** `sdd gate approve` refuses G2 (ERR-CLI-010) while TR-06 (no plan task implements C006-REQ-108 to C006-REQ-110) and TR-08 (no test case for C006-TS-120 to C006-TS-129) stand; the stale plan is reworked only after G2. P-01 chose Approve twice at the gate; the first attempt was refused and nothing was recorded.
- **Options:**
  1. Waive TR-06 and TR-08 (Recommended) — records G2 as Approve with waivers of TR-06 and TR-08, kept in change.md; G3 checks both rules again, so the plan must cover them, and the normal phase order is kept.
  2. Rework the plan first — G2 stays unapproved while the plan gets tasks and test cases for the new IDs; departs from the rule that planning starts after G2 is approved.
  3. Leave G2 open — records nothing now; the specification stays in review.
- **Rejected:** none
- **Sources:** ERR-CLI-010 refusal of 2026-11-23, lint of 10-spec
- **Answer:** Waive TR-06 and TR-08 (Recommended)
- **Extracted instructions:** none
