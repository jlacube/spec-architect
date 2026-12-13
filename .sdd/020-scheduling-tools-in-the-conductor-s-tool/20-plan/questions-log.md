---
id: "C020-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-020"
phase: 20-plan
status: draft
---
# CHG-020 — Questions log (20-plan)

## Round 1 — 2026-12-13

### Q-archive-01 — Which change gives way at archive, CHG-020 or CHG-004?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (cartographer, `30-impact/hotspots.md`)
- **Why it matters:** C020-REQ-113 and C004-REQ-310 both MODIFY the living C001-REQ-812; the second `sdd archive` is refused because the cited entry is gone (`src/archive/plan.ts:318-325`). Decides the order of the two archives and which approved spec is revised.
- **Options:**
  1. CHG-020 archives last (Recommended) — CHG-020's code still lands before C004-T-020; its archive waits until after C004-T-052, and a small CHG-020 revision then re-cites C004-REQ-310; CHG-004's approved spec stays untouched.
  2. CHG-004 revises instead — CHG-020 archives right after its build; CHG-004's approved spec (19 tasks done) is reopened to cite C020-REQ-113.
- **Rejected:** drop C020-REQ-113 — P-01 accepted it in Q-size-03 of 10-spec; edit the living file by hand — bypasses the archive's History rows and blockers.
- **Sources:** cartographer's Q-archive-01; C020-REQ-113, C004-REQ-310
- **Answer:** CHG-020 archives last (Recommended)
- **Extracted instructions:** none
