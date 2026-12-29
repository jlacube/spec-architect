---
id: C004-OA-002
artifact: ideation/option-analysis
change: CHG-004
phase: 00-ideation
status: draft
title: "Context reuse and mechanics"
---

# C004-OA-002 — Context reuse and mechanics

## Problem

Decide how specialists get their inputs and how they use the CLI. A brief holds paths and IDs, so each fresh
specialist reads its inputs itself (E-04); IDs are allocated one per call (survey §5); model and effort
are fixed per agent (E-01, E-05 to E-08). Cache creation is 81.7 % of the total of 43,210,284 tokens, and
Read results are 81.7 % of the characters in subagent contexts. Constraints: quality must not fall; the CLI
does what can be deterministic; a subagent never reads its parent's cache, and the subagent cache lasts
5 minutes by default (R-001 A). Scope: Q-scope-01 a, b. Out of scope: number of rounds (OA-001).

Observations tested (`docs/chg004-usage/baseline.md`):

- (2) Holds (345 files read 2,836 times, 8.2 each), but it is an upper bound: a fresh agent needs part of
  each file, and reads of ranges count as reads. The avoidable part is not measured.
- (3) Holds: 1,258 calls that name `sdd`, 4.59 h, 13.1 s each, 19.6 % of 23.44 h agent time (the times may
  overlap in parallel calls). A full lint takes 971 ms (E-35), so most of a call is outside the CLI (shell
  start, hook, permission check; cause not measured). D144: 139 Bash calls in 39.1 min, about 17 s each.
- (4) Supported, not proven: creation minus largest context is 275,882 (D110), 309,758 (D143), 458,857
  (D144), 301,979 (D145) and 235,639 (D164): 1,582,115 tokens, 8.5 % of CHG-007's 18,571,089 subagent tokens.
  Long runs of shell calls or long generations between two requests would explain it; other causes were not
  excluded and other windows were not checked, so it is a lower bound of rebuilds and a hypothesis of cause.
- (7) Holds: in CHG-007 eight auditor dispatches took 142,874 tokens (0.8 %), about 17,700 each.

## Criteria

| Criterion | Weight |
|---|---|
| Token saving | 25% |
| Agent-time saving | 20% |
| Spec and plan quality kept | 25% |
| Low build and eval effort | 15% |
| Holds on Copilot and OpenCode | 15% |

Scales: token saving as a share of the 43.2 M total of the 12 windows, agent time as a share of 23.44 h,
with the thresholds of OA-001 (tokens 2, 8, 16, 24 %; time 3, 8, 14, 20 %).

## Candidates

- **A — Keep:** fresh specialists, own reading, one ID per call, fixed model and effort.
- **B — CLI mechanics:** a count on `sdd id next`, one check command (lint, trace, stale, status) that the
  conductor runs instead of the auditor, a rule that authors lint once at the end.
- **C — B and a scoped input pack:** a generated pack per brief for fix, alignment and re-review dispatches
  (the changed or affected IDs, their text, linked IDs by trace, findings); first drafts read as today; an
  agent may still open any file.
- **D — C and effort by kind of dispatch:** medium effort for fixes and alignments; first drafts and critic
  unchanged.
- **E — Resume with a 1-hour cache:** the same specialist is continued with `SendMessage`, and the subagent
  cache lifetime is raised to 1 hour.

Estimates, with the arithmetic:

- B, time: if half of the calls go, 2.3 h (9.8 %). Tokens: 14 auditor dispatches × about 17,500 = 0.25 M
  (0.6 %); plus up to 1.58 M if batching ends the rebuilds = 1.83 M (4.2 %). Weakness: halving and the
  rebuild cause are assumptions; the share of `id next` among the calls is not recorded.
- C: Read 35.7 M characters × 84.7 % read by three or more dispatches × 57.4 % in later dispatches × 50 %
  avoidable = 8.68 M characters; at 0.308 tokens per character (E-12) 2.67 M, at 0.425 (implied by the CHG-007
  spec window: 6,114,922 tokens over 14,387,703 characters) 3.69 M. With B 2.9 to 5.5 M (6.8 to 12.8 %); time
  as B. Weakness: "50 % avoidable" is a guess, and the later share is assumed equal for Read characters.
- D: thinking outside the critic 2,337,546 × 57.4 % later × 50 % less = 0.67 M (1.6 %), and 1.7 h (7.3 %) at
  7.4 M output tokens in 18.85 h outside `sdd` calls. Together about 8 to 14 %, 17 % of time. Weakness: the
  halving is assumed; R-001 C gives no figure and says effort is a signal, not a budget.
- E: later 22.3 M − revision windows 8.3 M (too late for any cache) = 14.0 M × 80.9 % creation × 50 % = 5.6 M
  (13 %). It is a saving in the counted unit only: a 1-hour write costs 2 times the input price against 1.25
  times (R-001 A), so it must avoid 37.5 % of all writes to break even, while 5.6 M is 18 % of 31.4 M. At the
  5-minute lifetime a cold resume rewrites the whole history: D110's context was 411,559 tokens, while the
  fresh D114 and D120 created 366,529 and 333,945. How plan usage weighs writes was not researched.

## Scores

| Candidate | Token saving | Agent-time saving | Spec and plan quality kept | Low build and eval effort | Holds on Copilot and OpenCode | Weighted |
|---|---|---|---|---|---|---|
| A — Keep | 1 | 1 | 5 | 5 | 5 | 3.20 |
| B — CLI mechanics | 2 | 3 | 5 | 4 | 5 | 3.70 |
| C — B and a scoped input pack | 3 | 3 | 4 | 3 | 5 | 3.55 |
| D — C and effort by kind of dispatch | 3 | 4 | 3 | 2 | 3 | 3.05 |
| E — Resume with a 1-hour cache | 3 | 2 | 3 | 3 | 1 | 2.50 |

- **Quality.** B changes no judgement: lint and trace results are the same, shown by the CLI tests. C can
  leave out a file an author needed; shown by the planted-defect critic evals with pack against whole phase,
  and by counting "leftover" findings. D: lower effort may miss cross-file effects; needs an effort sweep on
  the evals (R-001 C). E: contexts of 400,000 tokens and more keep growing, and a resumed critic judges its
  own first report.
- **Effort.** B: CLI verbs, skill text, tests. C: a pack verb on the trace graph (today one hop, no
  changed-since listing, survey §5), brief rules, critic evals. D: R-001 C names a per-call `model` but effort
  only in the definition, so it needs second definitions and changes the pins of E-60. E: settings need
  Claude Code 2.1.242 or later, and the plugin field is unverified (R-001, follow-up questions).
- **Hosts.** B and C are CLI output and text: they work on all three. D: Copilot and OpenCode drop `effort`
  (E-13). E: Claude Code only.

## Sensitivity

- B leads C by 0.15. Eight points moved from effort to token saving (33 % and 7 %) put C ahead (3.55 against
  3.54); C's quality at 5, if the evals show no loss, gives 3.80 against 3.70. Both are plausible: Q-scope-01
  puts cost first, and the pack leaves every file open.
- If the avoidable share of later reading is 20 % instead of 50 %, C saves 1.3 to 3.3 M (3 to 8 %), its
  token score falls to 2 and its total to 3.30.
- E would need a measured warm resume and a price view that favours it; neither exists.

## Presented

1. C — B and a scoped input pack (Recommended)
2. B — CLI mechanics

## Recommendation

**C**, because reading is the largest part of every context and the CLI mechanics alone do not touch it
(estimated 6.8 to 12.8 % of all tokens and about 10 % of agent time). Its total (3.55) is lower than B's
(3.70). Tie-breaker: the scoped re-review and the correction path of OA-001 (its candidates C and D) need the
changed text and the linked IDs that only the pack supplies, and B is contained in C, so B is built first
and C can stop there. Before the pack is relied on, one eval pair (pack against whole phase) decides; if P-01
chooses B in OA-001, B is enough here too. With OA-001 D and the overlap (fewer later dispatches, so the pack
saves about a third less at the low end) the two together give about 19 to 29 % of all tokens, a rough range.

## Rejected

- A — Keep: leaves 19.6 % of agent time in CLI calls; Q-outcome-01 asks for a change.
- D — C and effort by kind of dispatch: adds 1.6 % of tokens at the highest quality risk and effort; an effort
  sweep on the evals can be proposed later without undoing C.
- E — Resume with a 1-hour cache: near or above break-even in price, unmeasured, Claude Code only, and a
  cold resume costs more than a fresh specialist; worth one measured pair, not a design.
