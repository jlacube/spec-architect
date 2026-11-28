---
id: "C008-T-031"
title: "OpenCode probes, or the not-reached record"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-09"
status: todo
depends_on: [C008-T-015, C008-T-024]
implements: [C008-REQ-310, C008-REQ-311]
satisfies_ac: [C008-AC-310.1, C008-AC-311.1]
verified_by: [C008-TC-317, C008-TC-318]
components: [C008-COMP-009, C008-COMP-013]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-031 — OpenCode probes, or the not-reached record

## Intent

When the stretch step was reached (`spikes/c008/records/stretch-step.md`), record whether OpenCode on REF-WIN, configured
by hand in a probe repository, starts the Rust sdd-mcp server of commit C, lists its tool and runs a call of it, with the
OpenCode version and the configuration (C008-REQ-310), and what OpenCode does with a write through the server's tool when
the server's executable is missing (C008-REQ-311). When it was not reached, the two scenarios pass with the record of
C008-T-022 (C008-CAP-03 acceptance, Stretch step), and this task only checks that record and fills the evidence row.
When the record states "reached, not completed" (Q-stretch-01), no OpenCode probe runs: for these probes the task is
handled as in the not-reached branch, it checks the record and fills the evidence row with it, and the stretch items
(C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417) go to P-01 at the close
(`10-strategy.md` §1 rule 1, Stretch limit; C008-T-036).

**Authoring:** P-01 or an agent session under P-01's review runs the host sessions · **Hours bucket:** `rest_of_spike`
in every branch: probes are `rest_of_spike` (C008-IF-007), and no task logs `mcp_server` after the freeze
(`10-strategy.md` §1 rule 1, Taking a limit)

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/probes/` | completed stretch step only: two OpenCode probe records |
| add | `spikes/c008/records/probes/evidence/` | completed stretch step only: OpenCode's log and messages, the configuration used |
| modify | `spikes/c008/dod-evidence.md` | row of C008-DOD-009: the stretch tests' report and these records, or `stretch-step.md` |

## Preconditions

- C008-T-015 and C008-T-024 done; C008-T-022's record says whether the stretch step was reached.
- Not during the bench session of C008-T-026.

## Step outline (no production code)

1. Not reached: check that `stretch-step.md` names the box count against the 45-hour time box; fill the evidence row;
   log the hours; commit by path; the task is done. Reached, not completed: check that the record gives both hour
   figures, the limit with the last session's overrun or P-01's stop, the build outcome and the stretch tests' outcome;
   fill the evidence row with the record and the note that the stretch items (C008-DOD-009, C008-DOD-011, DOD-G-01)
   await P-01's waiver or a spec revision; log the hours; commit by path; the task is done.
2. Completed: build the server in the worktree at commit C (`-p c008-rust-sdd-mcp`); configure OpenCode by hand with the
   kit's configuration in a probe repository; ask for a `write_file` call by the kit's prompt; record start, tool list and
   call (C008-TS-317).
3. Rename the server's executable away and repeat the write; record whether any tool made the write or OpenCode refused
   it, with its message (C008-TS-318).
4. Write the records with the helper; remove the probe repository; copy records and evidence; log the hours; commit by
   path.

## Verification

- Completed: `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/probes/run.ts --kind opencode --in <answers file> --out spikes/c008/records/probes` ends with exit 0 for each probe
- Not reached, or reached and not completed: `spikes/c008/records/stretch-step.md` states that outcome

## Done when

- [ ] Completed: valid records of C008-TS-317 and C008-TS-318; not reached, or reached and not completed: the evidence row of C008-DOD-009 names `stretch-step.md` and its outcome
- [ ] Progress reported
