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
