# CHG-013 — Evidence

Evidence of the DoD items of CHG-013 (`.sdd/013-git-option-hole-in-the-command-filter/10-spec/dod.md`). C013-T-001 wrote the DOD-G-03
baseline and the entry C013-DOD-003; C013-T-006 completes the file.

## DOD-G-03 — Baseline of the workspace lint before CHG-013

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of C013-T-001
- **Head commit:** `677e5a9b15a983d13f423ca31131eefa3ae2b849`
- **G3 approval commit of CHG-013:** the same commit
- **Date:** 2026-12-10
- **Exit code:** 1; 26 error-severity findings, all in the not-started specs of CHG-003 and CHG-014. The folder of CHG-014 was not committed
  at that time; the lint reads the working tree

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

## C013-DOD-003 — Record of the shell facts

- **Record:** `docs/spikes/S-09-shell-words.md`, with its facts, scripts and results in `docs/spikes/s09/`; committed with C013-T-001, before any commit of CHG-013 that changes
  `src/hooks/guard-bash.ts`.
- **Counts:** 1,141 facts (585 Bash, 466 PowerShell, 81 git, 9 zsh from its documentation), 3,267 results, 0 facts without a result. Letters: A 965, B 41, C 6, D 13, E 19, F 95, and
  2 facts on a start line that no host uses.
- **Added by C013-T-003:** 4 Bash facts on paths from a drive letter on (B-586 to B-589), all letter A; 1,145 facts and 3,271 results in all.
- **Added after the review in C013-T-006:** 8 Bash facts (B-590 to B-597) and 9 PowerShell facts (P-467 to P-475); 1,162 facts and 3,333 results in all, 0 without a result.

### Review

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for this review only, who wrote no part of the record. P-01 or the conductor can name another one.
- **Date:** 2026-12-10, two rounds
- **Method:** every fact of the table of C013-NFR-002 looked up; every result read by script for shell, version, typed command and received words; `read` compared with `tokenise()` for
  all Bash and PowerShell facts; each letter worked out again from the raw results; each statement and each cited fact of the record compared with the results. No fact was run by the reviewer.

| Round | Result | Findings |
|---|---|---|
| 1 | failed: 0 facts without a result, but wrong letters and one check that proved too little | 9, among them: rewritten `/` inside a word given as settled (now D-004); `"~/x"` and `"--%"` not in list C; the empty repository without an untracked file and without an external diff; `"~/it’s"` not tested (now D-003); a run that does not start counted as a result |
| 2, after all facts were run again | **passed after fixes** | the 9 closed; 4 smaller ones: the revision of the spec named in the record, one wrong mark in `facts.json` (P-203), one sentence on the configuration of the user, this entry. All worked in; none changes a result |

Still open here: each form of list C has its refused corpus case (C013-T-004), and D-001 to D-004 are closed. C013-T-006 completes this entry.
