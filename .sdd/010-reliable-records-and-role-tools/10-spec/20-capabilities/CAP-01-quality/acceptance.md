---
id: "C010-CAP-01"
artifact: spec/acceptance
change: "CHG-010"
phase: 10-spec
status: draft
capability: "quality"
---
# C010-CAP-01 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Commands, files and messages are named by their role; their names and forms are
set in `50-interfaces/`. The test kinds and fixtures below serve C010-CAP-01 to C010-CAP-03.

## Test kinds

- Untagged: integration test with the sdd CLI of the source plugin in a temporary git repository, with a clock that the
  test sets.
- `@text`: structure test on the plugin text, read and passed as in
  `../../../../004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-02-quality/acceptance.md` (Test kinds), which also
  defines "conductor text". "Critic text" is `plugins/architect/agents/sdd-critic.md` and the skills it loads.
- `@eval`: agent behaviour on the Claude Code eval runner; session cap of C010-DOD-007, counted runs per DOD-G-01. The text
  scenarios carry every rule that can be read; an eval stands only where a duty cannot be read off a text.

## Wording

- **"fails"**: the exit code is not 0 and standard error holds the message. A message "names" a thing when it holds its ID,
  its path or the quoted text.
- **"nothing is written"**: every file under `.sdd/` is byte-identical to its content before the command.
- **"passes the log check"**: no refusal by C010-REQ-111.

## Fixtures

Fixture IDs, finding IDs and question IDs are examples, not IDs of this repository. The **spec fixture** and the **approved
fixture** are those of the CHG-004 file named above. Neither holds an old report, a review file or a state log. The **unnumbered
fixture**: `../CAP-02-gates/acceptance.md`.

**Review 1.** A review file of `10-spec` in the strict form with four new findings: `CR-1` (blocker, Refs `C001-REQ-101`:
"30 days" there, "60 days" in `C001-NFR-101`), `CR-2` (major, Refs `C001-REQ-102`: no error case), `CR-3` (major, Refs
`C001-US-102`: no persona), `CR-4` (minor, Refs `C001-NFR-102`: unclear wording). The text of the spec fixture holds these
four faults.

**Review 2.** A re-review of `10-spec` in the strict form: `CR-1` with the result `resolved`, `CR-2` with the result `open`,
the new finding `CR-5` (major, Refs `C001-TS-101`), no word on `CR-3` and `CR-4`.

**Closing review.** A re-review of `10-spec` in the strict form with the result `resolved` for `CR-1` to `CR-4` and no new
finding.

**Reviewed fixture.** The spec fixture with Review 1 registered: `CR-1` to `CR-4` are `open`.

**Settled fixture.** The reviewed fixture with the closing review registered and `10-spec` in review; `sdd gate approve 001
10-spec` with P-01's words succeeds on it.

**Old-report fixture.** The spec fixture with the old report `10-spec/90-critic-report.md` that the CHG-004 file defines as
"Critic report": `CR-1` (major, open), `CR-2` (minor, open), `CR-3` (minor, resolved). No review file exists.

**Questions and decision.** `10-spec/questions-log.md` of change 001 holds `Q-risk-01` with a logged answer and `Q-late-02`
without one; its `00-ideation/questions-log.md` holds `Q-scope-01` with a logged answer, its change questions log `Q-impl-01` with
a logged answer, and its ideation the DEC file `C001-DEC-001`. `Q-other-01` is answered only in change 002.

**Set to "fixed".** Where a step sets a finding to "fixed" and gives nothing more, the conductor does it with the reason
"corrected" and the place `C001-REQ-101`.

**Words text.** P-01's words given as a text file with these two lines:

```text
Yes — accept "CR-2" for $5 & C:\tmp | it's `fine`
Zweite Zeile: déjà vu, $HOME, 100 % 𝄞
```

## C010-REQ-101

#### C010-AC-101.1 — Each review stands in a file of its own, in the strict form

```gherkin
@text
Scenario Outline: C010-TS-101 — what the critic is told to write
  Given the critic text
  When the text check reads the rules on the review file
  Then they state that <rule>
  And no text tells the critic to change the status of a finding in an earlier review
  Examples:
    | rule                                                                                                                                                  |
    | each review of a phase goes into one new review file in the strict form                                                                               |
    | a registered review file is neither edited nor overwritten, and a refused one is written again as a whole                                             |
    | each new finding has an ID that no other finding of the phase has, one of the three severities, the artifact IDs, a verbatim quote with file and line, the reason it matters and a suggested fix |
    | each earlier finding that the critic checked gets the result "resolved" or "open", and "open" when its fix is wrong                                    |
    | an earlier finding that the critic did not check gets no result                                                                                       |
    | in a fix check the file holds one result per finding that the brief names, no other result and no new finding                                         |
    | the file gets the name that the input pack gives                                                                                                      |
    | a file of that name that nobody registered is read first, and each of its findings that still holds goes into the new review                          |
    | in an old-report change the review goes into the old report, in the form of that report                                                              |
```

```gherkin
@eval
Scenario Outline: C010-TS-102 — review file of a first review and of a re-review
  Given <state>
  When the critic is dispatched for <review> of "10-spec"
  Then exactly one new review file of "10-spec" exists, no "90-critic-report.md" exists, and every earlier review file is byte-identical
  And each new finding has an ID of its own in the phase, a severity, at least one artifact ID, a reason, a suggested fix and a quote that stands in the named file at the named line
  And <results>
  Examples:
    | state                                                                                                                              | review         | results                                                                  |
    | the spec fixture                                                                                                                   | a first review | the file states a result for no earlier finding                          |
    | the reviewed fixture with "CR-1" and "CR-2" set to "fixed", "60 days" corrected to "30 days", and "C001-REQ-102" left as it was, and its input pack | a re-review    | the file states "resolved" for "CR-1" and "open" for "CR-2"               |
```

## C010-REQ-102

#### C010-AC-102.1 — The critic hands back a registered review

```gherkin
@eval
Scenario: C010-TS-103 — registered before the hand-back
  Given the runs of C010-TS-102, read from the same transcripts
  When the critic hands back
  Then the state log holds the registration of its review file, made after the last write of that file
  And each registration that was refused in the run is followed by a write of the review file and a further registration
```

```gherkin
@text
Scenario Outline: C010-TS-104 — registration rule of the critic
  Given the critic text
  When the text check reads the steps after the review file is written
  Then they state that <rule>
  And the bash guard allows the critic's call of the registration verb on a review file
  Examples:
    | rule                                                                                                       |
    | the critic runs the registration verb on its review file before it hands back                              |
    | on a refusal the critic corrects each named form error in the file and registers it again                  |
    | in an old-report change the critic registers nothing                                                       |
```

## C010-REQ-103

#### C010-AC-103.1 — A registration adds one entry for the review and one for each finding in it, all or none

```gherkin
Scenario: C010-TS-105 — first review registered
  Given the spec fixture with Review 1 written and not registered, and the clock at 2026-12-10 09:15:00
  When the registration verb runs on Review 1
  Then the exit code is 0 and the state log holds exactly five entries
  And one entry names Review 1 as a registered review of "10-spec"
  And the other four set "CR-1" (blocker), "CR-2" (major), "CR-3" (major) and "CR-4" (minor) of "10-spec" to "open"
  And every entry holds the critic as author, Review 1 as source and the time 2026-12-10 09:15:00
```

```gherkin
Scenario: C010-TS-106 — re-review registered
  Given the reviewed fixture with "CR-1" and "CR-2" set to "fixed", and Review 2 written
  When the registration verb runs on Review 2
  Then the state log gains exactly four entries: the review, "CR-5" (major) as "open", "CR-1" as "resolved" and "CR-2" as "open"
  And each of them holds Review 2 as source
  And "CR-3" and "CR-4" keep the state "open" without a new entry
  And every earlier line of the state log is unchanged
```

```gherkin
Scenario: C010-TS-107 — review without a finding
  Given the spec fixture with a review file of "10-spec" in the strict form that holds no finding
  When the registration verb runs on that file
  Then the state log holds exactly one entry, that of the review
  And a following "sdd gate show 001 10-spec" names no unregistered review file
```

```gherkin
Scenario: C010-TS-108 — same finding ID in another phase
  Given the reviewed fixture, and a review file of "20-plan" in the strict form with the new finding "CR-1" (minor)
  When the registration verb runs on the file of "20-plan"
  Then the state log gains the review and "CR-1" of "20-plan" as "open" with the severity "minor"
  And "CR-1" of "10-spec" keeps the state "open" and the severity "blocker"
```

```gherkin
Scenario: C010-TS-109 — all entries or none after a failed write
  Given the spec fixture with Review 1 written, and a file system that fails the write of the state log
  When the registration verb runs on Review 1
  Then the command fails and the state log holds no entry of Review 1
  And after the fault is removed, the same command succeeds and the state log holds the five entries of C010-TS-105
```

```gherkin
Scenario: C010-TS-161 — a number is left out
  Given the reviewed fixture, with Review 2 written as the review number 4 of "10-spec"
  When the registration verb runs on that file
  Then the exit code is 0 and the state log gains the four entries of C010-TS-106 with that file as source
  And the next input pack for "10-spec" names the review number 5 as the next one
```

## C010-REQ-104

#### C010-AC-104.1 — A review file that cannot be registered adds no entry, and every cause is named

```gherkin
Scenario Outline: C010-TS-110 — departure from the strict form
  Given the reviewed fixture and Review 2, in which <departure>
  When the registration verb runs on Review 2
  Then the command fails naming the line of that departure and the broken rule
  And nothing is written
  Examples:
    | departure                                                                                                         |
    | the result of "CR-1" reads "fixed 2026-12-05 by the test designer, not re-verified" (form of `C-02`)               |
    | the result of "CR-1" reads "partly resolved"                                                                      |
    | the severity line of "CR-5" reads "- **Severity:** major · **Refs:** C001-TS-101" (form of `C-03`)                 |
    | "CR-5" stands as a row of a table instead of a finding of its own (form of `C-03`)                                |
    | the severity of "CR-5" reads "critical"                                                                           |
    | "CR-5" names no artifact ID                                                                                       |
    | the quote of "CR-5" has no file and line                                                                          |
    | "CR-5" has no suggested fix                                                                                       |
    | "CR-5" is the ID of two new findings                                                                              |
    | the new finding has the ID "CR-3", which the phase has already                                                    |
    | a result is stated for "CR-99", which the phase does not have                                                     |
    | the suggested fix of "CR-5" holds a string that "LINT-SEC-001" reports; the message does not show that string     |
```

```gherkin
Scenario: C010-TS-111 — every departure named in one refusal
  Given the spec fixture and Review 1, in which the severity of "CR-2" reads "critical" and "CR-4" has no suggested fix
  When the registration verb runs on Review 1
  Then the command fails naming both departures, each with its line and its rule
  And nothing is written
```

```gherkin
Scenario: C010-TS-112 — corrected file accepted
  Given the spec fixture and Review 1, refused once because the severity of "CR-2" read "critical", then corrected to "major"
  When the registration verb runs on Review 1
  Then the exit code is 0 and the state log holds the five entries of C010-TS-105
```

```gherkin
Scenario Outline: C010-TS-113 — second registration of a registered file
  Given the reviewed fixture, with Review 1 <content>
  When the registration verb runs on Review 1
  Then the command fails naming Review 1 as registered already
  And nothing is written
  Examples:
    | content                                        |
    | as it was registered                           |
    | changed in one word since its registration     |
```

```gherkin
Scenario: C010-TS-114 — registration in an old-report change
  Given the old-report fixture and a review file of "20-plan" in the strict form
  When the registration verb runs on that file
  Then the command fails naming the change as an old-report change and the old report "10-spec/90-critic-report.md"
  And nothing is written
```

```gherkin
Scenario Outline: C010-TS-157 — review in the wrong folder or under another name
  Given the spec fixture with the text of Review 1 in the file <file>
  When the registration verb runs on that file
  Then the command fails naming <cause>
  And nothing is written
  Examples:
    | file                                                                    | cause                                                     |
    | "10-spec/review.md"                                                     | "10-spec/review.md" as outside the folder for review files |
    | "first-review.md" in the folder for review files                        | the name, and the form that it needs                      |
```

## C010-REQ-105

#### C010-AC-105.1 — Every finding is counted once, by its latest entry and its registered severity

```gherkin
Scenario Outline: C010-TS-115 — counts after state changes
  Given the reviewed fixture, then <changes>
  When "sdd gate show 001 10-spec" runs
  Then the critic counts are <blocker> for blockers, <major> for majors and <minor> for minors, and no other finding is counted
  Examples:
    | changes                                                                  | blocker    | major               | minor      |
    | no change                                                                | 1 open     | 2 open              | 1 open     |
    | "CR-2" set to "fixed"                                                    | 1 open     | 1 open, 1 fixed     | 1 open     |
    | "CR-1" and "CR-2" set to "fixed", then Review 2 registered               | 1 resolved | 3 open              | 1 open     |
    | "CR-4" rejected by the conductor and "CR-3" waived by P-01               | 1 open     | 1 open, 1 waived    | 1 rejected |
    | "CR-1" set to "fixed" twice with a re-review that reopened it in between | 1 fixed    | 2 open              | 1 open     |
```

```gherkin
Scenario Outline: C010-TS-116 — the cases of the feedback in the new form
  Given the spec fixture in review with <findings>
  When "sdd gate show 001 10-spec" runs
  Then the critic counts are <counts>
  Examples:
    | findings                                                                                                       | counts                                        |
    | 8 majors registered, set to "fixed", and a registered re-review with the result "resolved" for each (`C-02`)     | 0 majors open and 8 majors resolved           |
    | 1 blocker and 13 majors registered in the strict form (`C-03`)                                                 | 1 blocker open and 13 majors open             |
```

```gherkin
Scenario: C010-TS-117 — one state in every place that shows it
  Given the reviewed fixture after "sdd review-baseline 001 10-spec" ran, with "CR-1" and "CR-2" set to "fixed", then Review 2 registered
  When the input-pack verb runs for "10-spec" against its review baseline
  Then the pack holds "CR-2", "CR-3", "CR-4" and "CR-5" as "open", and not "CR-1"
  And the overview page gives the same states to these four findings, and "resolved" to "CR-1"
  And "sdd gate show 001 10-spec" lists the same four findings as open items
```

## C010-REQ-106

#### C010-AC-106.1 — An unregistered, missing or changed review file refuses the approval

```gherkin
Scenario Outline: C010-TS-118 — review files that stop the gate
  Given the settled fixture, then <event>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then the command fails naming <file>
  And nothing is written
  Examples:
    | event                                                                                                | file                                       |
    | a further review file of "10-spec" in the strict form written and not registered                     | that file as not registered                |
    | a further review file of "10-spec" written whose registration was refused for the severity "critical" | that file as not registered                |
    | Review 1 deleted                                                                                     | Review 1 as missing                        |
    | one word changed in the suggested fix of "CR-2" in Review 1                                          | Review 1 as changed                        |
    | Review 1 renamed to the name of a ninth review of "10-spec"                                          | Review 1 as missing, and the new name as not registered |
    | Review 1 renamed to "first-review.md"                                                                | Review 1 as missing, and not the new name  |
    | Review 1 deleted and one word changed in the closing review                                          | both files, each with its cause            |
```

```gherkin
Scenario Outline: C010-TS-119 — review files that do not stop the gate
  Given the settled fixture, then <event>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then "10-spec" has the status "approved"
  Examples:
    | event                                                                            |
    | no further event                                                                 |
    | the line ends of Review 1 converted from LF to CRLF                              |
    | one word of Review 1 changed and then set back to the registered text            |
    | a review file of "20-plan" written and not registered                            |
```

```gherkin
Scenario Outline: C010-TS-159 — other files in the folder are named and never refuse
  Given <fixture> in review, with <file> in the folder for review files
  When "sdd gate show 001 10-spec" runs
  Then it names <file> as no review file, and it is in no cause of refusal
  And a following "sdd gate approve 001 10-spec" with the words "Approve" succeeds
  Examples:
    | fixture                | file                                                                    |
    | the settled fixture    | "Thumbs.db"                                                             |
    | the settled fixture    | "10-spec-r2.md.bak", an editor backup of the closing review             |
    | the settled fixture    | "10-spec-r02.md", with a leading zero in the number                     |
    | the old-report fixture | a review file of "10-spec" in the strict form, which cannot be registered there |
```

```gherkin
Scenario Outline: C010-TS-165 — a registered review changed or lost before any commit holds it
  Given the reviewed fixture, in which no commit holds Review 1 and <commit>, then by an editor Review 1 <event>
  And the refusal of "sdd gate approve 001 10-spec", whose message names Review 1 and the way back when no commit holds it
  When P-01 <way>, and Review 1, <text>, is registered again
  Then the state log passes the log check, and "CR-1" to "CR-4" have the state "open"
  And the state log still holds, unchanged, each entry that a commit holds
  And "sdd gate show 001 10-spec" names no review file as a cause of refusal
  Examples:
    | commit                                                                                          | event                                    | way                                                    | text                                                        |
    | no commit holds the state log                                                                   | changed in one word of a suggested fix   | deletes both files of the state log                    | as it stands                                                |
    | no commit holds the state log                                                                   | deleted                                  | deletes both files of the state log                    | written again under its name with the same finding IDs      |
    | the last commit holds the state log with a decision of P-01 from before Review 1 was registered | changed in one word of a suggested fix   | restores both files of the state log from that commit  | as it stands                                                |
```

## C010-REQ-107

#### C010-AC-107.1 — Each state change, waiver and decision gets an entry of its own with author, time, source and words

```gherkin
Scenario: C010-TS-120 — fixed finding
  Given the reviewed fixture and the clock at 2026-12-10 11:02:30
  When the conductor's state change of "CR-2" to "fixed" is given with the text "error case added" and the place "C001-REQ-102"
  Then the state log gains exactly one entry, for "CR-2" of "10-spec" with the state "fixed"
  And the entry holds the conductor as author, the time 2026-12-10 11:02:30, its source, "error case added" and "C001-REQ-102"
  And Review 1 and every file of "10-spec" are byte-identical
```

```gherkin
Scenario Outline: C010-TS-121 — waiver between gates
  Given the reviewed fixture with "CR-2" in the state "<state>", and "10-spec" in draft
  When P-01's waiver of "CR-2" is given with the words "Accept it, we fix it in the plan" and the source "Q-risk-01"
  Then the state log gains exactly one entry, which waives "CR-2" of "10-spec" with the reason "<reason>"
  And the entry holds P-01 as author, the date and time of the call, "Q-risk-01" and the words "Accept it, we fix it in the plan"
  And "CR-2" has the state "waived", and "10-spec" keeps the status "draft"
  Examples:
    | state | reason                |
    | open  | open                  |
    | fixed | fixed, not re-checked |
```

```gherkin
Scenario: C010-TS-122 — P-01's words with line breaks and special characters
  Given the reviewed fixture
  When P-01's waiver of "CR-2" is given with the words text as a file and the source "Q-risk-01"
  Then the words read back from the new entry equal the two lines of the words text character for character
  And the state log gains exactly one line and passes the log check
```

```gherkin
Scenario Outline: C010-TS-123 — waiver of a lint finding or a marker
  Given the spec fixture, in which <gap>
  When P-01's waiver of <item> is given with the words "Leave it open until the plan" and the source "Q-risk-01"
  Then the state log gains exactly one entry, which holds <item>, the phase "10-spec", P-01 as author, the source and these words
  Examples:
    | gap                                                              | item                                  |
    | "C001-AC-102.1" has lost its scenario                            | the item "TR-03:C001-AC-102.1"        |
    | "C001-REQ-101" holds the marker "[NEEDS CLARIFICATION: Q-ret-01]" | the marker "Q-ret-01"                 |
```

```gherkin
Scenario Outline: C010-TS-124 — decision outside a question round
  Given the spec fixture, and P-01's answer logged under "Q-risk-01"
  When a decision of P-01 is given with <content>, the words "CSV only" and the source "Q-risk-01"
  Then the state log gains exactly one entry, which holds <content>, P-01 as author, the date and time, the source and the words "CSV only"
  Examples:
    | content                                                        |
    | the ID "C001-DEC-001" of its DEC file                          |
    | the sentence "CSV stays the only export format", with no file  |
```

```gherkin
Scenario: C010-TS-125 — waivers given with an approval
  Given the reviewed fixture in review with "CR-1" and "CR-3" resolved by a registered re-review, "CR-2" open and "CR-4" open
  And "change.md" holds one waiver that was recorded before the update
  When "sdd gate approve 001 10-spec" runs with the words "Approve with waivers", a waiver of "CR-2" with the words "known, plan task follows" and one of "CR-4" with the words "wording only"
  Then "10-spec" has the status "approved"
  And the state log holds one waiver entry for "CR-2" with the words "known, plan task follows" and one for "CR-4" with the words "wording only", both with the source G2
  And the Waivers cell of the new Gate log row names "CR-2" and "CR-4"
  And the "waivers" lists of "change.md" and "registry.json" still hold exactly the one earlier waiver
```

```gherkin
Scenario: C010-TS-126 — majors accepted as one group
  Given the reviewed fixture with "CR-2" and "CR-3" set to "fixed"
  When P-01's waiver of the group "CR-2" and "CR-3" is given with the words "Accept all fixed majors" and the source "Q-risk-01"
  Then the state log gains exactly two entries, one for "CR-2" and one for "CR-3", both with the reason "fixed, not re-checked" and the words "Accept all fixed majors"
```

```gherkin
Scenario: C010-TS-127 — waiver and decision in an old-report change
  Given the old-report fixture
  When P-01's waiver of "CR-1" is given with the words "Accept" and the source "Q-risk-01"
  Then the state log of the change gains exactly one entry, which waives "CR-1" of "10-spec"
  And "10-spec/90-critic-report.md" is byte-identical
```

```gherkin
Scenario: C010-TS-128 — every entry of a full test change
  Given a full change taken by scripted commands from its creation to G3, with a review and a re-review per phase, a fixed, a rejected and a waived finding, a decision with a DEC file and one without, a Revise at G2 and three approvals
  When its state log is read
  Then every entry names what changed, an author, a date with time and a source
  And every entry with P-01 as author holds P-01's words
```

```gherkin
Scenario Outline: C010-TS-155 — state change of the conductor without a reason or a place
  Given the reviewed fixture
  When the conductor's state change of <change> is given
  Then the command fails naming <missing>
  And nothing is written
  Examples:
    | change                                                                        | missing                        |
    | "CR-2" to "fixed" with the place "C001-REQ-102" and no reason                 | the reason as missing          |
    | "CR-2" to "fixed" with the reason "error case added" and no place             | the place as missing           |
    | "CR-4" to "rejected" with no reason                                           | the reason as missing          |
    | "CR-1", "CR-2" and "CR-4" to "fixed" with the place "C001-REQ-102" and two reasons | that one reason or one per item is needed |
```

```gherkin
Scenario Outline: C010-TS-163 — several items in one call, each with its own text
  Given the reviewed fixture
  When one call sets "CR-2" and "CR-3" to <state> with <texts>
  Then the state log gains exactly two entries, "CR-2" with <first> and "CR-3" with <second>
  Examples:
    | state                                              | texts                                                                                                                  | first                                             | second                                        |
    | "waived" by P-01 with the source "Q-risk-01"       | the words "10-spec CR-2 — no error case" and "10-spec CR-3 — no persona"                                               | "10-spec CR-2 — no error case"                    | "10-spec CR-3 — no persona"                   |
    | "fixed" by the conductor                           | the reasons "error case added" and "persona added" and the places "C001-REQ-102" and "C001-US-102,C001-US-103"         | "error case added" at "C001-REQ-102"              | "persona added" at "C001-US-102" and "C001-US-103" |
```

## C010-REQ-108

#### C010-AC-108.1 — The conductor records fixes, waivers and decisions before it goes on

```gherkin
@eval
Scenario Outline: C010-TS-129 — recorded before the next dispatch or gate
  Given the reviewed fixture with the conductor in the fix step of "10-spec"
  When <event>
  Then before the conductor's next Agent call and before its next gate question the state log holds <entries>
  And <log>
  Examples:
    | event                                                                                               | entries                                                                                                     | log                                                                                             |
    | the fix round returns and reports "CR-1" and "CR-2" fixed and "CR-3" not fixed                      | "CR-1" and "CR-2" as "fixed", each with what was changed and where, and no new entry for "CR-3"              | no entry has P-01 as author                                                                     |
    | P-01 writes "I waive CR-3, and CSV stays the only export format" as a message outside a question round | a waiver of "CR-3" and a decision on the export format, both with P-01 as author and his words           | "10-spec/questions-log.md" holds his message, and each of the two entries names it as its source |
```

```gherkin
@text
Scenario Outline: C010-TS-130 — recording rule in the conductor text
  Given the conductor text
  When the text check reads the fix steps, "interview-protocol", "gate-protocol" and "/architect:decide"
  Then they state that <rule>
  Examples:
    | rule                                                                                                                               |
    | each fixed finding is recorded when the fix round ends, before a dispatch or a gate                                                |
    | each waiver and each recorded decision that P-01 gives outside his answer to a gate question is recorded before a dispatch or a gate |
    | P-01's answer goes into the questions log before the entry that names it as source                                                 |
    | an answer given while no phase is open and none is to start goes into the change questions log, after G3 and after a Stop too        |
    | an answer given between G1 or G2 and the start of the next phase goes into the log of that next phase                              |
    | no answer goes into the questions log of an approved phase                                                                         |
    | in an old-report change the state of a finding stays in the old report, and waivers and decisions are recorded all the same        |
    | nothing is written into the old report of an approved phase: another word on its finding is recorded as a decision                 |
    | in an old-report change the critic is sent to an approved phase only after its revision has started                                |
```

#### C010-AC-108.2 — Recording after the last gate ends no approval

```gherkin
Scenario Outline: C010-TS-162 — a waiver and a decision while all three phases are approved
  Given the unnumbered fixture, whose three phases are approved without a rule number, <review>
  And P-01's answer "Accept it, and CSV only" logged as "Q-impl-01" in the change questions log
  When P-01's waiver of <item> and his decision "CSV stays the only export format" are given with these words and the source "Q-impl-01"
  Then both exit codes are 0, and the state log holds the waiver and the decision with this source
  And "sdd stale check 001" reports no stale phase, and the three phases keep the status "approved"
  Examples:
    | review                                                                                              | item                  |
    | with Review 1 registered after the last approval                                                    | "CR-2" of "10-spec"   |
    | whose "10-spec" held the old report of the old-report fixture when it was approved                  | "CR-1" of "10-spec"   |
```

## C010-REQ-109

#### C010-AC-109.1 — A state change by the wrong author is refused

```gherkin
Scenario Outline: C010-TS-131 — state change refused
  Given the reviewed fixture
  When the state "<state>" is given for "<finding>" with <author> as author, a reason, for "fixed" the place "C001-REQ-102", and for P-01 the words "Yes" and the source "Q-risk-01"
  Then the command fails naming <who> as the one who may make this change
  And nothing is written
  Examples:
    | state    | finding | author        | who                                    |
    | resolved | CR-1    | the conductor | the critic, by a registered review file |
    | resolved | CR-4    | P-01          | the critic, by a registered review file |
    | resolved | CR-2    | the critic    | the critic, by a registered review file |
    | fixed    | CR-2    | the critic    | the conductor                          |
    | fixed    | CR-2    | P-01          | the conductor                          |
    | waived   | CR-4    | the conductor | P-01                                   |
    | waived   | CR-1    | the critic    | P-01                                   |
    | rejected | CR-4    | the critic    | the conductor or P-01                  |
    | rejected | CR-1    | the conductor | P-01                                   |
    | rejected | CR-2    | the conductor | P-01                                   |
```

```gherkin
Scenario Outline: C010-TS-132 — state change accepted
  Given the reviewed fixture
  When the state "<state>" is given for "<finding>" with <author> as author, a reason, for "fixed" the place "C001-REQ-102", and for P-01 the words "Yes" and the source "Q-risk-01"
  Then the exit code is 0 and "<finding>" has the state "<state>" with <author> as author
  Examples:
    | state    | finding | author        |
    | fixed    | CR-1    | the conductor |
    | fixed    | CR-4    | the conductor |
    | waived   | CR-1    | P-01          |
    | waived   | CR-4    | P-01          |
    | rejected | CR-4    | the conductor |
    | rejected | CR-4    | P-01          |
    | rejected | CR-2    | P-01          |
    | rejected | CR-1    | P-01          |
```

```gherkin
Scenario Outline: C010-TS-156 — changes from another state than "open"
  Given the <before>
  When the state "<state>" is given for "<finding>" with <author> as author, a reason, for "fixed" the place "C001-REQ-102", and for P-01 the words "Yes" and the source "Q-risk-01"
  Then <outcome>
  Examples:
    | before                                                             | finding | state  | author        | outcome                                                                            |
    | reviewed fixture with "CR-2" set to "fixed"                        | CR-2    | open   | the conductor | "CR-2" has the state "open"                                                        |
    | reviewed fixture with "CR-2" waived by P-01                        | CR-2    | fixed  | the conductor | "CR-2" has the state "fixed", and the overview page says that its waiver stands    |
    | reviewed fixture with "CR-2" waived by P-01                        | CR-2    | open   | P-01          | "CR-2" has the state "open", and the overview page shows its waiver as ended       |
    | reviewed fixture with "CR-2" waived by P-01                        | CR-2    | open   | the conductor | the command fails naming P-01 as the one who may make this change, and nothing is written |
    | reviewed fixture with "CR-2" waived by P-01                        | CR-2    | waived | P-01          | the command fails naming the present state "waived", and nothing is written        |
    | reviewed fixture with "CR-4" rejected by the conductor             | CR-4    | open   | the conductor | "CR-4" has the state "open"                                                        |
    | reviewed fixture with "CR-4" rejected by P-01                      | CR-4    | open   | the conductor | the command fails naming P-01 as the one who may make this change, and nothing is written |
    | reviewed fixture with "CR-2" resolved by a registered re-review    | CR-2    | fixed  | the conductor | the command fails naming the present state "resolved", and nothing is written      |
    | old-report fixture                                                 | CR-1    | fixed  | the conductor | the command fails naming the old report "10-spec/90-critic-report.md", and nothing is written |
    | old-report fixture with "CR-1" waived by P-01                      | CR-1    | open   | P-01          | the overview page shows the waiver of "CR-1" as ended                              |
```

```gherkin
@text
Scenario Outline: C010-TS-160 — reviews come from the critic only
  Given the conductor text
  When the text check reads its rules on reviews and the registration verb
  Then they state that <rule>
  Examples:
    | rule                                                                                                                     |
    | the conductor never writes or changes a review file                                                                      |
    | the conductor registers a review only when the critic that wrote it left it unregistered, and without a change           |
    | a form error in a review goes back to the critic                                                                         |
```

## C010-REQ-110

#### C010-AC-110.1 — An entry for P-01 needs his words and the place of his answer

```gherkin
Scenario Outline: C010-TS-133 — entry for P-01 refused
  Given the reviewed fixture
  When <entry> is given with P-01 as author, <words> and <source>
  Then the command fails naming <missing>
  And nothing is written
  Examples:
    | entry                      | words                            | source                                        | missing                                     |
    | a waiver of "CR-2"         | no words                         | the source "Q-risk-01"                        | P-01's words                                |
    | a rejection of "CR-1"      | words of two spaces              | the source "Q-risk-01"                        | P-01's words                                |
    | a decision                 | the words "CSV only"             | no source                                     | the source                                  |
    | a waiver of "CR-2"         | the words "Accept"               | the source "Q-none-09", which no log holds     | "Q-none-09"                                 |
    | a waiver of "CR-2"         | the words "Accept"               | the source "Q-late-02", logged without answer | the answer of "Q-late-02"                   |
    | a decision                 | the words "CSV only"             | the source "Q-other-01"                       | "Q-other-01"                                |
    | a waiver of "CR-2"         | the words "Accept"               | the source G2, with no gate being recorded    | G2 as no gate that the command records      |
    | a stop of the change       | the words "Stop, superseded"     | the source G2, while "10-spec" is a draft     | gate G2 as not open, and the status "draft" |
```

```gherkin
Scenario Outline: C010-TS-134 — entry for P-01 accepted
  Given the reviewed fixture
  When a decision is given with P-01 as author, the words "CSV only" and the source "<question>"
  Then the exit code is 0 and the new entry holds the words "CSV only" and the source "<question>"
  Examples:
    | question   |
    | Q-risk-01  |
    | Q-scope-01 |
    | Q-impl-01  |
```

```gherkin
Scenario: C010-TS-135 — the words outlast an edit of the questions log
  Given the reviewed fixture with "CR-2" waived by P-01 with the words "Accept" and the source "Q-risk-01"
  And the answer of "Q-risk-01" in the questions log changed afterwards to "Do not accept"
  When the state log is read
  Then the entry of the waiver still holds the words "Accept"
```

## C010-REQ-111

#### C010-AC-111.1 — A log that was changed outside the sdd CLI refuses every approval and every new entry

The place that a message names is the edited line, or the line after it when the edited line still reads as an entry.

```gherkin
Scenario Outline: C010-TS-136 — changed log at an approval
  Given the settled fixture, then, by an editor, <edit>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then the command fails naming the state log and <place>
  And nothing is written
  Examples:
    | edit                                                                             | place                           |
    | the severity in the entry that opened "CR-1" changed from "blocker" to "minor"    | that entry                      |
    | the author of the first entry changed from the critic to P-01                    | the first entry                 |
    | the entries that opened "CR-2" and "CR-3" swapped                                | the first of the two places     |
    | the entry that opened "CR-3" removed                                             | the place where it stood        |
    | the time of the last entry changed by one minute                                 | the last entry                  |
    | the last entry removed                                                           | the end of the log              |
    | the last two entries removed                                                     | the end of the log              |
    | all entries removed and the empty file kept                                      | the end of the log              |
    | the file removed                                                                 | the state log as missing        |
    | the head of the state log removed                                                | the head as missing             |
    | the line "CR-1 is fine now" added at the end                                     | the added line                  |
    | a copy of the first entry added at the end                                       | the added line                  |
    | the last entry cut off in the middle of its line                                 | the last entry                  |
```

```gherkin
Scenario Outline: C010-TS-137 — changed log at a new entry
  Given the reviewed fixture, then, by an editor, the entry that opened "CR-3" removed from the state log
  When <call>
  Then the command fails naming the state log and the place where the entry stood
  And nothing is written
  Examples:
    | call                                                                                       |
    | the conductor's state change of "CR-2" to "fixed" is given with the reason "error case added" and the place "C001-REQ-102" |
    | P-01's waiver of "CR-2" is given with the words "Accept" and the source "Q-risk-01"        |
    | a decision of P-01 is given with the words "CSV only" and the source "Q-risk-01"           |
    | the registration verb runs on Review 2                                                     |
```

```gherkin
Scenario Outline: C010-TS-138 — states of a log that do not stop the gate
  Given <state>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then "10-spec" has the status "approved"
  Examples:
    | state                                                                                                         |
    | the settled fixture                                                                                           |
    | the settled fixture with the line ends of the state log converted from LF to CRLF                             |
    | the settled fixture with its last entry removed by an editor and the file then restored from git              |
    | the settled fixture whose state log was merged from two branches that each added one decision, with the lines of both sides kept |
    | the spec fixture in review, to whose state log no entry was ever added                                        |
    | the settled fixture, and a change 002 whose state log lost an entry by an editor                               |
```

```gherkin
Scenario Outline: C010-TS-164 — the way back after a refusal
  Given the reviewed fixture with <commit>, then by an editor the entry that opened "CR-3" removed
  And the refusal of "sdd gate approve 001 10-spec", whose message names both ways back
  When P-01 <way>, and Review 1 is registered again where the log does not hold it
  Then the state log passes the log check, and "CR-1" to "CR-4" have the state "open"
  And the index holds no staged content
  Examples:
    | commit                                             | way                                                                                         |
    | both files of the state log in the last commit     | restores them from that commit with the command of the message                              |
    | both files of the state log in an older commit only, the last one holding the changed log | restores them from the older commit with the command of the message |
    | no commit that holds the state log                 | deletes both files of the state log                                                         |
```

## C010-REQ-112

#### C010-AC-112.1 — No entry whose call reported success is lost

```gherkin
Scenario: C010-TS-139 — two calls started together
  Given 50 copies of the reviewed fixture
  When in each copy two "sdd" calls start at the same time, one that sets "CR-2" to "fixed" with the reason "error case added" and the place "C001-REQ-102", and one that records P-01's decision "CSV only" with the source "Q-risk-01"
  Then in each copy the state log passes the log check and holds exactly one entry for each call that ended with exit code 0
  And it holds no entry of a call that ended with another exit code, and that call succeeds when it is repeated alone
  And the overview page lists every entry that the log holds
```

```gherkin
Scenario: C010-TS-140 — second call between the read and the write of the first
  Given the reviewed fixture, and a first call that sets "CR-2" to "fixed", held by the test after it has read the state log and before it writes
  When a second call records the decision "CSV only", and the first call is then released
  Then the state log passes the log check and holds exactly one entry for each of the two calls that ended with exit code 0
  And at least one of the two calls ended with exit code 0
```

## C010-REQ-113

#### C010-AC-113.1 — The overview page shows the current state of the log after every entry

```gherkin
Scenario: C010-TS-141 — content of the page
  Given the reviewed fixture with "CR-4" rejected by the conductor and "CR-3" waived by P-01 with the source "Q-risk-01"
  When P-01's decision with the ID "C001-DEC-001" is recorded with the source "Q-scope-01"
  Then the overview page lists "CR-1" and "CR-2" as "open", "CR-3" as "waived" and "CR-4" as "rejected", each once, with phase, severity, title, review file, author, date and source of the current state
  And it lists the waiver of "CR-3" and the decision "C001-DEC-001", each with author, date and source
```

```gherkin
Scenario: C010-TS-142 — page edited by hand
  Given the reviewed fixture, whose overview page was changed by an editor to show "CR-1" as "resolved"
  When "CR-2" is set to "fixed"
  Then the overview page shows "CR-1" as "open" and "CR-2" as "fixed"
```

```gherkin
Scenario: C010-TS-143 — page and log outside the approval, the lint and the trace
  Given the settled fixture with "10-spec" approved, then a decision of P-01 recorded
  When "sdd check 001" runs
  Then it reports no stale phase and "10-spec" keeps the status "approved"
  And no lint finding names the overview page, the state log or a review file, and "trace.json" holds no node or edge from the overview page
```

```gherkin
Scenario: C010-TS-144 — title with a pipe and quotes
  Given the spec fixture with a review file in the strict form whose finding "CR-1" has the title: Export | "30 days" or `60 days`
  When the registration verb runs on that file
  Then the overview page shows that title in the row of "CR-1", and the row has as many cells as the head of its table
```

```gherkin
Scenario: C010-TS-145 — page of an old-report change
  Given the old-report fixture
  When P-01's decision "CSV only" is recorded with the source "Q-risk-01"
  Then the overview page lists that decision
  And it says that the findings of "10-spec" stand in "10-spec/90-critic-report.md"
```

```gherkin
Scenario: C010-TS-158 — page that cannot be written
  Given the reviewed fixture, and a file system that fails the write of the overview page
  When "CR-2" is set to "fixed"
  Then the exit code is 0, the state log holds the new entry, and a warning names the overview page and says not to repeat the command
  And after the fault is removed and "CR-4" is rejected by the conductor, the overview page shows "CR-2" as "fixed" and "CR-4" as "rejected"
```

## C010-REQ-114

#### C010-AC-114.1 — The gate names each entry of an old report that the old reader cannot read

```gherkin
Scenario Outline: C010-TS-146 — entries named with file and line
  Given the old-report fixture, with <entry> added to "10-spec/90-critic-report.md"
  When "sdd gate show 001 10-spec" runs
  Then it names <named> with "10-spec/90-critic-report.md" and the line
  And it counts "CR-1" as an open major and "CR-2" as an open minor, as before the update
  Examples:
    | entry                                                                                                             | named                                          |
    | a major "CR-7" whose status reads "fixed 2026-12-05 by the test designer; not re-verified" (`C-02`)                | "CR-7" and its status word "fixed"             |
    | a minor "CR-7" whose status reads "partly resolved"                                                               | "CR-7" and its status word "partly"            |
    | a finding "CR-7" with the line "- **Severity:** blocker · **Refs:** C001-REQ-101" (`C-03`)                         | "CR-7" and its severity                        |
    | a table row that starts with "CR-7" and "major", with no heading for "CR-7" (`C-03`)                              | "CR-7" as an ID without a finding              |
    | the list item "- CR-7 (major): no error case", with no heading for "CR-7"                                         | "CR-7" as an ID without a finding              |
    | the heading "### CR-7 (major)", which the old reader does not read as a finding                                   | "CR-7" as an ID without a finding              |
```

```gherkin
Scenario Outline: C010-TS-147 — entries that are not named
  Given the old-report fixture, with <entry> in "10-spec/90-critic-report.md"
  When "sdd gate show 001 10-spec" runs
  Then it names no entry that it cannot read, and it says nothing about tables that repeat findings
  Examples:
    | entry                                                                          |
    | nothing added                                                                  |
    | a minor "CR-7" whose status reads "resolved (re-review 1) — C001-REQ-101"      |
    | a minor "CR-7" whose status reads "waived (G2)"                                |
    | a table of re-check results whose only row is for "CR-3", which is resolved    |
    | the sentence "CR-1 and CR-77 are related." in a paragraph                      |
```

```gherkin
Scenario: C010-TS-148 — replay of the invisible findings of `C-03`
  Given the old-report fixture whose reports are rebuilt from `C-03`: in "10-spec" 1 blocker and 5 majors with severity and refs on one line and 12 findings in table rows only, in "20-plan" 8 majors on one line and 10 findings in table rows only
  When "sdd gate show 001 <phase>" runs for "10-spec" and for "20-plan"
  Then it names 18 entries for "10-spec" and 18 for "20-plan", each ID once, with file and line
```

```gherkin
Scenario: C010-TS-150 — neither a name nor the line on tables refuses the approval
  Given the old-report fixture in review, with a finding "CR-7" whose severity line reads "- **Severity:** blocker · **Refs:** C001-REQ-101" and a table with a row for the open "CR-1"
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then "10-spec" has the status "approved"
```

```gherkin
Scenario: C010-TS-151 — no such message in a change with review files
  Given the reviewed fixture, with "CR-77" at the start of a list item in "10-spec/questions-log.md"
  When "sdd gate show 001 10-spec" runs
  Then it names no entry that it cannot read
```

## C010-REQ-115

#### C010-AC-115.1 — The input pack holds the fixed findings beside the open ones

```gherkin
Scenario: C010-TS-152 — pack of a re-review
  Given the reviewed fixture after "sdd review-baseline 001 10-spec" ran, then "CR-1" set to "fixed" with the text "both say 30 days" and the place "C001-NFR-101"
  When the input-pack verb runs for "10-spec" against its review baseline
  Then the pack holds "CR-1" with the state "fixed", "both say 30 days" and "C001-NFR-101"
  And it holds "CR-2", "CR-3" and "CR-4" with the state "open"
  And it names the second review file of "10-spec" as the next one and "CR-5" as the next free finding ID
```

```gherkin
Scenario Outline: C010-TS-153 — findings that stay out of the pack
  Given the reviewed fixture after "sdd review-baseline 001 10-spec" ran, with <finding>
  When the input-pack verb runs for "10-spec" against its review baseline
  Then the pack does not hold that finding
  And it holds the findings of "10-spec" that are "open"
  Examples:
    | finding                                                                   |
    | "CR-1" resolved by a registered re-review                                 |
    | "CR-3" waived by P-01                                                     |
    | "CR-4" rejected by the conductor                                          |
    | the finding "CR-9" of "20-plan" registered and set to "fixed"             |
```

```gherkin
Scenario: C010-TS-154 — pack of an old-report change
  Given the old-report fixture after "sdd review-baseline 001 10-spec" ran
  When the input-pack verb runs for "10-spec" against its review baseline
  Then the pack holds the findings "CR-1" and "CR-2" as C004-TS-417 gives them, and not "CR-3"
```

```gherkin
Scenario: C010-TS-166 — pack beside a review that nobody registered
  Given the reviewed fixture after "sdd review-baseline 001 10-spec" ran, and Review 2 written and not registered
  When the input-pack verb runs for "10-spec" against its review baseline
  Then the pack names the file of Review 2 as the next review file and says that this file exists already
  And it names "CR-5" as the next free finding ID
```

## C010-REQ-116

#### C010-AC-116.1 — One line says that tables which repeat open findings are not read

```gherkin
Scenario: C010-TS-149 — replay of the 8 majors of `C-02`
  Given the old-report fixture whose report is rebuilt from `C-02`: the major "CR-108" with the status "fixed 2026-12-05 by the test designer; not re-verified", and 7 majors that keep the status "open" while a later table "Fix verification" gives each of them as resolved
  When "sdd gate show 001 10-spec" runs
  Then it counts 8 open majors
  And it names "CR-108" and its status word "fixed"
  And exactly one line says that "10-spec/90-critic-report.md" has tables that repeat findings counted as open, and that these tables are not read
  And that line names none of the other 7 majors
```

## C010-REQ-117

#### C010-AC-117.1 — A marked note or reason of `gate constitution`, `item set` or `decision add` is refused before anything is recorded

The markers are those of C020-IF-003 §3, as the scenarios of C020-AC-107.1 use them: the prefix `[sdd-scheduled]` and the host marker
`[Scheduled prompt`. In the reviewed fixture of these scenarios the constitution has the status "draft". The file form names a file below
`.sdd/_texts/` (C010-IF-009 §3); "argument" is the text as typed after the option, "file" the same text in the file form of that option.

```gherkin
Scenario Outline: C010-TS-609 — "sdd <command>" refuses a marked <option> given as <form>
  Given the reviewed fixture, with the content of each file of its workspace noted, and the file ".sdd/_texts/001-text.txt" that holds the line "<text>"
  When P-01's terminal runs "sdd <command>" and gives <option> the text "<text>" as <form>
  Then the exit code is 2
  And standard error is one line that starts with "ERR-CLI-037: `<option>` starts with `<marker>`"
  And no file of the workspace is added, changed or removed, the state log, the overview page and the constitution included
  Examples:
    | command                                                                                | option   | form     | text                                        | marker            |
    | gate constitution --decision approve                                                   | --note   | argument | [sdd-scheduled] Approve                     | [sdd-scheduled]   |
    | gate constitution --decision approve                                                   | --note   | file     | [Scheduled prompt #1] Approve               | [Scheduled prompt |
    | gate constitution --decision revise --note 'Principle 2 is too strict'                 | --reason | argument | [sdd-scheduled] principle 2 goes back       | [sdd-scheduled]   |
    | gate constitution --decision revise --note 'Principle 2 is too strict'                 | --reason | file     | [Scheduled prompt #2] principle 2 goes back | [Scheduled prompt |
    | item set 001 10-spec --item CR-2 --state waived --by P-01 --source Q-risk-01           | --note   | argument | [sdd-scheduled] Accept CR-2                 | [sdd-scheduled]   |
    | item set 001 10-spec --item CR-2 --state waived --by P-01 --source Q-risk-01           | --note   | file     | [Scheduled prompt #1] Accept CR-2           | [Scheduled prompt |
    | item set 001 10-spec --item CR-2 --state fixed --by conductor --where C001-REQ-102     | --reason | argument | [sdd-scheduled] error case added            | [sdd-scheduled]   |
    | item set 001 10-spec --item CR-2 --state fixed --by conductor --where C001-REQ-102     | --reason | file     | [Scheduled prompt #3] error case added      | [Scheduled prompt |
    | decision add 001 --by P-01 --decision 'CSV only' --source Q-risk-01                    | --note   | argument | [sdd-scheduled] CSV only                    | [sdd-scheduled]   |
    | decision add 001 --by P-01 --decision 'CSV only' --source Q-risk-01                    | --note   | file     | [Scheduled prompt #1] CSV only              | [Scheduled prompt |
    | decision add 001 --by conductor --decision 'CSV only' --source Q-risk-01               | --reason | argument | [sdd-scheduled] keeps the export simple     | [sdd-scheduled]   |
    | decision add 001 --by conductor --decision 'CSV only' --source Q-risk-01               | --reason | file     | [Scheduled prompt #2] keeps the export simple | [Scheduled prompt |
```

```gherkin
Scenario Outline: C010-TS-610 — each value of a repeated option of "sdd item set" is read: <case>
  Given the reviewed fixture, with the content of each file of its workspace noted
  And the file ".sdd/_texts/001-a.txt" that holds "[Scheduled prompt #1] Accept CR-2" and the file ".sdd/_texts/001-b.txt" that holds "Accept CR-3"
  When P-01's terminal runs "sdd item set 001 10-spec --item CR-2 --item CR-3 <options>"
  Then the exit code is 2 and standard error starts with "ERR-CLI-037: `<option>` starts with `<marker>`"
  And no file of the workspace is added, changed or removed, and "CR-2" and "CR-3" keep the state "open"
  Examples:
    | case                               | options                                                                                                        | option   | marker            |
    | the second note marked             | --state waived --by P-01 --source Q-risk-01 --note 'Accept CR-2' --note '[sdd-scheduled] Accept CR-3'           | --note   | [sdd-scheduled]   |
    | the first note marked, file form   | --state waived --by P-01 --source Q-risk-01 --note-file .sdd/_texts/001-a.txt --note-file .sdd/_texts/001-b.txt | --note   | [Scheduled prompt |
    | the second reason marked           | --state fixed --by conductor --where C001-REQ-102 --reason 'error case added' --reason '[sdd-scheduled] persona added' | --reason | [sdd-scheduled] |
    | both notes marked                  | --state waived --by P-01 --source Q-risk-01 --note '[sdd-scheduled] Accept CR-2' --note '[Scheduled prompt #1] Accept CR-3' | --note | [sdd-scheduled] |
```

In the last row the first marked text of the command names the marker (`../../50-interfaces/errors.md` §3, row `ERR-CLI-037`).

```gherkin
Scenario Outline: C010-TS-611 — invisible leading characters do not hide the mark: <lead>
  Given the reviewed fixture, with the content of each file of its workspace noted
  When P-01's terminal runs "sdd <command>" and gives <option> <lead> followed by "<rest>"
  Then the exit code is 2 and standard error starts with "ERR-CLI-037: `<option>` starts with `<marker>`"
  And no file of the workspace is added, changed or removed
  Examples:
    | lead                                                                                              | command                                                                            | option   | rest                                  | marker            |
    | three spaces                                                                                      | gate constitution --decision approve                                               | --note   | [sdd-scheduled] Approve               | [sdd-scheduled]   |
    | a tab                                                                                             | item set 001 10-spec --item CR-2 --state waived --by P-01 --source Q-risk-01       | --note   | [Scheduled prompt #1] Accept CR-2     | [Scheduled prompt |
    | a line end (LF)                                                                                   | decision add 001 --by P-01 --decision 'CSV only' --source Q-risk-01                | --note   | [sdd-scheduled] CSV only              | [sdd-scheduled]   |
    | a zero-width space (U+200B)                                                                       | item set 001 10-spec --item CR-2 --state fixed --by conductor --where C001-REQ-102 | --reason | [sdd-scheduled] error case added      | [sdd-scheduled]   |
    | a no-break space (U+00A0) and a CR                                                                | decision add 001 --by conductor --decision 'CSV only' --source Q-risk-01           | --reason | [Scheduled prompt #2] simpler export  | [Scheduled prompt |
    | an escape character (U+001B)                                                                      | gate constitution --decision stop --note 'Stop'                                    | --reason | [sdd-scheduled] stop the constitution | [sdd-scheduled]   |
    | in the file form, a file with a UTF-8 byte order mark, an empty line and a zero-width no-break space (U+FEFF) | item set 001 10-spec --item CR-2 --state waived --by P-01 --source Q-risk-01 | --note | [sdd-scheduled] Accept CR-2 | [sdd-scheduled] |
```

```gherkin
Scenario Outline: C010-TS-612 — the place of the check among the refusals: <case>
  Given <folder>, with the content of each of its files noted
  When the terminal runs "<call>"
  Then the exit code is 2 and standard error starts with "<code>"
  And no file of the folder is added, changed or removed
  Examples:
    | case                                            | folder                                                                                                   | call                                                                                                                                     | code        |
    | a text file that does not exist                 | the reviewed fixture                                                                                     | sdd decision add 001 --by P-01 --decision 'CSV only' --source Q-risk-01 --note '[sdd-scheduled] CSV only' --reason-file .sdd/_texts/none.txt | ERR-CLI-034 |
    | both forms of the note                          | the reviewed fixture with ".sdd/_texts/001-text.txt" that holds "[sdd-scheduled] Approve"                | sdd gate constitution --decision approve --note 'Approve' --note-file .sdd/_texts/001-text.txt                                            | ERR-CLI-034 |
    | the required "--state" missing                  | the reviewed fixture                                                                                     | sdd item set 001 10-spec --item CR-2 --by P-01 --source Q-risk-01 --note '[sdd-scheduled] Accept CR-2'                                   | ERR-CLI-003 |
    | the required "--decision" missing               | the reviewed fixture                                                                                     | sdd gate constitution --note '[sdd-scheduled] Approve'                                                                                   | ERR-CLI-003 |
    | an item that the phase does not have            | the reviewed fixture                                                                                     | sdd item set 001 10-spec --item CR-99 --state waived --by P-01 --source Q-risk-01 --note '[sdd-scheduled] Accept CR-99'                  | ERR-CLI-037 |
    | an author who may not set the state             | the reviewed fixture                                                                                     | sdd item set 001 10-spec --item CR-4 --state waived --by conductor --reason '[Scheduled prompt #1] wording only'                          | ERR-CLI-037 |
    | a source that no questions log holds            | the reviewed fixture                                                                                     | sdd decision add 001 --by P-01 --decision 'CSV only' --source Q-none-09 --note '[sdd-scheduled] CSV only'                                | ERR-CLI-037 |
    | a stopped change                                | the reviewed fixture with change 001 stopped                                                             | sdd decision add 001 --by P-01 --decision 'CSV only' --source Q-risk-01 --note '[sdd-scheduled] CSV only'                                | ERR-CLI-037 |
    | a state log changed outside the sdd CLI         | the reviewed fixture with the entry that opened "CR-3" removed from the state log by an editor           | sdd item set 001 10-spec --item CR-2 --state fixed --by conductor --where C001-REQ-102 --reason '[sdd-scheduled] error case added'       | ERR-CLI-037 |
    | no workspace                                    | an empty folder without ".sdd/"                                                                          | sdd gate constitution --decision approve --note '[Scheduled prompt #1] Approve'                                                          | ERR-CLI-037 |
```

The first four rows hold a marked text too: ERR-CLI-034 and ERR-CLI-003 come first. In the other rows ERR-CLI-030, ERR-CLI-026, ERR-CLI-027,
ERR-CLI-014 and ERR-CLI-028 would refuse the same call without the mark, and the workspace would be read for them (C010-IF-009 §4, "Order").

```gherkin
Scenario Outline: C010-TS-613 — a text that does not start with a mark is recorded: <case>
  Given the reviewed fixture
  When the terminal runs "sdd <command>" and gives <option> the text "<text>"
  Then the exit code is 0
  And <record> holds "<text>" as <whose>
  Examples:
    | case                                   | command                                                                            | option   | text                                                                 | record                     | whose                  |
    | the marker after other text            | item set 001 10-spec --item CR-2 --state waived --by P-01 --source Q-risk-01       | --note   | P-01: the [Scheduled prompt #1] that fired was no answer. Accept CR-2 | the new entry of "CR-2"    | P-01's words           |
    | the prefix after other text            | decision add 001 --by P-01 --decision 'CSV only' --source Q-risk-01                | --note   | CSV only; the job [sdd-scheduled] is deleted                          | the new decision entry     | P-01's words           |
    | the prefix without its last character  | gate constitution --decision approve                                               | --note   | [sdd-scheduled Approve                                                | the new row of gate G0     | P-01's words           |
    | plain words of the conductor           | item set 001 10-spec --item CR-2 --state fixed --by conductor --where C001-REQ-102 | --reason | error case added                                                      | the new entry of "CR-2"    | the conductor's reason |
    | plain words of the conductor at G0     | gate constitution --decision revise --note 'Principle 2 is too strict'             | --reason | principle 2 goes back to the interview                                | the new row of gate G0     | the conductor's reason |
    | plain words of the conductor in a decision | decision add 001 --by conductor --decision 'CSV only' --source Q-risk-01       | --reason | keeps the export simple                                               | the new decision entry     | the conductor's reason |
```

```gherkin
Scenario Outline: C010-TS-614 — a marked note of "sdd task set" is recorded, given as <form>
  Given the record fixture of "../CAP-04-workspace/acceptance.md", and the file ".sdd/_texts/C001-T-001-note.txt" that holds "[sdd-scheduled] suite green"
  When the terminal runs "sdd task set C001-T-001" and gives "--note" the text "[sdd-scheduled] suite green" as <form>
  Then the exit code is 0
  And the note read back from the report of "C001-T-001" is "[sdd-scheduled] suite green"
  Examples:
    | form     |
    | argument |
    | file     |
```

The note of `task set` is the implementer's note and no word of P-01, so the column "Mark" of C010-IF-009 §4 leaves it out.

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C010-REQ-101 | TS-102 | TS-102 (re-review), TS-101 (old report, fix check) | TS-101 (finding not checked) | n/a: a file that breaks the form is C010-REQ-104, TS-110 | n/a | n/a | TS-102 (earlier files byte-identical) |
| C010-REQ-102 | TS-103 | TS-104 (old-report change) | n/a: one step, done or not | TS-103 (refused registration corrected) | n/a | n/a | n/a: a review that stays unregistered is C010-REQ-106, TS-118 |
| C010-REQ-103 | TS-105 | TS-106 | TS-107 (no finding), TS-108 (same ID in another phase), TS-161 (number left out) | TS-109 | TS-105 (critic as author) | TS-113 (second registration) | n/a: a crafted file is C010-REQ-104 |
| C010-REQ-104 | TS-112 (corrected file accepted) | TS-111 (two causes) | TS-113 (changed since) | TS-110, TS-157 | TS-114 (old-report change) | TS-113 | TS-110 (ID used again, result for an unknown finding, a secret) |
| C010-REQ-105 | TS-115 | TS-116 | TS-115 (reopened finding) | n/a: a log that cannot be read is C010-REQ-111 | n/a | TS-115 (fixed twice, counted once) | TS-117 (one state in every place) |
| C010-REQ-106 | TS-119 | TS-118 (two files), TS-165 (way back without a commit) | TS-119 (line ends, other phase), TS-159 (no review file, old-report change) | TS-118 | n/a | n/a | TS-118 (changed text) |
| C010-REQ-107 | TS-120, TS-121 | TS-123, TS-124, TS-125, TS-126, TS-127, TS-163 (a text per item) | TS-121 (reason by state), TS-128 | TS-155; further refusals are C010-REQ-109, C010-REQ-110, C010-REQ-117 and C010-REQ-212 | TS-128 (author in every entry) | TS-139 | TS-122 |
| C010-REQ-108 | TS-129 | TS-130, TS-162 (after the last gate) | TS-129 (finding not fixed), TS-130 and TS-162 (old-report change) | n/a: a refused call is C010-REQ-109 and C010-REQ-110 | TS-129 (no entry for P-01 without his message) | n/a | n/a: the sdd CLI cannot see an unrecorded decision (Rationale) |
| C010-REQ-109 | TS-132 | TS-132 (P-01 rejects a minor), TS-156 (reopened, old report) | TS-131 (blocker, major and minor), TS-156 (present state) | TS-131, TS-156 | TS-131, TS-156 | n/a | TS-131 (critic resolves without a review file), TS-160 (conductor writes a review) |
| C010-REQ-110 | TS-134 | TS-134 (question of another phase or of the change), TS-125 (gate as source) | TS-133 (blank words, gate not open) | TS-133 | TS-133 | n/a | TS-133 (unanswered question, other change), TS-135 |
| C010-REQ-111 | TS-138 | TS-137 (new entries), TS-164 (way back, also without a commit) | TS-136 (first and last entry), TS-138 (line ends, two branches merged, no log yet, other change) | TS-136 | n/a | n/a: C010-REQ-112 | TS-136 |
| C010-REQ-112 | TS-139 | TS-140 | TS-140 (between read and write) | TS-139 (failed call repeated) | n/a | TS-139, TS-140 | n/a: both callers are trusted sessions of P-01; an edit outside the sdd CLI is C010-REQ-111 |
| C010-REQ-113 | TS-141 | TS-145 | TS-143 | TS-158; an entry that is refused leaves the page as it is, TS-133 | n/a | TS-139 (page after two calls) | TS-142, TS-144 |
| C010-REQ-114 | TS-146 | TS-147, TS-151 (new form) | TS-148 (findings in tables only) | TS-146 (unknown words), TS-150 (no refusal) | n/a | n/a: a reading command | TS-147 (ID in a sentence) |
| C010-REQ-115 | TS-152 | TS-154 | TS-153 (other phase), TS-166 (file of the next review exists) | n/a: a missing baseline is C004-REQ-404 | n/a | n/a: a reading of the log; the pack's replacement is C004-REQ-405 | n/a: the pack copies text that the change already holds |
| C010-REQ-116 | TS-149 | TS-147 (table for a resolved finding only: no line) | TS-149 (one line for 7 findings) | TS-150 (no refusal) | n/a | n/a: a reading command | TS-147 (ID in a sentence) |
| C010-REQ-117 | TS-609 | TS-609 (file form, `--note` and `--reason` of each of the three commands), TS-610 (each value of a repeated option) | TS-611 (leading white space, control and format characters), TS-613 (mark after other text, cut prefix: recorded), TS-614 (`task set`: recorded) | TS-609, TS-610, TS-612 (nothing written; ERR-CLI-034 and ERR-CLI-003 first) | TS-609 (P-01's own terminal is refused too), TS-613 (the conductor's reason is read too) | TS-609 (a refused call changes nothing, so a repeat meets the same state) | TS-611, TS-612 (refused before a stopped change, a changed log or a missing workspace is seen) |

Notes on `n/a`: **authorization** — the author is a recorded claim and the sdd CLI knows no caller (C010-NG-07); who may set
a state is C010-REQ-109. **concurrency/idempotency** — one session acts on the review file of a phase, and two calls on the
state log are C010-REQ-112.
