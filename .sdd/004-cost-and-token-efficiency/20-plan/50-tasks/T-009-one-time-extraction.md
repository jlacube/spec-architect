---
id: C004-T-009
title: "One-time extraction of the baseline entries of CHG-005 to CHG-007"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: todo
depends_on: [C004-T-002, C004-T-008]
implements: [C004-REQ-111, C004-NFR-101, C004-NFR-102, C004-NFR-103]
satisfies_ac: [C004-AC-111.1]
verified_by: [C004-TS-126, C004-TS-151]
components: [C004-COMP-006]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-009 — One-time extraction of the baseline entries of CHG-005 to CHG-007

## Intent

Record, once and early, the baseline entries of CHG-005 (lite), CHG-006 (lite) and CHG-007 (full), whose figures make the
profile baselines of C004-NFR-101 to C004-NFR-103 (Q-stats-01). The task stops for P-01's G0 amendment that sets usage
reading on in this repository's constitution (Q-stats-02); then the CLI built in the implementation runs `sdd usage` for each
change and the record is committed. The entries are kept under the rule in force and never recomputed (Q-baseline-01).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `.sdd/_constitution/constitution.md` | section `## Usage` with `Read session usage` set to `yes`, by the G0 amendment, a gate of its own |
| add | `.sdd/usage.jsonl` | the baseline entries of CHG-005, CHG-006 and CHG-007 |
| modify | `docs/chg004-evidence.md` | the extraction: commit of the CLI, date, entries per change or the warning of each missing one, comparison with `docs/chg004-usage/baseline.md` |

## Preconditions

- C004-T-008 done; its bundle committed.
- C004-T-002 done: the backup archive exists in P-01's folder.
- P-01's G0 approval of the amendment (the task stops here until it is recorded).

## Step outline (no production code)

1. Set this task `in-progress`; the conductor presents the G0 amendment of the `## Usage` row to P-01. Set the task `blocked`
   with the reason "waiting for G0" until P-01 approves; on a refusal, the task stays blocked and the conductor takes it to
   P-01 again, since C004-NFR-101 to C004-NFR-103 then have no baseline.
2. After the approval, run `node plugins/architect/scripts/sdd.mjs usage 007`, then `usage 005` and `usage 006`, each once.
3. For a change that gets no entries, record its warning; do not retry with another rule. Report it to the conductor: its
   profile then has fewer baseline changes (C004-AS-05).
4. Run each command a second time and check that nothing is appended (C004-TS-151).
5. Record the figures per window beside those of `docs/chg004-usage/baseline.md`; differences are expected and the
   recomputed figures are the ones the targets use (C004-REQ-111 rationale).
6. Commit `.sdd/usage.jsonl` and the evidence; run `sdd status --write` and the stale check for CHG-004 afterwards.

## Verification

- `node plugins/architect/scripts/sdd.mjs usage 007` (and 005, 006), twice each
- `git diff --stat` after the second runs lists no change of `.sdd/usage.jsonl`
- `git show --stat HEAD` holds `.sdd/usage.jsonl`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-009/`

## Done when

- [ ] P-01's G0 approval is recorded before any transcript is read
- [ ] `.sdd/usage.jsonl` holds baseline entries of each change that has transcripts, and a recorded warning for each that has none
- [ ] A second run of each command appended nothing
- [ ] The record and the evidence are committed
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-009/`
