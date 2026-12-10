---
id: C004-T-008
title: "Baseline entries through `sdd usage` with reading on"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: done
depends_on: [C004-T-007]
implements: [C004-REQ-111, C004-REQ-102]
satisfies_ac: [C004-AC-111.1, C004-AC-102.1]
verified_by: [C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159, C004-TS-164]
components: [C004-COMP-001, C004-COMP-006]
risk_refs: []
estimate: M
report: { commit: 16193ac, completed_at: 2026-12-10, notes: "sdd usage with reading on: baseline entries all or none, open window and unassigned figures; seven scenario tests and nine further cases, eight deliberate breaks caught; demo as expected; full check green; no transcript of this repository read" }
---

# C004-T-008 — Baseline entries through `sdd usage` with reading on

## Intent

Give `sdd usage` its reading-on path: for a change without entries, compute all its baseline entries by the assignment rule
with the gate commit times and the timed Revise and Stop events, and append them all or none; otherwise list the entries and
append nothing (C004-REQ-111; C004-IF-003 §9). This is the verb that C004-T-009 runs for CHG-005 to CHG-007.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/baseline.ts` | §9: guarded append, warnings of the §9 table |
| modify | `src/usage/index.ts` › `usageReport()` | reading-on path: baseline entries, measured open window, unassigned figures since the last entry |
| modify | `src/cli/errors.ts` › `CATALOGUE` | WARN-CLI-002, WARN-CLI-004 (`10-spec/50-interfaces/errors.md`); removed from `PENDING_CODES` |
| add | `tests/integration/chg004/` | test files of C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159 (each Examples row), C004-TS-164, on a fixture repository with gate commits and sample transcripts |

## Preconditions

- C004-T-007 done.

## Step outline (no production code)

1. Refuse to append when the record holds an entry of the change; print its entries (C004-TS-151).
2. Without entries: missing transcript folder gives WARN-CLI-002, missing gate commits or a Gate log row without a time gives
   WARN-CLI-004 naming the change and what is missing, no request of the change in the transcripts gives WARN-CLI-004; each
   appends nothing.
3. Otherwise build the entries of every window in time order with `baseline: true` and append them in one atomic rewrite.
4. Write the seven scenario tests; run them with the setting on and with `CLAUDE_CONFIG_DIR` set to the fixture folder. Let the
   fixture builder write the workspace of C004-TS-126 with its sample transcripts into a folder that the caller names, so
   that the demo of `10-strategy.md` §4 runs the CLI on it; no transcript of this repository is read.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- integration/cli`
- `npm run build`, then `git status --porcelain plugins/architect/scripts` after the commit prints nothing
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-008/`

## Done when

- [ ] C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159 and C004-TS-164 pass
- [ ] A failed run leaves `.sdd/usage.jsonl` byte for byte as before
- [ ] WARN-CLI-002 and WARN-CLI-004 are in the catalogue and no longer pending in the mirror test
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-008/`
