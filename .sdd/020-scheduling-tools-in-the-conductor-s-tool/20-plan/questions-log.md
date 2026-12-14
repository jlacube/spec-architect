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

## Round 2 — 2026-12-14

Plan revision after D-001 (spec re-approved at G2, 17e6ffab).

### Q-taskcap-01 — Which runs does the $3.00 cap of C020-DOD-009 cover?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C020-DOD-009 says "$3.00 at most for the six runs and for the task"; the failed first run of C020-T-013 (d83ebf3a) cost $1.6267 notional and the rerun about $1.60, about $3.23 together.
- **Options:**
  1. Rerun's six runs only (Recommended) — the report at the final commit holds only the rerun; the total of both runs is recorded beside it, below the $5.00 per eval task of "Paid runs"; no waiver.
  2. Both runs together — the rerun may spend at most $1.37; the expected $1.60 would need a waiver of the task cap at closure.
- **Sources:** planner's Q-taskcap-01; C020-DOD-009, C020-T-013, D-001
- **Answer:** Rerun's six runs only (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-14

### Q-rerun-01 — Do the runs of C020-T-012 at 51cbdeea count for C020-DOD-008?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C020-DOD-008 asks for the eval report of C020-TS-127 and C020-TS-128 at the final commit; the runs were made at 51cbdeea, and the rework of C020-T-009 changes gate-protocol, which those sessions load (critic CR-12).
- **Options:**
  1. Count the old runs (Recommended) — no spend; the changed bullet applies only when the question tool is absent, refused or failing, and every session of C020-TS-127 and C020-TS-128 answers through it; a line-by-line diff at step 0 of the C020-T-013 rerun must show only that bullet, any other difference triggers a rerun of C020-T-012.
  2. Rerun C020-T-012 — meets C020-DOD-008 as written; six runs of at most $0.50, about $2.25 notional, about 1¼ hours.
- **Sources:** critic's Q-rerun-01; CR-12, C020-DOD-008, C020-T-012, Q-taskcap-01
- **Answer:** Count the old runs (Recommended)
- **Extracted instructions:** none
