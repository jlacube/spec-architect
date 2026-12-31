---
id: C023-DEC-002
artifact: ideation/decision
change: CHG-023
phase: 00-ideation
status: accepted
title: "One temp folder per run, with an owner record"
---
# C023-DEC-002 — One temp folder per run, with an owner record

## Context

Temp folders are made at 240 places and cleaned by each caller; a killed run cleans nothing. The clean-up may touch only what our code made
(Q-agenttemp-01).

## Decision

1. Each run makes one folder below `os.tmpdir()` (C5), and its children create their temp folders inside it. What a run is: `../ideation.md`, section 4.
2. The run folder holds a record of the run that owns it. It is removed when the run ends, with all it contains. The next start removes the folders of
   runs that no longer exist, without waiting 24 hours. The 24-hour rule of R7 stays as a second net for folders that have our name and record, but
   whose process number is in use. It is built only when it is settled how a living run is recognised; a sure sign makes it unnecessary, and P-01 then decides whether to leave it out. A folder that
   is still held open is left for a later start.
3. A folder without a readable record is reported and never deleted by this clean-up.
4. Folders from before this change have no record. They go once, by a list that P-01 confirms; `claude-eval-*` only after the check for logins.
5. Before the clean-up is used, it is tested on a folder of its own, with a link to a directory outside it. That directory stays untouched (C3).

## Options considered

The five candidates of C023-OA-002. Presented: a run folder with owner record (chosen); a run folder with a watcher; a folder per use, with a list.
For the old folders: a one-time list (chosen), or P-01 deletes them.

## Consequences

- R6 changes: our folders keep their `sdd-<purpose>-<random>` names, but lie one level below the run folder.
- After a forced kill the folder stays until the next start. The target "no folder left after an interrupted run" holds in this sense.
- Everything inside the run folder falls under P-01's present Defender exclusion for `%TEMP%\sdd-*`, files of other programs included. No setting
  changes (R9). P-01 was told so with the question.
- Eval code that keeps state in `%TEMP%` under fixed names moves it elsewhere first (C023-OA-002, facts).
- How the record proves that a run still exists is for the specification: a process number can be used again; C023-R-001, Q6, names a pipe as another
  way.

## Decided

2026-12-31, by P-01. Q-tempowner-01: "Run folder, owner record (Recommended)". Q-oldfolders-01: "One-time list you confirm (Recommended)".
Q-agenttemp-01: "Rule for agents (Recommended)".
