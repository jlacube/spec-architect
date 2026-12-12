---
id: C004-T-015
title: "Usage entries at gate events and the Usage cell"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-04
status: done
depends_on: [C004-T-014]
implements: [C004-REQ-104, C004-REQ-312, C004-REQ-102, C004-REQ-106, C004-NFR-201]
satisfies_ac: [C004-AC-104.1, C004-AC-312.1, C004-AC-102.1, C004-AC-106.1]
verified_by: [C004-TS-102, C004-TS-106, C004-TS-107, C004-TS-108, C004-TS-157, C004-TS-158, C004-TS-113, C004-TS-114, C004-TS-115, C004-TS-116, C004-TS-322, C004-TS-323, C004-TS-324, C004-TS-325, C004-TS-332]
components: [C004-COMP-002, C004-COMP-006]
risk_refs: []
estimate: L
report: { commit: b71fe13, completed_at: 2026-12-12, notes: "gate events append their usage entry after their writes, Usage cell from the measured window; all 15 scenario tests pass, TS-332 whole; 0 markers in written files and output; existing gate tests unchanged; failed append exits 0 with WARN-CLI-003; npm run check green" }
---

# C004-T-015 — Usage entries at gate events and the Usage cell

## Intent

Wire the usage engine into the four gate events: after the refusal checks, take the event's entry; write the Usage cell of
an approval from it when its window holds a request; append the entry after the gate's own writes, and let a failed append
leave the gate event standing (C004-REQ-104, C004-REQ-312; C004-IF-001, Gate events). With usage reading off nothing changes
for the 26 test files that run gate events today.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/usage/index.ts` › `usageForGateEvent()`, `appendUsageEntry()` | C004-ADR-003 item 4; WARN-CLI-002 with null figures for a missing folder; WARN-CLI-003 with exit 0 for a failed append |
| modify | `src/gate/gate.ts` › `approve()`, `record()` | the two calls in the order of C004-IF-001, Gate events; the Usage cell of C004-IF-005 §2 |
| modify | `src/cli/commands.ts` › `gateApprove`, `changeRevise`, `changeStop`, `gateRecord` | pass the event and print the warnings |
| modify | `src/cli/errors.ts` › `CATALOGUE` | WARN-CLI-003; removed from `PENDING_CODES` |
| add | `tests/integration/chg004/fixtures.ts` | the fixture workspace with a constitution and the sample transcript folder, beside `tests/integration/cap08/gate-fixture.ts`, which stays unedited |
| add | `tests/integration/chg004/` | test files of C004-TS-106 to C004-TS-108, C004-TS-113 (every row, marker search over every written file and the output), C004-TS-114 to C004-TS-116, C004-TS-157, C004-TS-158 and C004-TS-322 to C004-TS-325; the usage entry step in the test file of C004-TS-332 (C004-T-014) |
| modify | `tests/integration/faults.test.ts` | the append of `.sdd/usage.jsonl` as the one write that must not fail a gate event |

## Preconditions

- C004-T-014 done (the kind reaches the Revise entry, C004-TS-106 row 2).

## Step outline (no production code)

1. Call `usageForGateEvent()` after `approvalBlockers()` and the other refusal checks, and `appendUsageEntry()` after the
   writes of `approvals.json` and `change.md`; nothing is computed on a refusal (C004-TS-108, C004-TS-325).
2. Write the Usage cell from the entry where the window is measured and holds at least one request, else the `--usage`
   text or `unavailable` (C004-TS-322 to C004-TS-324).
3. Build the fixture helper once; it sets the setting, the transcript folder through `CLAUDE_CONFIG_DIR` and the gate times.
4. Write the scenario tests; C004-TS-113 searches every file written and the output of `sdd usage`, `sdd gate show` and the
   gate commands for the planted markers. Run C004-TS-102 again: its gate rows now exercise the wired path.
5. Run the whole suite: the existing gate-event tests run without a constitution and must stay unchanged
   (`30-impact/regression-set.md` §4.2).
6. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test` (whole suite, with the no-network preload)
- `npm test -- chg004`, `npm test -- faults`

## Done when

- [ ] The scenario tests in `verified_by` pass, each Examples row a case; C004-TS-332 passes whole, its usage entry step
      included
- [ ] 0 marker strings in any written file or output of the C004-TS-113 run
- [ ] Every existing gate-event test passes unchanged
- [ ] A failed append exits 0 with WARN-CLI-003 and leaves the gate event and the record as they were
