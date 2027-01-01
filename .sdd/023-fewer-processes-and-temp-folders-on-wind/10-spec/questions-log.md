---
id: "C023-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-023"
phase: 10-spec
status: draft
---
# CHG-023 — Questions log (10-spec)

## Facts received before the phase started — 2026-12-31

P-01 passed two questions of the conductor to the agent that had measured on 31 December, and pasted its answers. They are a report, not decisions of
P-01. No answer below was checked by the conductor.

**How the starts were counted**

- With the WMI event `Win32_ProcessStartTrace`, as administrator, for the whole machine. It sees the children of git, `cmd.exe` and bash, and short
  processes. Events can be lost under load. The parent is recorded, the command line is not.
- Two samples of 82 s and 64 s, with different work on the laptop. It is not known which part of `npm run check` was running, if any.
- "About 80 ms per start" is Defender's whole processor time divided by the starts (91 ms and 79 ms). It includes file scans.
- The figure of 180 `node` processes comes from another method and is not comparable. That `npm run check` is the largest source rests on that one
  sample.
- All 67 `cmd.exe` starts had `node.exe` as parent and `conhost.exe` as the only child seen. Their command lines are not known, nor whether they belong
  to `npm run check`.
- The figure of about 3,500 for `sess-a.jsonl` counts scans by Defender, not writes.
- The events were not saved. The old samples are no baseline. For a long run the agent wrote a second script, `Count-ProcessStarts.ps1`, which saves
  every event to a file; it was tried with simulated events only.

**The `claude-eval-*` folders**

- 732 folders at 01:43 on 31 December; the newest is of 21 December. The agent saw the subfolders `config`, `home` and `tmp`, and no files.
- That they may hold a copied login was a guess from the names of the subfolders. Nothing was deleted.

**What this means for the specification**

- The target of 70 % fewer starts stands. How much Defender load that saves is open: the cost per start is an average with other work in it. The
  measurement therefore also records Defender's processor time over the whole check.
- Section 2 of `../00-ideation/ideation.md` calls the check the largest source P-01 found. The measurement confirms or corrects this.

## Baseline A measured — 2027-01-01

These are measured facts, not decisions of P-01. The figures per step stand in `../../022-cheaper-copilot-release-checks-and-stead/10-spec/measurements.md`;
the complete report with its section "Corrections" is `C:\Sandbox\runs\c022-counting\report.md`. When the specification starts, baseline A goes
into `measurements.md` of this folder, as the ideation says, with the count per source.

- **The check is the largest source found.** During the counting run about 79 % of all process starts on the laptop belonged to it (14,983, against
  3,962 outside).
- **The 70 % is at risk.** The ideation needs all other starts to stay below about 570 per suite run. The `tests` step alone has about 2,600 starts
  that are not Node: git 1,431, `conhost.exe` 920, `cmd.exe` 116, esbuild 95 and a few others. So the goal depends on far fewer git starts. The
  specification shows the sum per source to P-01 before it fixes the goal.
- **The nested runner tests** start about 790 test-file copies per suite run (C021-TC-077, C021-TC-078, C007-TC-138). C023-DEC-003 covers them.
- **Largest callers:** `tests/integration/cli/helpers.ts` (2,012 calls in both suite runs), `evals/harness/workspaces.mjs` (926), the tests of the hook
  adapter (880).
- **Duration:** the `tests` step took 946.0 s in one run and 796.5 s in the other. One run before and one after do not prove G-3.
- **Temporary folders:** a complete run left 2 folders behind. The many old folders probably come from runs that were stopped or crashed.
- **Counting:** the counter delivered events up to 154 s late, lost at least 221 starts, and Windows reuses process numbers. Starts are therefore
  attributed by their chain of parents, not by time, and the count ends 154 s after the run.

## From CHG-022 — 2027-01-01

This specification settles what the progress line and the limit for a hanging test file (G-6, G-7 of
`../../022-cheaper-copilot-release-checks-and-stead/00-ideation/ideation.md`, C022-DEC-003) mean for a group of test files in one process
(C023-DEC-001): stopping one file of a group would stop the whole group.
