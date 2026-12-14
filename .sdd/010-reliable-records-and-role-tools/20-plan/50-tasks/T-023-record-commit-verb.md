---
id: C010-T-023
title: "`sdd commit` for named records"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-06
status: todo
depends_on: [C010-T-010, C010-T-021, C010-T-022]
implements: [C010-REQ-403, C010-REQ-406, C010-REQ-407, C010-REQ-408, C010-NFR-202]
satisfies_ac: [C010-AC-406.1, C010-AC-407.1, C010-AC-408.1]
verified_by: [C010-TS-412, C010-TS-417, C010-TS-418, C010-TS-419, C010-TS-420, C010-TS-421, C010-TS-422, C010-TS-423, C010-TS-424, C010-TS-425, C010-TS-426, C010-TS-427, C010-TS-428, C010-TS-429, C010-TS-430, C010-TS-431, C010-TS-442, C010-TS-443, C010-TS-444]
components: [C010-COMP-001, C010-COMP-009]
risk_refs: [C010-RISK-002, C010-RISK-003, C010-RISK-009, C010-RISK-018]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-023 — `sdd commit` for named records

## Intent

Build the commit verb: it runs only under the approved rule of the constitution, judges every named file by its class and commits the checked bytes with the builder.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/commit-classes.ts` | the checks before the class, the approved phase and the classes of C010-IF-010 §3 as functions over two texts |
| modify | `src/gate/commit.ts` | entry point for named files; the two settings of §1; the subject of §4. `walkChange()` of CHG-018 and its call before a gate commit stay as they are (C010-IF-010 §5) |
| modify | `src/cli/commands.ts`, `src/cli/run.ts`, `src/cli/errors.ts`, `src/cli/writing-commands.ts` | the verb with a positional that repeats; ERR-CLI-035, ERR-CLI-036, WARN-CLI-006; its writing row |
| add | `tests/unit/gate/commit-classes.test.ts`, `tests/integration/chg010/` | a case per class; the scenarios above and the rest of the record fixture, with the work of a second session |

## Preconditions

- C010-T-010, C010-T-021 and C010-T-022 done.

## Step outline (no production code)

1. Write the tables per class, then the scenario tests. Row 1 of C010-TS-412 needs the gate commit; C010-T-024 adds it.
2. Build the classes. Every check of a call is made, so that the message names every file with a cause.
3. Connect the builder. After a commit in between, the files are read and judged again (C010-TS-447, whose file C010-T-024 completes). When only the index cannot take over the paths, the commit stands and the call ends with WARN-CLI-006 (C010-IF-010 §4).
4. Name further open edits of a phase that is approved as it stands (`not committed: <path>`).
5. Build and commit.

## Verification

- `node scripts/test.mjs chg010 chg018 unit/gate integration/gate integration/cli guards/writing-commands`: the tests of CHG-018 on the walk pass unedited (C010-RISK-009)
- `npm run check`

## Done when

- [ ] The scenarios above pass, the row of step 1 apart
- [ ] Every row of the table of C010-REQ-407 has a taken and a refused case
- [ ] The verb has no option for a message and pushes nothing
