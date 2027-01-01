---
id: "C024-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-024"
phase: 20-plan
status: draft
---
# CHG-024 — Questions log (20-plan)

## Round 1 — 2027-01-01

**Pre-phase round:** answered after the approval of G2, before `20-plan` started.

### Q-order-01 — Where should CHG-024 be built?
- **Blocking:** yes · **Material:** no
- **Why it matters:** CHG-022 and CHG-023 change the test runner and the project check that every task of CHG-024 uses.
- **Options:**
  1. After CHG-022 (Recommended) — CHG-024 then already uses the faster daily check, and CHG-023 follows on a settled code base.
  2. Before CHG-022 — the command fixes come sooner, but each of its tasks still needs the slow full check.
  3. After CHG-023 — the faster tests come first; the known command faults stay longest.
- **Sources:** ideation, order of the changes; C022-REQ-104
- **Answer:** After CHG-022 (Recommended)
- **Extracted instructions:** none

### Q-release-01 — How should the fixes of CHG-024 be released?
- **Blocking:** yes · **Material:** no
- **Why it matters:** decides whether the plan holds release tasks with paid checks.
- **Options:**
  1. With the next release (Recommended) — they ship together with CHG-010, so the paid Copilot checks and P-01's VS Code steps are needed only once.
  2. Own release 0.2.2 — users get the fixes earlier, at the price of another full round of release checks.
- **Sources:** C021-ADR-002
- **Answer:** With the next release (Recommended)
- **Extracted instructions:** none
