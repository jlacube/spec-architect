---
id: "C008-PLAN-OBS"
artifact: plan/observability
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Observability

The spike runs no service, so its signals are records, command outputs and the tools' summary lines, not logs or metrics
of a running system. Each NFR's measured value is written once into a committed file and named in the DoD evidence
index `spikes/c008/dod-evidence.md` (C008-T-001), whose row the review records then check. The output conventions
(one summary line per tool, error readings cut to 2,000 characters) are those of the architecture's cross-cutting
concerns (`../10-spec/60-architecture/architecture.md` §6, Observability).

## NFR signals

| NFR | Signal (log, metric, trace or alert) | Implemented by | Where recorded | How checked |
|---|---|---|---|---|
| C008-NFR-301 | **Metric:** differing decisions, error readings included, over the applicable cases in the parity result of the Node arm without the compile cache (C008-IF-003), and the driver's summary line that prints them. **Leading reading:** the dev parity run of the Node arm over both corpora at the end of C008-T-003. **Alert:** any value above 0 on either of the two measured runs is a driver defect, not a finding: the task stops and the conductor decides on commit C (C008-T-025 step 1) | C008-T-003 (result writer, summary line, first dev reading); C008-T-025 (measured run at commit C, with the in-process corpus tests passing at C); C008-T-034 (review) | `spikes/c008/records/parity/` (the Node arm's REF-WIN result naming commit C); `spikes/c008/records/freeze.txt` (the corpus tests of the gate, C008-T-023); row C008-DOD-013 of `dod-evidence.md` | C008-T-034 reads the result and writes the review record of C008-DOD-013; the report generator refuses records of another commit (C008-ERR-013), so the value read is that of commit C |
| C008-NFR-401 | **Metric:** files under `src/`, `plugins/`, `scripts/` and the file `package.json` changed by commits whose message starts with a C008 task ID, from the command `git log --name-only --format=%s --grep="^C008-T-" <G3 approval commit>..HEAD -- src plugins scripts package.json` (threshold 0, so the expected output is empty). **Leading check:** before each commit, `git diff --cached --name-only` lists only the paths that the commit rule of `10-strategy.md` §1 rule 6 allows for its kind: a task commit only `spikes/c008/` and `.github/workflows/c008-spike.yml` (plus `go-no-go.md` in C008-T-036); a "CHG-008:" CLI state commit only the files under `.sdd/` that `sdd` rewrote for CHG-008 (C008-RISK-023). **Alert:** a non-empty output starts C008-RB-004 | C008-T-001 (the commit rule in the README, the first commit-scoped check, `git show --name-only --format= HEAD`); C008-T-036 (the final command output) | row C008-DOD-014 of `dod-evidence.md`, with the command and its output, taken at the final implementation commit; row C008-DOD-017 for the same command over `tests/guards` and `bench` | C008-T-036 runs both commands in its Verification and writes their outputs into the two rows; P-01 sees them before the archive go-ahead (C008-T-037) |
| C008-NFR-801 | **Metric:** linked crates of each release build whose SPDX expression cannot be satisfied by the allowlist, per platform target, from the licence check over `cargo metadata` normal dependencies (C008-ADR-005). **Alert:** a count above 0 on any target is reported to the conductor at once (C008-T-027 step 5; C008-RISK-020) | C008-T-009 (the check module and its output); C008-T-010 (the runner step per target); C008-T-027 (the measured runner outputs); C008-T-032 (the effort record that gives the output per target); C008-T-034 (review) | `spikes/c008/records/licence/` (one output per platform target of commit C, from the runner artifacts); the effort record in `spikes/c008/records/effort/`; row C008-DOD-015 of `dod-evidence.md` | C008-T-034 compares the six outputs with the effort record and writes the review row of C008-DOD-015; the report generator reads the effort record |

## Run signals of the spike

Not NFRs; listed so that an implementer knows where each run leaves its trace.

| Signal | Where | Read by |
|---|---|---|
| Hours per task, bucket, part and kind, measured by `10-strategy.md` §1 rule 2 (Q-hours-01); the box count against 45 and 90 hours (Q-timebox-01); the `mcp_server` hours against 16 (Q-stretch-01); the planned length of each session of C008-T-016 to C008-T-022 and the last session's overrun (rule 1, Taking a limit) | `spikes/c008/records/hours-log.md` | C008-T-016 to C008-T-022 at every counted session, and the closing sessions of rule 1 (C008-RISK-016); C008-T-032 |
| `NODE_OPTIONS` value of each runner job | the artifact of each job of `c008-spike.yml` | C008-T-027 step 3 (C008-RISK-017) |
| Catalogue error lines `C008-ERR-003` to `C008-ERR-014` on standard error, exit code non-zero, no record | the tool's output; the task's run notes | the task that ran the tool (`10-strategy.md` §1 rule 5) |
| Defender detections of spike executables and of the EICAR file | `Get-MpThreatDetection`; probe evidence under `spikes/c008/records/probes/evidence/` | C008-T-026 step 4 (C008-RISK-002), C008-T-029, C008-T-030 |
| Session state of the bench (C008-ERR-008, C008-ERR-009) | the timing records | C008-T-026 step 2 (C008-RISK-010) |
| Temporary-folder listing after the last parity and cold runs | `spikes/c008/records/temp-listing.txt` | C008-T-026, C008-T-034 (C008-DOD-016; C008-RISK-024) |
| Runner jobs, artifacts and their retention | the run pages of `c008-spike.yml`; the README's dry-run and measured-run sections | C008-T-011, C008-T-027, C008-T-030 (C008-RISK-022) |
