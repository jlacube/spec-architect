---
id: C004-ADR-006
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-006 — The developer transcript backup writes a dated zip with the system tar, outside the repository

## Context and problem

P-01 asked for a backup of this repository's own development transcripts: a script under `scripts/`, not shipped in the
plugin, that packs them into a dated, compressed archive in a folder P-01 names outside the repository, run once early
(`10-spec/10-context/scope.md` §1; Q-retention-01 as corrected, Q-backup-01, Q-devbackup-01). It is a plan item without a
requirement. The sdd CLI never copies transcripts (C004-CON-08), so the script stands apart from the CLI and the plugin.
Claude Code may delete transcripts after `cleanupPeriodDays` (R-001, C004-AS-05), and the one-time extraction of the
baseline entries of CHG-005 to CHG-007 needs them (C004-ADR-003, Consequences). No archiver may be added as a dependency.

## Considered options

`OA-011-transcript-backup.md` (C004-OA-011) scores five candidates and presents two:

- **A — Zip by the system tar** (recommended, 4.45).
- **B — Gzipped tar by the system tar** (4.30).

## Decision outcome

**A.** A zip opens on any Windows, keeps damage to one entry, and follows `zipDir()` of `scripts/package.mjs:180`.

1. **Script.** `scripts/measure/backup-transcripts.mjs`, beside the measuring script (Q-backup-01), Node built-ins only:
   `node scripts/measure/backup-transcripts.mjs --out <folder> [--projects <folder>]`. It lies outside
   `plugins/architect/`, so the plugin does not ship it.
2. **Source.** The folder of C004-IF-003 §2: `CLAUDE_CONFIG_DIR` when absolute, else `<home>/.claude`, then
   `projects/<slug>` with the slug of the repository root; `--projects` overrides it, as in the measuring script
   (`scripts/measure/session-usage.mjs:15`). The rule is written again in the script, since scripts do not import the
   CLI source; the source is only read.
3. **Destination.** `--out` is required. The script refuses a folder that lies inside the repository, as written or after
   link resolution (Q-backup-01 rejected an archive inside the repository), creates a missing one, and never overwrites a
   file. File name: `claude-transcripts-<slug>-<YYYYMMDD-HHMMSS>.zip`.
4. **Tool.** On Windows `%SystemRoot%\System32\tar.exe -a -c -f <archive> -C <config> projects/<slug>` (bsdtar, started
   by its absolute path as `zipDir()` does); elsewhere `zip -qr <archive> projects/<slug>` run in `<config>`. Entries keep
   the prefix `projects/<slug>/`, so the archive extracted into a folder X serves `CLAUDE_CONFIG_DIR=X` for the CLI, for
   example to compute baseline entries again from the copy.
5. **Checks.** Before writing, the destination's free space (`fs.statfsSync`) must exceed the source size plus a margin;
   after writing, the archive is listed (`tar -tf` on Windows, `unzip -l` elsewhere) and its file count must equal the
   number of files found. On any failure the partial archive is removed and the exit code is 1.
6. **Output.** The archive path, the file count and the size in bytes; no transcript name, path inside the folder or
   content is printed.
7. **When.** Once, early in the implementation and before the one-time extraction task (C004-ADR-003); again whenever
   P-01 wants.

## Consequences

- Good: no new dependency; one process; File Explorer opens the archive; a restored copy is readable by the CLI without
  any change to it (C004-CON-08 untouched: the CLI still copies nothing).
- Bad: the archive holds whole conversations and may hold secrets. It is written only to P-01's folder; the script never
  uploads, and where it goes next is P-01's choice (Q-backup-01).
- Bad: a session that runs while the script runs is archived as far as written, its last line possibly cut; a later read
  counts that line as unreadable (C004-REQ-106).
- Bad: on Linux the script needs `zip`, as `zipDir()` already does; GNU tar writes no zip.
- Note: entries over 4 GB need Zip64, which bsdtar writes; `scripts/release/zip.ts` › `readZip()` reads no Zip64 and is not
  used here.
- Not shipped and not covered by `PLG-PORT-002`, which scans `src/` only (`scripts/check/port.mjs:34`); C004-CON-07 binds the
  CLI, not this script. No scenario or DoD item covers it (scope §1); the plan task's done-check is the archive in the named
  folder, the matching count, and no archive under the repository in `git status`.
- Components: none of the catalogue changes; the script shares the folder rule of C004-COMP-006 and C004-COMP-009 and sits
  outside the boundary of C004-CON-08.
