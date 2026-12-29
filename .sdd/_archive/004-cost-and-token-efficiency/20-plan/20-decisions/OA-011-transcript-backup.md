---
id: C004-OA-011
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "Archive format and tool of the developer transcript backup"
---

# C004-OA-011 — Archive format and tool of the developer transcript backup

## Problem

`10-spec/10-context/scope.md` §1 (row "Backup of this repository's own development transcripts") asks for a script under
`scripts/`, not shipped in the plugin, that packs this repository's development transcripts into a dated, compressed
archive in a folder P-01 names outside the repository, run once early (Q-retention-01 as P-01 corrected it, Q-backup-01
"Script makes a dated archive", Q-devbackup-01 "A dev task in CHG-004"). It is a plan item with no requirement. Open: the
archive format and the tool that writes it on Windows without a new dependency.

What binds the choice:

- No new dependency: `package.json` lists development dependencies only, none for archives.
- The sdd CLI never copies transcripts (C004-CON-08), so the backup is a separate developer script; transcripts hold whole
  conversations and may hold secrets (Q-backup-01).
- The script runs on REF-WIN (Windows 11). Precedent: `scripts/package.mjs:180` › `zipDir()` zips with Windows' own bsdtar
  (`%SystemRoot%\System32\tar.exe -a -c -f`) and with `zip -qr` elsewhere, and notes that `Compress-Archive` writes `\`
  separators that other tools misread (`:183-184`).
- The transcript folder is `<config>/projects/<slug>/` (C004-IF-003 §2). An archive that keeps `projects/<slug>/` lets a
  copy be read again by the CLI through `CLAUDE_CONFIG_DIR`.
- The folder grows with every session; its size is not known in advance.

## Criteria

| Criterion | Weight |
|---|---|
| Restorable for a re-read | 20% |
| Opens without extra tools | 20% |
| Robust on a large folder | 25% |
| Low effort | 20% |
| Portable | 15% |

- **Restorable for a re-read:** extracted into a folder X, the copy serves `CLAUDE_CONFIG_DIR=X` unchanged.
- **Opens without extra tools:** P-01 opens or extracts the archive on REF-WIN with what Windows provides.
- **Robust on a large folder:** streams without holding files in memory, no size limit in reach, can be checked after
  writing, and a damaged part does not take the rest with it.
- **Low effort:** little code, a known tool, a precedent in the repository.
- **Portable:** the same script works on macOS and Linux.

## Candidates

- **A — Zip by the system tar:** `%SystemRoot%\System32\tar.exe -a -c -f <name>.zip` on Windows (bsdtar), `zip -qr`
  elsewhere, as `zipDir()` does.
- **B — Gzipped tar by the system tar:** `tar -czf <name>.tar.gz` on every platform (bsdtar on Windows and macOS, GNU tar
  on Linux).
- **C — Node-only tar writer:** a tar writer of our own over `zlib.createGzip()`, with no external process.
- **D — PowerShell `Compress-Archive`:** a zip written by Windows PowerShell.
- **E — Per-file gzip:** each transcript gzipped with `zlib` into a dated folder, no single archive.

## Scores

| Candidate | Restorable for a re-read | Opens without extra tools | Robust on a large folder | Low effort | Portable | Weighted |
|---|---|---|---|---|---|---|
| A — Zip by the system tar | 5 | 5 | 4 | 5 | 3 | 4.45 |
| B — Gzipped tar by the system tar | 5 | 4 | 3 | 5 | 5 | 4.30 |
| C — Node-only tar writer | 5 | 4 | 3 | 2 | 5 | 3.70 |
| D — PowerShell `Compress-Archive` | 3 | 5 | 2 | 4 | 1 | 3.05 |
| E — Per-file gzip | 3 | 2 | 4 | 4 | 5 | 3.55 |

- **A:** *Opens 5* — File Explorer opens a zip on every Windows. *Robust 4* — bsdtar streams and writes Zip64 when needed;
  each entry is compressed and checked (CRC) on its own; `tar -tf` lists the result. *Effort 5* — one process, the
  `zipDir()` precedent. *Portable 3* — GNU tar writes no zip, so Linux needs `zip`, as `zipDir()` already assumes.
- **B:** *Opens 4* — File Explorer reads `.tar.gz` only on recent Windows 11 builds. *Robust 3* — one compressed stream: a
  damaged byte loses what follows. *Portable 5* — the same command everywhere.
- **C:** *Effort 2* — header layout, names over 100 bytes (ustar prefix or pax) and tests of our own. *Robust 3* — the
  same single stream as B, plus format risk.
- **D:** *Restorable 3* — `\` separators that other tools misread (`scripts/package.mjs:183-184`). *Robust 2* — Windows
  PowerShell 5.1 refuses files over 2 GB and is slow on many files. *Portable 1* — Windows only.
- **E:** *Restorable 3* — must be decompressed before the CLI can read it. *Opens 2* — no single file to keep or upload,
  and `.gz` files are not opened one by one by File Explorer.

## Sensitivity

B overtakes A when portability weighs about 25 % at the cost of "Opens without extra tools" (A 4.25, B 4.40). That would
matter only if the backup had to run on Linux; it backs up this repository's transcripts on REF-WIN, where P-01 works.

## Presented

1. A — Zip by the system tar (Recommended)
2. B — Gzipped tar by the system tar

## Recommendation

**A.** A zip opens on any Windows, isolates damage per entry and follows the repository's `zipDir()` precedent. A leads B by
0.15, outside the 0.10 near-tie band; the tie-breaker would anyway be the precedent and P-01's wish for a package to
download (Q-retention-01).

## Rejected

- C — Node-only tar writer: our own archive format code where a system tool exists.
- D — PowerShell `Compress-Archive`: separators other tools misread, a 2 GB file limit, Windows only.
- E — Per-file gzip: no single dated archive, as Q-backup-01 asks.
- 7-Zip or any other archiver not shipped with the operating system: a new dependency.
