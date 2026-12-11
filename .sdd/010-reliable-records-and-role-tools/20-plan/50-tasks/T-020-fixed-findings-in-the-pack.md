---
id: C010-T-020
title: "Input pack with fixed findings and the next review name"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-05
status: todo
depends_on: [C010-T-010, C010-T-018]
implements: [C010-REQ-105, C010-REQ-115]
satisfies_ac: [C010-AC-105.1, C010-AC-115.1]
verified_by: [C010-TS-117, C010-TS-152, C010-TS-153, C010-TS-154, C010-TS-161, C010-TS-166]
components: [C010-COMP-008]
risk_refs: [C010-RISK-007]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-020 — Input pack with fixed findings and the next review name

## Intent

Change the pack in the three points of C010-IF-004 §8, so that the critic sees which fixes to check and under which name and number to write.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/pack.ts` | state and place of an open finding, section 5, `next_review`, `next_finding`, `next_review_exists`; ERR-CLI-028 when the log check fails |
| add | `tests/integration/chg010/` | the scenarios above; the last step of C010-TS-161 |

## Preconditions

- C010-T-010 and C010-T-018 done.

## Step outline (no production code)

1. Write the scenario tests. C010-TS-117 compares pack, overview page and `gate show` after one re-review.
2. Build the three points; the next name comes from `src/records/review.ts`.
3. The pack of an old-report change stays byte for byte as before.
4. Build and commit.

## Verification

- `node scripts/test.mjs chg010 chg004 unit/gate`
- `npm run check`

## Done when

- [ ] The scenarios above pass
- [ ] The pack tests of CHG-004 pass unedited
