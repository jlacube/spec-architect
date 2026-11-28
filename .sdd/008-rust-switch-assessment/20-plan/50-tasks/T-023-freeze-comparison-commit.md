---
id: "C008-T-023"
title: "Freeze the comparison commit and create the measurement worktree"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-08"
status: todo
depends_on: [C008-T-007, C008-T-011, C008-T-013, C008-T-014, C008-T-015, C008-T-022]
implements: [C008-REQ-113, C008-REQ-121, C008-REQ-201]
satisfies_ac: [C008-AC-113.1, C008-AC-121.1, C008-AC-201.1]
verified_by: [C008-TC-141, C008-TC-201, C008-TC-901, C008-TC-903, C008-TC-904, C008-TC-905]
components: [C008-COMP-006, C008-COMP-008]
risk_refs: [C008-RISK-007, C008-RISK-008, C008-RISK-009, C008-RISK-021]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-023 — Freeze the comparison commit and create the measurement worktree

## Intent

Name commit C: the C008 commit that holds the Rust guard as the port ended, every tool, the stretch server when built,
CHG-004's corpus tasks up to C004-T-013, the corpora and the `sdd.mjs` built from the same `src/` (glossary delta,
Comparison commit; Q-sequence-01). Pass the gate of `30-impact/regression-set.md` §5 at that commit and create the clean
measurement worktree of C008-ADR-001 in which every measured REF-WIN run of C008-T-024 to C008-T-030 happens.

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `spikes/c008/README.md` | the comparison commit (40 hex), its date, the worktree path relative to `<home>` or `<repo>`, and the gate's outputs |
| add | `spikes/c008/records/freeze.txt` | the outputs of the gate commands of `30-impact/regression-set.md` §5 at commit C, LF only |

## Preconditions

- C008-T-007, C008-T-011, C008-T-013, C008-T-014, C008-T-015 and C008-T-022 done (and through them every tool task, the
  probe kit with `tools/probes/` and its tests, the end of the port and the stretch step completed, stopped at its limit
  or not reached); C004-T-013 committed.
- At least 3 GB free on the drive of the worktree (`10-strategy.md` §1 rule 10).

## Step outline (no production code)

1. Take the latest C008 commit on `main` after C008-T-022 as commit C. Check that it holds C004-T-013's corpus cases and
   writing rows: `git show <C>:tests/guards/bash-corpus.json` holds the final case count and
   `git show <C>:src/cli/writing-commands.ts` the final rows.
2. Create the worktree `<repository folder>-c008-<first 8 hex of C>` with `git worktree add`, run
   `npm ci --ignore-scripts` in it.
3. Gate in the worktree: `git status --porcelain -- src tests/guards plugins/architect/scripts/sdd.mjs` is empty;
   `npm test -- guards` and `npm test -- cap11` pass; `npm run check` ends with exit 0 and `git status --porcelain` is
   empty afterwards, so `sdd.mjs` is the committed bundle (`30-impact/regression-set.md` §5).
4. A gate that fails is not a finding: find the cause (a CHG-004 commit with a stale bundle, a failing test) and report it
   to the conductor; do not cut a new commit C without the conductor.
5. Write `freeze.txt` and the README entry in the main working tree; log the hours; commit by path. This commit comes
   after C, so it is not part of what the records name.

## Verification

- `git -C <worktree> rev-parse HEAD` prints commit C
- `git -C <worktree> status --porcelain` prints nothing after `npm run check`

## Done when

- [ ] Commit C is named in the README and `freeze.txt` holds the gate's outputs, all passing
- [ ] The measurement worktree exists at commit C with `node_modules` installed
- [ ] Progress reported
