---
id: C010-T-057
title: "DoD evidence on the final implementation commit"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-10
status: todo
depends_on: [C010-T-056]
implements: [C010-REQ-203, C010-REQ-204, C010-NFR-201, C010-NFR-202, C010-NFR-301]
satisfies_ac: [C010-AC-203.1, C010-AC-204.1]
verified_by: [C010-TS-209, C010-TS-404, C010-TS-441, C010-TS-506, C010-TS-522]
components: [C010-COMP-007, C010-COMP-009, C010-COMP-012]
risk_refs: [C010-RISK-007, C010-RISK-008, C010-RISK-030, C010-RISK-031, C010-RISK-032]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-057 — DoD evidence on the final implementation commit

## Intent

Collect one entry per DoD item on the commit of C010-T-056. No new code; an item that fails is a defect of the task that owns it.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg010-evidence.md` | entries C010-DOD-001 to C010-DOD-011, C010-DOD-013 to C010-DOD-018, DOD-G-01, DOD-G-02, DOD-G-04, DOD-G-05 |
| modify | `docs/nfr-results.md` | rows of C010-NFR-201, C010-NFR-202 and C010-NFR-301 |

## Preconditions

- C010-T-056 done. The evidence is taken in a clean checkout of that commit with its own `npm ci`; at least 2 GB are free on the drive.

## Step outline (no production code)

1. Run `npm run check` (DOD-G-02) and map every untagged and `@text` scenario to its passing test by TS ID, each Examples row a case. Add the eval and review records.
2. Take the measurements: counts (a) to (c) of C010-NFR-201 per caller with the list of cases per row, the three counts of C010-NFR-202, both parts of C010-NFR-301 per shell.
3. In a checkout of commit 43c37dd run `sdd stale check` of this build for CHG-004 and CHG-008 (C010-DOD-011).
4. A reviewer who wrote none of it compares the contracts of `50-interfaces/` with the code (DOD-G-04) and fills the table of ideation §4.1 (C010-DOD-016), the 0 typed commands of goal 5 included.
5. Make the demo run and commit the evidence.

## Verification

- `npm run check`
- `node <checkout>/plugins/architect/scripts/sdd.mjs stale check 004` and `… 008` in the checkout of 43c37dd
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-057/`

## Done when

- [ ] Each item named above has its evidence, or an open defect
- [ ] The review records name reviewer, date and commit
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
