---
id: C019-OA-002
artifact: ideation/option-analysis
change: CHG-019
phase: 00-ideation
status: draft
title: "Transcript handling"
---

# C019-OA-002 — Transcript handling

## Problem

Decide how the session transcripts, which P-01 put in scope (Q-sources-01: read locally, counts and short quotes only,
nothing private), reach the lesson collector. The decision binds the privacy rule, the host coverage and the reuse of
CHG-004. Binding facts: CHG-004 reads only Claude Code transcripts, from `<config>/projects/<slug>/`, under an opt-in
constitution setting, keeping numbers and no text (C004-IF-003 §1 to §3, C004-CON-08, C004-CON-09, C004-NFR-201); on
the other hosts it states its figures as measured on Claude Code (C004-REQ-115, from C004-DEC-003); its streaming line
reader exists (C004-ADR-002, `src/usage/reader.ts`). The 2026-12-12 review found the useful facts in the error results
of one transcript: guard refusals (`GUARD-BASH-001`, `GUARD-BASH-002`, `GUARD-PATH-001`), `sdd` usage errors
(`sdd status <NNN>`, `sdd id next --count`, `sdd defect --help`), non-zero exits of `sdd lint` and `sdd trace`, and tool
misuse (`.sdd/_notes/2026-12-12-conductor-tool-gaps.md`, tables G-1 to G-9 and "Own mistakes"); most of these needed
the attempted command, not only the error message, to become a proposal. Unknown facts: whether OpenCode and Copilot VS
Code keep local session files with tool calls and error results, and in which format (the researcher's note of this
step covers it); the scores for "All three hosts" assume they are not read at first. Out of scope: who words the
lessons (C019-OA-001) and ranking (C019-OA-003); the consent wording (whether the CHG-004 setting is extended or a new
row is added) is a spec matter.

## Criteria

| Criterion | Weight |
|---|---|
| Safety and privacy (no prompt, file content, path or other free text kept or shown) | 25 % |
| Works on all three hosts | 15 % |
| Determinism and testability (fixture transcripts, no paid run) | 15 % |
| Low usage cost (tokens spent on transcripts) | 15 % |
| Low effort and fit with CHG-004 (reader, folder, opt-in setting) | 10 % |
| Lesson coverage (finds failed calls with enough detail to propose a fix) | 20 % |

## Candidates

- **A — Host reader with a stable extract** — the CLI reads the Claude Code transcripts with the CHG-004 reader and
  reduces each failed call to a closed-vocabulary fact: tool name, error class, the guard rule or `ERR-…` code, and for
  `sdd` calls the subcommand and option names (no values, no paths, no free text); other hosts get an adapter once
  their format is known, else a "not read on this host" line, as C004-REQ-115 does.
- **B — Host-provided summaries** — use summaries that a host writes (for example compaction summaries in a transcript,
  or a host's own session summary or export feature) instead of the raw records.
- **C — P-01 points to an export** — P-01 exports a session with the host's means and gives the file to the collector
  at archive time.
- **D — Error records only** — the CLI keeps only the error results of the transcripts, reduced to tool name and error
  code, without pairing them with the call that failed.
- **E — No transcript in the CLI** — the CLI handles only `.sdd` records; an agent (or the conductor) reads the
  transcripts itself with Read and Grep.

## Scores

| Candidate | Safety and privacy | All three hosts | Determinism and testability | Low usage cost | Low effort and fit | Lesson coverage | Weighted |
|---|---|---|---|---|---|---|---|
| A — Host reader with a stable extract | 4 | 3 | 5 | 5 | 4 | 5 | 4.35 |
| B — Host-provided summaries | 3 | 2 | 1 | 3 | 3 | 2 | 2.35 |
| C — P-01 points to an export | 3 | 4 | 2 | 3 | 3 | 3 | 3.00 |
| D — Error records only | 5 | 3 | 5 | 5 | 5 | 3 | 4.30 |
| E — No transcript in the CLI | 1 | 4 | 1 | 1 | 3 | 4 | 2.25 |

Justification by row:

- **A.** Safety 4: only closed-vocabulary words are kept, under an opt-in setting; one point below D because it reads
  the `tool_use` input to pair each call with its result, and the subcommand and option names, though matched against
  a fixed list, are more than a code. Hosts 3: Claude Code only until the other formats are known (unknown fact above).
  Determinism 5: fixture files, as in C004-ADR-002. Cost 5: no tokens. Effort 4: reuses `forEachLine()`, the folder
  rule and the setting; adds the call-result pairing and the extract. Coverage 5: keeps what each item of G-4 to G-8
  and of "Own mistakes" needed (which command, which option, which guard).
- **B.** Safety 3: summaries are model-written prose and may carry any content. Hosts 2: availability differs per host
  and is not known for OpenCode and Copilot VS Code; Claude Code writes a compaction summary only when a session
  compacts. Determinism 1: prose. Cost 3: prose needs a model to turn into facts. Effort 3. Coverage 2: summaries tend
  to drop failed calls, which are the facts sought.
- **C.** Safety 3: an export holds the full text, and P-01 handles the file. Hosts 4: works wherever a host can export,
  not verified per host. Determinism 2: depends on a manual step and an export format per host. Cost 3: either a parser
  per export format or an agent reading it. Effort 3. Coverage 3: only the sessions P-01 exports, and only when P-01
  remembers to.
- **D.** Safety 5: an error code and a tool name per record, nothing else. Hosts 3: as A. Determinism 5. Cost 5.
  Effort 5: no pairing, the smallest extract. Coverage 3: counts refusals by code, but loses which command or option
  failed, so G-4 to G-7 ("`sdd status <NNN>` is refused", "`sdd id next --count` is refused") would read only as
  "usage error of sdd".
- **E.** Safety 1: raw transcripts, including prompts and file contents, in a model context. Hosts 4: reading files
  works wherever they exist. Determinism 1. Cost 1: hundreds of megabytes (`docs/chg004-evidence.md`, backup row), so
  in practice the agent samples. Effort 3: no code, but it contradicts the CHG-004 rule that no transcript text is kept
  (C004-CON-09). Coverage 4: judgement, limited by sampling.

Arithmetic (weights 0.25, 0.15, 0.15, 0.15, 0.10, 0.20):

- A: 1.00 + 0.45 + 0.75 + 0.75 + 0.40 + 1.00 = 4.35
- B: 0.75 + 0.30 + 0.15 + 0.45 + 0.30 + 0.40 = 2.35
- C: 0.75 + 0.60 + 0.30 + 0.45 + 0.30 + 0.60 = 3.00
- D: 1.25 + 0.45 + 0.75 + 0.75 + 0.50 + 0.60 = 4.30
- E: 0.25 + 0.60 + 0.15 + 0.15 + 0.30 + 0.80 = 2.25

## Sensitivity

A and D are a near tie (0.05). A gains on coverage (+0.40); D gains on safety (+0.25) and effort (+0.10). Moving weight
from coverage to safety changes the gap by −3 points per 100 % moved, so 2 points (safety 27 %, coverage 18 %) flip it:
the ranking is fragile to that weight. It is robust to scores in A's favour: if the extract keeps only option and
subcommand names that exist in the CLI's own list of commands, and drops every other word, A's privacy reaches 5 and
A totals 4.60. This is a design constraint on A, not a re-weighting, and the spec can make it testable (the extract of
a fixture with paths and prompt text holds none of them). If the researcher finds readable local transcripts on
OpenCode and Copilot VS Code, A and D both gain on hosts equally and the gap does not change; C and E stay behind.

## Presented

1. **A — Host reader with a stable extract** (4.35, recommended)
2. **D — Error records only** (4.30)
3. **C — P-01 points to an export** (3.00)

## Recommendation

**A — Host reader with a stable extract**: it keeps the attempted command and option, which most proposals of the
2026-12-12 review needed, while keeping no free text and reusing the CHG-004 reader. Near-tie tie-breaker against D
(within 0.10): coverage of the actionable detail decides, and A's extra privacy risk is closed by a closed vocabulary
(the extract may keep only words from the CLI's own command and option list and the guard and error code catalogues),
which also makes A a superset of D: D is A with the pairing switched off.

## Rejected

- B — Host-provided summaries — prose of unknown availability per host, not deterministic, and it tends to drop the
  failed calls that are the point.
- E — No transcript in the CLI — raw transcript text in a model context breaks Q-sources-01 ("nothing private") and
  C004-CON-09, at the highest token cost.
