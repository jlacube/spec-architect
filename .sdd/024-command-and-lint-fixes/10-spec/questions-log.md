---
id: "C024-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-024"
phase: 10-spec
status: draft
---
# CHG-024 — Questions log (10-spec)

## Round 1 — 2027-01-01

### Q-archived-01 — Do the refusals also apply to an archived change whose folder has not moved yet?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The ideation left it open (section 11). It decides which changes the refusal of the six commands covers.
- **Options:**
  1. Refuse there too (Recommended) — An archived change is finished, its folder is refused once moved anyway, and the same check covers both cases at almost no extra work.
  2. Stopped changes only — Keeps the change a little smaller, but these six commands could still write to a finished change until its archiving is completed.
- **Sources:** `00-ideation/ideation.md` section 11; `00-ideation/evidence/baseline-survey.md` section 4, column "in place"
- **Answer:** Refuse there too (Recommended)
- **Extracted instructions:** none

## Round 2 — 2027-01-01

### Q-size-02 — The specification needs 11 requirements, one more than agreed. How shall it go on?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** P-01 asked to be consulted above 10 (Q-size-01). Without the 11th requirement the report option exists, but the conductor's own calls still show as failed when there are findings.
- **Options:**
  1. Accept 11, stay lite (Recommended) — Delivers everything approved for one short requirement more (CHG-020 stayed lite with 13); the changed texts may need eval runs, as the ideation already says.
  2. Keep 10, texts later — Stays within the limit and changes no skill texts now, but the conductor's own calls keep showing as failed until another change brings the texts.
- **Rejected:** Switch to the full profile — costs clearly more for one short requirement, and P-01 chose lite; Drop the change number for new defects — gives up an approved goal to save a count; Merge two requirements into one — puts two behaviours that can fail separately into one requirement.
- **Sources:** Q-size-01, Q-report-01, `00-ideation/ideation.md` section 5
- **Answer:** Accept 11, stay lite (Recommended)
- **Extracted instructions:** none
