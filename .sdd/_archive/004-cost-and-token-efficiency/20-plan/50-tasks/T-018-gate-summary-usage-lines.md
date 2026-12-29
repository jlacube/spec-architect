---
id: C004-T-018
title: "Gate summary: range, measured, target and quality lines"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-04
status: done
depends_on: [C004-T-017, C004-T-053]
implements: [C004-REQ-313, C004-REQ-117, C004-REQ-118, C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301]
satisfies_ac: [C004-AC-313.1, C004-AC-117.1, C004-AC-118.1]
verified_by: [C004-TS-326, C004-TS-327, C004-TS-328, C004-TS-329, C004-TS-138, C004-TS-139, C004-TS-140, C004-TS-141, C004-TS-142, C004-TS-143, C004-TS-152, C004-TS-154]
components: [C004-COMP-002, C004-COMP-007]
risk_refs: []
estimate: M
report: { commit: 4b9a136, completed_at: 2026-12-12, notes: "gate show prints Range and Measured with reading on, target and quality lines at 20-plan; all 12 scenario tests pass, TS-154 whole; no pending command, code or writing row; demo C004-T-018 as expected; npm run check green" }
---

# C004-T-018 — Gate summary: range, measured, target and quality lines

## Intent

Print in `sdd gate show` the measured figures of the open window beside the range (C004-REQ-313), and at `20-plan` the target
lines against the thresholds of C004-NFR-101 to C004-NFR-103 and the post-gate error count beside the pass line of
C004-NFR-301, from the record and the `change.md` files only, naming the baseline changes that count (C004-REQ-117,
C004-REQ-118; C004-IF-005 §1). This is the measuring path that C004-DOD-008 proves. The last CLI task also leaves the pending
lists of the mirror tests empty.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `gateSummary()` | Range, Measured, Target and Quality lines under their conditions |
| modify | `src/usage/estimate.ts` | target figures and the post-gate error count by the counting rule of Q-quality-02 |
| modify | `tests/integration/cli/frontend.test.ts` | asserts `PENDING_COMMANDS` and `PENDING_CODES` empty |
| add | `tests/integration/chg004/` | test files of C004-TS-326 to C004-TS-329, C004-TS-138 to C004-TS-143 and C004-TS-152; row 2 in the test file of C004-TS-154 (C004-T-017) |

## Preconditions

- C004-T-017 and C004-T-053 done.

## Step outline (no production code)

1. Add the Range and Measured lines with usage reading on; nothing with it off (C004-TS-327); the empty window and empty record
   cases of C004-TS-328.
2. Add the target lines at `20-plan` when the record holds entries of a baseline change of the profile; the lite baseline is
   the mean of CHG-005 and CHG-006; another change with baseline entries changes nothing (C004-TS-152).
3. Add the quality line with the counting rule: each defect named by a Revise row counts once (C004-TS-142).
4. Check in C004-TS-329 that no transcript text reaches the summary, and in row 2 of C004-TS-154 that `gate show` prints the
   thresholds with the transcript folder deleted.
5. Empty the pending lists; commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- integration/cli`, `npm test -- cap08`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-018/`

## Done when

- [ ] The scenario tests in `verified_by` pass, each Examples row a case; C004-TS-154 passes whole, its row 2 included
- [ ] The mirror tests have no pending command, code or writing row
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-018/`
