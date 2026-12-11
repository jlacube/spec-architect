---
id: C010-T-013
title: "Item states, logged answers and the overview page"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-04
status: todo
depends_on: [C010-T-012]
implements: [C010-REQ-105, C010-REQ-109, C010-REQ-110, C010-REQ-113]
satisfies_ac: [C010-AC-105.1, C010-AC-109.1, C010-AC-110.1, C010-AC-113.1]
verified_by: [C010-TS-131, C010-TS-132, C010-TS-133, C010-TS-141, C010-TS-156]
components: [C010-COMP-003]
risk_refs: [C010-RISK-016]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-013 — Item states, logged answers and the overview page

## Intent

Give every later reader one answer on the state, the severity, the first date and the standing waiver of an item, and one place that decides who may set which state with which source.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/records/states.ts` | `40-domain/state-machines.md` §1 and §2 over the entries of a log |
| add | `src/records/sources.ts` | C010-IF-003 §5: logged answer, open gate, gate as source |
| add | `src/records/overview.ts` | the page of C010-IF-003 §7 |
| modify | `src/cli/errors.ts` | ERR-CLI-026, ERR-CLI-027 |
| add | `tests/unit/records/` | tables from the scenarios above and from every row of the state machine |

## Preconditions

- C010-T-012 done.

## Step outline (no production code)

1. Write the tables: every pair of state and author, allowed or refused with its reason.
2. Build the states. A finding counts once, by its latest entry and its registered severity; a waiver stands until its finding is reopened.
3. Build the sources over the questions logs of the three phases and of the change.
4. Build the page and connect it to the store. A missing review file gives `—` as title.
5. Build and commit.

## Verification

- `node scripts/test.mjs unit/records`
- `npm run check`

## Done when

- [ ] Every transition of the state machine has a case, each refused one with the reason that `errors.md` gives
- [ ] The page equals the example of C010-IF-003 §7 for the same entries, also with a pipe in a title and in an old-report change
