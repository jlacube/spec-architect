---
id: C004-T-017
title: "Estimator and `sdd estimate`"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-04
status: done
depends_on: [C004-T-016]
implements: [C004-REQ-112, C004-REQ-113, C004-REQ-116]
satisfies_ac: [C004-AC-112.1, C004-AC-113.1, C004-AC-116.1]
verified_by: [C004-TS-128, C004-TS-129, C004-TS-130, C004-TS-131, C004-TS-132, C004-TS-154]
components: [C004-COMP-001, C004-COMP-006, C004-COMP-007]
risk_refs: []
estimate: M
report: { commit: 90f924b, completed_at: 2026-12-12, notes: "sdd estimate prints the range from the record only, labels few data and no recorded change, and with reading on the measured open window; TS-128 to TS-132 and row 1 of TS-154 pass; writes nothing; npm run check green" }
---

# C004-T-017 — Estimator and `sdd estimate`

## Intent

Build the estimator of C004-COMP-007 and its read-only verb: the range of a phase for the change's profile and revision kind
from the usage record alone, with the number of changes or the label `few data` or `no recorded change` (C004-REQ-112,
C004-REQ-113), and, with usage reading on, the measured open window with the words `above the top of the range` that the
conductor's notice reads (C004-REQ-116).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/estimate.ts` | ranges (C004-IF-003 §10), the open window through `openWindowFigures()`, the baseline changes per profile and the thresholds of C004-NFR-101 to C004-NFR-103 and the counting rule of C004-NFR-301 as constants (C004-IF-005 §1) |
| modify | `src/usage/index.ts` › `openWindowFigures()` | the only transcript read of `estimate` |
| modify | `src/cli/commands.ts` › `ROWS` | row `estimate` (read-only, no writing row); removed from `PENDING_COMMANDS` |
| add | `tests/unit/usage/estimate.test.ts` | ranges, sums of two windows, labels |
| add | `tests/integration/chg004/` | test files of C004-TS-128 to C004-TS-132; the test file of C004-TS-154 with its row 1 |
| modify | `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts`, `tests/integration/chg005/C005-TS-146.test.ts` | `estimate` in their lists |

## Preconditions

- C004-T-016 done.

## Step outline (no production code)

1. Read entries through `record.ts` and profiles from the `change.md` files; a change with two windows of one phase and kind
   counts their sum (C004-TS-130); other kinds, profiles and phases stay out (C004-TS-129).
2. Label thin ranges; print `no recorded change` with exit 0.
3. With reading on and an open window, print its figures and the words above the top when passed.
4. Assert in row 1 of C004-TS-154 that `estimate` prints the range with the transcript folder deleted, so no transcript is
   read for a range; row 2 (the thresholds of `gate show`) is added by C004-T-018.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/usage`, `npm test -- chg004`, `npm test -- chg006`, `npm test -- chg005`

## Done when

- [ ] C004-TS-128 to C004-TS-132 pass, and row 1 of C004-TS-154 (its row 2, the thresholds of `gate show`, passes in
      C004-T-018)
- [ ] `estimate` writes nothing and reads transcripts only for the open window
