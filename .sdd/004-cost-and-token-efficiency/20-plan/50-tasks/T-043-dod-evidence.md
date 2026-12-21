---
id: C004-T-043
title: "Check run and DoD evidence on the final implementation commit"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-08
status: done
depends_on: [C004-T-042]
implements: [C004-REQ-117, C004-REQ-118, C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-104, C004-NFR-201, C004-NFR-301, C004-NFR-302]
satisfies_ac: [C004-AC-117.1, C004-AC-118.1]
verified_by: [C004-TS-138, C004-TS-141, C004-TS-154, C004-TS-113]
components: [C004-COMP-007]
risk_refs: []
estimate: M
report: { commit: b4a6cd24, completed_at: 2026-12-21, notes: "DoD evidence on final implementation commit b3d065af: clean-checkout check run 2 all PASS after a failed run 1 on two non-CHG-004 tests; release-owned items left to their tasks; demo run gave its result" }
---

# C004-T-043 — Check run and DoD evidence on the final implementation commit

## Intent

Run `npm run check` on REF-WIN on the final implementation commit (DOD-G-02) and complete `docs/chg004-evidence.md` with the
evidence of C004-DOD-001 to C004-DOD-012, C004-DOD-019 and C004-DOD-020, citing the records the earlier tasks wrote. No new
code; a failing item is a defect of the task that owns it. The commits of the release tasks C004-T-044 to C004-T-051 do not move
the final implementation commit, so this evidence is not taken again for them; DOD-G-02 on the release commit belongs to
C004-T-049 (Q-finalcommit-01; `10-strategy.md` §1, "Final implementation commit").

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg004-evidence.md` | one entry per DoD item: the run of `npm run check` with every step, the TS-named tests per capability, the eval records, the measuring path of C004-DOD-008, the checks of C004-DOD-009, the no-network check of C004-DOD-011, the session table of C004-DOD-010 with sums per task, the pair and replay records |

## Preconditions

- C004-T-042 done; its commit is the final implementation commit.

## Step outline (no production code)

1. Run `npm run check` on that commit; keep its output with every step `PASS`, coverage included.
2. Map each untagged scenario to its passing test by TS ID, each Examples row a case (C004-DOD-001, C004-DOD-004 to
   C004-DOD-007); list each `@eval` scenario with its runs and each `@review` scenario with its record.
3. Check C004-DOD-009: rows of `docs/nfr-results.md`, citations, the 0.1.0 entry and `git diff --stat` from the G3 approval
   commit to the final implementation commit over `.sdd/_archive/001-architect-agent-suite/`.
4. Check the network part of C004-DOD-011 for `sdd usage`, `sdd estimate` and `sdd gate show` with reading on.
5. Sum the session table per task against 5 USD and 8 USD (C004-DOD-010).
6. Make the demo run of C004-M-08; commit the evidence.

## Verification

- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-043/`

## Done when

- [ ] `npm run check` passes on the final implementation commit with every step `PASS`
- [ ] Each of C004-DOD-001 to C004-DOD-016, C004-DOD-019 and C004-DOD-020 has its evidence or an open defect
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-043/`
