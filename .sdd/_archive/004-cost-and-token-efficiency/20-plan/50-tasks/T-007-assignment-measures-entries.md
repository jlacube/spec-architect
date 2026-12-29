---
id: C004-T-007
title: "Request assignment, measures and usage entries"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: done
depends_on: [C004-T-006]
implements: [C004-REQ-105, C004-REQ-109, C004-REQ-110]
satisfies_ac: [C004-AC-105.1, C004-AC-109.1, C004-AC-110.1]
verified_by: [C004-TS-109, C004-TS-110, C004-TS-111, C004-TS-112, C004-TS-150, C004-TS-120, C004-TS-123, C004-TS-124, C004-TS-125]
components: [C004-COMP-006]
risk_refs: []
estimate: M
report: { commit: e90a072, completed_at: 2026-12-10, notes: "assignRequests(), measure() and buildEntry() in src/usage; unit tables of the CAP-01 scenarios, four deliberate breaks each caught; full check green after the separate test fix ab3163d (C002-TS-697 timing)" }
---

# C004-T-007 — Request assignment, measures and usage entries

## Intent

Finish the pure core of the usage engine: each request goes to the active window of its turn's change at its time, or to
the unassigned figures (C004-REQ-109, C004-REQ-110); the measures give totals by token type, working time without the waiting
for P-01 and the specialists' `sdd` calls, by role (C004-REQ-105); the entry stage builds the usage entry of a gate event with
its interval, counting each unassigned request once (C004-INV-05).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/usage/assign.ts` › request assignment | §5.5, §5.6: a dispatch's requests take the time of its first record (C004-TS-121) |
| add | `src/usage/measures.ts` | pure; §6 |
| add | `src/usage/entry.ts` | pure; §7 table and Interval of an entry; the fields of `usage-entry.schema.json` |
| add | `tests/unit/usage/assign.test.ts`, `measures.test.ts`, `entry.test.ts` | tables from the Given steps of the scenarios in `verified_by`; each entry validated against `10-spec/50-interfaces/usage-entry.schema.json` |

## Preconditions

- C004-T-006 done.

## Step outline (no production code)

1. Assign requests to windows by time; a request that fits no window of its change, or a turn with no change, is unassigned.
2. Compute totals, cache reads and output beside the total, working time (elapsed less waiting for P-01, as C004-TS-111
   fixes it) and `sdd` calls of specialists, with tokens and calls by role (C004-TS-150).
3. Build the entry of a gate event: event, kind, the window it closes or opens, totals, unreadable counts, unassigned figures of
   its interval, each unassigned request counted once against earlier lines and earlier entries of the same run (C004-TS-125).
4. Validate every entry the tests build against the schema of C004-IF-002.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/usage`

## Done when

- [ ] The tables of C004-TS-109 to C004-TS-112, C004-TS-120, C004-TS-123 to C004-TS-125 and C004-TS-150 pass
- [ ] Every built entry validates against `usage-entry.schema.json` and holds only numbers, IDs, enum values and times
- [ ] Unassigned requests are counted once and in no window
