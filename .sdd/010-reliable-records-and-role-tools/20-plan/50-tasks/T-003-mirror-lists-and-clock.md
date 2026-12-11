---
id: C010-T-003
title: "Contracts of CHG-010 in the mirror tests, and `sdd now`"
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
risk_refs: [C010-RISK-002, C010-RISK-003]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-003 — Contracts of CHG-010 in the mirror tests, and `sdd now`

## Intent

Let the two mirror tests read the contracts of CHG-010 with pending lists, and build the smallest new verb through all layers: row, help, output and test. Every later verb follows this path.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `tests/integration/cli/frontend.test.ts` | reads `errors.md` and `sdd-cli-delta.md` of CHG-010; message and fix of earlier codes come from §3 of `errors.md`; the synopsis test reads the second block; new codes, verbs and options start in the `PENDING_*` lists, each with its task |
| modify | `tests/guards/writing-commands.test.ts` | reads the table of C010-IF-011 §1.2; six names start in `PENDING_SPEC_ROWS`; a new list names the rows whose three corpus cases C010-T-031 writes |
| modify | `src/cli/commands.ts` › `ROWS` | row `now` (C010-IF-001), no workspace, no writing row |
| add | `tests/integration/chg010/` | C010-TS-415, C010-TS-416 and the helpers that the folder shares, the base of the record fixture among them (`60-test-plan.md`, fixtures) |

## Preconditions

- C010-T-001 done.

## Step outline (no production code)

1. Extend the two tests. Run them: they pass with every entry pending and fail for an entry that is missing in a contract.
2. `ERR-CLI-012` and `ERR-CLI-018` keep their old text in the catalogue until C010-T-016 and C010-T-024; they stand in a list of their own, so that the change of their text is tested then.
3. Write the two scenario tests, then the verb. The local time uses the form of C004-IF-004 §1 and the function that CHG-004 has for it.
4. Build and commit.

## Verification

- `node scripts/test.mjs integration/cli guards/writing-commands chg010`
- `npm run check`

## Done when

- [ ] C010-TS-415 and C010-TS-416 pass, each row a case
- [ ] Every code, verb, option and writing row of the CHG-010 contracts is built or pending with a task
- [ ] `sdd now` has no row in `WRITING_COMMANDS`
