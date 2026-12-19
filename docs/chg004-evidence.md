# CHG-004 — Implementation evidence

Evidence of the CHG-004 tasks (`.sdd/004-cost-and-token-efficiency/20-plan/handoff.md`): runs, paid sessions and the DoD
items, taken on the commits named in each section. Numbers only; no transcript name, path inside the transcript folder or
content.

## Transcript backup (C004-T-002, C004-ADR-006)

| Date | Archive | Files | Size (bytes) | Folder | Listed count = source count |
|---|---|---|---|---|---|
| 2026-11-27 07:58 | `claude-transcripts-C--Sandbox-ClaudeCode-Architect-20261127-075843.zip` | 2,197 | 310,109,960 | the folder named by P-01, outside the repository | yes |

Command: `node scripts/measure/backup-transcripts.mjs --out <P-01 folder>` (script of commit `9d538c9`), exit 0.
`git status --porcelain` after the run listed no archive. Transcript retention: `cleanupPeriodDays` is 365 in the Claude
Code user settings (C004-AS-05).

## One-time extraction of the baseline entries (C004-T-009)

- **G0:** P-01 approved the v3 amendment of the constitution on 2026-12-19 ("Approve"): section `## Usage`, `Read session usage`
  `yes` (Q-stats-02). No transcript was read before it. C004-T-053 was done before (preconditions of the task)
- **CLI:** `node plugins/architect/scripts/sdd.mjs`, the bundle committed at `213e09e1` (unchanged since), run from the repository root
  at HEAD `e66d894a`; **date:** 2026-12-19
- **Transcript source: the live folder** of C004-IF-003 §2. The backup archive of C004-T-002 lists 2,197 files (`tar -tf`); each of them
  is still in the live folder, so the live folder was read and `CLAUDE_CONFIG_DIR` was not set. No file extracted
- **Runs:** `usage 007`, then `usage 005`, then `usage 006`, once each, exit 0, "unreadable: 0 files · 0 lines" in each

| Change | Result of the first run | Entries appended |
|---|---|---|
| CHG-007 | baseline entries of 00-ideation, 10-spec and 20-plan (first pass) and 10-spec (revision), and the event rows of the revision | 6 |
| CHG-005 | **warning, no entries:** `WARN-CLI-004: no baseline entries for CHG-005: no time found for the Gate log row 2026-11-17 G3 (plan) Revise` | 0 |
| CHG-006 | baseline entries of the three phases (first pass) and of the three revisions, and the event rows of the revisions | 9 |

- **CHG-005:** the warning is recorded and the command was not retried with another rule or source (step 4). CHG-005 stays out of
  every range and profile baseline: the lite profile has one baseline change (CHG-006) instead of two (C004-AS-05). Reported to the
  conductor
- **Second runs** (C004-TS-151): each command run again; nothing appended (no "appended" line; CHG-005 the same warning).
  `.sdd/usage.jsonl` 15 lines, SHA-256 `0ebc7ad9…6dc2` before and after
- **Figures per window** (total tokens) beside `docs/chg004-usage/baseline.md`, Table 1 ("both"). Differences are expected: the
  baseline file used its own window bounds; the recomputed figures are the ones the targets use (C004-REQ-111 rationale)

| Window | `sdd usage` (baseline entry) | `baseline.md` | Difference |
|---|---:|---:|---:|
| CHG-006 00-ideation | 791,049 | 861,306 | −70,257 |
| CHG-006 10-spec | 2,767,681 | 2,762,084 | +5,597 |
| CHG-006 20-plan | 2,029,311 | 2,027,840 | +1,471 |
| CHG-006 revisions (00-ideation 974,170 + 10-spec 3,042,545 + 20-plan 1,938,894) | 5,955,609 | 6,245,292 | −289,683 |
| CHG-007 00-ideation | 1,148,099 | 1,152,040 | −3,941 |
| CHG-007 10-spec | 11,760,234 | 11,757,372 | +2,862 |
| CHG-007 20-plan | 7,083,383 | 7,080,498 | +2,885 |
| CHG-007 10-spec revision | 928,701 | 941,174 | −12,473 |
| CHG-005 G1, G2, G3, later gates | none (warning) | 794,644; 3,851,892; 3,248,537; 2,487,605 | — |

- `git status --porcelain` after the runs lists no transcript and no extracted folder under the repository
