---
id: C010-T-015
title: "`sdd item set` and `sdd decision add`"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-04
status: todo
depends_on: [C010-T-014]
implements: [C010-REQ-105, C010-REQ-107, C010-REQ-109, C010-REQ-110, C010-REQ-111, C010-REQ-112, C010-REQ-113, C010-REQ-117, C010-REQ-212]
satisfies_ac: [C010-AC-107.1, C010-AC-109.1, C010-AC-110.1, C010-AC-111.1, C010-AC-112.1, C010-AC-113.1, C010-AC-117.1, C010-AC-212.1]
verified_by: [C010-TS-120, C010-TS-121, C010-TS-122, C010-TS-123, C010-TS-124, C010-TS-126, C010-TS-127, C010-TS-131, C010-TS-132, C010-TS-133, C010-TS-134, C010-TS-135, C010-TS-137, C010-TS-139, C010-TS-140, C010-TS-141, C010-TS-142, C010-TS-143, C010-TS-145, C010-TS-155, C010-TS-156, C010-TS-158, C010-TS-163, C010-TS-241, C010-TS-258, C010-TS-609, C010-TS-610, C010-TS-611, C010-TS-612, C010-TS-613]
components: [C010-COMP-001, C010-COMP-003, C010-COMP-006]
risk_refs: [C010-RISK-002, C010-RISK-003, C010-RISK-009, C010-RISK-016]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-015 — `sdd item set` and `sdd decision add`

## Intent

Let the conductor record fixes, waivers, rejections and decisions between gates, each with its author, source and words. Build the items of C010-IF-006 §2 that a waiver can name.
A note or a reason of either verb that starts with the mark of a prompt that P-01 did not type is refused before anything is read or recorded (C010-REQ-117).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/items.ts` | the four kinds of item, the replacement of a lint rule by its findings, `covers` for an item by path, and "covered" |
| modify | `src/cli/commands.ts`, `src/cli/errors.ts`, `src/cli/writing-commands.ts` | the two verbs with repeated options paired by position, ERR-CLI-030, two writing rows |
| modify | `src/cli/text-options.ts` | the rows of both verbs leave the pending list, `--note` and `--reason` marked `yes` (C010-IF-009 §4) |
| add | `tests/unit/gate/items.test.ts`, `tests/integration/chg010/` | the forms of an item; the scenarios above |
| modify | `tests/integration/faults.test.ts` | the writes of the two verbs (C010-TC-269) |

## Preconditions

- C010-T-014 done.

## Step outline (no production code)

1. Write the scenario tests. The stop of C010-TS-133 and the approval rows of C010-TS-241 need S2; C010-T-016 adds them. Of C010-TS-609, C010-TS-611,
   C010-TS-612 and C010-TS-613 this task writes the rows of `item set` and `decision add`; C010-T-021 adds those of `gate constitution`.
2. Build the items over the lint of the phase, the markers and the states.
3. Build the verbs in the order of C010-IF-009 §4, "Order": usage errors and text files first, then the required options and the text check of
   C010-T-004 (ERR-CLI-037), then the lock, then states and sources, then the entries. So a marked text is refused before an unknown item, an author
   who may not set the state, an unknown source, a stopped change or a changed log is seen (C010-TS-612).
4. Run C010-TS-139 and C010-TS-140 with real processes of the bundle.
5. Build and commit.

## Verification

- `node scripts/test.mjs chg010 chg020 unit/records unit/gate integration/cli guards/writing-commands`: the tests of C020-TS-122 to C020-TS-126 pass as C010-T-004 left them (C010-RISK-009)
- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-015/`

## Done when

- [ ] The scenarios above pass, the rows of step 1 apart
- [ ] One call with several items adds all entries or none
- [ ] `--by critic` is refused for every state
- [ ] A marked note or reason of either verb, in either form and in any value of a repeated option, ends with ERR-CLI-037 and leaves every file as it was
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
