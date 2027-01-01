---
id: C021-T-002
title: "Stop under the current phase, once; no revise of a stopped or archived change (D3, D4)"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-02
status: done
depends_on: [C021-T-001]
implements: [C021-REQ-102, C021-REQ-103, C021-REQ-104, C021-REQ-105]
satisfies_ac: [C021-AC-102.1, C021-AC-103.1, C021-AC-104.1, C021-AC-105.1]
verified_by: [C021-TS-110, C021-TS-111, C021-TS-112, C021-TS-113, C021-TS-114, C021-TS-115, C021-TS-116, C021-TS-117, C021-TS-118, C021-TS-119, C021-TS-120, C021-TS-121, C021-TS-122, C021-TS-123, C021-TS-124, C021-TS-125, C021-TS-126, C021-TS-127, C021-TC-056, C021-TC-057]
components: [C021-COMP-001, C021-COMP-002]
risk_refs: [C021-RISK-001, C021-RISK-002, C021-RISK-004, C021-RISK-007]
estimate: L
report: { commit: 4d4f901d, completed_at: 2027-01-01, notes: "TS-110 to TS-113 and TS-121 to TS-127 pass (32 cases); D3/D4 failed as expected on the unfixed code, evidence in docs/chg021-evidence.md; regression set 332/332; npm run check exit 0; demo as expected" }
---

# C021-T-002 — Stop under the current phase, once; no revise of a stopped or archived change (D3, D4)

## Intent

In 0.2.0 a Stop is recorded under the phase that the command names, and a stopped or archived change still takes a revise or a further Stop.
This task puts one status check into the gate engine, before the usage reading and before every write (C021-CON-09), and gives a Stop the
current phase of the change. The two fixes ship together, and the shipped Stop procedure of two commands goes on working (C021-CON-03).
Contract: C021-IF-001, "Gate events"; C021-IF-002 §3 and §4.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `record()` | reads `status` and `phase` of `change.md` first; refuses with ERR-CLI-014, or returns the outcome: recorded with its phase, or already stopped |
| modify | `src/cli/commands.ts` › `changeRevise()`, `changeStop()`, `gateRecord()` | print the outcome; skip the rebuild of `registry.json` and `SDD.md` when nothing was recorded; `changeStop()` no longer reads the phase itself |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt |
| add | `tests/integration/chg021/` | `C021-TS-110.test.ts` to `C021-TS-113.test.ts` and `C021-TS-121.test.ts` to `C021-TS-127.test.ts` |
| modify | `tests/integration/cap08/TS-814.test.ts` | header only: C021-TC-014 where the TC of CHG-020 stands, C021-TS-114, C021-AC-103.1, C021-REQ-103 |
| modify | `tests/integration/chg020/C020-TS-129.test.ts`, `tests/integration/chg020/C020-TS-137.test.ts` | header only: C021-REQ-103, and C021-AC-103.1 where the C020 criterion stands |
| modify | `docs/chg021-evidence.md` | first test outputs of D3 and D4; the map of C021-TS-114 to C021-TS-120 to their tests |

## Preconditions

- C021-T-001 done.

## Step outline (no production code)

1. Write C021-TS-110 (D3), C021-TS-121 and C021-TS-125 (D4). Run each once against the unfixed code and record the outputs. Expected
   failures: in rows 1 to 3 of C021-TS-110 the entry and the Gate log row carry the named phase; in C021-TS-121 the revise is accepted; in
   C021-TS-125 the second Stop writes a second row. Row 4 of C021-TS-110 names the current phase and already passes on the unfixed code
   (`60-test-plan.md` §5). The correction fixture that C021-TS-111 needs is written here as `correction-fixture.ts` in the test folder;
   C021-T-003 uses it again.
2. Put the status check at the top of `record()`, before the usage entry is taken, with the three rows of the status table in C021-IF-001.
   The phase of a Stop comes from the `phase` field of `change.md`, `00-ideation` where it is absent.
3. Return the outcome to the front-end. It prints the recorded phase, or `already stopped: CHG-<NNN>, nothing recorded`, with exit code 0.
4. Keep the order of the earlier refusals: argument errors, ERR-CLI-037, `--decision` and `--kind` given with a Stop, change lookup, value of
   `--kind`, then the status check (C021-TS-123, C021-TS-127).
5. Write the other tests. The interrupted archive of C021-TS-121 to C021-TS-123 is made by setting the status `archived` by hand in the
   fixture. C021-TS-124 runs `sdd archive` with the fault `archive-move-fail`, as row 3 of
   `tests/integration/cap09/TC-1131-archive-resume.test.ts` does, so that the living files are already written when the Stop is refused.
6. Edit the three headers; leave the tests of C004-TS-315 to C004-TS-319 and C004-TS-332 as they are. Rebuild, check, commit.

## Verification

- `npm run typecheck`
- `npm test -- chg021`
- `npm test -- integration/gate cap08/TS-814 chg004/C004-TS-31 chg004/C004-TS-332 chg004/C004-TS-106 chg004/revise-kind chg005/C005-TS-149 chg007/C007-TS-150 cap09 chg020 unit/usage`: green, with header edits only
- `npm run check`: exit 0
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-002/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] C021-TS-110 to C021-TS-127 pass; C021-TS-115 to C021-TS-120 through the unchanged C004 tests, with the map in `docs/chg021-evidence.md`
- [ ] `docs/chg021-evidence.md` holds the outputs of C021-TS-110, C021-TS-121 and C021-TS-125 on the unfixed code
- [ ] A refused call and a repeated Stop change no file, `registry.json` and `SDD.md` included
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-002/`
