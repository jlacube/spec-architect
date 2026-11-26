---
id: C004-T-048
title: "Measured pair: CHG-006 replayed to G3 in two clean clones"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: todo
depends_on: [C004-T-043]
implements: [C004-REQ-120]
satisfies_ac: [C004-AC-120.1]
verified_by: [C004-TS-146]
components: [C004-COMP-006, C004-COMP-016]
risk_refs: []
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-048 — Measured pair: CHG-006 replayed to G3 in two clean clones

## Intent

Measure the pair that the README reports (C004-REQ-120) as P-01 chose (Q-pair-01, C004-OA-005 candidate A): CHG-006 planned
from idea to its first G3 approval once with the release-candidate Architect and once in a plain Claude Code session, with the
same request and the logged answers, and compared with the archived CHG-006 spec, plan and defect D-001. **No eval runner and
no USD cap: plan usage on the subscription; the task stops and the conductor asks P-01 when the Architect side passes 8.9 M
tokens or the plain side passes 3 M tokens.**

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/chg004-pair.md` | the record of the pair that C004-TS-146 reads: both totals with cache reads and output beside them, both working times, the differences between the two results, the rule of each side, the answers given fresh |

## Preconditions

- C004-T-043 done; the packages of C004-DOD-014 from C004-T-042; agent files unchanged since the final implementation commit.
- P-01 available to answer both sides; usage within P-01's 5-hour and weekly pacing limits.

## Step outline (no production code)

1. Make two clones of this repository outside the working tree at the last commit before CHG-006 was created.
2. Architect side: install the release-candidate plugin from the packages, set usage reading on in the clone's constitution,
   run `/architect:new` with CHG-006's request and go to its first G3 approval; P-01 answers from CHG-006's questions logs and
   answers fresh, noted as such, where no logged answer fits. Measure with `sdd usage` in that clone.
3. Plain side: the rule of C004-OA-005 (plugin disabled, same model and effort, auto-memory off, one Markdown file with
   requirements, acceptance criteria and a task plan, ended when P-01 judges it enough to start); measure with
   `scripts/measure/session-usage.mjs` over its transcript, waiting for P-01 left out.
4. Check the token totals at each step end; at 8.9 M (Architect) or 3 M (plain) stop and set the task `blocked` for P-01.
5. Compare both results with the archived CHG-006 spec and plan and with D-001; list the differences.
6. Write the record; commit it. The clones stay outside the repository.

## Verification

- `node plugins/architect/scripts/sdd.mjs usage 001` (or the clone's change number) in the Architect clone
- `node scripts/measure/session-usage.mjs --projects <plain session folder>` for the plain side
- `docs/chg004-pair.md` holds both totals, both working times and the list of differences

## Done when

- [ ] Both sides reached their end point, or P-01's recorded answer at a token stop
- [ ] The record gives the figures of C004-TS-146 and names every answer given fresh
- [ ] No clone or transcript is committed
