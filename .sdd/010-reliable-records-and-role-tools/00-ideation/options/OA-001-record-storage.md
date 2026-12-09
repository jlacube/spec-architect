---
id: C010-OA-001
artifact: ideation/option-analysis
change: CHG-010
phase: 00-ideation
status: draft
title: "Storage of findings, waivers and decisions"
---

# C010-OA-001 — Storage of findings, waivers and decisions

## Problem

Decide in what form the workspace keeps critic findings, waivers and decisions, and who may change their
state. P-01 wants gates that can be trusted, fewer manual steps and a record of who decided what
(Q-outcome-01), within 60 requirements (Q-scope-01), built on the finished CHG-004 (Q-order-01).

What happens today, from the code and the external feedback:

- **State is guessed from prose.** `src/gate/critic-parse.ts:35-40` reads only headings `CR-<n>`. A Status
  that does not start with open, resolved or waived counts as open. A Severity line that holds more than the
  severity matches no severity, so the finding is in no count and cannot block (`src/gate/gate.ts:71-75`, `:142`).
  Feedback: 8 majors shown as open that were declared resolved (`C-02`); 1 blocker and 13 majors invisible (`C-03`).
- **This repository.** 20 critic reports hold 395 finding headings. At least 4 have a status outside the
  three words ("accepted", "partly resolved": CHG-001 `20-plan/90-critic-report.md:46`, `:52`, `:70`, `:76`).
  No Severity line has the one-line form of `C-03`.
- **The reviewed party keeps the review.** The critic has Write but no Edit (`plugins/architect/agents/sdd-critic.md:7`)
  and one growing report per phase. In the feedback the conductor condensed 16 review sections and set the
  statuses (`C-13`); the two reports reached 6,490 and 1,489 lines (`C-14`).
- **Waivers exist only at approval** (`gate.ts:161`), and no word means "rejected" (`C-12`). Decisions outside
  a question round have no author or source (`C-26`), and no command covers these cases (`C-30`).
- **The critic report is inside the approval hash** (`src/gate/hash.ts:12`, `:19-31`): closing a finding after the
  approval makes the phase stale.

Binding constraints: exact things are done by the CLI (constitution, principle 2); agents write only in
`.sdd/` (principle 3); content is data (principle 4); no daemon, no network, no runtime dependency that is not
bundled (Forbidden technologies). `yaml` is already in use; `ajv` is a development dependency only.

Out of scope: the rubric and the size of reviews; delegated decisions (CHG-011); the hash rule itself.

### Rules that hold for every candidate except A

These rules answer "who may change the state". They do not depend on the storage form, so they do not
separate B to E.

| State | Set by | Needs |
|---|---|---|
| open | the critic, by its review | severity, refs, evidence |
| fixed (not re-checked) | the conductor, after a fix round | what was changed, and where |
| resolved | the critic only, by a re-review | the re-review that checked it |
| rejected | the conductor for a minor; P-01 for a major or blocker | a reason; for P-01 also the source |
| waived | P-01 only, at the gate or before it | a reason and the source |

- **Source** of a P-01 decision: the ID of a question whose answer is logged, or the gate. The CLI refuses a
  P-01 entry without one.
- The gate refuses a blocker that is open or only fixed. It lists fixed majors and minors as "not re-checked",
  because C004-REQ-202 (majors) and C004-REQ-203 (minors) let a phase end without a further re-review.
- **Limit.** A CLI process cannot know who calls it. On Claude Code the guard hook sees the agent type
  (`src/hooks/input.ts:24-26`) and can refuse a waiver from a specialist. The sdd MCP server presents one
  fixed identity (`src/mcp/tools/files.ts:26`), so there the author is a recorded claim. The conductor writes
  the questions log, so the source proves that an answer was logged, not that the words are P-01's.

## Criteria

| Criterion | Weight |
|---|---|
| Trustworthy gate counts | 30% |
| Clear author and source | 20% |
| Low manual and token effort | 20% |
| Readable and mergeable | 10% |
| Safe for existing changes | 10% |
| Low build effort | 10% |

The first three are P-01's outcomes (Q-outcome-01); the first has the highest weight because the other two
are of little use when the gate line is wrong. "Low build effort" reflects the limit of 60 requirements.

## Candidates

- **A — Better parser only:** today's report; the parser also accepts one-line fields and finding tables, and
  reports a status that it does not know.
- **B — Strict report, edited in place:** the report stays the source; lint makes every deviation an error;
  CLI verbs rewrite the Status line; waivers and decisions are lists in `change.md`.
- **C — One structured file per phase:** a JSON file holds findings, waivers and decisions with their full
  text; the CLI checks it, changes it and renders the markdown.
- **D — One file per record:** each finding, waiver and decision is a markdown file with checked frontmatter,
  like tasks and DEC files; the CLI splits a review into files and changes the frontmatter.
- **E — Review files plus a state log:** the critic writes each review once, as a new strict markdown file that
  is never edited afterwards. The CLI registers it in a log of the change, one line per event: finding opened,
  fixed, resolved, rejected, waived; decision taken; each with author, date and source. The current state is
  computed from the log, and the CLI writes an overview page from it.

The append-only event log of the brief is no sixth candidate. A log that holds the full text of the findings is C
in another file format; a log that holds only the state changes is the second half of E.

| Question | A | B | C | D | E |
|---|---|---|---|---|---|
| How the critic writes | rewrites the whole report | the same, or gets Edit | Write of a JSON draft; the CLI imports it | Write of a draft; the CLI splits it | Write of one new file; one CLI call registers it |
| Who closes, and the trace of it | whoever edits; none | CLI verb; the Status line is overwritten | CLI verb; fields of the record | CLI verb; frontmatter | CLI verb, or the critic's re-review file; one added line |
| A malformed record | a guess, or a warning | lint error; the gate refuses | the import is refused | the import is refused | lint error when written; not registered; the gate refuses an unregistered review |
| What P-01 reads | report, gate line | report, gate line | rendered page, gate line | overview, many small files | overview, gate line, the critic's own text |
| Git diff and merge | edits in a long file | the same | JSON lines with long text, plus the rendered page | small files, conflicts are rare | only additions; two branches that append conflict at the end of the log (keep both lines) |
| Agent tokens | the report is rewritten per re-review | the same without Edit | one draft; escaped text; the rendered page is read again | one draft; many files to open | one file per review; one short command per change |
| Existing changes | read as today | strict only for new changes | old reader kept for old changes | old reader kept | old reader kept |

**Tokens, estimated.** At the feedback's assumption of 15 tokens per line, a re-review that rewrites a report of
500 lines writes about 7,500 tokens of old text; E writes none. One log line is below 100 tokens. Shell
arguments are no route for finding text: the guard denies line breaks, redirection and backticks inside
double quotes (`src/hooks/guard-bash.ts:87`, `:111-113`), so C, D and E take the text from a file.

**Fit with the input pack (C004-IF-004 §4).** The pack takes the findings whose state is `open` through
`critic-parse.ts`. With B nothing moves. With C, D and E one function returns the findings from the new place,
and the layout of the pack stays. In B to E the pack must also carry the fixed findings, because those are the
ones that a re-review checks: a small delta to C004-IF-004, whichever of them is chosen.

**Existing changes, B to E.** CHG-001, 002, 005, 006 and 007 are archived and stay as they are. CHG-004 and
CHG-008 have old reports and finish with the old reader, which then also names the findings it cannot read.
CHG-003 and CHG-009 have no critic report yet and can start in the new form. Users' repositories follow the same rule: a
change that has an old report keeps it, and no file is converted without a command.

## Scores

| Candidate | Trustworthy gate counts | Clear author and source | Low manual and token effort | Readable and mergeable | Safe for existing changes | Low build effort | Weighted |
|---|---|---|---|---|---|---|---|
| A — Better parser only | 2 | 1 | 2 | 3 | 5 | 5 | 2.50 |
| B — Strict report, edited in place | 4 | 3 | 3 | 4 | 4 | 4 | 3.60 |
| C — One structured file per phase | 5 | 4 | 3 | 3 | 3 | 3 | 3.80 |
| D — One file per record | 4 | 4 | 3 | 3 | 3 | 3 | 3.50 |
| E — Review files plus a state log | 5 | 5 | 4 | 4 | 3 | 3 | 4.30 |

- **Trustworthy gate counts.** A still guesses: 448 table rows of 10 reports here start with a finding ID, and the
  rows sampled in CHG-008 are re-check results, not findings, so reading tables would add false findings. B and
  D are checked, but the state stands in markdown that agents edit for other reasons too. In C and E the state is
  in a file that no agent has a reason to edit. Today such a file (`ids.json`) is protected by a rule only; the
  path guard can refuse it by name for every Architect agent, the conductor started with `--agent` included, but
  not for a plain session such as the implementer's (`src/hooks/guard-path.ts:60`; corrected after critic CR-7).
  This must be specified for the score of 5 to hold.
- **Clear author and source.** A records none. B keeps the last closer only. C and D have author fields, but the
  text of the critic passes through an import that rewrites it. E keeps the critic's file unchanged and every
  state change as its own line, reopenings included.
- **Low manual and token effort.** See the estimate above. E costs one command more per review than A or B and saves
  the rewriting. D opens many files: 395 for the findings of this repository so far.
- **Readable and mergeable.** B is one familiar file, but a long one. E has two places (text and state), joined by
  the overview page; its diffs show additions only. Findings in C are long JSON strings in a diff.
- **Safe for existing changes.** A needs nothing. B keeps the path and the form. C, D and E need two readers until
  the old changes are archived.
- **Low build effort (estimated requirements).** A 4; B 12; C, D and E about 15 each, of the 60.

## Sensitivity

- E leads C by 0.50 and B by 0.70. No change of one score by one point changes the leader.
- E and C tie at 3.80 when E gets 4 for trust and 3 for effort. The first is not plausible on its own, because
  both use the same import check and the same kind of state file, so C would drop too. The second is possible if
  agents read the overview and the review files together; E then has 4.10 and still leads.
- B reaches E only when "Safe for existing changes" and "Low build effort" together weigh about 51 % instead
  of 20 % (the first three reduced in proportion). That contradicts Q-outcome-01.
- The untested part of E is whether the critic keeps to the strict form. The write hook returns the lint
  findings to the critic in the same run (`src/hooks/post-write.ts`), and a review that is not registered
  stops the gate, so a failure is visible and not silent. An eval must confirm it.

## Presented

1. E — Review files plus a state log (Recommended)
2. C — One structured file per phase
3. B — Strict report, edited in place

## Recommendation

**E**, because the gate then counts states from a checked log, the critic's words stay as the critic wrote
them, and each closure, waiver and decision has an author and a source (4.30 against 3.80 for C). There is no
near tie.

Points for the spec, if P-01 chooses E:

- Put the review files and the log at the change root, beside `ids.json` and outside the phase folders, so that
  closing a finding makes no approved phase stale (as C004-IF-004 §1 and §4 do for the baseline and the packs).
- Keep DEC and ADR files as the place of the decision text. The log holds their ID, author and source; only a
  decision without such a file carries its one sentence in the log.
- Append as `.sdd/usage.jsonl` of CHG-004 does: an atomic rewrite with every earlier line unchanged.
- Agree the entry of a delegated decision with CHG-011, which needs a record of the same kind.

## Rejected

- A — Better parser only: the state is still guessed from prose, and nothing records who closed, waived or decided; two of P-01's three outcomes stay open.
- D — One file per record: the same build effort as E, but the state stays in editable markdown and a reader opens hundreds of small files.
