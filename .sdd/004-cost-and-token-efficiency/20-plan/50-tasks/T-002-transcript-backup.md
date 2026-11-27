---
id: C004-T-002
title: "Developer transcript backup script, run once before the extraction"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-01
status: done
depends_on: [C004-T-001]
implements: [C004-REQ-111]
satisfies_ac: [C004-AC-111.1]
verified_by: [C004-TC-163, C004-TC-187]
components: []
risk_refs: []
estimate: S
report: { commit: 03c0954, completed_at: 2026-11-27, notes: "backup script committed (9d538c9); run once: 2,197 files, 310 MB zip in P-01's folder, count matches, none in the repo" }
---

# C004-T-002 — Developer transcript backup script, run once before the extraction

## Intent

Add the backup script of C004-ADR-006 and run it once, so that a dated zip of this repository's development transcripts
lies in a folder P-01 names outside the repository before C004-T-009 fixes the baseline entries. A later re-extraction can
then read the copy through `CLAUDE_CONFIG_DIR` (C004-ADR-006 item 4). A plan item without a requirement (scope §1); it is
linked to C004-REQ-111 because the extraction depends on the transcripts it keeps.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `scripts/measure/backup-transcripts.mjs` | the script of C004-ADR-006 items 1 to 6 |
| add | `tests/unit/scripts/backup-transcripts.test.ts` | destination refusal, free-space check, count check and cleanup on a temporary source |

## Preconditions

- C004-T-001 done.
- P-01 names the destination folder outside the repository and has raised `cleanupPeriodDays` in the Claude Code user
  settings (C004-AS-05; Q-retention-01).
- At least 2 GB free on the destination drive beyond the source size.

## Step outline (no production code)

1. Write the script as C004-ADR-006 decides: source folder by the rule of C004-IF-003 §2 written again in the script,
   `--projects` override, required `--out`, refusal of a destination inside the repository (as written and after link
   resolution), dated file name, system tar on Windows and `zip` elsewhere, free-space check before writing, listing and
   count check after writing, partial archive removed on failure.
2. Test it on a temporary source of a few files and on a destination inside a temporary repository (refused, exit 1).
3. Commit the script and its test.
4. Run it once with P-01's folder. Record in `docs/chg004-evidence.md` the date, the archive name, the file count and the
   size, never a transcript name or path inside the folder.

## Verification

- `npm test -- backup-transcripts`
- `node scripts/measure/backup-transcripts.mjs --out <P-01 folder>` prints the archive path, the file count and the size
- `git status --porcelain` lists no archive

## Done when

- [ ] The archive is in P-01's folder and its listed file count equals the count of source files
- [ ] The script refuses a destination inside the repository and leaves no partial archive on failure
- [ ] No archive or transcript lies under the repository
- [ ] The run is recorded in `docs/chg004-evidence.md` without transcript names
