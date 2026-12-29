---
id: C004-T-041
title: "README comparison with a plain session, sourced, and its review record"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-08
status: done
depends_on: [C004-T-027, C004-T-040]
implements: [C004-REQ-119]
satisfies_ac: [C004-AC-119.1]
verified_by: [C004-TS-144, C004-TS-145]
components: [C004-COMP-016]
risk_refs: []
estimate: M
report: { commit: f9393f7a, completed_at: 2026-12-19, notes: "README section Architect compared with a plain session; C004-TS-144 passes; C004-TS-145 review passed at f9393f7a after one fix, record 9ca53e72" }
---

# C004-T-041 — README comparison with a plain session, sourced, and its review record

## Intent

Write the README section that compares the tokens of planning a change with Architect and with a plain session, citing the
published sources of R-001 and the limit of each (C004-REQ-119), under the heading that the range rule of C004-T-027 names. The
measured pair joins this section in the release commit (C004-T-049). A reviewer who did not write the section checks it
(C004-TS-145, C004-DOD-003).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `README.md` | the section whose heading holds "plain session", with a link and its limit in the same paragraph or list item |
| add | `tests/integration/chg004/` | text test of C004-TS-144 |
| modify | `docs/chg004-evidence.md` | the review record of C004-TS-145: reviewer, date, README commit, result per source |

## Preconditions

- C004-T-040 done; C004-T-027 done, whose range rule fixes the heading.
- A reviewer named by the conductor.

## Step outline (no production code)

1. Write each figure and claim with its source from `00-ideation/research/R-001-token-and-speed-levers.md` and state its
   limit; no figure without a source.
2. Write the text test; commit the section.
3. The reviewer compares every figure and claim with its source and records the result per source; a mismatch is fixed and
   reviewed again.

## Verification

- `npm test -- chg004`
- The review record names the reviewer, the date, the commit and `passed` per source

## Done when

- [ ] C004-TS-144 passes
- [ ] The review record of C004-TS-145 is `passed` for every source
- [ ] The heading equals the one the conductor's range rule names
