# CHG-018 — Evidence

Evidence of the DoD items of CHG-018 (`.sdd/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/dod.md`). C018-T-001 wrote the DOD-G-03
baseline and the entry C018-DOD-003; C018-T-013 completes the file.

## DOD-G-03 — Baseline of the workspace lint before CHG-018

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of C018-T-001
- **Head commit:** `c066ed3271819bc00699adace94e4f7e77a5edb1` (the report commit "C018-T-001 in progress"; the G3 approval commit of CHG-018
  is `52a30ec`)
- **Date:** 2026-12-12
- **Exit code:** 1; 26 error-severity findings (and 2 warn, 2 info), all in the not-started specs of CHG-003 and CHG-014, the same as the
  baseline of CHG-013. The lint reads the working tree

| Code | Path | ID | Findings |
|---|---|---|---|
| LINT-US-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| LINT-US-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-12 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101, C003-US-101 | 1 |
| TR-05 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 6 |
| LINT-US-002 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| TR-01 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| LINT-US-001 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| TR-12 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 1 |
| TR-01 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101, C014-US-101 | 1 |
| TR-05 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 6 |

## C018-DOD-003 — Facts recorded before the rules (C018-NFR-002)

- **Record:** `docs/spikes/S-10-agent-folders.md`, with the scripts and results of `docs/spikes/s10/`
- **Runs:** three, on 2026-12-12, each `node docs/spikes/s10/run-facts.mjs` ending with `0 facts without a result` and the scratch folder removed
- **Letters:** fact 1 A, fact 2 A, fact 3 B, fact 4 A; list C none; list D none; no defect opened
- **Order:** the record is committed in the commit of C018-T-001, before any commit of CHG-018 that changes a file below `src/`

### Review

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for this review only, who wrote no part of the
  record, its scripts or its results. P-01 or the conductor can name another one.
- **Date:** 2026-12-12
- **Held against:** the method of C018-NFR-002 (spec), "Names" and "Words" (spec, Requirements), and "What a result of the record leads to"
  (plan). Read only; the reviewer ran no fact.
- **Result: passed.** 0 facts without a result (59 runs in the results); system, versions, command and result for each fact; every command in
  a scratch folder below the temporary folder, outside the repository, removed at the end; only `write-word.mjs` could start. The reviewer
  worked out the letters again from the raw results, fact 4 with the comparison of "Names" applied by hand to every spelling, and got the
  same: fact 1 A, fact 2 A, fact 3 B, fact 4 A, no spelling that Node opened is missed. Every cell of the record matches the results.
- **Minor findings, and what was done:**
  - The count of facts without a result could not flag fact 4, and the scratch folder was made before the check that it lies outside the
    repository: both fixed in `run-facts.mjs`; the header of `write-word.mjs` now says that it reads its input as a filter. Run 3 used the
    final scripts; its results are those committed.
  - F1-07 of run 1 had no raw output: run 3 started the same hook, and its results file holds it.
  - Over-broad or unsupported sentences (the short name of `HEAD`; the short name of a file under the spec's sentence on folders; the reason
    for the exit 1 of F2-02; the output check of F3-01): reworded in the record.
  - Disclosed, not changed: the 8.3 check of the volume without `fsutil` (no elevated shell), and Serena measured by its indexing rather than
    by a running MCP server.
