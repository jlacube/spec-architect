---
id: C004-T-048
title: "Measured pair: CHG-006 replayed to G3 in two clean clones"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: done
depends_on: [C004-T-043]
implements: [C004-REQ-120]
satisfies_ac: [C004-AC-120.1]
verified_by: [C004-TS-146]
components: [C004-COMP-006, C004-COMP-016]
risk_refs: []
estimate: L
report: { commit: b4ebcfec, completed_at: 2026-12-24, notes: "Measured pair recorded in docs/chg004-pair.md: Architect re-run 6,322,419 tokens and 3 h 45 min to G3, plain session 328,416 tokens and 39 min; first Architect run kept as a finding; full check passed on the second run after a known temp-folder lock flake" }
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
| add | `docs/chg004-pair.md` | the record of the pair that C004-TS-146 reads: the plugin path and commit of the Architect side, both totals with cache reads and output beside them, both working times, the differences between the two results, the rule of each side, the answers given fresh |

## Preconditions

- C004-T-043 done; this repository's working tree at the final implementation commit of C004-T-042 plus `.sdd/` and `docs/`
  changes only, so that `git diff --stat <final implementation commit> -- plugins/architect scripts/measure` prints nothing.
- P-01 available to answer both sides; usage within P-01's 5-hour and weekly pacing limits.

## Step outline (no production code)

`<repository>` below is the absolute path of this repository. The clones hold neither the `usage` verb nor `scripts/measure/`
(both come after the clone commit; `30-impact/blast-radius.md` §1), so every measuring command runs the files of
`<repository>`.

1. Make two clones of this repository outside the working tree at the last commit before CHG-006 was created.
2. Architect side, plugin source: the folder `<repository>/plugins/architect/` at the final implementation commit, loaded as a
   local plugin for the clone's sessions with `claude --plugin-dir <repository>/plugins/architect`, and the installed
   marketplace copy of the plugin disabled for those sessions, so that exactly one Architect plugin loads. Its hooks and its
   conductor then run the bundle `<repository>/plugins/architect/scripts/sdd.mjs`, which holds the `usage` verb. Before the
   first prompt, check in the session's plugin list that the one Architect plugin loaded is the one at that path, and record
   the path and the commit in the record. The Copilot and OpenCode packages of C004-DOD-014 are not used: neither is a Claude
   Code plugin.
3. Architect side, run: add the `## Usage` section of C004-IF-003 §1 item 4 with `yes` to the clone's constitution, run
   `/architect:new` with CHG-006's request and go to its first G3 approval; P-01 answers from CHG-006's questions logs and
   answers fresh, noted as such, where no logged answer fits. Measure from the clone's root with
   `node <repository>/plugins/architect/scripts/sdd.mjs usage <NNN>`, `<NNN>` being the number that `/architect:new` gave.
   The measured run is the re-run in clone `pair-006-architect-2` (G3 `63182d49`); the record keeps the first run, with its
   different scope, as a finding (Q-pairrerun-01).
4. Plain side: the rule of C004-OA-005 (plugin disabled, same model, auto-memory off, one Markdown file with
   requirements, acceptance criteria and a task plan, ended when P-01 judges it enough to start). Effort differs by design,
   as P-01 accepted (Q-pairrerun-01): the Architect conductor's main thread at medium and its specialists at their own
   levels, the plain side at xhigh; the record states it. Measure from its transcript under the rules of the usage verb
   (Q-plainmeasure-01, D-007): each request counted once by message ID, keeping the record with the most output; total =
   input + cache creation + output, with cache reads and output beside it; working time summed per turn, less every
   silence over 15 minutes. `scripts/measure/session-usage.mjs` is not used: it measures only this repository's baseline
   windows.
5. Check the token totals at each step end; at 8.9 M (Architect) or 3 M (plain) stop and set the task `blocked` for P-01.
6. Compare both results with the archived CHG-006 spec and plan and with D-001; list the differences.
7. Write the record; commit it. The clones stay outside the repository.

## Verification

- `git diff --stat <final implementation commit> -- plugins/architect scripts/measure` in `<repository>` prints nothing before
  the first prompt and after the last one
- `node <repository>/plugins/architect/scripts/sdd.mjs usage <NNN>`, run from the root of the Architect clone
- the plain side's transcript counted under the usage-verb rules of step 4, with the transcript path, the method and the
  figures in the record
- `docs/chg004-pair.md` holds the plugin path and commit, both totals, both working times and the list of differences

## Done when

- [ ] The Architect side loaded only the plugin folder of the final implementation commit, as checked before its first prompt
- [ ] Both sides reached their end point, or P-01's recorded answer at a token stop
- [ ] The record gives the figures of C004-TS-146 and names every answer given fresh
- [ ] No clone or transcript is committed
