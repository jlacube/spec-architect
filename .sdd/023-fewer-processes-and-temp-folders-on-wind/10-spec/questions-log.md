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
