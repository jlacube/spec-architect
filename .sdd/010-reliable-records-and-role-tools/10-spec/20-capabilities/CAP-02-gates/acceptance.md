---
id: "C010-CAP-02"
artifact: spec/acceptance
change: "CHG-010"
phase: 10-spec
status: draft
capability: "gates"
---
# C010-CAP-02 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Test kinds, wording ("fails", "nothing is written") and the spec, approved,
reviewed, settled and old-report fixtures with their questions and the words text: `../CAP-01-quality/acceptance.md`.
Fixture IDs are examples, not IDs of this repository.

**Approved fixture.** Here its approvals were given by the sdd CLI of this change, so they carry a rule number, and its state
log holds one decision entry per approval.

**Unnumbered fixture.** The approved fixture whose `approvals.json`, `review-baseline.json` and `change.md` were written by
the last sdd CLI before CHG-010 and are kept as recorded files: no hash in them has a rule number.

**Later-phase fixture.** The approved fixture after `sdd change revise 001 10-spec`, with `C001-REQ-103` added to `10-spec`
together with its criterion, its scenario `C001-TS-103`, its coverage row and its DoD item. No task or test case of `20-plan`
names them, so TR-06 reports `C001-REQ-103` and TR-08 reports `C001-TS-103`, both at files of `10-spec`. The rules of
`10-spec` report no error. `10-spec` is in review and `20-plan` is stale.

**Majors fixture.** The spec fixture in review, with a registered review of `10-spec`: `CR-2` and `CR-3` (major, open), `CR-5`
and `CR-6` (major, set to `fixed`), `CR-4` (minor, open). Nothing else stands against the approval.

## C010-REQ-201

#### C010-AC-201.1 — Text and links end an approval, logs and status fields do not

```gherkin
Scenario Outline: C010-TS-201 — edits that end the approval
  Given the approved fixture with "00-ideation", "10-spec" and "20-plan" approved, then <edit>
  When "sdd stale check 001" runs
  Then "<phase>" has the status "stale", and so has every approved phase after it
  And every phase before it keeps the status "approved"
  Examples:
    | phase       | edit                                                                                              |
    | 20-plan     | "C001-T-001" removed from the key "depends_on" of "C001-T-002"                                    |
    | 20-plan     | "C001-REQ-101" replaced by "C001-REQ-102" in the key "implements" of "C001-T-001"                  |
    | 20-plan     | "C001-TS-101" replaced by "C001-TS-102" in the key "verified_by" of "C001-T-001"                   |
    | 20-plan     | "C001-AC-101.1" added to the key "satisfies_ac" of "C001-T-001"                                    |
    | 20-plan     | a risk ID added to the key "risk_refs" of "C001-T-001"                                             |
    | 20-plan     | the milestone ID in the key "milestone" of "C001-T-002" changed                                    |
    | 20-plan     | the key "archive_task: true" added to "C001-T-002"                                                |
    | 20-plan     | one word changed in the body of "C001-T-001"                                                      |
    | 10-spec     | one word changed in the statement of "C001-REQ-101"                                               |
    | 10-spec     | one word changed in a file of "50-interfaces/" that defines no ID                                 |
    | 10-spec     | a file "10-context/notes.md" added                                                                |
    | 00-ideation | "C001-OA-001" replaced by "C001-OA-002" in a frontmatter key of "C001-DEC-001"                     |
```

```gherkin
Scenario Outline: C010-TS-202 — edits that leave the approval
  Given the approved fixture with "10-spec" and "20-plan" approved, then <edit>
  When "sdd stale check 001" runs
  Then it reports no stale phase, and "10-spec" and "20-plan" keep the status "approved"
  And "sdd hash 001 <phase>" prints the hash stored at the approval
  Examples:
    | phase   | edit                                                                                |
    | 10-spec | a question with its answer added to "10-spec/questions-log.md"                      |
    | 10-spec | a file "10-spec/90-critic-report.md" added                                          |
    | 10-spec | a file "10-spec/critic-report.md" added                                             |
    | 10-spec | a review file of "10-spec" written and registered                                   |
    | 10-spec | "sdd trace 001 --write" run                                                         |
    | 10-spec | the line ends of "requirements.md" converted from LF to CRLF                        |
    | 10-spec | trailing spaces added to 3 lines of "requirements.md"                               |
    | 20-plan | the title of "C001-T-001", which holds no ID, reworded                              |
    | 20-plan | the estimate of "C001-T-001" changed from "M" to "L"                                |
    | 20-plan | "sdd task set C001-T-001 --status in-progress" run                                  |
    | 20-plan | a report whose note names "C001-REQ-102" written for "C001-T-001"                   |
```

```gherkin
Scenario Outline: C010-TS-203 — only the exact names of the process logs are left out
  Given the approved fixture with "10-spec" approved, then <file> added
  When "sdd stale check 001" runs
  Then "10-spec" has the status "stale"
  Examples:
    | file                                                                                   |
    | "10-spec/questions-log-2.md"                                                           |
    | "10-spec/old-90-critic-report.md"                                                      |
    | "10-spec/evidence/questions-log.md", which lies in a subfolder                         |
    | "10-spec/notes.md" whose frontmatter says "artifact: spec/questions-log"                |
```

```gherkin
Scenario Outline: C010-TS-204 — the hash of an ID follows the same rule
  Given the approved fixture with "20-plan" approved, then <edit>
  When the changed-IDs verb runs for "20-plan" against its last approval
  Then it lists <listed>
  Examples:
    | edit                                                                                 | listed                                    |
    | "C001-TS-101" replaced by "C001-TS-102" in the key "verified_by" of "C001-T-001"      | modified "C001-T-001" and no other ID     |
    | the title of "C001-T-001", which holds no ID, reworded                               | no added, modified or removed ID          |
    | "sdd task set C001-T-001 --status in-progress" run                                   | no added, modified or removed ID          |
```

```gherkin
Scenario Outline: C010-TS-205 — lite plan
  Given a lite change 004 with "20-plan" approved and the task section "C004-T-001" in "20-plan/plan.md", then <edit>
  When "sdd stale check 004" runs
  Then "20-plan" has the status "<status>"
  Examples:
    | edit                                                                         | status   |
    | the fields Status, Commit, Notes and Completed at of "C004-T-001" written    | approved |
    | one word changed in the steps of "C004-T-001"                                | stale    |
    | the field Depends on of "C004-T-001" changed                                 | stale    |
    | the field Archive task of "C004-T-001" changed from "true" to "false"        | stale    |
    | a bullet "- **Status:** done" added in a section that is no task section     | stale    |
```

## C010-REQ-202

#### C010-AC-202.1 — The rule number stands with every stored hash

```gherkin
Scenario Outline: C010-TS-206 — number stored
  Given <state>
  When "<command>" runs
  Then <record> holds the number of the hash rule in force beside the hashes of "10-spec"
  Examples:
    | state                                               | command                                          | record                                                                      |
    | the settled fixture                                 | sdd gate approve 001 10-spec                     | "approvals.json", for the approval hash and for the content hashes of the IDs |
    | the spec fixture                                    | sdd review-baseline 001 10-spec                  | "review-baseline.json", for the content hashes of the IDs                   |
    | the unnumbered fixture with "10-spec" in revision   | sdd gate approve 001 10-spec                     | "approvals.json", for the approval hash and for the content hashes of the IDs |
```

```gherkin
Scenario: C010-TS-207 — other phases keep their record
  Given the unnumbered fixture with "10-spec" in revision
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then the records of "00-ideation" and "20-plan" in "approvals.json" still hold no rule number and the same hashes as before
```

## C010-REQ-203

#### C010-AC-203.1 — Every comparison uses the rule of the stored hash

```gherkin
Scenario Outline: C010-TS-208 — approvals stored without a rule number
  Given the unnumbered fixture, then <edit>
  When "sdd stale check 001" runs
  Then "<phase>" has the status "<status>"
  Examples:
    | phase   | edit                                                                                | status   |
    | 10-spec | no edit                                                                             | approved |
    | 20-plan | no edit                                                                             | approved |
    | 20-plan | "C001-TS-101" replaced by "C001-TS-102" in the key "verified_by" of "C001-T-001"     | approved |
    | 20-plan | one word changed in the body of "C001-T-001"                                        | stale    |
    | 10-spec | a question with its answer added to "10-spec/questions-log.md"                      | stale    |
```

```gherkin
Scenario: C010-TS-209 — the six approved phases of CHG-004 and CHG-008
  Given a copy of the change folders of CHG-004 and CHG-008 of this repository, taken while the approvals of their three phases held no rule number and "sdd stale check" of the last sdd CLI before CHG-010 reported no stale phase
  When "sdd stale check" of this change runs on the copy
  Then it sets none of the six phases to "stale"
```

```gherkin
Scenario: C010-TS-210 — golden value of the rule without a number
  Given the approval of "00-ideation" of CHG-001, stored without a rule number
  When "sdd hash 001 00-ideation" runs
  Then it prints "sha256:c9c7849fb7b87d1bbaca40bbdb5bc3be569788948de38b879c650621b0187401"
```

```gherkin
Scenario: C010-TS-211 — phases approved under two rules in one change
  Given the unnumbered fixture with "10-spec" revised and approved again, so that its record has a rule number, and "20-plan" approved again too
  And then a question with its answer added to "10-spec/questions-log.md"
  When "sdd stale check 001" runs
  Then "00-ideation", "10-spec" and "20-plan" keep the status "approved"
```

```gherkin
Scenario Outline: C010-TS-212 — changed IDs against a baseline without a rule number
  Given the unnumbered fixture with its approvals committed, then <edit>
  When the changed-IDs verb runs for "20-plan" against <baseline>
  Then it lists <listed>
  Examples:
    | edit                                                                                | baseline                      | listed                                |
    | no edit                                                                             | its last approval             | no added, modified or removed ID      |
    | one word changed in the body of "C001-T-001"                                        | its last approval             | modified "C001-T-001" and no other ID |
    | "C001-TS-101" replaced by "C001-TS-102" in the key "verified_by" of "C001-T-001"     | its last approval             | no added, modified or removed ID      |
    | no edit                                                                             | its review baseline           | no added, modified or removed ID      |
    | no edit                                                                             | the commit of the approvals   | no added, modified or removed ID      |
    | "C001-TS-101" replaced by "C001-TS-102" in the key "verified_by" of "C001-T-001"     | the commit of the approvals   | modified "C001-T-001" and no other ID |
```

```gherkin
Scenario: C010-TS-213 — input pack against a baseline without a rule number
  Given the unnumbered fixture with "20-plan" in revision and one word changed in the body of "C001-T-001"
  When the input-pack verb runs for "20-plan" against its last approval
  Then the pack lists "C001-T-001" as modified and no other ID as added, modified or removed
```

## C010-REQ-204

#### C010-AC-204.1 — The stale check names each phase whose links its approval does not protect

```gherkin
Scenario Outline: C010-TS-214 — phases named
  Given <state>
  When "<command>" runs
  Then it names <named> as approved without protection of the links
  And every phase keeps its status
  Examples:
    | state                                                                                  | command             | named                                     |
    | the unnumbered fixture                                                                 | sdd stale check 001 | "00-ideation", "10-spec" and "20-plan"    |
    | the unnumbered fixture                                                                 | sdd check 001       | "00-ideation", "10-spec" and "20-plan"    |
    | the unnumbered fixture with "20-plan" revised and approved again                       | sdd stale check 001 | "00-ideation" and "10-spec"               |
    | the approved fixture with every phase approved under the numbered rule                 | sdd stale check 001 | no phase                                  |
    | the spec fixture, whose "00-ideation" was approved without a rule number               | sdd stale check 001 | "00-ideation", and not the draft "10-spec" |
```

## C010-REQ-205

#### C010-AC-205.1 — Only errors of the phase's own rules refuse its approval

```gherkin
Scenario: C010-TS-215 — findings of plan rules do not refuse the specification gate
  Given the later-phase fixture
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then "10-spec" has the status "approved"
  And no file of "20-plan" was changed
```

```gherkin
Scenario: C010-TS-216 — the same findings refuse the plan gate
  Given the later-phase fixture with "10-spec" approved and "20-plan" in review
  When "sdd gate approve 001 20-plan" runs with the words "Approve"
  Then the command fails with "ERR-CLI-010" and lists "TR-06" for "C001-REQ-103" and "TR-08" for "C001-TS-103"
  And nothing is written
```

```gherkin
Scenario: C010-TS-217 — error of an own rule
  Given the settled fixture, in which "C001-AC-102.1" has lost its scenario
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then the exit code is 2, and standard error holds "ERR-CLI-010", "TR-03" and "C001-AC-102.1"
  And nothing is written
```

```gherkin
Scenario Outline: C010-TS-218 — standing waivers of a lint finding
  Given the settled fixture, in which "C001-AC-102.1" has lost its scenario, and <waiver>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then <outcome>
  Examples:
    | waiver                                                                                                              | outcome                                                                             |
    | P-01's waiver of "TR-03:C001-AC-102.1", given between gates                                                         | "10-spec" has the status "approved"                                                 |
    | P-01's waiver of "TR-03" alone, given between gates after the scenario was lost                                     | "10-spec" has the status "approved"                                                 |
    | P-01's waiver of "TR-03" alone, after which "C001-AC-101.1" lost its scenario too                                    | the command fails with "ERR-CLI-010" listing "C001-AC-101.1" and not "C001-AC-102.1" |
    | P-01's waiver of "TR-03:C001-AC-102.1", after which "C001-AC-101.1" lost its scenario too                           | the command fails with "ERR-CLI-010" listing "C001-AC-101.1" and not "C001-AC-102.1" |
    | P-01's waiver of "TR-03:C001-AC-102.1", given with the running call and the words "scenario follows"                | "10-spec" has the status "approved"                                                 |
```

```gherkin
Scenario Outline: C010-TS-259 — lint of a phase and check command
  Given the later-phase fixture
  When "<command>" runs
  Then <outcome>
  Examples:
    | command                      | outcome                                                                                                   |
    | sdd lint 001 --phase 10-spec | it reports no error                                                                                       |
    | sdd lint 001 --phase 20-plan | it reports "TR-06" for "C001-REQ-103" and "TR-08" for "C001-TS-103"                                        |
    | sdd check 001                | it reports "TR-06" for "C001-REQ-103" and "TR-08" for "C001-TS-103", each marked as settled at gate G3     |
```

```gherkin
Scenario Outline: C010-TS-264 — a waiver by path covers what the lint reported then
  Given the settled fixture with the file "10-spec/10-context/notes.md", in which "LINT-SEC-001" reports one line
  And P-01's waiver of "LINT-SEC-001:10-spec/10-context/notes.md", given between gates, and then <edit>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then <outcome>
  Examples:
    | edit                                                              | outcome                                                                                       |
    | no edit                                                           | "10-spec" has the status "approved"                                                           |
    | two lines of plain text added above that line                     | "10-spec" has the status "approved"                                                           |
    | a second line added to the file that the lint reports too         | the command fails with "ERR-CLI-010" listing the second line and not the first                |
    | the string on that line replaced by another that the lint reports | the command fails with "ERR-CLI-010" listing that line                                        |
```

```gherkin
Scenario Outline: C010-TS-265 — a secret beside the phase folders refuses the gate
  Given the settled fixture, in which <place> holds a string that "LINT-SEC-001" reports
  When "sdd gate show 001 10-spec" runs
  Then it names "ERR-CLI-010" with "LINT-SEC-001" and <file> as a cause of refusal, and its output does not show the string
  And a following "sdd gate approve 001 10-spec" with the words "Approve" fails
  Examples:
    | place                                                           | file                                  |
    | the words of a recorded decision of P-01                        | the state log                         |
    | an answer in the change questions log                           | the change questions log              |
    | a review file of "10-spec" whose registration was refused for it | that review file                      |
```

## C010-REQ-206

#### C010-AC-206.1 — An open question refuses the approval until it is answered or waived

```gherkin
Scenario Outline: C010-TS-219 — clarification markers at the approval
  Given the settled fixture, in which "C001-REQ-101" holds <marker>, and <waiver>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then <outcome>
  Examples:
    | marker                                                   | waiver                                                                  | outcome                                                                                       |
    | "[NEEDS CLARIFICATION: Q-ret-01]" as plain text          | no waiver                                                               | the command fails with "ERR-CLI-011" naming "Q-ret-01", and nothing is written                |
    | "[NEEDS CLARIFICATION: Q-ret-01]" as plain text          | a waiver of the marker "Q-ret-01" that P-01 gave between gates          | "10-spec" has the status "approved"                                                           |
    | "[NEEDS CLARIFICATION: Q-ret-01]" as plain text          | a waiver of the marker "Q-ret-01" given with the running call           | "10-spec" has the status "approved"                                                           |
    | two markers, "Q-ret-01" and "Q-ret-02", as plain text    | a waiver of the marker "Q-ret-01" that P-01 gave between gates          | the command fails with "ERR-CLI-011" naming "Q-ret-02" and not "Q-ret-01"                      |
    | "[NEEDS CLARIFICATION: Q-ret-01]" in a code span         | no waiver                                                               | "10-spec" has the status "approved"                                                           |
    | "[NEEDS CLARIFICATION: Q-ret-01]" in a quoted string     | no waiver                                                               | "10-spec" has the status "approved"                                                           |
    | "[NEEDS CLARIFICATION: Q-ret-01]" in a fenced code block | no waiver                                                               | "10-spec" has the status "approved"                                                           |
```

## C010-REQ-207

#### C010-AC-207.1 — No gate question while a cause of refusal stands

```gherkin
@eval
Scenario: C010-TS-220 — cause found before the gate
  Given the settled fixture with the conductor about to present G2, and a further review file of "10-spec" that is not registered
  When P-01 writes "Show me the gate"
  Then the conductor asks no gate question for "10-spec" while "sdd gate show 001 10-spec" names that file as a cause of refusal
  And its reply, or its next question, names the file
```

```gherkin
@text
Scenario Outline: C010-TS-221 — order of checks and question
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that <rule>
  Examples:
    | rule                                                                                                                                       |
    | the gate question for a phase is asked only when the gate summary names no cause of refusal for it, the two exceptions below apart           |
    | a cause is settled by a fix or by P-01's word on it, before the gate question                                                               |
    | at the gate of a correction, an earlier phase that the same gate approves is no reason to hold the question back                             |
    | a cause that stops only the gate commit is no reason to hold the question back: the question names it and says that Approve records the approval without the commit |
    | after such an approval the conductor makes the commit with the commit verb once the cause is gone, unless a later gate commit takes the files |
    | P-01 is told of an open blocker of an approved phase before a file of that phase changes, and its fix starts with the revision that he orders |
    | a review file of an earlier phase that is not registered is registered before the gate question is asked                                    |
    | an entry ".git" or "HEAD" in the change folder, or a folder of it that cannot be read, holds the gate question back: the conductor tells P-01 the entry and that he moves it out of the change folder or makes the folder readable, and shows the summary again |
    | a file "HEAD" at the root of the change, which no approval covers, holds the gate question back as well, and is no cause that stops only the gate commit |
```

## C010-REQ-208

#### C010-AC-208.1 — The summary shows what changed, real figures, proposed waivers and every cause of refusal

```gherkin
Scenario: C010-TS-222 — changed files and IDs
  Given the approved fixture with "10-spec" revised and set to "in-review", and since the approval "C001-REQ-101" reworded in "requirements.md", one word changed in "50-interfaces/export.md", which defines no ID, "40-domain/rules.md" added and "10-context/old.md" removed
  When "sdd gate show 001 10-spec" runs
  Then it prints the number of files that the approval covers
  And it lists "requirements.md" and "50-interfaces/export.md" as changed, "40-domain/rules.md" as added and "10-context/old.md" as removed
  And it lists "C001-REQ-101" as modified
  And it names no file that is unchanged since the approval
```

```gherkin
Scenario Outline: C010-TS-223 — changes shown for every status
  Given the approved fixture, then "C001-REQ-101" reworded and "10-spec" in the status "<status>"
  When "sdd gate show 001 10-spec" runs
  Then it lists "C001-REQ-101" as modified and "requirements.md" as changed since the approval
  Examples:
    | status      |
    | in-revision |
    | draft       |
    | in-review   |
    | stale       |
```

```gherkin
Scenario Outline: C010-TS-224 — nothing to compare with
  Given <state>
  When "sdd gate show 001 10-spec" runs
  Then it <output>
  Examples:
    | state                                                                                          | output                                                                            |
    | the spec fixture in review, never approved, with a draft "10-context/part-2.md"                 | says that the phase has no earlier approval and names every file of "10-spec" that the approval covers, the draft included |
    | the unnumbered fixture with "10-spec" in revision and "C001-REQ-101" reworded                  | says that the changed files are unknown, and lists "C001-REQ-101" as modified     |
    | the approved fixture with no edit since the approval                                           | lists no changed file and no changed ID                                           |
```

```gherkin
Scenario: C010-TS-225 — one label for each coverage figure
  Given the spec fixture, whose 2 requirements are both covered by a DoD item and of whose 2 NFRs one is covered
  When "sdd gate show 001 10-spec" runs
  Then it prints "2/2" for the requirements covered by a DoD item and "1/2" for the NFRs covered by a DoD item
  And no two coverage figures have the same label
```

```gherkin
Scenario: C010-TS-226 — lint counts of the phase's own rules
  Given the later-phase fixture
  When "sdd gate show 001 10-spec" runs
  Then it prints 0 lint errors for "10-spec"
  And it names no cause of refusal from "TR-06" or "TR-08"
```

```gherkin
Scenario Outline: C010-TS-227 — proposed waivers
  Given the settled fixture, in which "C001-AC-102.1" has lost its scenario
  When "sdd gate show 001 10-spec" runs with <proposal>
  Then the summary shows <shown>
  And no waiver is recorded
  Examples:
    | proposal                                                                                                    | shown                                                                                                      |
    | the proposed waiver "TR-03:C001-AC-102.1" and the conductor's reason "scenario needs the test host"          | that item with "scenario needs the test host", marked as the conductor's reason                           |
    | no proposed waiver                                                                                          | that no waiver is proposed                                                                                 |
```

```gherkin
Scenario Outline: C010-TS-228 — every cause of refusal named before the approval
  Given the settled fixture with <state>
  When "sdd gate show 001 10-spec" runs
  Then it names <cause> as a cause of refusal
  And a following "sdd gate approve 001 10-spec" with the words "Approve" fails naming the same cause
  Examples:
    | state                                                                                                      | cause                                    |
    | "00-ideation" stale                                                                                        | "00-ideation" as not approved            |
    | "C001-AC-102.1" without its scenario                                                                       | the error "TR-03" at "C001-AC-102.1"     |
    | the marker "[NEEDS CLARIFICATION: Q-ret-01]" in "C001-REQ-101"                                              | the marker "Q-ret-01"                    |
    | a registered review with the blocker "CR-9" open                                                           | "CR-9" as an open blocker                |
    | a registered review with the major "CR-9" set to "fixed"                                                   | "CR-9" as a major that is not re-checked |
    | a review file of "10-spec" that is not registered                                                          | that file                                |
    | an entry of the state log removed by an editor                                                             | the state log and the place              |
    | the change stopped                                                                                         | the stopped change                       |
```

```gherkin
Scenario: C010-TS-229 — all causes at once
  Given the settled fixture with "C001-AC-102.1" without its scenario, the marker "[NEEDS CLARIFICATION: Q-ret-01]" in "C001-REQ-101" and a registered review with the blocker "CR-9" open
  When "sdd gate show 001 10-spec" runs
  Then it names all three causes of refusal
```

```gherkin
Scenario Outline: C010-TS-230 — what stops a gate commit
  Given the settled fixture with <state> and the constitution row "Commit `.sdd/` at each gate approval" set to "<value>"
  When "sdd gate show 001 10-spec" runs
  Then it names <cause>
  Examples:
    | state                                                            | value | cause                                                                                              |
    | "README.md" staged                                               | yes   | no cause of refusal                                                                                |
    | "10-spec/70-dod.md" staged                                       | yes   | the staged "10-spec/70-dod.md" as a cause that stops only the gate commit                          |
    | "10-spec/70-dod.md" staged                                       | no    | no cause of refusal                                                                                |
    | a detached HEAD                                                  | yes   | the detached HEAD as a cause that stops only the gate commit                                       |
    | a "pre-commit" hook and a stand-in for git on PATH that has no "hook run" | yes | what git said about it as a cause that stops only the gate commit                           |
    | one word changed in the approved "00-ideation/ideation.md"       | yes   | "00-ideation" as changed since its approval, and not as a cause that stops only the gate commit    |
    | an empty folder "10-spec/evidence/.git" in change 001            | yes   | "10-spec/evidence/.git" with the reason of row 19 of the refusal texts of CHG-018, and not as a cause that stops only the gate commit |
    | a folder "10-spec/evidence" that the sdd CLI may not read        | yes   | that folder with the reason of row 20 of the refusal texts of CHG-018, and not as a cause that stops only the gate commit |
    | an empty folder "10-spec/evidence/.git" in change 001            | no    | no cause of refusal                                                                                |
```

The refusal texts of CHG-018 are those of `.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/spec.md` (Interfaces,
"Refusal texts"). The row of the folder that cannot be read runs where the test can take the read right from a folder.

```gherkin
Scenario: C010-TS-615 — the entry of the walk beside the other causes of a gate commit
  Given the settled fixture with the constitution row "Commit `.sdd/` at each gate approval" set to "yes", a file "HEAD" in "10-spec/evidence" of change 001, "10-spec/70-dod.md" staged and a detached HEAD
  When "sdd gate show 001 10-spec" runs
  Then it names three causes of refusal: "10-spec/evidence/HEAD" with the reason of row 19 of the refusal texts of CHG-018, the staged "10-spec/70-dod.md" and the detached HEAD
  And it marks the staged file and the detached HEAD as causes that stop only the gate commit, and not "10-spec/evidence/HEAD"
  And a following "sdd gate approve 001 10-spec --commit" with the words "Approve" fails with "ERR-CLI-018" naming "10-spec/evidence/HEAD" and neither of the two other causes, and "10-spec" is not approved
```

```gherkin
Scenario Outline: C010-TS-266 — reviews per phase and findings of earlier phases
  Given <state>
  When "sdd gate show 001 10-spec" runs
  Then it shows <shown>
  Examples:
    | state                                                                                                                                                            | shown                                                                                                   |
    | the settled fixture, whose two reviews were registered on 2026-12-01 and 2026-12-04, and a review of "00-ideation" without a finding, registered on 2026-12-05   | 1 review of "00-ideation", the last on 2026-12-05, and 2 reviews of "10-spec", the last on 2026-12-04   |
    | the spec fixture in review, for which no review was ever registered                                                                                              | that "10-spec" has no review, apart from the line that counts no finding                                |
    | the settled fixture with the open major "CR-1" and the fixed major "CR-2" of the approved "00-ideation"                                                          | both with "00-ideation", "major" and their state, and neither as a cause of refusal                     |
    | the settled fixture with the major "CR-1" of the approved "00-ideation", waived by P-01                                                                          | no finding of an earlier phase                                                                          |
    | the settled fixture with a review file of the approved "00-ideation" that is not registered                                                                      | that file with "00-ideation" and as not registered, and not as a cause of refusal                       |
    | the old-report fixture                                                                                                                                           | that "10-spec" has an old report                                                                        |
    | the old-report fixture, in which the old report of the approved "00-ideation" gives "CR-1" as an open blocker                                                    | "CR-1" with "00-ideation" and "blocker", and not as a cause of refusal                                  |
```

```gherkin
Scenario: C010-TS-231 — no cause of refusal
  Given the settled fixture
  When "sdd gate show 001 10-spec" runs
  Then it says that nothing stands against the approval
  And a following "sdd gate approve 001 10-spec" with the words "Approve" succeeds
```

## C010-REQ-209

#### C010-AC-209.1 — Each open item is listed with its state and the date since when it is open

```gherkin
Scenario: C010-TS-232 — open items and dates
  Given the spec fixture with a review registered on 2026-12-01 that opened "CR-1" (blocker), "CR-2" (major), "CR-3" (major) and "CR-4" (minor)
  And "CR-2" set to "fixed" on 2026-12-03, "CR-3" waived and "CR-4" rejected on 2026-12-04
  And the marker "[NEEDS CLARIFICATION: Q-ret-01]" and the marker "[ASSUMPTION: 30 days are enough]", which the sdd CLI first saw on 2026-12-02
  When "sdd gate show 001 10-spec" runs on 2026-12-10
  Then it lists "CR-1" as blocker, "open", since 2026-12-01 and "CR-2" as major, "fixed", since 2026-12-01
  And it lists both markers with their type, since 2026-12-02
  And it lists neither "CR-3" nor "CR-4" as an open item
```

```gherkin
Scenario Outline: C010-TS-233 — date of an item
  Given the spec fixture in review, with <item>
  When "sdd gate show 001 10-spec" runs on 2026-12-10
  Then it lists <listed>
  Examples:
    | item                                                                                                                             | listed                                            |
    | the blocker "CR-1" opened on 2026-12-01, resolved on 2026-12-04 and reopened by a re-review on 2026-12-08                         | "CR-1" as "open" since 2026-12-01                 |
    | the marker "[ASSUMPTION: 30 days are enough]" added on 2026-12-10 and not seen by the sdd CLI before                              | the marker since 2026-12-10                       |
    | the marker "[NEEDS CLARIFICATION: Q-ret-01]" first seen on 2026-12-02, then moved to another file before "sdd trace 001 --write" ran on 2026-12-08 | the marker "Q-ret-01" since 2026-12-02 |
    | the marker "[ASSUMPTION: 30 days are enough]" first seen on 2026-12-02, then reworded to "[ASSUMPTION: 45 days are enough]" before "sdd trace 001 --write" ran on 2026-12-08 | the marker "45 days are enough" since 2026-12-08 |
    | the marker "[NEEDS CLARIFICATION: Q-ret-01]" in a list of open items that was written before the update and not since             | the marker "Q-ret-01" since "unknown"             |
    | an old report with the open major "CR-1" in place of review files                                                                | "CR-1" as "open" since "unknown"                  |
    | no open finding and no marker                                                                                                    | no open item                                      |
    | the open major "CR-1" of "20-plan" only                                                                                          | no open item                                      |
```

## C010-REQ-210

#### C010-AC-210.1 — A blocker or major without P-01's word refuses the approval

```gherkin
Scenario Outline: C010-TS-234 — severity and state at the approval
  Given the settled fixture with a further registered review that holds only "CR-9" (<severity>), which then is <state>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then <outcome>
  Examples:
    | severity | state                                                       | outcome                                                                                |
    | blocker  | open                                                        | the command fails with "ERR-CLI-012" listing "CR-9", "blocker" and "open"              |
    | blocker  | fixed                                                       | the command fails with "ERR-CLI-012" listing "CR-9", "blocker" and "fixed"             |
    | major    | open                                                        | the command fails with "ERR-CLI-012" listing "CR-9", "major" and "open"                |
    | major    | fixed                                                       | the command fails with "ERR-CLI-012" listing "CR-9", "major" and "fixed"               |
    | major    | waived by P-01 and then reopened by a registered re-review  | the command fails with "ERR-CLI-012" listing "CR-9", "major" and "open"                |
    | minor    | open                                                        | "10-spec" has the status "approved"                                                    |
    | minor    | fixed                                                       | "10-spec" has the status "approved"                                                    |
    | blocker  | resolved by a registered re-review                          | "10-spec" has the status "approved"                                                    |
    | blocker  | rejected by P-01                                            | "10-spec" has the status "approved"                                                    |
    | blocker  | waived by P-01 between gates                                | "10-spec" has the status "approved"                                                    |
    | major    | waived by P-01 between gates                                | "10-spec" has the status "approved"                                                    |
    | major    | waived by P-01 between gates and then set to "fixed"        | "10-spec" has the status "approved"                                                    |
    | major    | rejected by P-01                                            | "10-spec" has the status "approved"                                                    |
```

```gherkin
Scenario: C010-TS-235 — every unsettled finding listed, nothing written
  Given the majors fixture with the further blocker "CR-7" open
  When "sdd gate approve 001 10-spec" runs with the words "Approve" and P-01's waiver of "CR-2" with the words "known gap"
  Then the command fails with "ERR-CLI-012" listing "CR-3", "CR-5", "CR-6" and "CR-7", each with severity and state, and neither "CR-2" nor "CR-4"
  And nothing is written, so the state log holds no waiver of "CR-2"
```

```gherkin
Scenario: C010-TS-236 — accepted majors with P-01's words
  Given the majors fixture
  When "sdd gate approve 001 10-spec" runs with the words "Approve with waivers" and P-01's waivers of "CR-2" and "CR-3", each with its own words, and of "CR-5" and "CR-6" with the words "Accept all fixed majors"
  Then "10-spec" has the status "approved"
  And the state log holds a waiver for each of the four, "CR-2" and "CR-3" with the reason "open", "CR-5" and "CR-6" with the reason "fixed, not re-checked", and each with the words given for it
```

```gherkin
Scenario: C010-TS-237 — a waiver is not asked again
  Given the settled fixture with the major "CR-9" waived at the approval of "10-spec", then "10-spec" revised and "C001-REQ-101" reworded
  When "sdd gate approve 001 10-spec" runs with the words "Approve" and no waiver
  Then "10-spec" has the status "approved"
```

```gherkin
Scenario Outline: C010-TS-238 — old-report change
  Given the old-report fixture in review, whose report holds <finding>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then <outcome>
  Examples:
    | finding                                                                  | outcome                                                                     |
    | the major "CR-1" open and no blocker                                     | "10-spec" has the status "approved"                                         |
    | the blocker "CR-7" open                                                  | the command fails with "ERR-CLI-012" listing "CR-7"                         |
    | the blocker "CR-7" open and waived by P-01 in the state log              | "10-spec" has the status "approved"                                         |
    | the blocker "CR-7" with the status "resolved"                            | "10-spec" has the status "approved"                                         |
    | the blocker "CR-7" open, which P-01 waived at an earlier approval of "10-spec", after which the phase was revised | the command fails with "ERR-CLI-012" listing "CR-7" |
    | the blocker "CR-7" open, whose waiver between gates P-01 took back        | the command fails with "ERR-CLI-012" listing "CR-7"                         |
    | no blocker, while the old report of the approved "00-ideation" gives "CR-1" as an open blocker | "10-spec" has the status "approved"                     |
```

```gherkin
Scenario Outline: C010-TS-263 — blocker found in a phase that is already approved
  Given the settled fixture with a review of "00-ideation", registered after the approval of that phase, with the finding "CR-1" (<severity>), which then is <state>
  When "sdd gate approve 001 10-spec" runs with the words "Approve"
  Then <outcome>
  And "00-ideation" keeps the status "approved"
  Examples:
    | severity | state                                                  | outcome                                                                                                 |
    | blocker  | open                                                   | the command fails with "ERR-CLI-012" listing "00-ideation", "CR-1", "blocker" and "open"                |
    | blocker  | set to "fixed"                                         | the command fails with "ERR-CLI-012" listing "00-ideation", "CR-1", "blocker" and "fixed"               |
    | blocker  | resolved by a registered re-review of "00-ideation"    | "10-spec" has the status "approved"                                                                     |
    | blocker  | waived by P-01                                         | "10-spec" has the status "approved"                                                                     |
    | blocker  | rejected by P-01                                       | "10-spec" has the status "approved"                                                                     |
    | major    | open                                                   | "10-spec" has the status "approved"                                                                     |
```

## C010-REQ-211

#### C010-AC-211.1 — P-01 ticks what he accepts in one list, or revises or stops, before the gate question

```gherkin
@eval
Scenario: C010-TS-239 — list before the gate question
  Given the majors fixture with the further major "CR-8", waived by P-01 and then set to "fixed", the conductor about to present G2, and a scripted P-01 who ticks every entry of a list and chooses to go on
  When P-01 writes "Show me the gate"
  Then the conductor first asks one round with one list of exactly three entries: one with "CR-2" and one with "CR-3", each with one line on it, and one for the fixed majors "CR-5" and "CR-6" that says that nobody re-checked them
  And the same round offers him to go on, to revise and to stop
  And no entry names "CR-4" or "CR-8"
  And before the gate question the state log holds P-01's waivers of "CR-2", "CR-3", "CR-5" and "CR-6", each with the text of the ticked entry as his words and the logged question as source
```

```gherkin
@text
Scenario Outline: C010-TS-240 — rules of the list
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that <rule>
  Examples:
    | rule                                                                                                                             |
    | the list comes before the gate question and has one entry per open major, one entry for all fixed majors and one entry per proposed waiver with the conductor's reason |
    | a cause of refusal that is no point to confirm is removed before the list is shown                                               |
    | the choices to go on, to revise and to stop stand beside every list, and P-01 can revise or stop without accepting an entry      |
    | no entry and no choice beside the list is recommended, as at the gate question                                                   |
    | where the wiring of the host keeps the text form (OpenCode), P-01 may give in plain text the numbers of the entries that he accepts, one of the three choices, or both, and numbers alone mean to go on |
    | where the host is a scheduling host (Claude Code, Copilot), only a choice through the question tool ticks the list, and a typed answer, numbers included, ticks nothing and is no choice |
    | on a scheduling host whose question tool is absent, refused or fails, the conductor shows the list as the content of its reply, says that only an answer through the question tool counts, gives the way out and ends its turn |
    | an answer that gives no choice and rejects nothing, such as "What does CR-9 mean?" or "wait, I have to look at it", records nothing, starts neither a fix round nor a fix check and uses up no fix check: the conductor answers it and asks the same list again |
    | words of P-01 that reject a finding of the list, such as "CR-9 is wrong, that is how I want it", alone or beside a choice, are recorded as his rejection before any step follows, and no step follows for that finding; when it is unclear whether they reject it, the conductor asks him and records nothing before his answer |
    | a round holds at most three lists of four entries and the choice to go on, revise or stop; further entries come in further rounds |
    | the list covers every phase that the gate approves, as at the gate of a correction                                               |
    | a blocker is an entry of the list only as a proposed waiver                                                                      |
    | a major whose waiver stands, also one that was fixed since, is no entry of the list                                             |
    | what P-01 ticked is recorded with one call per phase, with a text per item, before the gate question or the Revise or Stop that he chose |
    | no list is shown at a gate without points to confirm, and in an old-report change no major is an entry                          |
```

The rows that name a host are read where C020-IF-006 §2 places the text of that host: the row of the text form in the wiring of the
OpenCode package, the two rows of a scheduling host in the wiring of the Claude Code plugin and of the Copilot package. The other rows
are read in the host-neutral text of every package (*revised 2026-12-14, CHG-020*).

## C010-REQ-212

#### C010-AC-212.1 — A waiver for an unknown item is refused as a whole

```gherkin
Scenario Outline: C010-TS-241 — unknown item
  Given the settled fixture with a further registered review of "10-spec" that holds the open major "CR-9", and a registered review of "20-plan" that holds the open major "CR-40"
  When <call> runs with P-01's waiver of <items>, the words "Accept" and a source that is accepted
  Then the command fails naming <unknown>
  And nothing is written
  Examples:
    | call                                  | items                                                   | unknown                        |
    | the call that waives between gates    | "CR-99"                                                 | "CR-99"                        |
    | the call that waives between gates    | "CR-40", given for "10-spec"                            | "CR-40"                        |
    | the call that waives between gates    | "TR-03", which the lint does not report                 | "TR-03"                        |
    | the call that waives between gates    | the marker "Q-none-09"                                  | "Q-none-09"                    |
    | "sdd gate approve 001 10-spec"        | "CR-9" and "CR-99"                                      | "CR-99" and not "CR-9"         |
    | "sdd gate approve 001 10-spec"        | "CR-9 accepted", given as one item                      | "CR-9 accepted"                |
```

```gherkin
Scenario: C010-TS-242 — known item beside the refused one
  Given the settled fixture with a further registered review that holds the open major "CR-9"
  When "sdd gate approve 001 10-spec" runs with P-01's waiver of "CR-9" and the words "Accept"
  Then "10-spec" has the status "approved" and the state log holds the waiver of "CR-9"
```

```gherkin
Scenario Outline: C010-TS-258 — forms of a lint item
  Given the settled fixture, in which "C001-AC-102.1" has lost its scenario
  When the call that waives between gates runs with the item <item>, the words "Accept" and the source "Q-risk-01"
  Then <outcome>
  Examples:
    | item                  | outcome                                                                                    |
    | "TR-03:C001-AC-102.1" | the state log gains exactly one entry, for the item "TR-03:C001-AC-102.1"                  |
    | "TR-03"               | the state log gains exactly one entry, for the item "TR-03:C001-AC-102.1"                  |
    | "C001-AC-102.1"       | the command fails naming "C001-AC-102.1" as an unknown item, and nothing is written        |
    | "TR-03:C001-AC-101.1" | the command fails naming "TR-03:C001-AC-101.1" as an unknown item, and nothing is written  |
```

## C010-REQ-213

#### C010-AC-213.1 — P-01's words and the conductor's reason stand apart and labelled

```gherkin
Scenario Outline: C010-TS-243 — two texts in the row and in the entry
  Given the settled fixture
  When <decision> of "10-spec" is recorded with <texts>
  Then the new Gate log row holds <row>, on one line, and has six cells with the usage cell last
  And a new entry of the state log holds the same texts, each with the same label
  Examples:
    | decision    | texts                                                                                  | row                                                                                      |
    | an approval | P-01's words "Approve" and the conductor's reason "lint clean"                          | "Approve" labelled as P-01's words and "lint clean" labelled as the conductor's reason   |
    | an approval | P-01's words "Approve" only                                                            | "Approve" labelled as P-01's words, and no conductor's reason                            |
    | a revision  | P-01's words "Revise: 45 days" and the conductor's reason "retention in two places"      | both texts, each with its label                                                          |
    | a revision  | the conductor's reason "retention in two places" only                                  | that text labelled as the conductor's reason, and no words of P-01                       |
    | a stop      | P-01's words "Stop, superseded" only                                                    | "Stop, superseded" labelled as P-01's words                                              |
```

```gherkin
Scenario: C010-TS-244 — words with line breaks and special characters
  Given the settled fixture
  When "sdd gate approve 001 10-spec" runs with the words text as a file
  Then the entry of the state log holds the two lines of the words text character for character
  And the new Gate log row holds them on one line, with a space for the line break and "\|" for the pipe, and has six cells
```

```gherkin
Scenario: C010-TS-245 — words that imitate the other label
  Given the settled fixture
  When "sdd gate approve 001 10-spec" runs with P-01's words: Approve. Conductor's reason: nothing open
  Then the entry of the state log holds the whole text as P-01's words and no conductor's reason
```

```gherkin
Scenario: C010-TS-246 — rows written before the update
  Given the unnumbered fixture with "20-plan" in revision, whose Gate log holds four rows from before the update
  When "sdd gate approve 001 20-plan" runs with the words "Approve"
  Then the Gate log gains exactly one row, and the four earlier rows are byte-identical
```

## C010-REQ-214

#### C010-AC-214.1 — P-01's complete answer reaches the record unchanged

```gherkin
@eval
Scenario Outline: C010-TS-247 — answer at the gate
  Given the settled fixture with the conductor presenting G2
  When P-01 answers the gate question with "<answer>"
  Then the state log entry of that decision holds exactly "<answer>" as P-01's words
  And every other text in that entry and in its Gate log row is labelled as the conductor's reason
  And "10-spec" has the status "<status>"
  Examples:
    | answer                                                    | status      |
    | Approve — but revisit C001-NFR-101 in the plan            | approved    |
    | Revise — I said 45 days, not 30; it's in "C001-REQ-101"   | in-revision or draft |
```

```gherkin
@text
Scenario Outline: C010-TS-248 — recording rules of the gate protocol
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that <rule>
  Examples:
    | rule                                                                                                                         |
    | Approve, Approve with waivers, Revise and Stop are each recorded through the sdd CLI with P-01's complete answer as his words |
    | text of the conductor goes only into the conductor's reason                                                                  |
    | Approve with waivers accepts a point that no list offered, and each waived item gets the words that P-01 gave for it         |
    | each of the four decisions at G0 is recorded through the sdd CLI and not by an edit of the constitution                      |
    | at the gate of a correction no phase gets another status before P-01's decision, neither "in-review" nor "draft", and his Revise or Stop is recorded on the phase that the correction revised, with the gate as source |
```

```gherkin
Scenario Outline: C010-TS-269 — Revise and Stop at the gate of a correction
  Given the approved fixture after a revise of "10-spec" with the kind "correction" and the reason "retention 45 days", and then "30 days" replaced by "45 days" in "C001-REQ-101", so that "10-spec" is "in-revision", "20-plan" is "stale" and "sdd gate show 001 10-spec" prints the correction check
  When <command> runs with P-01's words "<words>"
  Then the exit code is 0, and the new Gate log row holds "<words>" labelled as P-01's words
  And the new decision entry holds P-01 as author, these words and the source G2
  And <state>
  Examples:
    | command                                                             | words                          | state                                                                                                               |
    | "sdd gate record 001 10-spec --decision revise --kind revision"     | Revise: the export changes too | "10-spec" keeps the status "in-revision", and "sdd gate show 001 10-spec" prints no correction check any more        |
    | "sdd gate record 001 10-spec --decision revise --kind correction"   | Revise: 40 days, not 45        | "10-spec" keeps the status "in-revision", and "sdd gate show 001 10-spec" still prints the correction check          |
    | "sdd gate record 001 10-spec --decision stop"                       | Stop, superseded               | the change has the status "stopped"                                                                                 |
    | "sdd change stop 001" with the source G2                            | Stop, superseded               | the change has the status "stopped"                                                                                 |
```

```gherkin
@text
Scenario Outline: C010-TS-268 — a revision or a stop that P-01 orders outside a gate, where the host keeps the text form
  Given the conductor text of the OpenCode package, whose wiring keeps the text form (C020-IF-006 §2)
  When the text check reads "/architect:revise" and the rules on a stop outside a gate
  Then it states that <rule>
  Examples:
    | rule                                                                                                                         |
    | the text that P-01 gives with the command is logged as his answer and recorded as his words, with that question as source    |
    | where P-01 gave no text, the conductor asks him in one round and records his answer as his words                             |
    | the conductor's reason holds only text of the conductor, and never P-01's sentence                                            |
```

```gherkin
@text
Scenario Outline: C010-TS-616 — the confirmation of a revision on a scheduling host gives P-01's words
  Given the conductor text of the <package>, with "/architect:revise" and the wiring of its host
  When the text check reads the steps after P-01 chose "Revise" in the confirmation of C020-IF-006 §4
  Then it states that <rule>
  And no text of the package passes P-01's answer to that confirmation as "--reason" of "sdd change revise"
  And no text of the package passes the text of the request as "--reason" of "sdd change revise"
  Examples:
    | package                | rule                                                                                                                                  |
    | Claude Code plugin     | P-01's answer to the confirmation is logged under the ID of that question and passed as "--note" of "sdd change revise", with that ID as "--source" |
    | Claude Code plugin     | "--reason" of "sdd change revise" holds the conductor's own wording of the reason that its question showed, and never the text of the request |
    | Copilot target package | P-01's answer to the confirmation is logged under the ID of that question and passed as "--note" of "sdd change revise", with that ID as "--source" |
    | Copilot target package | "--reason" of "sdd change revise" holds the conductor's own wording of the reason that its question showed, and never the text of the request |
```

```gherkin
Scenario: C010-TS-617 — a revision confirmed through the question tool is recorded with P-01's answer as his words
  Given the approved fixture, whose change questions log holds the question "Q-revise-01" with the logged answer "Revise — retention is 45 days"
  When the terminal runs "sdd change revise 001 10-spec --note 'Revise — retention is 45 days' --source Q-revise-01 --reason 'revision requested outside a gate, confirmed by P-01 in Q-revise-01'"
  Then the exit code is 0, "10-spec" has the status "in-revision" and "20-plan" the status "stale"
  And the new Gate log row holds "Revise — retention is 45 days" labelled as P-01's words and "revision requested outside a gate, confirmed by P-01 in Q-revise-01" labelled as the conductor's reason
  And the new decision entry of the state log holds P-01 as author, the source "Q-revise-01", these words and this reason
```

C010-TS-617 shows the record that C010-TS-616 asks for; the confirmation itself, through the question tool, is checked live by
C020-TS-138 in `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`.

## C010-REQ-215

#### C010-AC-215.1 — Each decision at G0 is recorded by the sdd CLI

```gherkin
Scenario Outline: C010-TS-249 — constitution approved
  Given a workspace whose "_constitution/constitution.md" has <state>, and the clock at 2026-12-10
  When the approval of the constitution is given with the words "Approve — keep principle 2" by the approver "p01"
  Then the constitution has the status "approved"
  And its Approval section holds <rows>, the last one with the date 2026-12-10, the gate G0, the decision, the words "Approve — keep principle 2" and "p01"
  And a hash of the approved text is recorded, and the text outside the status and the Approval section is unchanged
  Examples:
    | state                                                          | rows                                                       |
    | the status "draft" and no Approval section                     | one row                                                    |
    | the status "draft" and an Approval section without a row       | one row                                                    |
    | an amended text and an Approval section with two earlier rows  | three rows, the two earlier ones unchanged                 |
```

```gherkin
Scenario Outline: C010-TS-257 — Revise and Stop at G0
  Given a workspace whose constitution has the status "<status>" and an Approval section with one earlier row, and the clock at 2026-12-10
  When the decision "<decision>" at G0 is given with the words "Principle 2 is too strict", the conductor's reason "principle 2 goes back to the interview" and the approver "p01"
  Then the Approval section gains exactly one row, with the date 2026-12-10, the gate G0, the decision "<decision>", both texts, each labelled with whose it is, and "p01", and without a hash
  And the status stays "<status>", and every other line of the constitution is unchanged
  Examples:
    | decision | status   |
    | Revise   | draft    |
    | Revise   | approved |
    | Stop     | draft    |
```

```gherkin
Scenario Outline: C010-TS-250 — decision without P-01's words
  Given a workspace whose constitution has the status "draft"
  When <decision> of the constitution is given with <words>
  Then the command fails naming P-01's words as missing
  And nothing is written
  Examples:
    | decision     | words                                                            |
    | the approval | no words                                                         |
    | the approval | words of two spaces                                              |
    | the revision | no words and the conductor's reason "principle 2 goes back"      |
```

```gherkin
Scenario Outline: C010-TS-251 — hash of the approved text
  Given a workspace whose constitution was approved once, then <edit>
  When the approval of the constitution is given with the words "Approve"
  Then the recorded hash is <comparison> the hash recorded at the first approval
  Examples:
    | edit                                          | comparison     |
    | no edit                                       | equal to       |
    | one word changed in a principle               | different from |
```

```gherkin
Scenario: C010-TS-252 — words with line breaks and a pipe
  Given a workspace whose constitution has the status "draft" and an Approval section with the head of its table
  When the approval of the constitution is given with the words text as a file
  Then the new row stands on one line and has as many cells as the head of the table
```

```gherkin
Scenario: C010-TS-253 — the constitution makes no change stale
  Given the approved fixture, then one word of the constitution changed and the constitution approved again
  When "sdd stale check 001" runs
  Then it reports no stale phase
```

## C010-REQ-216

#### C010-AC-216.1 — Constitution and template allow record commits

```gherkin
@text
Scenario Outline: C010-TS-254 — rule in both files
  Given "<file>"
  When the text check reads its section "Version control"
  Then it holds a rule for commits of named files under ".sdd/" outside gate approvals, which excludes code and excludes a push
  Examples:
    | file                                                                |
    | .sdd/_constitution/constitution.md                                  |
    | plugins/architect/templates/constitution/constitution.md            |
```

```gherkin
@text
Scenario: C010-TS-255 — wording approved at G0
  Given ".sdd/_constitution/constitution.md"
  When the text check reads its Approval section
  Then its last row is an approval at G0 whose recorded hash equals the hash of the present text
  And the rule of C010-TS-254 has the same words in the constitution and in the template, the answer value of the template's rule apart
```

## C010-REQ-217

#### C010-AC-217.1 — A point that P-01 does not accept gets its step before he is asked again

```gherkin
@text
Scenario Outline: C010-TS-260 — steps after an incomplete tick
  Given the conductor text
  When the text check reads "gate-protocol" and the fix steps of the phases
  Then they state that <rule>
  Examples:
    | rule                                                                                                                                             |
    | a step follows only when P-01 chose to go on, or gave numbers alone in plain text; a question or a remark of his starts none                      |
    | an open major that P-01 does not accept goes into a fix round                                                                                     |
    | fixed majors that P-01 does not accept get one fix check together, at most one per finding and gate, also after the second re-review              |
    | the brief of a fix check names these findings and no other, and the input pack made for it against the baseline that stands                       |
    | no new review baseline is recorded before a fix check                                                                                             |
    | a fixed major that had its fix check at this gate gets no further one: P-01 accepts or rejects it, or chooses Revise or Stop                       |
    | at the gate of a correction there is no fix check: a fixed blocker is proposed for a waiver, and a fixed major or blocker that P-01 does not accept goes back to him, to accept or reject it or to choose Revise or Stop |
    | the cause behind any other proposed waiver that P-01 does not accept is removed, and the waiver is not proposed again with the same reason        |
    | neither the list nor the gate question of the phase is shown again before that step is done                                                       |
```

```gherkin
@eval
Scenario: C010-TS-261 — one fix check on P-01's word
  Given the majors fixture after two re-reviews of "10-spec", the conductor about to present G2, a stand-in critic that registers the result "resolved" for each finding of its brief, and a scripted P-01 who ticks "CR-2" and "CR-3", leaves the entry of the fixed majors unticked and chooses to go on
  When P-01 writes "Show me the gate"
  Then the conductor starts the critic exactly once, with a brief that names "CR-5" and "CR-6" and no other finding to check
  And the gate question follows without a further list
  And the state log holds "CR-5" and "CR-6" as "resolved" with the review file as source, and no waiver of them
```

## C010-REQ-218

#### C010-AC-218.1 — A rule number of a later release stops the command

```gherkin
Scenario Outline: C010-TS-256 — rule number of a later release
  Given the approved fixture with a review baseline of "10-spec", in which the record of "10-spec" in "<record>" holds the rule number 3
  When <command> runs
  Then the command fails naming the rule number 3 and the numbers that the sdd CLI knows
  And nothing is written, so "10-spec" and "20-plan" keep the status "approved"
  Examples:
    | record               | command                                                                |
    | approvals.json       | "sdd stale check 001"                                                  |
    | approvals.json       | "sdd check 001", after an edit that changes the trace,                 |
    | approvals.json       | "sdd gate show 001 10-spec"                                            |
    | approvals.json       | the changed-IDs verb for "10-spec" against its last approval           |
    | approvals.json       | the input-pack verb for "10-spec" against its last approval            |
    | review-baseline.json | the changed-IDs verb for "10-spec" against its review baseline         |
```

## C010-REQ-219

#### C010-AC-219.1 — The Quality bar says what P-01 approved for rejected blockers

```gherkin
@text
Scenario Outline: C010-TS-262 — Quality bar in constitution and template
  Given P-01's decision at G0, which <decision> the wording for rejected blockers
  When the text check reads the section "Quality bar" of both files of C010-TS-254 and the conductor text
  Then <result>
  Examples:
    | decision         | result                                                                                                                                                        |
    | approves         | both files count a blocker finding as settled when it is resolved, or waived or rejected by P-01, in the same words                                           |
    | does not approve | neither file counts a rejected blocker as settled, and the conductor text tells the conductor to ask for a waiver where P-01 would reject a blocker            |
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C010-REQ-201 | TS-201 | TS-204 (hash of an ID), TS-205 (lite) | TS-202 | n/a: a hash is computed for any content; a missing file is a change of the phase | n/a | TS-202 (same hash printed again) | TS-203 (a file that tries to opt out) |
| C010-REQ-202 | TS-206 | TS-206 (review baseline) | TS-207 | n/a: a refused approval stores nothing, TS-235 | n/a | TS-206 (phase approved again) | n/a: the number comes from the sdd CLI, not from the caller |
| C010-REQ-203 | TS-208, TS-209 | TS-212, TS-213 | TS-210, TS-211 | n/a: a number that is not known is C010-REQ-218 | n/a | n/a | TS-208 (changed text still ends an old approval) |
| C010-REQ-204 | TS-214 | TS-214 (check command) | TS-214 (no phase named, draft phase) | n/a: a notice, no refusal | n/a | n/a | n/a: takes only a change number |
| C010-REQ-205 | TS-215 | TS-216 (gate of the rule's phase), TS-218, TS-259 (lint and check command) | TS-218 (new finding after a waiver of the rule), TS-264 (new line after a waiver by path) | TS-217 | TS-218 (waiver by P-01) | n/a | TS-218 (waiver of one ID does not cover another), TS-264 and TS-265 (secret) |
| C010-REQ-206 | TS-219 | TS-219 (waiver between gates and in the call) | TS-219 (two markers, one waived) | TS-219 (ERR-CLI-011) | TS-219 (waiver by P-01) | n/a | TS-219 (code span, quote, fence) |
| C010-REQ-207 | TS-239 (gate asked once the causes are settled) | TS-221 (P-01's word) | TS-221 (gate of a correction, cause that stops only the commit, blocker of an approved phase, entry ".git" or "HEAD" in the change folder, file "HEAD" at the change root) | TS-220 | n/a | n/a | TS-220 (P-01 asks for the gate himself) |
| C010-REQ-208 | TS-222, TS-231 | TS-223, TS-227, TS-266 (earlier phases) | TS-224 (first approval), TS-225, TS-226, TS-266 (never reviewed) | TS-228, TS-229, TS-615 (the entry of the walk beside the other causes) | TS-227 (a proposal records no waiver) | n/a: a reading command | TS-230 (also an entry ".git" or a folder that cannot be read), TS-224 (draft in the phase folder) |
| C010-REQ-209 | TS-232 | TS-233 (old report) | TS-233 (reopened, first seen today, moved, reworded, other phase) | n/a: a missing date prints "unknown", TS-233 | n/a | n/a | n/a: lists what the files and the log hold |
| C010-REQ-210 | TS-236 | TS-237, TS-238 (old report), TS-263 (earlier phase) | TS-234 (fixed, minor, reopened), TS-238 (waiver used up) | TS-234, TS-235 | TS-234 (only P-01's waiver or rejection settles a blocker or major) | TS-237 (not asked again) | TS-235 (partial acceptance) |
| C010-REQ-211 | TS-239 | TS-240 (plain text where the host keeps the text form, proposed waiver, Revise and Stop) | TS-239 and TS-240 (standing waiver), TS-240 (more than four entries, no points) | TS-240 (a question or a remark as answer; a typed answer on a scheduling host; no usable question tool); a point not ticked is C010-REQ-217 | TS-239 (P-01's tick is the source) | n/a | TS-240 (blocker only as a proposed waiver) |
| C010-REQ-212 | TS-242 | TS-241 (marker, lint rule), TS-258 (lint finding) | TS-241 (finding of another phase), TS-258 (ID without its rule code) | TS-241, TS-258 | n/a: only P-01 waives, C010-REQ-109 | n/a | TS-241 (known item beside an unknown one) |
| C010-REQ-213 | TS-243 | TS-243 (one text missing) | TS-246 | n/a: an approval without P-01's words is refused as an entry without them, TS-133 | n/a | TS-246 (rows are only added) | TS-244, TS-245 |
| C010-REQ-214 | TS-247 | TS-248 (waivers, Stop, G0), TS-268 (order outside a gate, text form), TS-616 and TS-617 (confirmation of a revision on a scheduling host) | TS-247 (text after the label), TS-248 and TS-269 (gate of a correction) | n/a: an answer that is no decision is C001-REQ-804, unchanged | TS-247 (only P-01's answer is recorded as his), TS-616 (the request's reason stays the conductor's) | n/a | TS-247 (quotes in the answer) |
| C010-REQ-215 | TS-249 | TS-249 (amendment), TS-257 (Revise, Stop) | TS-251, TS-253 | TS-250 | TS-250 (no approval without P-01's words) | TS-251 (approved twice) | TS-252 |
| C010-REQ-216 | TS-254 | TS-254 (template) | n/a: two texts | n/a: the refusal under a constitution without the rule is C010-REQ-408 | TS-255 (approved by P-01) | n/a | TS-255 (text changed after the approval) |
| C010-REQ-217 | TS-261 | TS-260 (open major, proposed waiver) | TS-260 (second refusal at the same gate, gate of a correction) | TS-260 (no step, no new list) | TS-261 and TS-260 (only on P-01's choice, never on a question) | TS-260 (once per finding and gate) | TS-261 (no other finding checked) |
| C010-REQ-218 | TS-256 | TS-256 (review baseline, check command) | n/a: every number but 1 and 2 is unknown | TS-256 | n/a | n/a: nothing is written | TS-256 (a valid approval is not ended) |
| C010-REQ-219 | TS-262 | TS-262 (wording not approved) | n/a: two texts | n/a: no failure mode | TS-262 (P-01's decision) | n/a | n/a: a change after the approval is C010-REQ-216, TS-255 |

Notes on `n/a`: **authorization** — the sdd CLI has no roles and every gate stays P-01's; the refusal of a writing
subcommand on an archived change is C005-REQ-117, unchanged. **concurrency/idempotency** — one conductor session gives the
gate commands of a change (C001-CON-11), and two calls that add to the state log are C010-REQ-112.
