---
id: "C010-IF-004"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-004 — Review file, old report and findings in the input pack

Delta to C001-IF-11 §2 (critic report) and C004-IF-004 §4 (input pack). Provider of the form check and the registration:
C010-COMP-004; of the old reader: C010-COMP-005; of the pack: C010-COMP-008. The critic writes the file (C010-COMP-016).
Consumers: P-01, the conductor, the authors.

## §1 Place and name

`<change>/reviews/<phase>-r<n>.md`, for example `reviews/10-spec-r2.md`. `<n>` is the number of the review within its phase, from 1
and without a leading zero: higher than every registered number of the phase; numbers may be left out. A file that was refused is
written again under the same name. A first critique, a re-review and a fix check have the same form.

**What counts.** A file directly in `reviews/` whose name has exactly this form, with one of the three phase names, is a review file
of that phase. Every other file there, such as `Thumbs.db`, an editor backup or a file in a subfolder, is none: `gate show` names it
in its line `Reviews:`, and it refuses nothing, is read by no rule and goes into no commit. In an old-report change that holds for
every file in `reviews/` (§7).

**Next name.** The pack gives the critic the name of its file (§8): that of the unregistered review file of the phase with the lowest
number above the registered ones, else the highest registered number plus one. So a file left behind under a wrong phase or number is
written over by the next review of that phase. The pack says when the file exists already; the critic then reads it first and takes over
into its own review every finding of it that still holds, so that none is gone without a word. A first critique has no pack: it takes
the number 1, and the same holds for a file that exists there. A file with a number below a registered one can no longer be registered. It
goes on refusing the gate, since it may hold findings that nobody counted, until P-01 or the implementer has looked at it and removed it.

## §2 Example

````markdown
---
artifact: review
change: CHG-010
phase: 10-spec
review: 2
reviewed_ids: [C010-REQ-104, C010-AC-104.1, C010-TS-110, C010-REQ-210]
---
# Review 2 — CHG-010 10-spec

## Findings

### CR-13 — The refusal does not say what happens to the first cause
- **Severity:** major
- **Refs:** C010-REQ-104, C010-AC-104.1
- **Evidence:** "naming each cause" — `10-spec/20-capabilities/CAP-01-quality/requirements.md:45`
- **Why it matters:** an implementer may stop at the first departure, and the critic then needs one run per form error.
- **Suggested fix:** say that all departures of the file are named in one refusal.

## Earlier findings
| Finding | Result | Evidence |
|---|---|---|
| CR-4 | resolved | the statement now names the severity, `10-spec/20-capabilities/CAP-02-gates/requirements.md:104` |
| CR-7 | open | the fix names the marker but not its reference, `10-spec/50-interfaces/gate-delta.md:40` |

## Rubric
| Rubric | Item | Result |
|---|---|---|
| requirements | R1 Singular outcome | pass |
| requirements | R6 Complete | CR-13 |
| requirements | R11 Delta and evidence | n/a: no changed requirement has a delta |

## Why no further findings
Requirements: the four reviewed IDs were read against R1 to R12; the two earlier findings were checked at their places.
````

## §3 Strict form

Rules by number; a refusal names the rule and the line. Code fences count as text of the line that they stand on.

| Rule | Text |
|---|---|
| F1 | The frontmatter holds exactly `artifact: review`, `change`, `phase`, `review` and `reviewed_ids` (`all`, or a list of IDs). `change` is that of the folder; the file name is `<phase>-r<review>.md`; `review` is higher than every registered number of the phase |
| F2 | The sections are `## Findings`, `## Earlier findings`, `## Rubric`, then `## Why no further findings` when the file has fewer than three new findings, then `## Verdict` in `00-ideation`, each once and in this order. One section `## Notes` may follow. No other heading of level 1 or 2 stands below the title |
| F3 | `## Findings` holds the line `none`, or one heading `### CR-<n> — <title>` per new finding and nothing before the first one |
| F4 | `CR-<n>` is used by no other finding of the file and by no registered finding of the phase (§6) |
| F5 | Below its heading a finding holds these five lines and no other, blank lines apart, in this order: `- **Severity:**`, `- **Refs:**`, `- **Evidence:**`, `- **Why it matters:**`, `- **Suggested fix:**`, each with its value on the same line. A second field on a line is part of the value of the first |
| F6 | The value of Severity is exactly `blocker`, `major` or `minor` |
| F7 | Refs holds at least one ID in full form, separated by commas, and each resolves as the lint resolves a reference (TR-12) |
| F8 | Evidence holds at least once a text in double quotes, then ` — `, then a path with a line in backticks (`<path>:<line>`), the path relative to the change folder or to the repository |
| F9 | `## Earlier findings` holds the line `none`, or one table with the head `Finding`, `Result`, `Evidence`, and one row per earlier finding that was checked |
| F10 | The finding of a row is registered in the phase and stands in one row only |
| F11 | The value of Result is exactly `resolved` or `open` |
| F12 | Outside the places of F3 and F9 no line starts with a finding ID, whether as a heading, a list item or a table row |
| F13 | LINT-SEC-001 reports no line of the file. The refusal gives the kind of secret as the lint does, never its text |

The registration names every departure of the file in one refusal, by line. It checks the form only: whether a quote stands at its
place, the critic answers for (C010-REQ-101).

**Fix check** (C010-REQ-217). Its file has `## Findings` with the line `none`, one row in `## Earlier findings` per finding that the
brief names and no other, `reviewed_ids` with the IDs of their Refs, `none` under `## Rubric`, the reason "fix check on P-01's word"
under `## Why no further findings`, and in `00-ideation` the section `## Verdict` as in every review there (F2; C001-REQ-318). Its pack
and its baseline: C010-IF-012 §2.

## §4 What left the file

No Status field and no summary of counts: the state stands in the state log, and the CLI counts (C010-REQ-105). What the rubric
table and the two closing sections hold is unchanged (C001-REQ-711, C001-REQ-712, C001-REQ-318).

## §5 Registration

`sdd review register` (C010-IF-001) refuses with ERR-CLI-024. It adds, in this order, the review entry, one entry `open` per new
finding in the order of the file, and one entry with the result per row of `## Earlier findings`.

**Content hash of a review file:** SHA-256 of its text with a byte order mark dropped and CRLF and CR read as LF. A registered file
is **missing** when no file stands under its name, and **changed** when its content hash differs from the one in the review entry
(C010-REQ-106).

## §6 Finding IDs

Finding IDs run through all reviews of a phase: a re-review goes on with the next free number. They are unique within the phase,
not within the change, so `20-plan` starts at `CR-1` again, and every command names a finding by phase and ID. The numbers need
not be without a gap. The critic reads the next number in its input pack (§8); in a first critique it is `CR-1`.

## §7 Old report

An **old-report change** is found by its files: one of `00-ideation/critic-report.md`, `10-spec/90-critic-report.md` or
`20-plan/90-critic-report.md` exists, and the state log holds no review entry. There:

- The critic writes and completes the report of the phase in the form of C001-IF-11 §2, also for a phase that has none yet.
- Findings, their severity and their state come from `criticFindings()` as before CHG-010 (survey E-01 to E-05).
- **An approved phase is not written to**, since the report is in the hash of rule 1 (C010-IF-005 §1). The state of a finding is changed
  in the report while its phase is open. While the phase is approved, P-01's waiver is an entry of the state log, as always, and any
  other word on a finding of that phase, such as "fixed in the plan", is recorded as a decision there; the report follows when the
  phase is next open. The critic is not sent to an approved phase: a new review of it starts with `change revise`.
- Nothing can be registered, so the check of the review files is left out, and a file in `reviews/` is only named (§1).
- `gate show` adds, for a phase with an old report, the line `Old report <path>: <n> entries not read as written` and one line
  per finding ID, at its first place:

| The old reader | Line |
|---|---|
| read the finding and does not know its status word | `line <n>: <ID> — status word "<word>", read as open` |
| read the finding and does not know its severity, or finds none | `line <n>: <ID> — severity "<value>", in no count` |
| read no finding with the ID, which starts a heading, a list item or a table row outside a code fence | `line <n>: <ID> — no finding read` |

A finding with both faults of the first two rows gets one line with both. A finding without a status is read as open, as before,
and is not named.

**Tables.** When a table row outside a code fence starts with the ID of a finding that the old reader read as open, `gate show` adds,
once per report and without an ID, the line `Old report <path>: has tables that repeat findings counted as open; they are not read`
(C010-REQ-116).

In a change that has a registered review file, a file with the name of an old report is a process log like any other: nothing is
counted from it.

## §8 Findings in the input pack

For a change that is no old-report change, the pack of C004-IF-004 §4 changes in three points; its sections 1 to 3 and its place stay:

1. The frontmatter gains `next_review: reviews/<phase>-r<n>.md` and `next_finding: CR-<n>`, the name (§1) and the first free number
   for the review that the pack is made for. When a file of that name exists, which is then one that nobody registered, the frontmatter
   also has `next_review_exists: true`, and the critic does what §1 says.
2. In section 4 (Open findings) the head line of a finding names its state, and the place is its line in the review file:
   `` `CR-7` — major — open — `reviews/10-spec-r1.md:34` ``. The text of the finding follows as before.
3. A section `## 5. Fixed findings` follows. The head line reads the same with the state `fixed`; a line
   `Changed: <reason> — at <where>` from the latest `fixed` entry stands below it, then the text of the finding; `none` when no
   finding of the phase is fixed.

The pack of an old-report change is written as C004-IF-004 §4 says.
