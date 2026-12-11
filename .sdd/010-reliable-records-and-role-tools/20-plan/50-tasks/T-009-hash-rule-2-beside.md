---
id: C010-T-009
title: "Hash rule 2 beside rule 1"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-03
status: todo
depends_on: [C010-T-008]
implements: [C010-REQ-201, C010-REQ-218]
satisfies_ac: [C010-AC-201.1]
verified_by: [C010-TS-203, C010-TS-205, C010-TS-210]
components: [C010-COMP-007]
risk_refs: [C010-RISK-007]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-009 — Hash rule 2 beside rule 1

## Intent

Build rule 2 of C010-IF-005 §2 and §3 and the module that chooses the rule, with tests of their own. No command uses them yet.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/hash-rule2.ts` | hash of a file, a phase and an ID over a list of path and bytes |
| add | `src/gate/hash-rules.ts` | the rule of a stored record (C010-IF-005 §5) and the refusal of an unknown number; the only module that imports both rules |
| add | `tests/unit/gate/hash-rule2.test.ts` | the example of §2, and tables from the edits of C010-TS-201 to C010-TS-205 |

## Preconditions

- C010-T-008 done.

## Step outline (no production code)

1. Write the tests first. The text in the second block of C010-IF-005 §2 is compared byte for byte before it is hashed.
2. Build the rule step by step: files, text, links, hash of a file, hash of a phase, hash of an ID.
3. Fix one golden value of rule 2 over a small fixture, so that a later change of the rule shows.
4. Build and commit.

## Verification

- `node scripts/test.mjs unit/gate cap08/TS-806 chg005/C005-TS-169`
- `npm run check`

## Done when

- [ ] Each edit of C010-TS-201 to C010-TS-205 changes the hash or leaves it, as its row says
- [ ] A phase of one file and an empty phase follow the same steps
- [ ] No command gives another output than before
