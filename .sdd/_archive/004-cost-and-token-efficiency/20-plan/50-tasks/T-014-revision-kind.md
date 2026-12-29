---
id: C004-T-014
title: "Revision kind: `--kind` on `change revise` and `gate record`"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-04
status: done
depends_on: [C004-T-013]
implements: [C004-REQ-310, C004-REQ-302]
satisfies_ac: [C004-AC-310.1, C004-AC-302.1]
verified_by: [C004-TS-315, C004-TS-317, C004-TS-318, C004-TS-319, C004-TS-332]
components: [C004-COMP-001, C004-COMP-002]
risk_refs: []
estimate: M
report: { commit: 04feeff, completed_at: 2026-12-12, notes: "--kind on change revise and gate record, Revise cell with the kind, revision by default; TS-315, TS-317 to TS-319 and TS-332 status and Gate log steps pass (its usage entry step comes with T-015); npm run check green on the second run (first run: TS-705 timing 807 ms under load)" }
---

# C004-T-014 — Revision kind: `--kind` on `change revise` and `gate record`

## Intent

Record the revision kind in the Revise row of the Gate log, `revision` by default, and accept a revise of a phase already in
revision, which keeps its status and appends its row (C004-REQ-310). That revise with the kind `revision` on the phase of an
open correction is the switch that ends the correction (C004-REQ-302, CLI side; C004-IF-005 §1).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `record()` | kind parameter; Revise cell `**Revise** (revision)` or `(correction)` (C004-IF-005 §2); an `in-revision` phase keeps its status; later phases set `stale` only when approved |
| modify | `src/cli/commands.ts` › `changeRevise`, `gateRecord`, `ROWS` | option `--kind`; with `--decision stop` a usage error; ERR-CLI-003 naming option and value; removed from `PENDING_COMMANDS` |
| modify | `tests/integration/gate/record.test.ts` | the expected row of line 17 reads `**Revise** (revision)` (`30-impact/regression-set.md` §3) |
| add | `tests/integration/chg004/` | test files of C004-TS-315, C004-TS-317, C004-TS-318 and C004-TS-319; the test file of C004-TS-332 with its status and Gate log steps |

## Preconditions

- C004-T-013 done.

## Step outline (no production code)

1. Add the kind to `record()` and both handlers; keep the six Gate log columns (`appendGateLog()` unchanged).
2. Read Revise rows written before this change as `revision` wherever the kind is read (windows of C004-T-005, the correction
   check of C004-T-016).
3. Update the one expected text of `record.test.ts`; `TS-814` of CHG-001 keeps passing.
4. Write the five scenario tests, each Examples row a case; the usage entry step of C004-TS-332 is added by C004-T-015, since
   gate events append entries only from there.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- integration/gate`, `npm test -- cap08`

## Done when

- [ ] C004-TS-315 and C004-TS-317 to C004-TS-319 pass, and C004-TS-332 its status and Gate log steps (its usage entry step
      passes from C004-T-015)
- [ ] `change revise` without `--kind` writes `**Revise** (revision)` and behaves as before otherwise
