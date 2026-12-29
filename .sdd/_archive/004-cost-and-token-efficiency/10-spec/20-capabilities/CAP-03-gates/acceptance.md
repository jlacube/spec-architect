---
id: "C004-CAP-03"
artifact: spec/acceptance
change: "CHG-004"
phase: 10-spec
status: draft
capability: "gates"
---
# C004-CAP-03 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Test kinds, tags and the fixtures of change 001: `../CAP-02-quality/acceptance.md`.
Fixture IDs are examples, not IDs of this repository.

**Open correction.** The approved fixture after `sdd change revise 001 10-spec --kind correction --reason "retention 45
days"`: `10-spec` in revision, `20-plan` stale.

**Transcript fixture.** Session transcripts in a projects folder handed to the sdd CLI as `50-interfaces/` sets; each
scenario gives the constitution row "Read session usage" of the "## Usage" table. The requests of the `10-spec` window total 1,200,000
tokens (input + cache creation + output), with 9,000,000 cache reads, 80,000 output tokens and 2 h 10 min working time.
"Measured figures" are these four values in the format of `50-interfaces/`.

## C004-REQ-301

#### C004-AC-301.1 — A change that meets the correction criteria takes the correction path

```gherkin
@text
Scenario Outline: C004-TS-301 — correction path for an order <when>
  Given the conductor text
  When the text check reads "/architect:revise" and "gate-protocol"
  Then they state that a change ordered <when> that meets the correction criteria of the glossary is handled by the correction path
  And that the path is one author, no critic and one gate for every affected phase
  Examples:
    | when                    |
    | for an approved phase   |
    | at a gate               |
```

## C004-REQ-302

#### C004-AC-302.1 — What is no correction takes the full revision path

```gherkin
@text
Scenario Outline: C004-TS-302 — full revision path when the order <trigger>
  Given the conductor text
  When the text check reads "/architect:revise" and "gate-protocol"
  Then they state that a change ordered as a correction is handled by the full revision path when it <trigger>
  Examples:
    | trigger                                                                    |
    | adds an ID                                                                 |
    | removes an ID                                                              |
    | adds or changes a behaviour                                                |
    | sets a value that P-01 did not give                                        |
    | fails the correction check of "sdd gate show" after the author's work       |
```

## C004-REQ-303

#### C004-AC-303.1 — The gate summary of an open correction prints the correction check

```gherkin
Scenario Outline: C004-TS-303 — correction check passes when no ID is added or removed
  Given the open correction after <edit>
  When "sdd gate show 001 10-spec" runs
  Then the output holds the correction check "pass"
  Examples:
    | edit                                                                         |
    | "30 days" replaced by "45 days" in "C001-REQ-101" and "C001-T-001"           |
    | the statement of "C001-REQ-101" reworded                                     |
    | the block of "C001-REQ-102" moved above "C001-REQ-101" in the same file      |
```

```gherkin
Scenario Outline: C004-TS-304 — correction check lists added and removed IDs
  Given the open correction after <edit>
  When "sdd gate show 001 10-spec" runs
  Then the correction check lists <listed>
  And it does not read "pass"
  Examples:
    | edit                                                     | listed                      |
    | "C001-TS-103" added under "C001-AC-101.1"                | added "C001-TS-103"         |
    | the heading block of "C001-REQ-102" removed              | removed "C001-REQ-102"      |
    | "C001-T-003" added in the stale phase "20-plan"          | added "C001-T-003"          |
```

```gherkin
Scenario: C004-TS-305 — correction check in the gate summary of a stale phase
  Given the open correction after "C001-TS-103" was added
  When "sdd gate show 001 20-plan" runs
  Then the correction check lists added "C001-TS-103"
```

```gherkin
Scenario Outline: C004-TS-306 — no correction check outside an open correction
  Given the approved fixture <state>, and "C001-TS-103" added
  When "sdd gate show 001 10-spec" runs
  Then the output holds no correction check
  Examples:
    | state                                                                                     |
    | after "sdd change revise 001 10-spec --kind revision --reason \"new export format\""       |
    | after a correction of "10-spec" whose gate approved "10-spec" and "20-plan"               |
    | after the open correction was switched by "sdd change revise 001 10-spec --kind revision --reason \"check failed\"" |
```

```gherkin
Scenario: C004-TS-330 — correction ordered at G3: the plan in review shows the correction check
  Given the approved fixture before its "20-plan" approval, with "20-plan" in review
  And "sdd change revise 001 10-spec --kind correction --reason \"retention 45 days\"" ran, then "30 days" was replaced by "45 days" in "C001-REQ-101" and "C001-T-001"
  When "sdd gate show 001 20-plan" runs
  Then the output holds the correction check "pass"
  And "change.md" gives "10-spec" the status "in-revision" and "20-plan" the status "in-review"
```

## C004-REQ-304

#### C004-AC-304.1 — A correction revises the earliest phase in which the old value stands

```gherkin
@text
Scenario: C004-TS-307 — revise from the earliest affected phase
  Given the conductor text
  When the text check reads "/architect:revise" and "gate-protocol"
  Then they state that a correction runs "sdd change revise <NNN> <phase> --kind correction" on the earliest phase of the change in which the old value stands
```

## C004-REQ-305

#### C004-AC-305.1 — One author replaces the old value in every artifact that states it

```gherkin
@text
Scenario: C004-TS-308 — one author, every place, records kept
  Given the conductor text
  When the text check reads the correction path
  Then it states that one author replaces the old value in every artifact of the change that states it
  And that questions logs and critic reports keep the old value
  And that the conductor is that author when only ideation artifacts state the old value
```

## C004-REQ-306

#### C004-AC-306.1 — No critic while a correction is open

```gherkin
@text
Scenario: C004-TS-309 — correction path without a critic
  Given the conductor text
  When the text check reads the correction path
  Then no step of it dispatches "sdd-critic"
  And it states that the critic is not dispatched while a correction is open
```

```gherkin
@text
Scenario: C004-TS-333 — the critic follows a switch to the full revision path
  Given the conductor text
  When the text check reads the correction path and the full revision path
  Then they state that a correction that fails the correction criteria is switched by "sdd change revise <NNN> <phase> --kind revision", which ends the correction
  And that the full revision path then dispatches "sdd-critic" for its re-review
```

## C004-REQ-307

#### C004-AC-307.1 — The gate of a correction shows the remaining places of the old value

```gherkin
@text
Scenario: C004-TS-310 — remaining places before the gate
  Given the conductor text
  When the text check reads the correction path
  Then it states that P-01 is shown every place of the change where the old value still stands, or told that none is left
  And that questions logs and critic reports are listed as kept
  And that the conductor runs "sdd check <NNN>" before it presents the gate of the correction
```

## C004-REQ-308

#### C004-AC-308.1 — One gate shows the old and new value of the correction and the modified IDs of every affected phase

```gherkin
@text
Scenario: C004-TS-311 — whole diff at one gate
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that the gate of a correction is one gate that shows the old value and the new value of the correction
  And, for every phase in revision or stale, the modified IDs that "sdd changes" lists since that phase's last approval
  And that the phase whose gate was open when P-01 ordered the correction is shown at that same gate
```

## C004-REQ-309

#### C004-AC-309.1 — P-01's one approval re-approves every affected phase in phase order

```gherkin
@text
Scenario: C004-TS-312 — re-approval in phase order with P-01's words
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that after P-01 approves the gate of a correction, the conductor runs "sdd gate approve" for every phase in revision or stale, and for the phase whose gate was open when P-01 ordered the correction, in phase order, with P-01's answer as "--note"
  And that no phase is approved before P-01's answer
```

```gherkin
Scenario: C004-TS-313 — second phase re-approved with the same words
  Given the open correction after "30 days" was replaced by "45 days" in "C001-REQ-101" and "C001-T-001", with no critic report written since the revise command
  And "sdd gate approve 001 10-spec --note \"Approve: 45 days\"" succeeded
  When "sdd gate approve 001 20-plan --note \"Approve: 45 days\"" runs
  Then "20-plan" has the status "approved"
  And the last two Gate log rows hold the words "Approve: 45 days", for G2 and G3
```

```gherkin
Scenario: C004-TS-314 — later phase first is refused
  Given the open correction after "30 days" was replaced by "45 days" in "C001-REQ-101" and "C001-T-001"
  When "sdd gate approve 001 20-plan --note \"Approve: 45 days\"" runs
  Then the command fails naming the predecessor "10-spec" as not approved
  And "20-plan" keeps the status "stale" and the Gate log gains no row
```

```gherkin
Scenario: C004-TS-331 — a correction ordered at G3 ends with one gate that approves both phases
  Given the approved fixture before its "20-plan" approval, with "20-plan" in review
  And "sdd change revise 001 10-spec --kind correction --reason \"retention 45 days\"" ran, then "30 days" was replaced by "45 days" in "C001-REQ-101" and "C001-T-001"
  And "sdd gate approve 001 10-spec --note \"Approve: 45 days\"" succeeded
  When "sdd gate approve 001 20-plan --note \"Approve: 45 days\"" runs
  Then "10-spec" and "20-plan" have the status "approved"
  And the Gate log holds exactly two rows after the Revise row, for G2 and G3, both with the words "Approve: 45 days"
```

## C004-REQ-310

#### C004-AC-310.1 — Revise sets the statuses and logs reason and kind

```gherkin
Scenario Outline: C004-TS-315 — revise with a kind
  Given the approved fixture
  When "sdd change revise 001 10-spec --kind <kind> --reason \"defect D-001\"" runs
  Then "10-spec" has the status "in-revision" and "20-plan" the status "stale"
  And the Gate log has a row with the decision "revise", the reason "defect D-001" and the kind "<kind>"
  Examples:
    | kind       |
    | correction |
    | revision   |
```

```gherkin
@text
Scenario: C004-TS-316 — the revise command passes the kind
  Given the conductor text
  When the text check reads "/architect:revise"
  Then its revise step runs "sdd change revise" with "--kind correction" or "--kind revision", as the correction criteria decide
```

```gherkin
Scenario Outline: C004-TS-317 — only downstream approved phases become stale
  Given the spec fixture with "10-spec" approved and "20-plan" <plan>
  When "sdd change revise 001 <phase> --kind revision --reason \"defect D-002\"" runs
  Then "<phase>" has the status "in-revision"
  And <other>
  Examples:
    | plan     | phase   | other                                     |
    | draft    | 10-spec | "20-plan" keeps the status "draft"        |
    | approved | 20-plan | "10-spec" keeps the status "approved"     |
```

```gherkin
Scenario Outline: C004-TS-318 — kind option: <case>
  Given the approved fixture
  When "sdd change revise 001 10-spec <option> --reason \"defect D-001\"" runs
  Then <outcome>
  Examples:
    | case                   | option     | outcome                                                                                                                       |
    | unknown kind refused   | --kind fix | the command fails with an error naming "--kind" and "fix", and "change.md" is byte-identical to its content before the command |
    | missing kind, revision |            | "10-spec" has the status "in-revision" and the new Gate log row has the decision "revise" and the kind "revision"               |
```

```gherkin
Scenario: C004-TS-319 — reason with a pipe and a line break
  Given the approved fixture
  When "sdd change revise 001 10-spec --kind revision" runs with the reason "a | b" followed by a line break and "c"
  Then the new Gate log row holds the reason "a \| b c"
  And the row has as many cells as the table header
```

```gherkin
Scenario: C004-TS-332 — switch from the correction path to the full revision path
  Given the open correction with the transcript fixture, "Read session usage | yes", and requests of 300,000 tokens after the revise command
  When "sdd change revise 001 10-spec --kind revision --reason \"check failed: C001-TS-103 added\"" runs
  Then the exit code is 0, "10-spec" keeps the status "in-revision" and "20-plan" keeps the status "stale"
  And the Gate log gains one row with the decision "revise", the reason "check failed: C001-TS-103 added" and the kind "revision"
  And ".sdd/usage.jsonl" gains one entry with event "revise", phase "10-spec", kind "correction", opens "revision" and total 300,000
```

## C004-REQ-311

#### C004-AC-311.1 — The gate presents the changed IDs of every re-approved phase and their linked IDs

```gherkin
Scenario Outline: C004-TS-320 — changed IDs and linked IDs per phase in the gate summary
  Given the approved fixture with "10-spec" in revision and "20-plan" stale, and since the approvals "C001-REQ-101" modified, "C001-TS-103" added under "C001-AC-101.1" and "C001-REQ-102" removed in "10-spec", and "C001-T-001" modified in "20-plan"
  When "sdd gate show 001 <phase>" runs
  Then the line "Impact since last approval:" lists <changed>
  And the line "Downstream:" lists the linked IDs, among them <linked>
  Examples:
    | phase   | changed                                                                      | linked                                                       |
    | 10-spec | modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103", removed "C001-REQ-102" | "C001-T-001" and "C001-DOD-001", linked to "C001-REQ-101"; "C001-T-002" and "C001-DOD-002", linked to "C001-REQ-102" |
    | 20-plan | modified "C001-T-001"                                                        | "C001-REQ-101" and "C001-TS-101", linked to "C001-T-001"     |
```

```gherkin
@text
Scenario: C004-TS-321 — impact list of every re-approved phase at the gate
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that the gate of a revision or a correction presents, for every phase it re-approves, the IDs added, modified and removed since that phase's last approval, each with its linked IDs, as "sdd changes" lists them
```

## C004-REQ-312

#### C004-AC-312.1 — The approval writes the record and a Gate log row with its Usage cell

```gherkin
Scenario Outline: C004-TS-322 — approval fields and Usage cell
  Given the spec fixture with "10-spec" in review and the transcript fixture, with "Read session usage" <reading>
  When "sdd gate approve 001 10-spec --note \"ok\" <option>" runs
  Then "change.md" phase "10-spec" has status "approved", an "approved_hash" starting "sha256:", "approved_at" = today and "approved_by" from git user.name
  And the Gate log gains one row with today's date, gate G2, the words "ok", no waiver and the Usage cell <cell>
  Examples:
    | reading                    | option                     | cell                       |
    | "yes"                      |                            | the measured figures       |
    | "yes"                      | --usage "about 1 M"        | the measured figures       |
    | "no"                       | --usage "about 1 M"        | "about 1 M"                |
    | "no"                       |                            | "unavailable"              |
    | absent (no "## Usage" table) |                          | "unavailable"              |
```

```gherkin
Scenario Outline: C004-TS-323 — Usage cell of the approvals in a correction gate
  Given the open correction with the transcript fixture, "Read session usage | yes", and requests of 300,000 tokens after the revise command
  And "30 days" replaced by "45 days" in "C001-REQ-101" and "C001-T-001", and <state>
  When "sdd gate approve 001 <phase> --note \"Approve: 45 days\"" runs
  Then the Usage cell of the new Gate log row is <cell>
  Examples:
    | state                          | phase   | cell                                                            |
    | no phase approved since then   | 10-spec | the measured figures of the window opened by the revise command |
    | "10-spec" approved again       | 20-plan | "unavailable"                                                   |
```

```gherkin
Scenario: C004-TS-324 — usage text with a pipe and a line break
  Given the spec fixture with "10-spec" in review and "Read session usage | no"
  When "sdd gate approve 001 10-spec" runs with "--usage" "a | b" followed by a line break and "c"
  Then the Usage cell of the new row holds "a \| b c"
  And the row has six cells
```

```gherkin
Scenario: C004-TS-325 — refused approval writes nothing
  Given the spec fixture with "10-spec" in review, a new "C001-REQ-103" without acceptance criterion, and the transcript fixture
  When "sdd gate approve 001 10-spec --note \"ok\"" runs
  Then the command fails naming the lint errors
  And "change.md" is byte-identical to its content before the command
```

## C004-REQ-313

#### C004-AC-313.1 — The gate summary prints the measured figures beside the range

```gherkin
Scenario: C004-TS-326 — measured figures and range
  Given the spec fixture with "10-spec" in review, the transcript fixture with "Read session usage | yes", and a usage record holding baseline entries of full changes for "10-spec"
  When "sdd gate show 001 10-spec" runs
  Then the output holds the measured figures of the open "10-spec" window
  And beside them the range exactly as "sdd estimate 001 10-spec" prints it
```

```gherkin
Scenario Outline: C004-TS-327 — no measured figures with usage reading off
  Given the spec fixture with "10-spec" in review and the transcript fixture, with "Read session usage" <reading>
  When "sdd gate show 001 10-spec" runs
  Then the output holds none of the measured figures
  Examples:
    | reading                      |
    | "no"                         |
    | absent (no "## Usage" table) |
```

```gherkin
Scenario Outline: C004-TS-328 — empty window and empty record
  Given the spec fixture with "Read session usage | yes", <requests>, and <record>
  When "sdd gate show 001 10-spec" runs
  Then the output holds <figures>
  And beside them the text that "sdd estimate 001 10-spec" prints, as it prints it
  Examples:
    | requests                                       | record                           | figures                                          |
    | no request since the approval of "00-ideation" | baseline entries of full changes | total 0, cache reads 0, output 0, working time 0 |
    | the transcript fixture                         | an empty usage record            | the measured figures                             |
```

```gherkin
Scenario: C004-TS-329 — no transcript content in the gate summary
  Given the spec fixture with "10-spec" in review and "Read session usage | yes", whose transcripts hold the marker "MARK-7Q2" in a prompt, a tool input, a tool result and an assistant text
  When "sdd gate show 001 10-spec" runs
  Then the output holds no "MARK-7Q2"
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C004-REQ-301 | TS-301 | TS-301 (at a gate) | n/a: the limits are C004-REQ-302 | n/a: a failed correction goes to C004-REQ-302 | TS-301 (one gate, P-01's) | n/a | n/a: misuse of the path is C004-REQ-302, TS-302 |
| C004-REQ-302 | TS-302 | TS-302 (failed check), TS-332 (switch), TS-333 | TS-302 (value not given) | n/a: no failure mode beyond TS-302 | n/a | n/a | TS-302 |
| C004-REQ-303 | TS-303 | TS-305, TS-330 (plan in review at G3) | TS-304 (other phase), TS-306 (after the gate, after a switch) | TS-304 | n/a | n/a | TS-303 (moved block is no removal) |
| C004-REQ-304 | TS-307 | n/a: one rule | n/a: one rule | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-305 | TS-308 | TS-308 (ideation only) | TS-308 (records kept) | n/a: missed places are shown by C004-REQ-307 | n/a | n/a | n/a |
| C004-REQ-306 | TS-309 | TS-313 (approval with no new critic report) | TS-333 (the correction ends at a switch) | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-307 | TS-310 | TS-310 (none left) | TS-310 (records kept) | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-308 | TS-311 | TS-311 (phase whose gate was open) | n/a: one rule | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-309 | TS-312 | TS-313, TS-331 (correction ordered at G3) | TS-313 (stale phase), TS-331 (phase in review) | TS-314 | TS-312 (no approval before P-01) | n/a | n/a |
| C004-REQ-310 | TS-315 | TS-316, TS-318 (missing kind), TS-332 (switch) | TS-317 | TS-318 (unknown kind) | n/a | TS-332 (revise of a phase already in revision) | TS-319 |
| C004-REQ-311 | TS-320 | TS-321 | TS-320 (20-plan) | n/a: a missing baseline is C004-REQ-404 | n/a | n/a | n/a |
| C004-REQ-312 | TS-322 | TS-323 | TS-322 (reading wins over --usage; absent table), TS-323 (closes no window), TS-157 (no transcript folder) | TS-325, TS-158 (failed append) | n/a | n/a: rows are only appended | TS-324 |
| C004-REQ-313 | TS-326 | TS-327 | TS-328 | n/a: no failure mode; an empty record prints the estimate verb's text, TS-328 | n/a | n/a | TS-329 |

Notes on `n/a`: **authorization** — the sdd CLI has no roles and every gate stays P-01's (C004-CON-01); the refusal of a
writing subcommand on an archived change is C005-REQ-117, unchanged. **concurrency/idempotency** — the conductor runs one
correction at a time; gate commands act on one change and phase per call.
