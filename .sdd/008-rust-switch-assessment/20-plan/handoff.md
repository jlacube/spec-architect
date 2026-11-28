---
id: "C008-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Hand-off to the implementer

CHG-008 is a spike: it builds a Rust port of the hook guard, measures it against the Node arm and a Bun arm, probes the
hosts, and ends with an assessment report and P-01's go/no-go record. It ships nothing. Start with C008-T-001 once 20-plan
is approved (G3).

## Reading order

1. `.sdd/_constitution/constitution.md` — principles, language and commit conventions, licence allowlist.
2. `.sdd/008-rust-switch-assessment/10-spec/00-index.md` — the spec's map, then `10-context/scope.md`.
3. The capability files, each `stories.md`, `requirements.md`, `acceptance.md`, in
   `.sdd/008-rust-switch-assessment/10-spec/20-capabilities/`: CAP-01 (Rust guard parity), CAP-02 (arm measurement),
   CAP-03 (host launch probes), CAP-04 (assessment report); the head of each `acceptance.md` gives the methods.
4. `.sdd/008-rust-switch-assessment/10-spec/50-interfaces/README.md` and the interface files a task names;
   `errors.md` for the catalogue codes; `30-nfr/nfr.md`; `70-dod.md`; `40-domain/glossary-delta.md` for the terms.
5. `.sdd/008-rust-switch-assessment/20-plan/10-strategy.md` — §1 holds the rules of every task, §5 the P-01 decision
   points. Then the ADRs in `20-plan/20-decisions/` that a task cites, `40-work-breakdown.md`, `60-test-plan.md`,
   `70-risks.md` and `75-rollout.md`.
6. The task file itself, in the order of the list below.

## Rules

- Do not change approved spec or plan artifacts, requirements included. A scenario that cannot pass as stated, or a
  comparing row whose fixed value the Node reference misses, is a spec defect: `sdd defect add --ref <ID>`, set the task
  `blocked`, and do not work around it (`10-strategy.md` §1).
- Write the tests listed in a task's `verified_by` first, then implement; the spike's test command is in
  `10-strategy.md` §1 rule 12.
- **Authoring mode and hours** (Q-authoring-01, Q-hours-01): the spike's code is written by agent sessions and reviewed
  by P-01. Every session and every review appends its line to `spikes/c008/records/hours-log.md`, measured and logged
  by the rule in `10-strategy.md` §1 rule 2 and in the log's header: a session's wall-clock from first prompt to
  hand-back, P-01's review time as its own line, summed even when sessions run in parallel. Each task names its bucket
  under its Intent; `rust_guard` lines also name their part.
- **Time box** (Q-timebox-01, rule 1): the port's time box counts the `rust_guard` hours logged from C008-T-016 on (the
  box count): 45 hours, stop at 90. C008-T-005's `rust_guard` hours are in the bucket but not in the box count. The port
  ends at the first of dev parity, 90 hours, or P-01's stop; C008-T-021 writes the end. The stretch step (C008-T-022)
  runs only when the port ended by dev parity within 45 hours of box count; otherwise C008-T-022 and C008-T-031 write
  the not-reached records. A port stopped by the limit is frozen as it stands; its misses are findings.
- **Taking a limit** (rule 1): before each counted session of C008-T-016 to C008-T-022, P-01's review lines of the
  earlier sessions are logged and the session notes its planned length; it does not start when the logged figure plus
  that length would pass the limit ahead (45, then 90 hours of box count; 16 hours of `mcp_server`). Each check
  compares the figure with the limit plus the last session's overrun, stated in the record. A closing session booked
  `rest_of_spike` writes the end-of-port line or `stretch-step.md`; its figure is final. Sessions that log only
  `rest_of_spike` lines (the closing sessions, C008-T-016's workspace files and stand-in) are outside the start rule.
  Only C008-T-022 logs `mcp_server`.
- **Early end of the port** (rule 1): when the 90-hour stop or P-01's stop comes while a task of C008-T-016 to
  C008-T-020 is open, one closing session logged under C008-T-021 commits the guard as it stands, builds it once,
  lists in each open port task's report the Done-when items that do not hold, sets those tasks `done` with the reason,
  and starts C008-T-021 at its step 5, the end-of-port line. This is the one exception to "take the next task whose
  dependencies are `done`" below.
- **Stretch limit** (Q-stretch-01, rule 1): a reached stretch step stops when no session can start under 16 hours of
  `mcp_server`, or at P-01's earlier stop; `stretch-step.md` then states "reached, not completed", the server's code is
  committed as it stands, and the freeze goes on. C008-T-031 runs no OpenCode probe then, C008-T-035 records the last
  Then step of C008-TS-417 "not passed", and C008-T-036 brings the stretch items of rule 1 (C008-DOD-009,
  C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417) to P-01 together for one decision: a
  waiver of the three or a spec revision.
- **Findings are not failures** (rule 5): a differing decision, an error reading, a failing guard test row, a build not
  built or a refused timing record is recorded and the task goes on. A catalogue run error stops the task.
- **Commits and paths** (rules 6 and 7): follow the one commit rule of `10-strategy.md` §1 rule 6. Task commits start
  with the task ID and touch only `spikes/c008/` and `.github/workflows/c008-spike.yml` (plus `go-no-go.md` in
  C008-T-036); the files that `sdd task set` and `sdd defect add` rewrite are committed in commits of their own that
  start with "CHG-008:"; C008-T-037's archive commits are the named exception. Never touch `src/`, `plugins/`,
  `scripts/`, `package.json`, `tests/guards/`, `bench/` or the root `.gitignore`. Add files by path, never with
  `git add -A`: the working tree holds another change's uncommitted work (C008-RISK-023); for the same reason, check
  what a task changed on its commits, never with `git status` of the main working tree. Records are written once, LF
  only, with paths relative to `<repo>`, `<tmp>` or `<home>`.
- **Runs** (rules 4, 9, 10): measured runs happen in the measurement worktree of commit C, dev runs in a dev worktree,
  never in the main working tree; the shell of a measured run has no `NODE_OPTIONS`, and each runner job prints its
  value into its artifact; the bench session runs alone on REF-WIN.
- **Pushes and P-01** (rule 8): nothing is pushed without P-01's approval, asked through the conductor. Stop and ask at
  each point marked in the last column of the list below (`10-strategy.md` §5 gives what P-01 decides at each).
- **Cross-change wait** (rule 3): the last step of C008-T-021 and the freeze (C008-T-023) wait for C004-T-013 to be
  committed; no other task waits for CHG-004.
- **Probes** (rule 11): only in a probe repository under the temporary folder, never in this repository
  (C008-RISK-015); the EICAR file is created at probe time and never committed, and no committed file holds its test
  string in one piece: `spikes/c008/probes/eicar.mjs check` runs before C008-T-015's commit and before each push
  (Q-probe-01, C008-RISK-014).
- **Workflow fixes** (C008-T-011 step 4): a fix of `c008-spike.yml` after the dry run passes PLG-CI-001 and
  `npm test -- cap11` in a dev worktree of the fix commit before its push is requested.

## Ordered task list

Every task once, in an order that respects `depends_on`. Two lanes run side by side after C008-T-002: the port lane
(C008-T-004, C008-T-005, C008-T-016 to C008-T-021), which is the critical path of `40-work-breakdown.md`, and the tool
lane (C008-T-003, C008-T-006 to C008-T-015), which has slack. An agent session takes the next task whose dependencies
are `done`; the closing session of an early end of the port is the one exception (rule "Early end of the port" above).

| # | Task | Title | File | Stop for P-01 |
|---|---|---|---|---|
| 1 | C008-T-001 | Spike folder, README, ignore rules and hours log | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-001-spike-folder-and-hours-log.md` | — |
| 2 | C008-T-002 | Shared tool library and parity driver run path | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-002-tool-library-and-driver-run-path.md` | — |
| 3 | C008-T-004 | Rust guard test suite engine and guard test record | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-004-guard-test-suite-engine.md` | — |
| 4 | C008-T-005 | Row table of the Rust guard tests, checked on the Node reference | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-005-guard-test-rows.md` | — |
| 5 | C008-T-016 | Cargo workspace, guard binary shell and stand-in | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-016-workspace-and-binary-shell.md` | — (the 45-hour time box starts; from here to C008-T-021, P-01 may stop the port) |
| 6 | C008-T-017 | JSON reader, ECMAScript strings and hook input | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-017-json-reader-strings-input.md` | — |
| 7 | C008-T-018 | Node path and file-system rules in Rust | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-018-node-path-and-fs-rules.md` | — |
| 8 | C008-T-019 | Path guard decision | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-019-path-guard-decision.md` | — |
| 9 | C008-T-020 | Bash guard decision | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-020-bash-guard-decision.md` | — |
| 10 | C008-T-003 | Commit check, fixture cleanup and whole-corpus runs of the parity driver | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-003-commit-check-cleanup-whole-corpus.md` | — |
| 11 | C008-T-006 | Spike bench: warm runs, session state and timing records | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-006-bench-warm-runs.md` | — |
| 12 | C008-T-007 | Spike bench: cold runs on fresh copies | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-007-bench-cold-runs.md` | — |
| 13 | C008-T-008 | REF-WIN build step, Bun pin and build records | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-008-refwin-build-step.md` | — |
| 14 | C008-T-009 | Licence check from `cargo metadata` | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-009-licence-check.md` | — |
| 15 | C008-T-010 | Runner workflow `c008-spike.yml` | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-010-runner-workflow.md` | — |
| 16 | C008-T-011 | Runner dry run (push approval 1) | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-011-runner-dry-run.md` | approve the push of `main` |
| 17 | C008-T-012 | Report generator: record checks, conditions and conclusion | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-012-report-decision-step.md` | — |
| 18 | C008-T-013 | Report generator: summary and generated report parts | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-013-report-rendering.md` | — |
| 19 | C008-T-014 | Effort recorder | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-014-effort-recorder.md` | — |
| 20 | C008-T-015 | Probe kit and probe-record helper | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-015-probe-kit.md` | — |
| 21 | C008-T-021 | Parity loop, CHG-004 writing rows and end of the port | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-021-parity-loop-and-end-of-port.md` | may stop the port early; waits for C004-T-013 |
| 22 | C008-T-022 | Stretch step: Rust sdd-mcp server, or the not-reached record | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-022-stretch-step.md` | — |
| 23 | C008-T-023 | Freeze the comparison commit and create the measurement worktree | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-023-freeze-comparison-commit.md` | — (a failed gate goes to the conductor) |
| 24 | C008-T-027 | Measured runner run and runner records (push approval 2) | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-027-measured-runner-run.md` | approve the push of `main` with commit C |
| 25 | C008-T-024 | REF-WIN builds and spike test report at commit C | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-024-refwin-builds-and-test-report.md` | — |
| 26 | C008-T-025 | REF-WIN parity runs and guard test record | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-025-refwin-parity-and-guard-tests.md` | — |
| 27 | C008-T-026 | REF-WIN bench session: warm and cold runs | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-026-refwin-bench-session.md` | confirm the bench window |
| 28 | C008-T-030 | Security probes | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-030-security-probes.md` | browser download, if the implementer has no signed-in session |
| 29 | C008-T-028 | Launch probes | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-028-launch-probes.md` | — |
| 30 | C008-T-029 | Fail-safe probes | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-029-fail-safe-probes.md` | told before the EICAR probe |
| 31 | C008-T-031 | OpenCode probes, or the not-reached record | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-031-opencode-probes.md` | — |
| 32 | C008-T-032 | Effort record at the comparison commit | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-032-effort-record.md` | — |
| 33 | C008-T-033 | Assessment summary and report | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-033-assessment-report.md` | — |
| 34 | C008-T-034 | Review records of the measures | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-034-review-records-of-measures.md` | — |
| 35 | C008-T-035 | Review records of the report | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-035-review-records-of-report.md` | — |
| 36 | C008-T-036 | Go/no-go record and final DoD evidence | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-036-go-no-go-and-final-evidence.md` | the go/no-go decision |
| 37 | C008-T-037 | Archive CHG-008 into the living specs | `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-037-archive-chg008.md` | the archive go-ahead |

C008-T-030 comes first among the probes because the runner artifact it downloads expires 90 days after the measured run
(C008-RISK-022). The probes and the bench session never overlap on REF-WIN.

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.1.1
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

Set a task `in-progress` when its first session starts and `done` with the last commit of the task; the note names the
records the task committed. After each `task set` and each `defect add`, commit the files under `.sdd/` that the CLI
rewrote for it in a commit of their own whose message starts with "CHG-008:" (`10-strategy.md` §1 rule 6). A task
waiting for P-01 or for C004-T-013 is `blocked` with that reason. C008-T-037 stays `in-progress` through the archive
(its step 1).

**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status` and fill
`report.commit`, `report.completed_at` and `report.notes`.

## Definition of change done

- Every task is `done`, except C008-T-037, the archive task, which runs the archive while `in-progress`.
- Every row of `spikes/c008/dod-evidence.md` names its evidence for the items of
  `.sdd/008-rust-switch-assessment/10-spec/70-dod.md` (C008-DOD-001 to C008-DOD-019, DOD-G-01 to DOD-G-07), and every
  review record is `passed`. When `stretch-step.md` states "reached, not completed", the last Then step of C008-TS-417
  is the one exception, and the stretch items (C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to
  C008-TS-318 and C008-TS-417) have P-01's waiver or a spec revision (Q-stretch-01).
- After an early end of the port, the tasks of C008-T-016 to C008-T-020 that were open are `done` with their open items
  in their task reports (rule 1, Early end of the port).
- The evidence of C008-DOD-014 and C008-DOD-017 shows 0 files over the C008 commits.
- `.sdd/008-rust-switch-assessment/go-no-go.md` holds P-01's decision, and `sdd lint 008` reports no error in it.
- No defect of CHG-008 is open.
- `sdd archive 008` has run and CHG-008 is listed as archived.
