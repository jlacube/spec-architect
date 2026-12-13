---
id: C019-OA-003
artifact: ideation/option-analysis
change: CHG-019
phase: 00-ideation
status: draft
title: "Recurrence and ranking of lessons"
---

# C019-OA-003 — Recurrence and ranking of lessons

## Problem

Decide how the same lesson is recognised across changes (deduplication), how lessons are ranked, and when a lesson
becomes a change seed. Constraints: every fix goes through the normal gates and P-01 approves each proposal one by one;
nothing is edited automatically (Q-output-01 and the restatement of round 1 in `questions-log.md`); collection runs at
archive and on demand (Q-trigger-01). Available keys and measures: critic findings carry a severity (blocker, major,
minor) and map to rubric items with stable codes (`.sdd/004-cost-and-token-efficiency/20-plan/90-critic-report.md`,
Summary and Rubric tables, for example "plan P2"); defects in `change.md` carry `ref`, `summary` and status but no
category (`.sdd/010-reliable-records-and-role-tools/change.md`, defects list); failed calls reach the collector as
closed-vocabulary facts (guard rule, error code, subcommand and option) if C019-OA-002 A is chosen; cost exists only in
the CHG-004 usage record, per phase window and not per lesson, on Claude Code only and opt-in (C004-IF-003 §1, §6, §7;
C004-REQ-115). Privacy and token cost do not separate the candidates: all of them compute on the same extract with no
model, so they are not criteria here. Unknown fact: the threshold value that suits this repository's pace; the
cartographer's survey of past records can show how many signatures recur in two or more changes. Out of scope: who
collects (C019-OA-001) and how transcripts are read (C019-OA-002).

## Criteria

| Criterion | Weight |
|---|---|
| P-01 keeps control (no seed without P-01's approval; normal gates) | 20 % |
| Determinism and testability (same records give the same order and proposals) | 20 % |
| Low P-01 load (few questions per collection, batched) | 20 % |
| Works on all three hosts (and without the opt-in usage record) | 15 % |
| Signal quality (recurring and severe lessons rise to the top) | 15 % |
| Low effort and fit with existing records | 10 % |

## Candidates

- **A — Signature, count ranking, P-01 picks every time** — each lesson gets a signature (source kind and stable code:
  guard rule and command word, error code and subcommand or option, critic rubric item and phase, defect `ref` type,
  estimate deviation by profile and phase); the lessons file keeps per signature the changes and occurrences; lessons
  are ranked by the number of changes in which they occur; at each collection P-01 is asked about every new or grown
  lesson.
- **B — Weighted score with an automatic seed threshold** — same signature; score = changes seen × severity weight +
  measured cost; a lesson above the threshold becomes a change seed automatically, then follows the gates.
- **C — Signature, recurrence and severity rank, threshold to propose** — same signature; ranked by changes seen, then
  severity (critic blocker or defect above major above minor or failed call), then occurrences; a lesson is proposed as
  a seed when it occurs in at least two changes, or once as a critic blocker or a defect; proposals go to P-01 in one
  batched round, one approval each; lessons below the threshold stay in the lessons file, and P-01 can pick any of them
  on demand; measured cost is shown beside a lesson when the usage record has it, never used for the order.
- **D — Cost-first ranking, P-01 picks** — rank by the time and tokens lost, taken from the CHG-004 usage record; P-01
  picks from the list each time.
- **E — No deduplication** — a per-change list of lessons, written to the lessons file as found; P-01 reads it and picks.

An agent-made grouping of lessons by meaning was considered as a way to build the signature; it needs C019-OA-001 C
and is not deterministic, so it counts as a variant of the signature, not as a separate candidate.

## Scores

| Candidate | P-01 keeps control | Determinism and testability | Low P-01 load | All three hosts | Signal quality | Low effort and fit | Weighted |
|---|---|---|---|---|---|---|---|
| A — Signature, count ranking, P-01 picks every time | 5 | 5 | 2 | 5 | 3 | 5 | 4.10 |
| B — Weighted score with an automatic seed threshold | 1 | 4 | 5 | 3 | 4 | 3 | 3.35 |
| C — Signature, recurrence and severity rank, threshold to propose | 5 | 5 | 4 | 5 | 4 | 4 | 4.55 |
| D — Cost-first ranking, P-01 picks | 5 | 3 | 2 | 2 | 3 | 2 | 2.95 |
| E — No deduplication | 5 | 5 | 1 | 5 | 1 | 5 | 3.60 |

Justification by row:

- **A.** Control 5. Determinism 5: counting over signatures. Load 2: every new or grown lesson is a question at every
  collection; the 2026-12-12 review alone produced about 31 distinct items
  (`.sdd/_notes/2026-12-12-conductor-tool-gaps.md`). Hosts 5: records and extract only. Signal 3: recurrence without
  severity, so a single critic blocker ranks below a frequent harmless refusal. Effort 5: a count per signature.
- **B.** Control 1: a seed created without P-01's pick contradicts "P-01 approves one by one" (round 1 restatement);
  the gates would still run, but the choice of what to work on leaves P-01. Determinism 4: weights are constants, but
  the cost term depends on usage-record assignment. Load 5. Hosts 3: the cost term exists only on Claude Code with the
  setting on (C004-REQ-115). Signal 4. Effort 3: score, weights and their tuning.
- **C.** Control 5: the threshold only decides what is proposed; each proposal still needs P-01's approval. Determinism
  5: signature, order and threshold are pure rules over the files. Load 4: one batched round with the proposals over
  the threshold; the rest wait in the file. Hosts 5: cost is a display column, not an input of the order. Signal 4:
  recurrence and severity both count; time lost is not ranked. Effort 4: a severity map and a threshold on top of A.
- **D.** Determinism 3: the usage record measures phase windows (C004-IF-003 §6), so the cost of one lesson is an
  attribution, not a measure. Load 2: as A. Hosts 2: Claude Code only, opt-in. Signal 3: cost matters, but the proxy
  is weak. Effort 2: a new attribution of window costs to lessons.
- **E.** Determinism 5: a plain list. Load 1: P-01 reads everything each time. Signal 1: no recurrence, which is the
  aim of the change ("each lesson stays buried in one change", round 1 restatement). Effort 5.

Arithmetic (weights 0.20, 0.20, 0.20, 0.15, 0.15, 0.10):

- A: 1.00 + 1.00 + 0.40 + 0.75 + 0.45 + 0.50 = 4.10
- B: 0.20 + 0.80 + 1.00 + 0.45 + 0.60 + 0.30 = 3.35
- C: 1.00 + 1.00 + 0.80 + 0.75 + 0.60 + 0.40 = 4.55
- D: 1.00 + 0.60 + 0.40 + 0.30 + 0.45 + 0.20 = 2.95
- E: 1.00 + 1.00 + 0.20 + 0.75 + 0.15 + 0.50 = 3.60

## Sensitivity

C leads A by 0.45: C gains on load (+0.40) and signal (+0.15), A on effort (+0.10). Moving weight from load to effort
changes the gap by −3 points per 100 % moved, so 15 points must move (load 5 %, effort 25 %) to flip it; that is not
plausible for a feature whose aim is to surface the few lessons worth a change. No single score change of one point
flips it. The threshold value is a reversible default, not part of this ranking: "two changes, or once as a blocker or
defect" is the proposal; a higher count lowers P-01's load further but delays the first proposals, and the first
collections have little history unless the on-demand run also reads the archived changes (`.sdd/_archive/`), whose
transcripts exist only within the host's retention period (`docs/chg004-evidence.md`, transcript backup notes).

## Presented

1. **C — Signature, recurrence and severity rank, threshold to propose** (4.55, recommended)
2. **A — Signature, count ranking, P-01 picks every time** (4.10)

## Recommendation

**C — Signature, recurrence and severity rank, threshold to propose**: it keeps P-01's approval for every seed while
asking only about lessons that recur or were severe, with a deterministic order that works on every host. The gap to A
(0.45) is above the near-tie band.

## Rejected

- B — Weighted score with an automatic seed threshold — creating seeds without P-01's pick contradicts the round 1
  scope ("P-01 approves one by one"), and its cost term exists only on Claude Code.
- D — Cost-first ranking, P-01 picks — per-lesson cost is an attribution from phase windows, Claude Code only and
  opt-in, and P-01 still answers every lesson.
- E — No deduplication — drops recurrence, the aim of the change, and gives P-01 the highest load.
