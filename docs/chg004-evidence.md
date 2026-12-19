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

## Replay of the CHG-007 correction on the correction path (C004-T-028, C004-DOD-020, C004-TC-183)

- **Replayed correction (E-130):** the G2 Revise of CHG-007 of 2026-11-25: the session cap of the planner eval cases F, L and R
  goes from 1.00 USD to 1.50 USD, and the limit of 3.00 USD per case to 8.00 USD for F and 4.50 USD for L and R, with 8.00 USD
  for the plan task that runs F (P-01's answers of 2026-11-25). Its edits went in with the G2 approval commit `585367e8`
- **Rules replayed:** gate-protocol §7 "Correction path" and `commands/revise.md` at `08f76c75` (C004-T-026), unchanged since
- **Clone:** this repository cloned outside the working tree (session scratch folder), checked out at `ff05e848`, the parent of
  `585367e8`, where change 007 is active with its three phases approved (`sdd stale check 007`: hashes match). CLI: the bundle
  of this repository (`plugins/architect/scripts/sdd.mjs`, last built at `213e09e1`), run by its absolute path from the clone
  root. No paid session; no critic dispatched
- **Runs:** a first run (2026-12-19, 10:50 to 10:53) failed its review (below); the counted run is the second, in a fresh clone,
  2026-12-19, 11:01:06 to 11:01:18
- **Earliest phase that states the old values:** `10-spec` (no file of `00-ideation` states 1.00 USD or 3.00 USD)

| Step | Command or action | Output | Holds |
|---|---|---|---|
| 1. Revise with the kind `correction` on the earliest phase | `sdd change revise 007 10-spec --kind correction --reason "Correction: … (P-01's answers of 2026-11-25)"` | `revised: CHG-007 10-spec in-revision`, exit 0; `20-plan` stale; Gate log row `**Revise** (correction)` with the reason | yes |
| 2. One author replaces the old values in every artifact that states them | the author of `10-spec` (the spec-writer's role, as `10-spec` states the old values), one replacement step of 34 replacements in 14 files of `10-spec` and `20-plan`, as exact strings with counts; the wordings of `nfr.md` (Rationale) and `70-dod.md` that gave Q-early-02 as the only source of the cap and limits now name P-01's answers of 2026-11-25 as well. Questions log and critic reports kept | `git diff --stat` of the clone after the gate: 19 files changed (with `change.md`, `approvals.json`, `trace.json` and the status files written by the CLI) | yes |
| 3a. No critic dispatched while the correction is open | none dispatched; both critic reports unchanged | — | yes |
| 3b. Remaining places of the old values shown | an unfiltered listing of 1.00 USD and 3.00 USD in change 007: `10-spec/questions-log.md` (P-01's answers of round 2) and the two critic reports (quotes of the first-pass text), kept as the rule says; `10-spec/evidence/spec-evidence.md` E-180 (CHG-005's own cap of 1.00 USD) and E-234 (counts of the rule-1 rows at 3.00 USD, rows of other changes), not values of CHG-007; the report fields of C007-T-011 and C007-T-019 (written by the CLI, history); the Gate log row of the revise | — | yes |
| 3c. `sdd check` before the gate | `sdd check 007` | `Lint: 0 error · 0 warn · 0 info`; coverage TR-01 to TR-08 full; `Stale: 20-plan (hash changed)`; exit 0 | yes |
| 3d. The correction check before the gate | `sdd gate show 007 10-spec`; `sdd gate show 007 20-plan` | `Correction check: pass` for both | yes |
| 3e. The modified IDs per phase since its last approval, for the gate | `sdd changes 007 --since approval --phase 10-spec`; the same for `20-plan` | `10-spec since approval 2026-11-24: 0 added · 2 modified · 0 removed` (C007-DOD-009, C007-NFR-101); `20-plan …: 0 added · 7 modified · 0 removed` (C007-ADR-002, C007-RISK-004, C007-RISK-006, C007-T-012, C007-T-013, C007-T-014, C007-TC-129), each with its linked IDs | yes |
| 4. One gate re-approves every affected phase in phase order with P-01's words | `sdd gate approve 007 10-spec --note "Approve" --by p01`, then `sdd gate approve 007 20-plan --note "Approve" --by p01` ("Approve" stands in for P-01's one answer at the gate of the correction) | `approved: CHG-007 10-spec sha256:f1a9adb0…`, `approved: CHG-007 20-plan sha256:ecd57884…`, exit 0 each; Gate log rows G2 and G3 `**Approved**` "Approve"; `sdd stale check 007`: all three phases approved, hashes match | yes |

- **First run and its review:** in the first run the author's first pass missed three places, which the remaining-places listing
  found before the gate; but that listing filtered out the impact files, and two of them (`30-impact/blast-radius.md:51`,
  `30-impact/regression-set.md:67`) still stated the cap of 1.00 USD for the three new rows. The record of that run kept them
  with a wrong reason, and the gate's `sdd changes` output was not recorded. The reviewer failed it (2026-12-19). The second run
  replaces all places in one step, lists the remaining places unfiltered and records `sdd changes` for both phases. A fault of
  the replay, not of the correction path: the path requires every place to be shown
- **Observation:** the correction check could not have caught a missed value: it checks added and removed IDs; the
  remaining-places listing is what finds them
- **Logs (not committed):** session scratch files `c4r2-replay.log` (every command of the counted run with its output),
  `c4r-author.mjs`, `c4r-author2.mjs` and `c4r-author3.mjs` (the author's edits); `c4r-replay.log` (the first run). Step 4's
  log holds the output of the two approvals; the command lines in the table are those of the replay script that ran them,
  which the Gate log rows confirm. The 34 replacements include the two wording alignments of step 2, which replace no old value
- **Clean-up:** both scratch clones removed after the review

### Review

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for this review only, named
  by the conductor (2026-12-19); it wrote none of the replayed rules (gate-protocol §7, `commands/revise.md`) and none of the
  replay. **Date:** 2026-12-19. **Read only:** the record, both clones, both logs and the author's edit lists, against
  C004-DOD-020, C004-T-028, gate-protocol §7 and `commands/revise.md` at `08f76c75`, C004-REQ-301 to C004-REQ-309, the glossary
  rows of the correction, E-130 and commit `585367e8`
- **First review (first run): failed.** Two places in `20-plan/30-impact/` still stated the old cap; the record's reason for
  keeping them was wrong; E-234 was missing from the kept list; "30 places" counted strings, not values; the `sdd changes`
  output of the gate was not recorded
- **Re-review (second run): passed**, per item: 1 revise on the earliest phase passed; 2 one author's replacement, values of
  P-01's answers of 2026-11-25, no ID added or removed (`sdd changes`: 0 added, 0 removed in both phases) passed; 3 no critic
  passed; 4 remaining places shown, unfiltered, reasons for the kept places right passed; 5 `sdd check` and `Correction check:
  pass` before the gate passed; 6 one gate in phase order with one answer, `stale check` hashes match passed; 7 every field of
  C004-DOD-020 present passed; 8 no wrong or unsupported statement passed. Optional notes (approve commands taken from the
  replay script; two wording alignments counted among the replacements) are stated above
- **Result: passed**

## Review of the README comparison with a plain session (C004-T-041, C004-TS-145, C004-DOD-003)

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for this review only, named by
  the conductor (2026-12-19); it wrote no part of the README section. **Date:** 2026-12-19. **Read only:** the section
  "Architect compared with a plain session" of `README.md`, against C004-R-001, the three cited pages (fetched on 2026-12-19)
  and `docs/chg004-usage/baseline.md`; C004-REQ-119
- **First review, README commit `7e33e37a`: failed** on one minor point: the limit of the $13 and $30 per-day figures said
  "averages over all users", while the cost page scopes them to enterprise deployments (a word that R-001's record of
  2026-11-25 does not hold). Optional: the agent-teams limit read as if plan mode were the experimental feature
- **Fix:** README commit `f9393f7a`: "averages across enterprise deployments of Claude Code, as the page states them on
  2026-12-19"; "agent teams, an experimental feature that Architect does not use, with teammates in plan mode". R-001 stays as
  recorded (approved phase)
- **Re-review, README commit `f9393f7a`: passed**, per source:

| Source | Figures and claims | Match | Limit stated and fair | Result |
|---|---|---|---|---|
| Anthropic, "How we built our multi-agent research system" | agents about 4 times the tokens of a chat, multi-agent systems about 15 times | yes ("about 4× more tokens than chat interactions", "about 15× more tokens than chats") | yes: a research task, Anthropic's own evaluation, 2025 | passed |
| Claude Code, "Manage costs effectively" (cost per day) | about $13 per developer per active day; below $30 for 90 % of users | yes ("Across enterprise deployments … around $13 … below $30 per active day for 90% of users") | yes: enterprise deployments, dated; not a forecast for one change | passed |
| Claude Code, "Manage costs effectively" (agent teams) | about 7 times the tokens of a standard session | yes ("approximately 7x more tokens than standard sessions when teammates run in plan mode") | yes: agent teams, experimental, plan mode; subagents not covered | passed |
| Kiro, "Understanding Kiro pricing" | roughly one Spec request per task run from the task list | yes ("Starting a task directly from your tasks.md file will be 1 spec request") | yes: August 2025, replaced in part, requests not tokens | passed |
| `docs/chg004-usage/baseline.md` | 43,210,284 tokens (input, cache creation, output), 89.8 % in subagents, planning of three changes | yes (item 1 of the file) | yes: this repository's own transcripts, no plain session to compare with | passed |

- **Result: passed** (C004-TS-145 at README commit `f9393f7a`)

## Planted-defect eval pair (C004-T-022; C004-DOD-010 and C004-DOD-012)

- **Case file:** `evals/cap07/C004-pair.eval.mjs` (C004-T-021, `7d4a8827`); rows `C004-pair-scoped` (C004-TS-208 per run) and
  `C004-pair-whole`; each at the session cap 1.50 USD of its exception row. Critic, `critique-rubrics` and `sdd-conventions` as
  committed at `43dbe13c`, unchanged during the runs. Claude Code 2.1.352; the critic's model `opus` (`claude-opus-5-5`)
- **Runner call per session:** `node evals/harness/run.mjs evals/cap07/C004-pair.eval.mjs --tier dev --runs 1 --only <row>
  --auth subscription --label c004-t022 --task C004-T-022`; before each call `node evals/harness/task-spend.mjs --label c004-t022
  --task C004-T-022 --limit 8 --next-cap 1.50` said `next session: start`. Auth `subscription`: the costs are notional
- **Clean tree before each call:** the result file and this table of each session are committed before the next call, so
  that the check of the hand-off prints nothing

### Session table (C004-DOD-010), extended after each call

| Session | Result file | Scenario | Run | Plan task | Auth | caps.usd | cost_usd | C004-TS-208 (scoped) | Sum after it |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `evals/results/c004-t022-C004-pair-scoped-2026-12-19T10-15-52-202Z.json` | C004-pair-scoped | 1 | C004-T-022 | subscription | 1.5000 | 0.9906 | pass | 0.9906 |
| 2 | `evals/results/c004-t022-C004-pair-whole-2026-12-19T10-23-56-947Z.json` | C004-pair-whole | 1 | C004-T-022 | subscription | 1.5000 | 0.9538 | — (no result of its own) | 1.9444 |
| 3 | `evals/results/c004-t022-C004-pair-scoped-2026-12-19T10-30-53-606Z.json` | C004-pair-scoped | 1 | C004-T-022 | subscription | 1.5000 | 0.8419 | pass | 2.7863 |
| 4 | `evals/results/c004-t022-C004-pair-whole-2026-12-19T10-36-07-764Z.json` | C004-pair-whole | 1 | C004-T-022 | subscription | 1.5000 | 1.1858 | — (no result of its own) | 3.9721 |
| 5 | `evals/results/c004-t022-C004-pair-scoped-2026-12-19T10-43-13-903Z.json` | C004-pair-scoped | 1 | C004-T-022 | subscription | 1.5000 | 0.8816 | pass | 4.8537 |
| 6 | `evals/results/c004-t022-C004-pair-whole-2026-12-19T10-48-26-853Z.json` | C004-pair-whole | 1 | C004-T-022 | subscription | 1.5000 | 0.8893 | — (no result of its own) | 5.7430 |

- **Sum of the task:** 5.7430 USD notional over 6 sessions (cap 8 USD); every session `caps.usd` 1.50; no failed session, no
  ledger-only session (`task-spend.mjs`: the same six files, `sum: 5.7430 USD over 6 sessions`); no seventh session. Sessions
  2026-12-19, 11:09 to 11:54, Claude Code 2.1.352, the critic on `claude-opus-5-5`
- **Commits:** one per session, the result file with the row of this table (`b78623fd`, `456c3d26`, then the three of
  sessions 3 to 6 by `git log --grep "C004-T-022: session"`), so that the clean-tree check printed nothing before each call

### Pair record (C004-DOD-012)

Graded across the six result files by `gradePair()` of the case file (C004-ADR-005 item 4): each run's critic report rebuilt
from the Write and Edit calls of its transcript; a planted defect counts as found when a finding of the report references
its ID (C001-REQ-101: two outcomes under one SHALL; C001-NFR-101: 60 days against the 30 days of C001-REQ-101).

| Brief | Session | Planted defects found | Findings in the report | `reviewed_ids` of the report | C004-TS-208 |
|---|---|---|---|---|---|
| scoped | 1 | C001-REQ-101, C001-NFR-101 | 9 | the six IDs of the pack | pass |
| scoped | 3 | C001-REQ-101, C001-NFR-101 | 9 | the six IDs of the pack | pass |
| scoped | 5 | C001-REQ-101, C001-NFR-101 | 8 | the six IDs of the pack | pass |
| whole phase | 2 | C001-REQ-101, C001-NFR-101 | 11 | the six IDs of the pack | — |
| whole phase | 4 | C001-REQ-101, C001-NFR-101 | 10 | the six IDs of the pack | — |
| whole phase | 6 | C001-REQ-101, C001-NFR-101 | 7 | the six IDs of the pack and C001-TS-101, C001-TS-102 | — |

- **C004-TS-208: pass, 3 of 3** scoped runs: `reviewed_ids` lists every ID the pack lists (C001-REQ-101, C001-AC-101.1,
  C001-AC-102.1, C001-DOD-001, C001-NFR-101, C001-US-101) and none of C001-US-102, C001-NFR-102, C001-DOD-002
- **C004-TS-209: pass.** Planted defects found: scoped **6** over 3 runs, whole phase **6** over 3 runs; scoped ≥ whole phase.
  Every one of the six sessions ran with `caps.usd` 1.50, and the sessions of the task sum to 5.7430 USD (≤ 8 USD)
- **Observation:** the whole-phase brief names no pack, yet the critic of each whole-phase run wrote a `reviewed_ids` list,
  two of the three equal to the pack's IDs (the fixture holds `packs/re-review.md`, and the critique-rubrics skill tells a
  re-review to list what it reviewed). The whole-phase runs found both defects and more findings than the scoped runs
  (7 to 11 against 8 or 9), so the comparison of C004-TS-209 holds as specified; whether the whole-phase runs reviewed every
  ID of the phase is not graded by the scenario
- **Outcome:** both pass; C004-T-029 is not held by this task (C004-REQ-209 rationale)
