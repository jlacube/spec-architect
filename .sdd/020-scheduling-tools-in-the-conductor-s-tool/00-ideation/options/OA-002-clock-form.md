---
id: C020-OA-002
artifact: ideation/option-analysis
change: CHG-020
phase: 00-ideation
status: draft
title: "Clock form"
---

# C020-OA-002 — Clock form

## Problem

P-01 put a clock in the scope of CHG-020 (Q-scope-01, answer "1 + 3", `../questions-log.md`). The conductor needs it to
give an ETA in local clock time and to time a resume after a usage pause; today `date` is refused by the bash guard
(gap G-2 of `.sdd/_notes/2026-12-12-conductor-tool-gaps.md`). Decide the form of the clock.

State today:

- The bash guard admits `sdd …`, version probes, two code-search tools, read-only git verbs and pipe-only filters; the
  PowerShell dialect admits only the sdd CLI and the version probes (`src/hooks/guard-bash.ts:38-39`, `:569-571`,
  `:728`).
- Under sdd MCP server enforcement the command tool runs the first word without a shell: `sdd` runs the server's own
  CLI, any other program is looked up on PATH, and a `.cmd` or `.bat` shim is not run (`src/mcp/tools/shell.ts:5-9`).
- CHG-010 already decided a clock verb, `sdd now` (C010-DEC-002, from C010-OA-002, which rejected a guard-only `date`),
  specified it (C010-REQ-405) and planned it (C010-T-003). Its code may enter `main` only after 0.2.0 is published
  (the release fence of CHG-010's plan, `.sdd/010-reliable-records-and-role-tools/20-plan/10-strategy.md` "Start"), so it ships with 0.3.0,
  after C004-T-042.
- Host facts: no host documents a clock tool; a `UserPromptSubmit` or `SessionStart` hook can add the time to the
  context on Claude Code, and that hook also runs when a scheduled prompt fires (R-001 §1 and §4).

Binding: no guard hole (a wrong allow is worse than a refusal); the clock must work on Claude Code, OpenCode and
Copilot; the change lands before C004-T-042; CHG-018 is changing the guard files at the same time.

Open reading: the text of option 3 of Q-scope-01 said "also allows `date` in the bash guard". Whether P-01's answer fixes
that form or only the scope is for P-01 to confirm (question Q-clock-01 of the hand-back); this analysis treats the form
as open, as the brief does.

Out of scope: the rule that every stated time comes from the clock (C010-REQ-602 covers it for CHG-010).

## Criteria

| Criterion | Weight |
|---|---|
| No guard hole | 25% |
| Works on all three hosts | 25% |
| Low effort before C004-T-042, no overlap with CHG-018 | 20% |
| Testable without a live host | 15% |
| Consistent with the guards and earlier decisions | 15% |

## Candidates

- **A — `date` in the bash guard:** an exact-form entry (`date`, `date +<format>`, `date -u`, ISO options); `-s`,
  `--set`, `-f`, `--file`, `-r` and `--reference` refused; a matching OpenCode rule.
- **B — `Get-Date` in the PowerShell dialect:** `Get-Date` with `-Format` or `-UFormat` only.
- **C — `sdd now`, built in CHG-020:** the clock verb of C010-REQ-405 (local time with offset, and UTC, to the second;
  writes nothing), built now so that it ships in 0.2.0; C010-T-003 then finds it in place.
- **D — Time from a hook:** the plugin's `SessionStart` hook (`plugins/architect/hooks/hooks.json:26-29`) and a new
  `UserPromptSubmit` hook add the local time to the context.
- **E — No new clock in CHG-020 (do less):** the conductor reads time from what it has (last commit time from `git log`,
  reset times in the usage tool's reply, `nextFireAt` of `CronList`) until `sdd now` ships with CHG-010.

## Scores

| Candidate | No guard hole | Works on all three hosts | Low effort before C004-T-042, no overlap with CHG-018 | Testable without a live host | Consistent with the guards and earlier decisions | Weighted |
|---|---|---|---|---|---|---|
| A — `date` in the bash guard | 3 | 3 | 2 | 4 | 2 | 2.80 |
| B — `Get-Date` in the PowerShell dialect | 3 | 1 | 2 | 3 | 2 | 2.15 |
| C — `sdd now`, built in CHG-020 | 5 | 5 | 4 | 5 | 5 | 4.80 |
| D — Time from a hook | 4 | 2 | 2 | 3 | 3 | 2.80 |
| E — No new clock in CHG-020 | 5 | 1 | 5 | 1 | 3 | 3.10 |

- **No guard hole.** C and E add no command to any guard: `sdd …` is already admitted and the verb writes nothing. A
  admits a program that can set the clock or read a file with other options; the guard can list exact forms, but the
  OpenCode native rules are globs, and `date +*` also matches `date +%F -s …` (a new glob-gap row, as in
  `scripts/generate/emit/opencode-permissions.ts:101-122`). B adds a first cmdlet entry to a dialect that admits only the
  CLI today. D adds no command, but a hook output that enters the context.
- **Hosts.** C runs wherever the CLI runs, including the MCP command tool, which starts the package's own CLI. A works in
  Bash on Claude Code and OpenCode; under the MCP command tool on Windows `date` is looked up on PATH, where Git's
  `usr/bin` usually is not (score 3; see Sensitivity). B works only where a PowerShell tool exists, and the MCP command
  tool cannot run a cmdlet. D is documented for Claude Code only (R-001 §4); the Copilot and OpenCode hooks are not known
  to add context, and the time goes stale within a long turn. E gives no current time: a commit time is old after a
  pause, the usage tool exists only on the desktop app, and the `nextFireAt` route is an untested inference (R-001 §4).
- **Effort.** C is one read-only verb whose output form is already specified (C010-REQ-405), plus tests and help text;
  it touches no guard file. A touches the guard, its summary, the OpenCode rule generator, the bash corpus and the replay
  reports, the files CHG-018 is changing now. B is similar, plus the PowerShell word checks. D needs a hook per host.
- **Testability.** C is a unit test with a fixed clock and time zone. A is deterministic corpus cases. B and D need the
  host to show what runs. E has nothing to test.
- **Consistency.** C is the form CHG-010 decided and specified (C010-DEC-002, C010-REQ-405) and the one gap G-2
  proposes. A is the form C010-OA-002 rejected (times stay free-form). E leaves the scope answer unmet.

## Sensitivity

- C leads by 1.70 over E and 2.00 over A and D. C scores at least as high as A, B and D on every criterion, so no
  weighting puts them ahead. E beats C only on effort (5 against 4); it overtakes C only when the effort weight exceeds
  four times the host weight plus four times the testability weight plus twice the consistency weight, which no
  plausible weighting does.
- If `date` is on PATH for the MCP command tool on the hosts P-01 uses, A's host score rises to 4 and its total to 3.05;
  the order does not change.
- The real sensitivity is the reading of Q-scope-01: if P-01's "1 + 3" fixed `date` as the form, A becomes a constraint
  and this table no longer decides. Q-clock-01 of the hand-back asks it.
- If C is chosen, two changes specify one verb. The specification of CHG-020 should cite C010-REQ-405 for the output form
  instead of restating it, and CHG-010 notes that C010-T-003 finds the verb built; the conductor decides whether CHG-010
  needs a revision for that.

## Presented

1. C — `sdd now`, built in CHG-020 (Recommended)
2. A — `date` in the bash guard
3. D — Time from a hook

## Recommendation

**C**, because it adds nothing to the guards, runs on every host through the CLI that every host already admits, and
is the form CHG-010 already decided and specified (4.80 against 2.80 for A and D). No near tie with the recommendation;
A and D tie with each other at 2.80.

## Rejected

- B — `Get-Date` in the PowerShell dialect: works only where a PowerShell tool exists, not through the MCP command tool,
  and opens the dialect to its first cmdlet (2.15).
- E — No new clock in CHG-020: leaves out the clock that P-01 put in scope (Q-scope-01), and no source it reads gives the
  current time (3.10).
