---
id: C010-T-014
title: "`sdd review register` with the strict form"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-04
status: todo
depends_on: [C010-T-011, C010-T-013]
implements: [C010-REQ-103, C010-REQ-104]
satisfies_ac: [C010-AC-103.1, C010-AC-104.1]
verified_by: [C010-TS-105, C010-TS-106, C010-TS-107, C010-TS-108, C010-TS-109, C010-TS-110, C010-TS-111, C010-TS-112, C010-TS-113, C010-TS-114, C010-TS-144, C010-TS-157, C010-TS-161, C010-TS-202]
components: [C010-COMP-001, C010-COMP-004]
risk_refs: [C010-RISK-002, C010-RISK-003, C010-RISK-016, C010-RISK-023]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-014 — `sdd review register` with the strict form

## Intent

Build the first verb on the state log: it checks a review file against F1 to F13 of C010-IF-004 §3, names every departure at once and adds the entries of §5, all or none.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/records/review.ts` | the name of a review file, the form, the content hash, the next name and number, the comparison with what was registered |
| modify | `src/cli/commands.ts`, `src/cli/errors.ts`, `src/cli/writing-commands.ts` | the verb, ERR-CLI-024, its writing row |
| add | `tests/integration/chg010/` › reviewed, settled and old-report fixture | the fixtures of the CAP-01 acceptance, built by the verb |
| add | `tests/unit/records/review.test.ts` | a case per rule F1 to F13, with the line |
| modify | `tests/integration/faults.test.ts` | the writes of `review register` (C010-TC-269) |

## Preconditions

- C010-T-011 and C010-T-013 done.

## Step outline (no production code)

1. Write the example of C010-IF-004 §2 and the three reviews of the acceptance file as fixtures, then the tests.
2. Build the form check. It reads the file once and collects the departures by line. F13 uses LINT-SEC-001 and never prints the text.
3. Build the registration with `withStateLog()`. The order of the entries is that of §5.
4. Add the row of C010-TS-202 on a registered review. The last step of C010-TS-161 follows in C010-T-020.
5. Build and commit.

## Verification

- `node scripts/test.mjs chg010 unit/records integration/cli guards/writing-commands`
- `npm run check`

## Done when

- [ ] The scenarios above pass, C010-TS-161 without its last step
- [ ] A refused file leaves every file below `.sdd/` as it was
- [ ] Each rule F1 to F13 has a case that breaks only this rule
