---
id: C021-T-003
title: "Show the figures of a later phase while an earlier one is corrected (D2)"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-03
status: done
depends_on: [C021-T-002]
implements: [C021-REQ-101]
satisfies_ac: [C021-AC-101.1]
verified_by: [C021-TS-101, C021-TS-102, C021-TS-103, C021-TS-104, C021-TS-105, C021-TS-106, C021-TS-107, C021-TS-108, C021-TS-109, C021-TC-055]
components: [C021-COMP-003]
risk_refs: [C021-RISK-001, C021-RISK-007, C021-RISK-008]
estimate: M
report: { commit: 55d37ee9, completed_at: 2027-01-01, notes: "estimate and open-window figures use the phase window among active and suspended, none after Stop; TS-101..109 pass; full check green" }
---

# C021-T-003 — Show the figures of a later phase while an earlier one is corrected (D2)

## Intent

During a correction, 0.2.0 measures only the active window, so `sdd estimate` and `sdd gate show` of the later phase print no `Measured` line
and the `Target` lines can read `within` on a value that is too low. This task measures the open window of the phase that is asked for,
active or suspended. `sdd usage` and the gate events go on with the active window. Contract: C021-IF-001, "Output of `estimate`";
C021-IF-002 §2.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/usage/index.ts` › `openWindowFigures()` | takes the phase and picks its window, active or suspended; none after a Stop |
| modify | `src/usage/estimate.ts` › `estimate()`, `targetLines()` | pass their phase: the one asked for, and `20-plan` |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt |
| add | `tests/integration/chg021/` | `C021-TS-101.test.ts` to `C021-TS-109.test.ts` |
| modify | `tests/integration/chg021/correction-fixture.ts` | the variants that the scenarios name: baseline entries, second correction, marker text, no transcript folder |
| modify | `docs/chg021-evidence.md` | first test output of D2 |

## Preconditions

- C021-T-002 done: a Stop during a correction is recorded under the corrected phase.

## Step outline (no production code)

1. Write C021-TS-101 on the correction fixture and run it once against the unfixed code. Expected failure: no `Measured` line. Record the
   output.
2. Let `openWindowFigures()` choose the window of the given phase from what `windowsAt()` returns. `openWindow()` and
   `src/usage/windows.ts` stay as they are, so `sdd usage` does not change (C021-TS-108, C021-NG-06).
3. The period read starts at the opening of the chosen window. Its working time and requests are those of its own active intervals.
4. Pass the phase from `estimate()` and `targetLines()`. Their parameters stay, so `src/gate/gate.ts` needs no edit.
5. Write the other tests. Check with C021-TS-109 that no transcript text reaches the output or a file, and with C021-TS-107 the four cases
   without a `Measured` line.
6. Rebuild, check, commit.

## Verification

- `npm run typecheck`
- `npm test -- chg021`
- `npm test -- unit/usage chg004/estimate-measured chg004/usage-reading-on chg004/C004-TS-104 chg004/C004-TS-154 chg004/C004-TS-32`: green without an edit
- `npm run check`: exit 0

## Done when

- [ ] C021-TS-101 to C021-TS-109 pass, each Examples row a case of its own
- [ ] `docs/chg021-evidence.md` holds the output of C021-TS-101 on the unfixed code
- [ ] `src/usage/windows.ts` and the usage record format are unchanged (C021-CON-02)
