---
id: "C010-CAP-03"
artifact: spec/acceptance
change: "CHG-010"
phase: 10-spec
status: draft
capability: "tracking-archive"
---
# C010-CAP-03 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Test kinds, wording ("fails", "nothing is written"), questions and the words
text: `../CAP-01-quality/acceptance.md`. The approved and the unnumbered fixture: `../CAP-02-gates/acceptance.md`. Fixture
IDs are examples, not IDs of this repository. Every scenario here is an untagged CLI test. "The revise command" is the
command that `requirements.md` names so; where a step gives neither P-01's words nor a reason, it runs with the conductor's
reason "retention is wrong".

**Task fixture.** The approved fixture with `C001-T-001` at the status `done` (commit "a1b2c3d", note "export added",
completed on 2026-12-08) and `C001-T-002` at the status `blocked` (note "parser done", blocked reason "waiting for the test
account").

**Lite task fixture.** A lite change 004 with `20-plan` approved, whose `plan.md` holds the task sections `C004-T-001` and
`C004-T-002` with the same values.

**Defect fixture.** The approved fixture with one open defect `D-001` on `C001-REQ-101` ("the last row is missing"), reporter
"implementer", with no evidence and no cause.

- **suspected:** `D-001` has the cause "the export drops the last row" with the state `suspected`.
- **confirmed:** `D-001` has that cause with the state `confirmed`, shown by the evidence "run of export.test.ts on
  2026-12-08", which the record holds.

## C010-REQ-301

#### C010-AC-301.1 — One value of a task report is replaced, and everything else stays

```gherkin
Scenario Outline: C010-TS-301 — value replaced without a status
  Given the <fixture>
  When "sdd task set" runs for <task> without a status and with <value>
  Then the report of <task> holds <new>
  And its status stays "<status>", and <kept>
  Examples:
    | fixture           | task         | value                                   | new                                       | status  | kept                                                                        |
    | task fixture      | "C001-T-001" | the commit "3f2a9c1"                    | the commit "3f2a9c1"                      | done    | the note "export added" and the completion date 2026-12-08 are unchanged    |
    | task fixture      | "C001-T-001" | the note "export and header added"      | the note "export and header added"        | done    | the commit "a1b2c3d" and the completion date 2026-12-08 are unchanged       |
    | task fixture      | "C001-T-002" | the reason "waiting for the certificate" | the reason "waiting for the certificate"  | blocked | the note "parser done" is unchanged                                         |
    | task fixture      | "C001-T-002" | the note "parser and writer done"       | the note "parser and writer done"         | blocked | the reason "waiting for the test account" is unchanged                      |
    | lite task fixture | "C004-T-001" | the commit "3f2a9c1"                    | the commit "3f2a9c1"                      | done    | the note "export added" and the completion date 2026-12-08 are unchanged    |
    | lite task fixture | "C004-T-002" | the reason "waiting for the certificate" | the reason "waiting for the certificate"  | blocked | the note "parser done" is unchanged                                         |
```

```gherkin
Scenario: C010-TS-302 — two values in one call
  Given the task fixture
  When "sdd task set" runs for "C001-T-002" without a status, with the note "parser and writer done" and the reason "waiting for the certificate"
  Then its report holds both new values apart from each other, and its status stays "blocked"
```

```gherkin
Scenario Outline: C010-TS-303 — correction in an approved plan, given twice
  Given the <fixture>, after one "sdd task set" for <task> without a status and with the commit "3f2a9c1"
  When the same command runs again
  Then the file of <task> is byte-identical to its content after the first run
  And "sdd stale check" reports no stale phase for that change
  Examples:
    | fixture           | task         |
    | task fixture      | "C001-T-001" |
    | lite task fixture | "C004-T-001" |
```

```gherkin
Scenario: C010-TS-304 — unknown task
  Given the task fixture
  When "sdd task set" runs for "C001-T-099" without a status and with the note "x"
  Then the command fails naming "C001-T-099"
  And nothing is written
```

```gherkin
Scenario Outline: C010-TS-331 — a blocked task goes on
  Given the <fixture>
  When "sdd task set" runs for <task> with the status "in-progress"
  Then the report of <task> holds no blocked reason, and its note stays "parser done"
  Examples:
    | fixture           | task         |
    | task fixture      | "C001-T-002" |
    | lite task fixture | "C004-T-002" |
```

## C010-REQ-302

#### C010-AC-302.1 — An open defect takes evidence and a cause and stays open

```gherkin
Scenario Outline: C010-TS-305 — evidence, cause or both
  Given the defect fixture and the clock at 2026-12-10
  When <given> is given for "D-001" by the author "implementer"
  Then the record of "D-001" in "change.md" holds <held>, each with the author "implementer" and the date 2026-12-10
  And "registry.json" holds the same record, and the status of "D-001" stays "open"
  Examples:
    | given                                                                                                       | held                                                                     |
    | the evidence run "export.test.ts, 2026-12-08, exit code 1"                                                  | that evidence as a run, and no cause                                     |
    | the evidence reading "src/export.ts:41"                                                                     | that evidence as a reading, and no cause                                 |
    | the evidence test "C001-TS-101"                                                                             | that evidence as a test, and no cause                                    |
    | the cause "the export drops the last row" as "suspected"                                                    | that cause with the state "suspected", and no evidence                   |
    | the evidence reading "src/export.ts:41" and the cause "the loop ends one row early" as "confirmed" by it     | the evidence, and the cause with the state "confirmed" and that evidence |
    | the evidence reading "requirements.md:14" and the cause "REQ-101 says 30 days, not 45" as "confirmed" by it  | the evidence, and the cause with the state "confirmed" and that evidence |
```

```gherkin
Scenario: C010-TS-306 — a later cause and a second piece of evidence
  Given the defect fixture, suspected, with the evidence run "export.test.ts, 2026-12-08, exit code 1"
  When the evidence reading "src/export.ts:41" and the cause "the loop ends one row early" as "confirmed" by it are given for "D-001" by the author "conductor"
  Then the record of "D-001" holds both pieces of evidence, each with its own author and date
  And its cause is "the loop ends one row early" with the state "confirmed" and the author "conductor", and "the export drops the last row" is no longer its cause
```

```gherkin
Scenario: C010-TS-307 — other defects unchanged
  Given the defect fixture with a second open defect "D-002"
  When the cause "the export drops the last row" is given for "D-001" as "suspected" by the author "implementer"
  Then the record of "D-002" in "change.md" and in "registry.json" is unchanged
```

## C010-REQ-303

#### C010-AC-303.1 — The failing run stands in its own field and ends no approval

```gherkin
Scenario Outline: C010-TS-308 — failing run recorded
  Given <plan>, with <task> at the status "in-progress" and the note "test written"
  When "sdd task set" runs for <task> with the failing run "C001-TS-101 in the run of 2026-12-10 09:20, exit code 1"
  Then the report of <task> holds that text in the field of the failing run, and the note stays "test written"
  And "sdd stale check" reports no stale phase for that change
  Examples:
    | plan                                                                                        | task         |
    | a full change whose "20-plan" was approved under the numbered rule                          | "C001-T-001" |
    | a full change whose "20-plan" was approved before the update, without a rule number         | "C001-T-001" |
    | a lite change whose "20-plan" was approved under the numbered rule                          | "C004-T-001" |
    | a lite change whose "20-plan" was approved before the update, without a rule number         | "C004-T-001" |
```

```gherkin
Scenario Outline: C010-TS-309 — failing run kept by later calls
  Given the approved fixture, with "C001-T-001" at the status "in-progress" and a failing run in its report
  When "sdd task set" runs for "C001-T-001" with <call>
  Then its report holds <new> and the same failing run
  Examples:
    | call                                             | new                                          |
    | the status "done" and the commit "3f2a9c1"       | the commit "3f2a9c1", the completion date    |
    | the status "blocked" and the reason "waiting"    | the blocked reason "waiting"                 |
    | no status and the note "header added"            | the note "header added"                      |
```

```gherkin
Scenario: C010-TS-310 — task without a failing run
  Given the approved fixture, with "C001-T-001" at the status "in-progress" and no failing run
  When "sdd task set C001-T-001 --status done --commit 3f2a9c1" runs
  Then the exit code is 0, no message names a missing failing run, and "C001-T-001" has the status "done"
```

## C010-REQ-304

#### C010-AC-304.1 — A new defect carries the role that found it

```gherkin
Scenario Outline: C010-TS-311 — reporter is the role
  Given the approved fixture, the git user name "Jerome" and the clock at 2026-12-10
  When "sdd defect add" runs with "C001-REQ-101", the summary "the last row is missing" and the role "<role>"
  Then "change.md" and "registry.json" list the defect "D-001" with "C001-REQ-101", that summary, the reporter "<role>", the date 2026-12-10 and the status "open"
  And the record does not hold "Jerome"
  Examples:
    | role        |
    | implementer |
    | conductor   |
    | P-01        |
```

```gherkin
Scenario Outline: C010-TS-312 — no role given
  Given the approved fixture and the git user name "Jerome"
  When "sdd defect add" runs with "C001-REQ-101", the summary "the last row is missing" and <role>
  Then the command fails with a message that shows the option for the role
  And nothing is written
  Examples:
    | role                   |
    | no role                |
    | an empty role          |
```

```gherkin
Scenario: C010-TS-313 — defects recorded before the update
  Given the approved fixture with the open defect "D-001", recorded before the update with the reporter "Jerome"
  When "sdd defect add" runs with "C001-REQ-102", the summary "header missing" and the role "implementer"
  Then the new defect is "D-002" with the reporter "implementer"
  And "D-001" keeps the reporter "Jerome"
```

## C010-REQ-305

#### C010-AC-305.1 — A confirmed cause without its evidence is refused

```gherkin
Scenario Outline: C010-TS-314 — confirmed without evidence
  Given the defect fixture, <record>
  When the cause "the export drops the last row" is given for "D-001" as "confirmed" with <reference>
  Then the command fails naming the missing evidence
  And nothing is written
  Examples:
    | record                                                  | reference                                                    |
    | with no evidence                                        | no reference to evidence                                     |
    | with the evidence reading "src/export.ts:41"            | no reference to evidence                                     |
    | with the evidence reading "src/export.ts:41"            | a reference to a piece of evidence that the record lacks     |
    | suspected                                               | no reference to evidence                                     |
```

```gherkin
Scenario Outline: C010-TS-315 — accepted beside it
  Given the defect fixture with the evidence reading "src/export.ts:41"
  When the cause "the export drops the last row" is given for "D-001" as "<state>" with <reference>
  Then the exit code is 0 and the cause of "D-001" has the state "<state>"
  Examples:
    | state     | reference                                          |
    | confirmed | a reference to that reading                        |
    | suspected | no reference to evidence                           |
```

## C010-REQ-306

#### C010-AC-306.1 — A revision on an unconfirmed cause needs P-01's word for it

```gherkin
Scenario Outline: C010-TS-316 — revision refused
  Given the defect fixture, <cause>
  When "<command>" runs for "<phase>" with the kind "<kind>" and names "D-001", without P-01's words
  Then the command fails naming "D-001" and <state>
  And nothing is written
  Examples:
    | cause                                                              | command            | phase   | kind       | state                            |
    | suspected                                                          | sdd change revise  | 10-spec | revision   | its cause as "suspected"         |
    | suspected                                                          | sdd change revise  | 20-plan | revision   | its cause as "suspected"         |
    | suspected                                                          | sdd change revise  | 10-spec | correction | its cause as "suspected"         |
    | suspected                                                          | sdd gate record    | 10-spec | revision   | its cause as "suspected"         |
    | with no cause                                                      | sdd change revise  | 10-spec | revision   | that no cause is stated          |
    | confirmed, after which a new cause was given as "suspected"        | sdd change revise  | 20-plan | revision   | its cause as "suspected"         |
```

```gherkin
Scenario Outline: C010-TS-317 — revision without P-01's word
  Given the defect fixture, <cause>
  When the revise command runs for "<phase>" and names "D-001", without P-01's words
  Then "<phase>" has the status "in-revision"
  And the state log gains no entry with P-01 as author
  Examples:
    | cause     | phase       |
    | confirmed | 10-spec     |
    | confirmed | 20-plan     |
    | suspected | 00-ideation |
```

```gherkin
Scenario Outline: C010-TS-318 — revision with P-01's word
  Given the defect fixture, suspected, with <state>
  When the revise command runs for "10-spec" and names "D-001", with P-01's words "Yes, revise it on the suspicion" and the source <source>
  Then "10-spec" has the status "in-revision" and "20-plan" the status "stale"
  And the state log holds a decision entry that names "D-001" and "10-spec", with P-01 as author, these words and the source <source>
  Examples:
    | state                                                                       | source      |
    | "Q-risk-01" logged with an answer                                           | "Q-risk-01" |
    | "10-spec" set to "in-review" and its gate being recorded with Revise        | G2          |
```

```gherkin
Scenario Outline: C010-TS-319 — P-01's word incomplete
  Given the defect fixture, suspected
  When the revise command runs for "10-spec" and names "D-001", with <word>
  Then the command fails naming <missing>
  And nothing is written
  Examples:
    | word                                                                   | missing                     |
    | the words "Yes" and no source                                          | the source                  |
    | the source "Q-risk-01" and no words                                    | P-01's words                |
    | the words "Yes" and the source "Q-late-02", logged without an answer   | the answer of "Q-late-02"   |
    | the conductor's reason "P-01 agreed" only                              | "D-001" and P-01's words    |
```

```gherkin
Scenario Outline: C010-TS-332 — the gate is a source only while it is open
  Given the defect fixture, suspected, with "10-spec" <state>
  When "sdd gate record 001 10-spec --decision revise" runs, names "D-001" and gives P-01's words "go"
  Then <outcome>
  Examples:
    | state                                             | outcome                                                                                                        |
    | approved                                          | the command fails naming gate G2 as not open and the status "approved", and nothing is written                 |
    | "in-revision" by a revise of the kind "revision"  | the command fails naming gate G2 as not open and the status "in-revision", and nothing is written              |
    | "in-revision" by a revise of the kind "correction" | "10-spec" keeps the status "in-revision", and the decision entry holds the words "go" and the source G2       |
    | "in-review"                                       | "10-spec" has the status "in-revision", and the decision entry holds the words "go" and the source G2          |
```

```gherkin
Scenario: C010-TS-320 — the word holds for one revision
  Given the defect fixture, suspected, after a revision of "10-spec" with P-01's words and the approval of "10-spec" and "20-plan" that followed
  When the revise command runs for "20-plan" and names "D-001", without P-01's words
  Then the command fails naming "D-001" and its cause as "suspected"
  And nothing is written
```

```gherkin
Scenario: C010-TS-321 — two defects, one unconfirmed
  Given the defect fixture, confirmed, with a second open defect "D-002" whose cause is "suspected"
  When the revise command runs for "10-spec" and names "D-001" and "D-002", without P-01's words
  Then the command fails naming "D-002" and its cause as "suspected", and not "D-001"
  And nothing is written
```

```gherkin
Scenario: C010-TS-322 — words with line breaks and special characters
  Given the defect fixture, suspected
  When the revise command runs for "10-spec" and names "D-001", with the words text as a file and the source "Q-risk-01"
  Then the decision entry holds the two lines of the words text character for character
  And the new Gate log row stands on one line and has six cells
```

```gherkin
Scenario Outline: C010-TS-330 — closed or unknown defect
  Given the defect fixture, confirmed, with a second defect "D-002", which is closed
  When the revise command runs for "10-spec" and names <defects>, with P-01's words "Yes" and the source "Q-risk-01"
  Then the command fails naming <named>, and not "D-001"
  And nothing is written
  Examples:
    | defects               | named              |
    | "D-002"               | "D-002" as closed  |
    | "D-001" and "D-002"   | "D-002" as closed  |
    | "D-009"               | "D-009" as unknown |
```

```gherkin
Scenario: C010-TS-323 — changed state log stops the revision that needs an entry
  Given the defect fixture, suspected, whose state log lost its first entry by an editor
  When the revise command runs for "10-spec" and names "D-001", with the words "Yes" and the source "Q-risk-01"
  Then the command fails naming the state log
  And nothing is written, so "10-spec" keeps the status "approved" and the Gate log gains no row
```

## C010-REQ-307

#### C010-AC-307.1 — With an open defect, a revision says whether a defect causes it

```gherkin
Scenario Outline: C010-TS-324 — no word on the open defects
  Given the defect fixture, suspected, with a second open defect "D-002" whose cause is "confirmed" and a third open defect "D-003" without a cause
  When "<command>" runs for "<phase>" with the reason "new export format" and no word on a defect
  Then the command fails listing "D-001" as "suspected", "D-002" as "confirmed" and "D-003" as without a stated cause
  And nothing is written
  Examples:
    | command           | phase   |
    | sdd change revise | 10-spec |
    | sdd change revise | 20-plan |
    | sdd gate record   | 10-spec |
```

```gherkin
Scenario Outline: C010-TS-325 — revisions that pass
  Given <state>
  When the revise command runs for "<phase>" with the reason "new export format" and <word>
  Then "<phase>" has the status "in-revision"
  Examples:
    | state                                                                                | phase       | word                                                   |
    | the defect fixture, suspected                                                        | 10-spec     | the statement that no defect causes the revision       |
    | the defect fixture, confirmed                                                        | 10-spec     | "D-001" named as the cause of the revision             |
    | the defect fixture with "D-001" closed                                               | 10-spec     | no word on a defect                                    |
    | the approved fixture without a defect                                                | 20-plan     | no word on a defect                                    |
    | the defect fixture, suspected                                                        | 00-ideation | no word on a defect                                    |
    | the approved fixture, and a change 002 with an open defect                           | 10-spec     | no word on a defect                                    |
```

## C010-REQ-308

#### C010-AC-308.1 — The row of the revision names each defect that causes it

```gherkin
Scenario Outline: C010-TS-326 — defects in the text of the row
  Given the defect fixture, confirmed, with a second open defect "D-002" whose cause is "confirmed"
  When the revise command runs for "10-spec" with the reason "retention is wrong" and <word>
  Then the new Gate log row has the decision "revise", and its text holds "retention is wrong" and <ids>
  And the row has six cells, and the usage cell is the last one
  And <count> defects of the change count as post-gate errors by the method of C004-NFR-301
  Examples:
    | word                                                | ids                              | count |
    | "D-001" named as the cause                          | "D-001" and not "D-002"          | 1     |
    | "D-001" and "D-002" named as the cause              | "D-001" and "D-002"              | 2     |
    | the statement that no defect causes the revision    | neither "D-001" nor "D-002"      | 0     |
```

```gherkin
Scenario: C010-TS-327 — second revision for the same defect
  Given the defect fixture, confirmed, after a revision of "10-spec" that "D-001" caused
  When the revise command runs again for "10-spec" and names "D-001"
  Then the Gate log holds two Revise rows whose text holds "D-001"
  And "D-001" counts once as a post-gate error by the method of C004-NFR-301
```

## C010-REQ-309

#### C010-AC-309.1 — A call without a status and without a value that fits is refused

```gherkin
Scenario Outline: C010-TS-328 — call without a status refused
  Given the <fixture>
  When "sdd task set" runs for <task> without a status and with <value>
  Then the command fails naming <cause>
  And nothing is written
  Examples:
    | fixture           | task         | value                                      | cause                                                |
    | task fixture      | "C001-T-001" | the reason "waiting"                       | that a reason without a status needs a blocked task  |
    | task fixture      | "C001-T-001" | the note "x" and the reason "waiting"      | that a reason without a status needs a blocked task  |
    | lite task fixture | "C004-T-001" | the reason "waiting"                       | that a reason without a status needs a blocked task  |
    | task fixture      | "C001-T-002" | no value                                   | that a status or a value is missing                  |
```

## C010-REQ-310

#### C010-AC-310.1 — Evidence or a cause for a defect that takes none is refused

```gherkin
Scenario Outline: C010-TS-329 — evidence or cause refused
  Given the defect fixture with a second defect "D-002", which is closed
  When <given> is given for "<defect>" by the author "implementer"
  Then the command fails naming <cause>
  And nothing is written
  Examples:
    | defect | given                                                          | cause                                      |
    | D-002  | the evidence reading "src/export.ts:41"                        | "D-002" as closed                          |
    | D-002  | the cause "the export drops the last row" as "suspected"       | "D-002" as closed                          |
    | D-009  | the evidence reading "src/export.ts:41"                        | "D-009" as unknown                         |
    | D-001  | neither evidence nor a cause                                   | that evidence or a cause is missing        |
    | D-001  | the cause "the export drops the last row" without a state      | that the state of the cause is missing     |
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C010-REQ-301 | TS-301 | TS-301 (lite), TS-302 | TS-303 (approved plan), TS-331 (reason goes with the block) | TS-304; a call without a value is C010-REQ-309 | n/a | TS-303 | n/a: special characters in a note are C010-REQ-401 and C010-NFR-301 |
| C010-REQ-302 | TS-305 | TS-305 (evidence, cause, both) | TS-306, TS-307 | n/a: refusals are C010-REQ-305, TS-314, and C010-REQ-310, TS-329 | n/a: whoever investigates states the cause (C010-DEC-005) | TS-306 (second call adds evidence and replaces the cause) | n/a: whether the evidence shows the cause, the sdd CLI cannot judge (C010-REQ-305, Rationale) |
| C010-REQ-303 | TS-308 | TS-308 (lite), TS-309 | TS-308 (plan approved before the update), TS-310 (no failing run) | n/a: an unknown task is refused as in TS-304 | n/a | n/a | n/a: a recorded claim of the implementer, with no check in this change (C010-US-302, Out of scope) |
| C010-REQ-304 | TS-311 | TS-311 (each role) | TS-313 | TS-312 | n/a: the role is a recorded claim (C010-NG-07) | n/a: each call adds a defect, as today | TS-312 (no fallback to the git user) |
| C010-REQ-305 | TS-315 | TS-315 (suspected) | TS-314 (evidence present but not named) | TS-314 | n/a | n/a | TS-314 (reference to evidence that the record lacks) |
| C010-REQ-306 | TS-318 | TS-317, TS-318 (Revise at a gate), TS-332 (gate of a correction) | TS-316 (no cause, cause set back to suspected), TS-320, TS-321 | TS-316, TS-319, TS-323, TS-330, TS-332 | TS-318, TS-319, TS-332 (P-01's word, open gate) | TS-320 | TS-319 (conductor claims P-01's consent), TS-322 |
| C010-REQ-307 | TS-325 | TS-325 (defect named, none causes it) | TS-325 (closed defect, other change, ideation) | TS-324 | n/a | n/a | TS-324 (defect left out) |
| C010-REQ-308 | TS-326 | TS-326 (two defects) | TS-326 (no defect causes it) | n/a: a refused revision writes no row, TS-316 | n/a | TS-327 | n/a: the sdd CLI writes the IDs itself |
| C010-REQ-309 | TS-328 | TS-328 (lite) | TS-328 (a valid note beside the reason) | TS-328 | n/a | n/a: nothing is written | n/a: takes values only |
| C010-REQ-310 | TS-329 | TS-329 (evidence, cause) | TS-329 (cause without a state) | TS-329 | n/a | n/a: nothing is written | n/a: a claim about the evidence is C010-REQ-305 |

Notes on `n/a`: **authorization** — the sdd CLI has no roles; the refusal of a writing subcommand on an archived change is
C005-REQ-117, unchanged. **concurrency/idempotency** — one session writes `change.md` and a task file at a time (C001-CON-11,
in force for these files by C010-REQ-112, Rationale).
