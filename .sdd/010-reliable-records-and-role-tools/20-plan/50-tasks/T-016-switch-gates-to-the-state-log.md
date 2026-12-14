---
id: C010-T-016
title: "Switch S2: gates read and write the state log"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-05
status: todo
depends_on: [C010-T-015]
implements: [C010-REQ-106, C010-REQ-107, C010-REQ-110, C010-REQ-111, C010-REQ-206, C010-REQ-210, C010-REQ-212, C010-REQ-213]
satisfies_ac: [C010-AC-106.1, C010-AC-107.1, C010-AC-111.1, C010-AC-210.1, C010-AC-212.1]
verified_by: [C010-TS-118, C010-TS-119, C010-TS-125, C010-TS-133, C010-TS-136, C010-TS-138, C010-TS-234, C010-TS-235, C010-TS-236, C010-TS-237, C010-TS-238, C010-TS-241, C010-TS-242, C010-TS-263]
components: [C010-COMP-001, C010-COMP-003, C010-COMP-005, C010-COMP-006]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-003, C010-RISK-004, C010-RISK-009, C010-RISK-010, C010-RISK-015, C010-RISK-016, C010-RISK-017, C010-RISK-028, C010-RISK-032]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-016 — Switch S2: gates read and write the state log

## Intent

In one commit (C010-ADR-004, S2): findings come from the state log, checks 4, 5 and 8 of C010-IF-006 §3 hold, waivers and decisions of gate events become entries, and the Gate log row keeps both texts apart.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/records/findings.ts` › `findingsOf()` | old report or state log, one result for both |
| modify | `src/gate/checks.ts`, `src/gate/gate.ts` › `approve()`, `record()`, `gateSummary()` | the checks in their order with standing waivers; the writes in the order of C010-ADR-002 item 2; the lines `Critic:` and `Causes of refusal:` |
| modify | `src/workspace/change-md.ts` › `appendGateLog()` | the parts of C010-IF-006 §5; no new `waivers` entry in `change.md` |
| modify | `src/cli/commands.ts`, `src/cli/errors.ts` | `--reason`, `--waive-note`, optional `--note` and `--reason`, `--source`, as C010-IF-001 says; ERR-CLI-025; new text of ERR-CLI-012 |
| modify | `src/cli/text-options.ts` | the options that this task adds to `gate approve`, `gate record`, `change revise` and `change stop` leave the pending list; `--reason` of the first two, `--note` of the last two and `--waive-note` marked `yes`, so the text check of CHG-020 reads them after the file form (C010-IF-009 §4; `sdd-cli-delta.md`, "Marked text") |
| modify | `tests/integration/cap08/TS-801`, `TS-805`, `TS-808`, `TS-809`, `TS-810`, `TS-813`, `TS-814`; `tests/integration/gate/record.test.ts`; the waiver test of `tests/integration/cli/frontend.test.ts` | the results that architecture §9.3 and `30-impact/regression-set.md` §3 name |
| modify | `tests/integration/chg020/C020-TS-125.test.ts` | a row of `40-work-breakdown.md`, "Tests that fail by design": the pin of the cell "Words of approver" expects the part `P-01's words: "<text>"` of C010-IF-006 §5 in place of the bare JSON string; the call, the exit code and the count of rows stay |
| add | `tests/integration/chg010/` | the scenarios above |
| modify | `tests/integration/faults.test.ts` | the writes of a gate event with entries (C010-TC-269) |
| modify | `bench/faults.mjs` | `state-log.jsonl`, `state-log.head` and `state-overview.md` join the state files, `item set` the commands. Entries hold a time, so these three files are not compared with the reference run: they pass when the log check of C010-IF-003 §3 passes, the old entries stand unchanged, and either all new entries of the call are there or none. Head and page may be one call behind, as WARN-CLI-005 says. A killed run may leave `state-log.lock` |

## Preconditions

- C010-T-015 done. No open work of another session on these files.

## Step outline (no production code)

1. Write the scenario tests and change the old ones. Do not weaken an old test: each edit follows from a requirement of this change.
2. Prepare beside the running code what can stand there: the row with its parts, the decision entry, the gate as source.
3. Switch: `findingsOf()`, the three checks, the writes, the options. Remove the old calls in the same commit.
4. `src/usage/history.ts` still reads the decision cells and the gate subjects; run its tests.
5. Measure how long a gate event of CHG-004 holds the lock while it reads transcripts, and report it (C010-ADR-002, Consequences).
6. Build and commit.

## Verification

- `node scripts/test.mjs chg010 cap08 integration/gate chg004 chg005 chg006 chg007 chg020 unit/usage integration/cli faults`
- `node bench/faults.mjs`: 0 failing files with the state log among them; the result file is not committed
- `npm run check`

## Done when

- [ ] The scenarios above pass
- [ ] An old-report change keeps its rule: the tests of the old reader are unedited
- [ ] A refusal leaves every file as it was, a wrong item of the call included
- [ ] The tests of C020-TS-122 to C020-TS-126 pass, edited only in the rows of `40-work-breakdown.md`, "Tests that fail by design": the pin of
  C020-TS-125 holds the labelled cell. C010-TS-403 shows the new options with their mark
- [ ] The lock time stands in `docs/chg010-evidence.md`
