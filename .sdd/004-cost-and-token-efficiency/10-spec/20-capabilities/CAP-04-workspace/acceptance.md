---
id: "C004-CAP-04"
artifact: spec/acceptance
change: "CHG-004"
phase: 10-spec
status: draft
capability: "workspace"
---
# C004-CAP-04 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Test kinds and the fixtures of change 001 (spec fixture, approved fixture,
critic report): `../CAP-02-quality/acceptance.md`. Fixture IDs are examples, not IDs of this repository. Every scenario
here is an untagged CLI test.

**Fix-round edits.** After the named baseline: the statement of `C001-REQ-101` reworded, `C001-TS-103` added in a
fenced block of its own under `C001-AC-101.1`, and the heading block of `C001-REQ-102` removed, all in `10-spec`. The added scenario stands in the block of
`C001-AC-101.1`, so these edits modify that criterion too (C004-IF-004 §2).

## C004-REQ-401

#### C004-AC-401.1 — The n allocations are persisted, then printed one per line in ascending order

```gherkin
Scenario: C004-TS-401 — id next persists first
  Given change 001 whose "ids.json" records the REQ sequence up to 11
  When "sdd id next REQ --change 001" runs
  Then standard output is "C001-REQ-012"
  And "ids.json" records "C001-REQ-012" as allocated
  And a second run prints "C001-REQ-013"
```

```gherkin
Scenario Outline: C004-TS-402 — batch of n IDs
  Given change 001 whose "ids.json" records the REQ sequence up to 11
  When "sdd id next REQ --change 001 --count <n>" runs
  Then standard output is the lines <lines>, in that order
  And "ids.json" records each of them as allocated
  And a following "sdd id next REQ --change 001" prints "<next>"
  Examples:
    | n | lines                                            | next         |
    | 3 | "C001-REQ-012", "C001-REQ-013", "C001-REQ-014"   | C001-REQ-015 |
    | 1 | "C001-REQ-012"                                   | C001-REQ-013 |
```

```gherkin
Scenario: C004-TS-403 — batch skips a tombstoned number
  Given change 001 whose "ids.json" records the REQ sequence up to 11 and "C001-REQ-013" as tombstoned
  When "sdd id next REQ --change 001 --count 3" runs
  Then standard output is the lines "C001-REQ-012", "C001-REQ-014", "C001-REQ-015"
```

```gherkin
Scenario Outline: C004-TS-404 — invalid count refused
  Given change 001 whose "ids.json" records the REQ sequence up to 11
  When "sdd id next REQ --change 001 --count <count>" runs
  Then the command fails with an error naming "--count"
  And standard output holds no ID and "ids.json" is byte-identical to its content before the command
  Examples:
    | count |
    | 0     |
    | -2    |
    | abc   |
```

## C004-REQ-402

#### C004-AC-402.1 — The changed-IDs verb lists added, modified and removed IDs with their linked IDs

```gherkin
Scenario: C004-TS-405 — changes since the last approval
  Given the spec fixture with "10-spec" approved, then the fix-round edits
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then it lists modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103" and removed "C001-REQ-102"
  And for "C001-REQ-101" the linked IDs include "C001-US-101", "C001-NFR-101" and "C001-DOD-001"
  And for "C001-AC-101.1" the linked IDs include "C001-TS-101"
  And no linked ID list holds "C001-AC-101.1", which is itself changed
  And for "C001-REQ-102" the linked IDs include "C001-DOD-002"
  And no linked ID list holds "C001-NFR-102"
```

```gherkin
Scenario Outline: C004-TS-406 — other baselines
  Given the spec fixture with "10-spec" approved and the approval committed, then <setup>, then the fix-round edits
  When the changed-IDs verb runs for "10-spec" against <baseline>
  Then it lists modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103" and removed "C001-REQ-102"
  Examples:
    | setup                                         | baseline                      |
    | no further step                               | the commit of the approval    |
    | "sdd review-baseline 001 10-spec" run         | its review baseline           |
```

```gherkin
Scenario: C004-TS-407 — linked IDs in another phase
  Given the approved fixture, then the statement of "C001-REQ-101" reworded
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then for "C001-REQ-101" the linked IDs include "C001-T-001"
  And they do not include "C001-T-002"
```

```gherkin
Scenario: C004-TS-408 — nothing changed
  Given the spec fixture with "10-spec" approved and no edit since
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then the exit code is 0 and it lists no added, modified or removed ID
```

```gherkin
Scenario: C004-TS-409 — read-only and repeatable
  Given the spec fixture with "10-spec" approved, then the fix-round edits, then one run of the changed-IDs verb for "10-spec" against its last approval
  When the changed-IDs verb runs again with the same arguments
  Then it prints the same output as the first run
  And every file under ".sdd/" is byte-identical to its content before the first run
```

## C004-REQ-403

#### C004-AC-403.1 — `sdd review-baseline` stores the hash of every ID of the phase, replacing an earlier one

```gherkin
Scenario: C004-TS-410 — review baseline of a draft phase
  Given the spec fixture, never approved, after "sdd review-baseline 001 10-spec" ran
  And then the fix-round edits
  When the changed-IDs verb runs for "10-spec" against its review baseline
  Then it lists modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103" and removed "C001-REQ-102", and no other ID
```

```gherkin
Scenario: C004-TS-411 — a new review baseline replaces the earlier one
  Given the spec fixture after "sdd review-baseline 001 10-spec" ran, the statement of "C001-REQ-101" reworded, the command ran again, and the statement of "C001-REQ-102" reworded
  When the changed-IDs verb runs for "10-spec" against its review baseline
  Then it lists modified "C001-REQ-102" and no other ID
```

```gherkin
Scenario: C004-TS-412 — review baseline leaves the approval baseline alone
  Given the spec fixture with "10-spec" approved, the statement of "C001-REQ-101" reworded, then "sdd review-baseline 001 10-spec" run
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then it lists modified "C001-REQ-101"
  And "approvals.json" is byte-identical to its content before "sdd review-baseline 001 10-spec" ran
```

## C004-REQ-404

#### C004-AC-404.1 — A missing baseline is refused with an error that names it

```gherkin
Scenario Outline: C004-TS-413 — missing baseline
  Given the spec fixture with "10-spec" never approved and no review baseline recorded
  When the <verb> runs for "10-spec" against <baseline>
  Then the command fails with an error naming <name>
  And standard output holds no ID and no input pack file of "10-spec" exists
  Examples:
    | verb            | baseline                    | name                              |
    | changed-IDs verb | its last approval          | the approval of "10-spec"         |
    | changed-IDs verb | the commit "0123abc"       | "0123abc"                         |
    | changed-IDs verb | its review baseline        | the review baseline of "10-spec"  |
    | input-pack verb  | its last approval          | the approval of "10-spec"         |
    | input-pack verb  | the commit "0123abc"       | "0123abc"                         |
    | input-pack verb  | its review baseline        | the review baseline of "10-spec"  |
```

```gherkin
Scenario: C004-TS-414 — baseline text shaped like a git option
  Given the spec fixture
  When the changed-IDs verb runs for "10-spec" against the commit "--output=x.txt"
  Then the command fails with an error naming "--output=x.txt"
  And no file "x.txt" exists and no file under ".sdd/" changed
```

## C004-REQ-405

#### C004-AC-405.1 — One input pack holds the changed and linked IDs with file and line, the removed IDs and the open findings

```gherkin
Scenario: C004-TS-415 — pack of a first-pass fix round
  Given the spec fixture with the critic report, after "sdd review-baseline 001 10-spec" ran, then the fix-round edits
  When the input-pack verb runs for "10-spec" against its review baseline
  Then it writes one input pack
  And the pack holds the text, the file and the line of the changed IDs "C001-AC-101.1", "C001-REQ-101" and "C001-TS-103"
  And the text, the file and the line of the linked IDs "C001-US-101", "C001-TS-101", "C001-NFR-101" and "C001-DOD-001"
  And the removed ID "C001-REQ-102"
  And the findings "CR-1" and "CR-2", and not "CR-3"
  And not the text of "C001-NFR-102"
  And not the text of "C001-DOD-002", which is linked only to the removed "C001-REQ-102"
```

```gherkin
Scenario: C004-TS-416 — pack of a revision holds a linked task
  Given the approved fixture with "10-spec" in revision, then the statement of "C001-REQ-101" reworded
  When the input-pack verb runs for "10-spec" against its last approval
  Then the pack holds the text of "C001-T-001" with its file under "20-plan/50-tasks/" and its line
  And not the text of "C001-T-002"
```

```gherkin
Scenario Outline: C004-TS-417 — pack with nothing changed or no critic report
  Given the spec fixture <report>, after "sdd review-baseline 001 10-spec" ran, then <edits>
  When the input-pack verb runs for "10-spec" against its review baseline
  Then it writes one input pack that holds <content>
  Examples:
    | report                  | edits                 | content                                                     |
    | with the critic report  | no edit               | no ID text, and the findings "CR-1" and "CR-2"              |
    | without a critic report | the fix-round edits   | the IDs of C004-TS-415 and no finding                       |
```

## C004-REQ-406

#### C004-AC-406.1 — Input packs stay outside approval hashes, stale checks, the lint and the trace

```gherkin
Scenario: C004-TS-418 — pack after the approval
  Given the approved fixture with no edit since the approvals, then an input pack written for "10-spec" against its last approval
  When "sdd stale check 001" runs
  Then it reports no stale phase
  And "10-spec" and "20-plan" keep the status "approved"
```

```gherkin
Scenario: C004-TS-419 — pack present at the approval
  Given the spec fixture in review, with an input pack written for "10-spec" against its review baseline
  And "sdd gate approve 001 10-spec" succeeded, then the pack file was deleted
  When "sdd stale check 001" runs
  Then it reports no stale phase and "10-spec" keeps the status "approved"
```

```gherkin
Scenario: C004-TS-420 — hand-edited pack
  Given the approved fixture with an input pack written for "10-spec" against its last approval
  And the line "edited by hand" appended to the pack file
  When "sdd stale check 001" runs
  Then it reports no stale phase
```

```gherkin
Scenario: C004-TS-421 — a pack adds no lint finding and no trace node
  Given the spec fixture after "sdd review-baseline 001 10-spec" ran, then the statement of "C001-REQ-101" reworded
  And an input pack written for "10-spec" against its review baseline, which holds the defining blocks of "C001-REQ-101" and its linked IDs
  When "sdd lint 001" runs
  Then it reports no duplicate-definition finding and no finding that names the pack file
  And after "sdd trace 001 --write", "trace.json" holds no node or edge from the pack file
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C004-REQ-401 | TS-402 | TS-401 | TS-402 (n = 1), TS-403 | TS-404 | n/a | n/a | TS-404 (non-numeric count) |
| C004-REQ-402 | TS-405 | TS-406 | TS-407, TS-408 | n/a: a missing baseline is C004-REQ-404, TS-413 | n/a | TS-409 | TS-405 (code-span mention not linked) |
| C004-REQ-403 | TS-410 | TS-412 | TS-411 | n/a: a missing review baseline is C004-REQ-404, TS-413 | n/a | TS-411 (replaced, not added) | n/a: takes only a phase |
| C004-REQ-404 | TS-413 | TS-413 (input-pack verb) | TS-413 (draft phase) | TS-413 | n/a | n/a: refuses before any write | TS-414 |
| C004-REQ-405 | TS-415 | TS-416 | TS-415 (ID linked only to a removed ID), TS-417 | n/a: a missing baseline is C004-REQ-404, TS-413 | n/a | n/a: one pack per dispatch; its name and replacement are set in `50-interfaces/` | n/a: the pack copies text the phase already holds; readers treat it as data (sdd-conventions) |
| C004-REQ-406 | TS-418 | TS-419, TS-421 (lint and trace) | TS-419 (pack present at approval) | n/a: no failure mode | n/a | n/a | TS-420 |

Notes on `n/a`: **authorization** — the sdd CLI has no roles; the refusal of a writing subcommand on an archived change is
C005-REQ-117, unchanged. **concurrency** for C004-REQ-401 — `sdd id next` keeps its read-modify-write without a lock
(rationale of C004-REQ-401); authors do not allocate in parallel calls and parallel authors use their own ID blocks.
