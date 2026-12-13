---
id: C019-OA-001
artifact: ideation/option-analysis
change: CHG-019
phase: 00-ideation
status: draft
title: "Who collects the lessons"
---

# C019-OA-001 — Who collects the lessons

## Problem

Decide which part of the product gathers the lessons of a change and words them: a deterministic `sdd` command, an
agent, or a mix. P-01 fixed the scope in round 1 of `questions-log.md`: sources are the `.sdd` records and the session
transcripts, keeping counts and short quotes only (Q-sources-01); collection runs at archive and on demand
(Q-trigger-01); output is a living lessons file plus change seeds that pass the normal gates, never direct edits
(Q-output-01); reach is this repository (Q-reach-01). Binding facts: the transcript folder of this repository held
2,197 files and 310,109,960 bytes on 2026-11-27 (`docs/chg004-evidence.md`, transcript backup row), so no model can
read the transcripts raw; CHG-004 already forbids keeping transcript text (C004-CON-08, C004-CON-09, C004-NFR-201) and
ships a line reader for them (C004-ADR-002, `src/usage/reader.ts`); critic reports already carry severities and
rubric item codes (`.sdd/004-cost-and-token-efficiency/20-plan/90-critic-report.md`, Summary and Rubric tables);
defects live in `change.md` with `ref` and `summary` but no category field. The worked example is the conductor's
manual review of 2026-12-12 (`.sdd/_notes/2026-12-12-conductor-tool-gaps.md`): 61 error results, about 31 distinct,
sorted by judgement into product gaps, own mistakes and correct refusals. Out of scope here: how transcripts are read
(C019-OA-002) and how lessons are deduplicated, ranked and turned into seeds (C019-OA-003).

## Criteria

| Criterion | Weight |
|---|---|
| Safety and privacy (no transcript text reaches a model or a file; nothing leaves the machine) | 20 % |
| Works on all three hosts (Claude Code, OpenCode, Copilot VS Code) | 15 % |
| Determinism and testability (same records give the same lessons; unit-testable without paid runs) | 15 % |
| Low usage cost of the collector (tokens per collection) | 15 % |
| Low effort and fit with existing records (critic reports, defects, CHG-004 usage record and reader) | 15 % |
| Useful lessons (sorts gaps from own mistakes and correct refusals; words an actionable fix) | 20 % |

## Candidates

- **A — Deterministic CLI command** — a new `sdd` command (working name `sdd lessons <NNN>`; run by the archive step
  and on demand) reads the records and the transcript extract of C019-OA-002, computes counts, patterns and recurrence,
  and writes lesson rows with a fixed template sentence and a rule-based target (skill, guard, constitution, estimate);
  the conductor only presents them.
- **B — New specialist agent** — a tenth `sdd-*` agent reads the records and the transcripts itself and writes the
  lessons in its own words.
- **C — CLI pass, then a short agent review** — candidate A's command writes a compact facts file; an existing
  specialist (the critic, with a short lessons rubric) reads only that file and words or merges the lessons and
  proposes seed titles.
- **D — Extra critic rubric at archive** — the sdd-critic gets an archive rubric and reviews the whole change's records
  (and transcripts) like a phase review, writing lessons as findings.
- **E — The conductor itself** — the conductor reads records and transcripts in its main session and writes the
  lessons, as it did by hand on 2026-12-12.

## Scores

| Candidate | Safety and privacy | All three hosts | Determinism and testability | Low usage cost | Low effort and fit | Useful lessons | Weighted |
|---|---|---|---|---|---|---|---|
| A — Deterministic CLI command | 5 | 4 | 5 | 5 | 3 | 2 | 3.95 |
| B — New specialist agent | 2 | 3 | 2 | 1 | 3 | 5 | 2.75 |
| C — CLI pass, then short agent review | 4 | 4 | 4 | 4 | 2 | 4 | 3.70 |
| D — Extra critic rubric at archive | 2 | 4 | 2 | 2 | 4 | 4 | 3.00 |
| E — The conductor itself | 2 | 4 | 1 | 1 | 4 | 3 | 2.50 |

Justification by row:

- **A.** Safety 5: no model sees transcript content; the command keeps only codes and counts, and a test can assert
  that its output holds no transcript text (the C004-ADR-002 pattern). Hosts 4: the `sdd` CLI runs on every target;
  the records part works everywhere, the transcript part is as host-specific as C019-OA-002 makes it. Determinism 5:
  pure functions over files, testable with fixtures. Cost 5: zero tokens. Effort 3: new command and pattern rules, but
  it reuses the critic report parser (`src/gate/critic-parse.ts`), the `change.md` defect reader and the transcript
  reader (`src/usage/reader.ts`). Useful 2: a rule can count `GUARD-BASH-001` refusals and name the guard as target,
  but it cannot tell a product gap from an own mistake or a correct refusal, the split that the 2026-12-12 review
  needed judgement for.
- **B.** Safety 2: raw transcripts with paths, prompts and file contents enter a model context. Hosts 3: a new agent
  must be generated for each target, its tool list mapped, and on Copilot VS Code installed as a workspace agent
  (glossary, "Workspace agent"). Determinism 2: wording varies per run; only paid eval cases test it. Cost 1: reading
  hundreds of megabytes of transcripts is not feasible, and the records of one full change run to more than a hundred
  files (CHG-004 has 137 `.md` files). Effort 3: mostly prompt and eval work. Useful 5: full judgement.
- **C.** Safety 4: the agent reads only the facts file (codes, counts, short quotes allowed by Q-sources-01), not the
  transcripts. Hosts 4: as A; the review step uses an agent that already exists on every target. Determinism 4: the
  facts are deterministic and unit-tested; only the wording varies, and one eval case covers it. Cost 4: one short
  review of a small file. Effort 2: both a command and a review step (rubric text, conductor step, eval case).
  Useful 4: judgement over complete facts, without the raw context around each failed call.
- **D.** Safety 2 and cost 2: without a CLI extract the critic must read the transcripts raw to cover that source.
  Hosts 4: the critic exists on every target. Determinism 2: model output. Effort 4: a rubric in an existing agent and
  the existing critic report format. Useful 4: the critic is built to find gaps, less to word fix proposals.
- **E.** Safety 2: raw transcripts in the main session. Determinism 1: behaviour lives only in the conductor prompt and
  is tested only by paid evals. Cost 1: an opus main session reading the records and transcripts, and its context fills
  before the gate work. Effort 4: prompt text only. Useful 3: the conductor knows the context but reviews its own
  mistakes (self-review), and the 2026-12-12 note shows the result depended on P-01 asking for it.

Arithmetic (weights 0.20, 0.15, 0.15, 0.15, 0.15, 0.20):

- A: 1.00 + 0.60 + 0.75 + 0.75 + 0.45 + 0.40 = 3.95
- B: 0.40 + 0.45 + 0.30 + 0.15 + 0.45 + 1.00 = 2.75
- C: 0.80 + 0.60 + 0.60 + 0.60 + 0.30 + 0.80 = 3.70
- D: 0.40 + 0.60 + 0.30 + 0.30 + 0.60 + 0.80 = 3.00
- E: 0.40 + 0.60 + 0.15 + 0.15 + 0.60 + 0.60 = 2.50

## Sensitivity

A leads C by 0.25. A beats C on safety (+0.20), determinism (+0.15), cost (+0.15) and effort (+0.15); C beats A on
usefulness (−0.40). Moving weight from determinism (or from cost) to usefulness changes the gap by −3 points per 100 %
moved, so the ranking flips when more than 8.3 points move: for example determinism 6 % and usefulness 29 %. That is
plausible if P-01 values the wording of lessons above a unit-testable collector. Score changes that flip it: C's
effort 2 → 3 (the review needs no new rubric text) together with C's usefulness 4 → 5 gives C 4.05 against 3.95. A
single one of these is not enough (3.85 or 3.90). Unknown fact: how well rules alone can classify a failed call
(gap, own mistake, correct refusal); the cartographer's survey of the records and the researcher's prior-art note of
this step may move A's usefulness score by one point either way, which moves A by ±0.20 and does not change the
leader unless it falls together with a rise for C.

## Presented

1. **A — Deterministic CLI command** (3.95, recommended)
2. **C — CLI pass, then short agent review** (3.70)
3. **D — Extra critic rubric at archive** (3.00)

## Recommendation

**A — Deterministic CLI command**: it is the only candidate that is private by construction, free to run and fully
testable, and it is the first stage of C, so the agent review can be added later on top of its output without
rework. The gap to C (0.25) is above the near-tie band.

## Rejected

- B — New specialist agent — raw transcripts in a model context and the highest token cost; a tenth agent to generate
  and evaluate on three targets for a gain C gets more cheaply.
- E — The conductor itself — lowest determinism and cost scores; the lessons would depend on the main session's
  context and on self-review.
