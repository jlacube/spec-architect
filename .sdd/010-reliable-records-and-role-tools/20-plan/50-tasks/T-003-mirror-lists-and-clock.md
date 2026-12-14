---
id: C010-T-003
title: "Contracts of CHG-010 in the mirror tests, and the scenarios of `sdd now`"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-02
status: todo
depends_on: [C010-T-001]
implements: [C010-REQ-405]
satisfies_ac: [C010-AC-405.1]
verified_by: [C010-TS-415, C010-TS-416]
components: [C010-COMP-001]
risk_refs: [C010-RISK-002, C010-RISK-003, C010-RISK-009]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-003 — Contracts of CHG-010 in the mirror tests, and the scenarios of `sdd now`

## Intent

Let the two mirror tests read the contracts of CHG-010 with pending lists, and prove the clock verb against C010-REQ-405. CHG-020 built `sdd now`
(C020-COMP-010, to the statement of C010-REQ-405 word for word) and lists its own spec in `frontend.test.ts` (C020-COMP-011), so this task finds
both and builds no verb (`.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`, Architecture notes, "Items for CHG-010's revision").

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `tests/integration/cli/frontend.test.ts` | reads `errors.md` and `sdd-cli-delta.md` of CHG-010 beside the spec of CHG-020 that C020-COMP-011 added; message and fix of earlier codes come from §3 of `errors.md`; the synopsis test reads the second block; the row `now` of C010-IF-001 is held against the built verb; new codes, verbs and options start in the `PENDING_*` lists, each with its task |
| modify | `tests/guards/writing-commands.test.ts` | reads the table of C010-IF-011 §1.2; six names start in `PENDING_SPEC_ROWS`; a new list names the rows whose three corpus cases C010-T-031 writes |
| add | `tests/integration/chg010/` | C010-TS-415, C010-TS-416 and the helpers that the folder shares, the base of the record fixture among them (`60-test-plan.md`, fixtures) |

## Preconditions

- C010-T-001 done.
- `sdd now` and its row in `src/cli/commands.ts` are committed by CHG-020 (C020-COMP-010), with its mirror entries (C020-COMP-011).

## Step outline (no production code)

1. Extend the two tests. Run them: they pass with every entry pending and fail for an entry that is missing in a contract. The verb `now` and its
   option `--json` stand as built, not as pending.
2. `ERR-CLI-012` and `ERR-CLI-018` keep their old text in the catalogue until C010-T-016 and C010-T-024, and `ERR-CLI-037` keeps the condition of
   CHG-020 until C010-T-021 widens it (`10-spec/50-interfaces/errors.md` §3). The three stand in a list of their own, so that the change of their
   text is tested then.
3. Write the two scenario tests against the bundle. No line of the `now` handler changes in this task: a difference from C010-REQ-405 or from
   the row `now` of C010-IF-001 is a defect, reported with `sdd defect add`, and the task is `blocked` (`handoff.md`, "What happens on a spec defect").
4. Build when `src/` changed, and commit.

## Verification

- `node scripts/test.mjs integration/cli guards/writing-commands chg010`
- `npm run check`

## Done when

- [ ] C010-TS-415 and C010-TS-416 pass, each row a case, on the verb that CHG-020 built
- [ ] Every code, verb, option and writing row of the CHG-010 contracts is built or pending with a task
- [ ] `sdd now` has no row in `WRITING_COMMANDS`
