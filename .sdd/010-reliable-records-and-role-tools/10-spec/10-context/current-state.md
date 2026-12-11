---
id: "C010-SPEC-CTX-04"
artifact: spec/context/current-state
change: "CHG-010"
phase: 10-spec
status: draft
---
# Current state

## Repository baseline (2026-12-09)

| Record | Holds |
|---|---|
| [`00-ideation/evidence/baseline-survey.md`](../../00-ideation/evidence/baseline-survey.md) | The 17 claims of the feedback tested against commit 43c37dd, modules, pins; E-01 to E-56, cited in this spec as "survey E-nn" |
| [`evidence/spec-evidence.md`](../evidence/spec-evidence.md) | The living, archived and CHG-004 statements per scope item (its §2), the formats in use (its §3), error codes; E-101 to E-147, cited as "E-nnn" |

CHG-004 is being implemented in the same working tree. This spec takes its approved specification as the base, not its
uncommitted files (C010-CON-01). CHG-013 ("Git option hole in the command filter", Q-guardhole-01) is the second base: a lite change,
built beside CHG-004 for the same release. Of it, too, this spec takes the approved specification.

## Implications for the spec

**Base of a Delta.** Where CHG-004 modifies a living requirement, a MODIFIED Delta of this change cites CHG-004's requirement,
which stands in `.sdd/_living/` once CHG-004 is archived:

| Living requirement today | Cite instead |
|---|---|
| C001-REQ-714 | C004-REQ-206 |
| C001-REQ-715 | C004-REQ-213 |
| C001-REQ-805 | C004-REQ-312 |
| C001-REQ-812 | C004-REQ-310 |
| C001-REQ-813 | C004-REQ-311 |

CHG-013 modifies no living requirement (its section Requirements, "Delta"), so C010-REQ-501 cites C002-REQ-503 itself.

**What CHG-013 delivers.** The refused words of the git entry (C013-REQ-101), the refusal of words and paths that a shell rewrites
(C013-REQ-102 to C013-REQ-104), and the order of the checks with their reasons (C013-IF-001), each with its corpus cases. CHG-010 builds on
them and repeats none of it in its plan.

**Requirements of CHG-004 and CHG-013 that CHG-010 limits without a Delta.** A Delta that cites a requirement of one of these changes fails
the lint as long as that change is not archived, so the limit stands here and is carried into the living text at the archive of CHG-010.

| Requirement | Limited by |
|---|---|
| C004-REQ-202 (no further re-review after the second one) | C010-REQ-217: on P-01's word, one fix check of the fixed findings that he did not accept, at most once per finding and gate (Q-notticked-01). It is no re-review, and C004-REQ-202 goes on for every other dispatch |
| C004-REQ-502 (review baseline before a critique) | C010-REQ-217: a fix check is no critique in this sense and records no review baseline (C010-IF-012 §2) |
| C013-REQ-101, row 4 (the word `-o`, for all eight read verbs) | C010-REQ-501: the row no longer holds for `git grep`; it stays for the seven others |
| C013-REQ-105 (the reason of the first row that applies) | C010-REQ-506: a row of its own between rows 3 and 4, for a free text that matches its table, with the file form as the way out. C010-REQ-505: the wording of row 3 where no entry of the allowlist admits the command. C010-REQ-501: the list of allowed commands at the end of the message |
| C013-REQ-107, statement 1 in `SAFETY.md` (a word passes once it is quoted as the message says) | C010-REQ-506: for free text the message names the file form, and row 3 refuses a text in quotes too. The sentence that C010-COMP-019 adds says so |

Which other living requirements a scope item touches: `evidence/spec-evidence.md` §2. C004-CON-11 keeps the approval hash
algorithm unchanged for CHG-004; C010-DEC-003 then changes it.

**Scenarios in force whose call or record changes.** They belong to requirements that CHG-010 modifies or limits; their tests change with
them (`../60-architecture/architecture.md` §9.3).

| Scenario in force | What no longer holds | Now |
|---|---|---|
| C001-TS-808 (C001-REQ-807) | a lint finding is waived by its ID alone, `C004-AC-012.2` | the item is `TR-03:C004-AC-012.2`, and the ID alone is refused: C010-REQ-205, C010-REQ-212; C010-TS-218, C010-TS-258 |
| C001-TS-810 (C001-REQ-809) | the waivers stand in the `waivers` lists of `change.md` and `registry.json`, and `TR-15` is waived although the lint does not report it | the waivers stand in the state log, and an item that does not exist is refused: C010-REQ-107, C010-REQ-212; C010-TS-125, C010-TS-241 |
| C001-TS-819 (C001-REQ-817) | a staged `README.md` refuses the gate commit | only staged content of a file that the commit takes does: C010-REQ-411; C010-TS-440, C010-TS-445 |
| C001-TS-908, C001-TS-909 | a defect is added without a role | `--by` is given: C010-REQ-304; C010-TS-311 |
| C007-TS-158, C007-TS-159 | the waiver of `LINT-DEMO-001` is read from `waivers` in `change.md` | it stands in the state log: C010-REQ-107; C010-TS-125 |
| C013-TS-101 (C013-REQ-101), row `git grep -o x` | the command is denied | it is allowed: C010-REQ-501; C010-TS-503 |
| C013-TS-114 (C013-REQ-105), the two Bash rows `git diff --output=$X`, alone and before a pipe | the reason is "git … is not on the allowlist" | the reason names the word `--output=$X`, with the same rule number: C010-REQ-505; C010-TS-517 |
| C013-TS-114 (C013-REQ-105), the PowerShell rows `git log "$x"`, `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001` and the same with `node.exe` | the reason is "git …", "node …" or "node.exe … is not on the allowlist" | the reason names the second word, since entries for PowerShell begin with `git` and with `node` too (`git --version`, `node --version`, the sdd CLI): C010-REQ-505; C010-TS-517. The row `rm *.log` keeps its reason: no entry begins with `rm` |
| C013-TS-120 (C013-REQ-105), row `git log $REF` | the reason is "git … is not on the allowlist" | the reason names the word `log`, as in the row above: C010-REQ-505; C010-TS-517 |
| C013-TS-117 (C013-REQ-105) | the list of allowed commands is the one of commit `b72a877` | the list also holds the git forms and version probes that the caller gets: C010-REQ-501; C010-TS-518 |
| C013-TS-127 (C013-REQ-107), first row on `SAFETY.md` | the statement is complete | it stays true for words that are no free text, and the added sentence stands beside it: C010-REQ-506 |

**Words that PowerShell changes in quotes too.** CHG-013 made `~/x` and `--%` forms of C013-REQ-103 (rows 16 and 17), in quotes or not. Row 2 of
C010-REQ-506 takes them in as it stands.

**Findings of the evidence that the ideation did not name**, with the story that takes each one up:

| Finding (`evidence/spec-evidence.md` §1) | Story |
|---|---|
| F-1 agent tool lists pinned by an archived table | C010-US-601 |
| F-2 per-ID hashes and the review baseline carry no rule number | C010-US-201, C010-US-202 |
| F-3 registry schema closed for defects and waivers | C010-US-103, C010-US-301, C010-US-303, C010-US-304 |
| F-4 one note for all waived items, and no check that an item exists | C010-US-103, C010-US-205 |
| F-5 the usage record of CHG-004 is no pattern for reading the state log | C010-US-104 |
| F-6 post-gate errors are counted from the text of Revise rows | C010-US-305 |
| F-7 the subject of a gate commit is read back as the time of an approval | C010-US-404 |
| F-8 number of new corpus cases (correction of the survey) | none needed |
| F-9 `gh` rows must not reach the generated OpenCode rules or the MCP shell unmarked | C010-US-501 |
