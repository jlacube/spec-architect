---
id: "C018-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-018"
phase: 10-spec
status: draft
---
# CHG-018 — Questions log (10-spec)

## Round 1 — 2026-12-11

### Q-nestedrepo-02 — Which entries named HEAD or .git does the gate commit refuse?
- **Blocking:** no · **Material:** no
- **Why it matters:** Decides the wording of the C001-REQ-817 condition and of G-3. An entry-wide HEAD would refuse a harmless folder `head/`; a file-only HEAD matches what git needs for a repository. No change folder holds either today (E-108).
- **Options:**
  1. File HEAD, any .git (Recommended) — Git treats a folder as a repository only through a file HEAD or a .git entry, so a harmless folder head/ is not refused.
  2. Any entry HEAD or .git — Simpler to state and test and matches the ideation's wording, but it also refuses a harmless folder head/ in a change folder.
- **Sources:** CR-18, C018-R-001, E-99, E-105, E-107, E-108 (cartographer, `10-spec/evidence/spec-evidence.md`)
- **Answer:** File HEAD, any .git (Recommended)
- **Extracted instructions:** none
