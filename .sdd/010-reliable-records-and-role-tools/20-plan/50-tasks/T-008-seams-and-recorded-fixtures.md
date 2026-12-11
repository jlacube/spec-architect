---
id: C010-T-008
title: "Seams in the gate engine, and files recorded by the old CLI"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-03
status: todo
depends_on: [C010-T-006]
implements: [C010-REQ-203, C010-REQ-210]
satisfies_ac: [C010-AC-203.1, C010-AC-210.1]
verified_by: [C010-TS-210, C010-TS-238]
components: [C010-COMP-003, C010-COMP-005, C010-COMP-006, C010-COMP-007]
risk_refs: [C010-RISK-001, C010-RISK-004, C010-RISK-007, C010-RISK-009]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-008 — Seams in the gate engine, and files recorded by the old CLI

## Intent

Make the places where the switches act (C010-ADR-004 item 5.1) without a change of behaviour, and record the fixtures that only a CLI without rule numbers can write.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/checks.ts` | today's approval checks as one ordered list; `gate approve` takes the first cause, a second function gives all |
| add | `src/records/findings.ts` › `findingsOf()` | calls `criticFindings()` only; its result has the fields of C010-ADR-004 item 1 |
| modify | `src/gate/critic-parse.ts` | the function for "is this an old-report change", which takes "the log holds a review entry" as an argument; `criticFindings()` unedited |
| modify | `src/gate/hash.ts` | `phaseHash()` and `idHashes()` over a list of path and bytes; names, signatures and results stay |
| modify | `src/gate/gate.ts`, `src/gate/pack.ts` | call the seams |
| add | `tests/fixtures/chg010/` | the unnumbered fixture, recorded by the released 0.2.0 CLI; the folders of CHG-004 and CHG-008 as in commit 43c37dd |

## Preconditions

- C010-T-006 done; the 0.2.0 package is available to record the fixture.

## Step outline (no production code)

1. Record the fixtures with the released CLI, once, with the version in a file beside them. Take the two change folders from the commit, not from the working tree.
2. Make the three seams one after the other and run the gate tests after each. No existing test is edited.
3. Write direct tests for the seams: the order of the checks, and a hash over bytes that stand in no folder.
4. Build and commit.

## Verification

- `node scripts/test.mjs integration/gate cap08 chg004 chg005 chg006 unit/gate`
- `npm run check`

## Done when

- [ ] No file under `tests/` that existed before is changed
- [ ] The recorded fixture holds three approvals and one review baseline without a rule number
- [ ] No module but `findings.ts` calls `criticFindings()`
