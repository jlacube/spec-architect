---
id: "C021-CAP-01"
artifact: spec/acceptance
change: "CHG-021"
phase: 10-spec
status: draft
capability: "gates"
---
# C021-CAP-01 — Acceptance criteria and scenarios

"Survey" and the entries E-nn: as in `requirements.md`. Every scenario is an integration scenario that runs the bundled sdd CLI in a
temporary workspace, except C021-TS-116, which is a text check. Fixture IDs and change numbers in the scenarios are examples, not IDs of
this repository. Clock times are those of one day, 2026-12-01; a test may shift them all by the same amount.

**No file changes.** Where a scenario says so, the test notes the path and the bytes of every file of the workspace folder before the
command and compares them after it: no file is added, changed or removed. That includes `.sdd/usage.jsonl`, `.sdd/registry.json`,
`.sdd/SDD.md`, and `change.md` and `approvals.json` of each change.

## C021-REQ-101

#### C021-AC-101.1 — While an earlier phase is corrected, the figures of a later phase count its suspended window

**Correction fixture.** Usage reading is on ("Read session usage | yes"). Change 001 (profile full, status `active`) has `00-ideation`
approved at 08:00 and `10-spec` approved at 09:00, which opens the `20-plan` window; `20-plan` is in review. At 11:30 a correction of
`10-spec` is ordered: `10-spec` is in revision and the current phase, `20-plan` stays in review and its window is suspended. The
transcripts hold two turns that name the change:

- 09:01 to 11:11, in the `20-plan` window: 13 requests with total 1,200,000 tokens, 9,000,000 cache reads and 80,000 output tokens;
  working time 2 h 10 min;
- 11:31 to 12:01, in the `10-spec` window: 3 requests with total 300,000 tokens, no cache reads and no output tokens; working time 30 min.

The commands run at 12:15. `.sdd/usage.jsonl` holds the entries of the three gate events and none of another change, unless the scenario
says otherwise.

```gherkin
Scenario Outline: C021-TS-101 — "sdd <command>" prints the figures of the suspended window
  Given the correction fixture, with every file of the workspace noted
  When "sdd <command> 001 20-plan" runs
  Then the exit code is 0
  And the output holds exactly one "Measured" line: "Measured (open window since 2026-12-01 09:00): total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min"
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" included
  Examples:
    | command   |
    | estimate  |
    | gate show |
```

```gherkin
Scenario: C021-TS-102 — the Target lines of 20-plan count the suspended window
  Given the correction fixture, whose suspended "20-plan" window also holds 10 specialists' "sdd" calls
  And ".sdd/usage.jsonl" holds baseline entries of the full change CHG-007 that sum to total 20,000,000, working_time 36,000 and sdd_calls 560
  And its entries of change 001 sum to total 15,000,000, working_time 22,800 and sdd_calls 230
  When "sdd gate show 001 20-plan" runs
  Then the line of C004-NFR-101 shows the value 16,200,000 against the threshold 16,000,000 and ends with "above"
  And the line of C004-NFR-102 shows the value 8 h 30 min against the threshold 9 h 00 min and ends with "within"
  And the line of C004-NFR-103 shows the value 240 against the threshold 280 and ends with "within"
  And none of the three lines holds "open window not measured"
```
Note: without the suspended window the first value is 15,000,000 and reads "within" (survey E-16). The 300,000 tokens of the open
`10-spec` window are in no value: an earlier phase's window counts from its approval on (rationale of C021-REQ-101).

```gherkin
Scenario Outline: C021-TS-103 — the notice "above the top of the range" for a suspended window: top <top>, "sdd <command>"
  Given the correction fixture, whose ".sdd/usage.jsonl" also holds a closing entry of "20-plan", kind "first pass", of one other full change with total <top>
  When "sdd <command> 001 20-plan" runs
  Then the "Measured" line shows total 1,200,000 and <notice>
  Examples:
    | command   | top       | notice                                      |
    | estimate  | 1,000,000 | ends with "above the top of the range"      |
    | gate show | 1,000,000 | ends with "above the top of the range"      |
    | estimate  | 1,200,000 | does not hold "above the top of the range"  |
```

```gherkin
Scenario Outline: C021-TS-104 — two suspended windows: each phase shows its own, <phase>
  Given the correction fixture, in which a correction of "00-ideation" is then ordered at 12:30 while the one of "10-spec" is open
  And a turn from 12:31 to 12:41 that names the change holds one request with total 50,000 tokens, no cache reads and no output tokens
  When "sdd estimate 001 <phase>" runs at 13:00
  Then the "Measured" line reads "Measured (open window since 2026-12-01 <since>): total <total> · cache reads <cache reads> · output <output> · working time <working time>"
  Examples:
    | phase       | since | total     | cache reads | output | working time |
    | 20-plan     | 09:00 | 1,200,000 | 9,000,000   | 80,000 | 2 h 10 min   |
    | 10-spec     | 11:30 | 300,000   | 0           | 0      | 30 min       |
    | 00-ideation | 12:30 | 50,000    | 0           | 0      | 10 min       |
```

```gherkin
Scenario: C021-TS-105 — a window suspended twice counts both of its active intervals
  Given the correction fixture, in which "10-spec" is approved again at 12:30 and a second correction of "10-spec" is ordered at 13:00
  And a turn from 12:31 to 12:51 that names the change holds 2 requests with total 200,000 tokens, no cache reads and no output tokens
  And a turn from 13:01 to 13:11 that names the change holds one request with total 40,000 tokens
  When "sdd estimate 001 20-plan" runs at 13:30
  Then the "Measured" line reads "Measured (open window since 2026-12-01 09:00): total 1,400,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 30 min"
```

```gherkin
Scenario Outline: C021-TS-106 — no transcript folder: "sdd <command>" says that the suspended window is not measured
  Given the workspace of C021-TS-102 without its transcript folder
  When "sdd <command> 001 20-plan" runs
  Then the exit code is 0 and the output holds WARN-CLI-002 with the path of the transcript folder
  And the "Measured" line reads "Measured (open window since 2026-12-01 09:00): not measured"
  And <target lines>
  Examples:
    | command   | target lines |
    | estimate  | the output holds no line that names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | gate show | the lines of C004-NFR-101 to C004-NFR-103 show the values 15,000,000, 6 h 20 min and 230, each with "open window not measured" |
```

```gherkin
Scenario Outline: C021-TS-107 — no "Measured" line without an open window of the phase or without usage reading: <case>, "sdd <command>"
  Given the correction fixture, changed so that <change>
  When "sdd <command> 001 20-plan" runs
  Then the exit code is 0 and the output holds no "Measured" line
  And <target lines>
  Examples:
    | case                          | change                                                                                                                          | command   | target lines |
    | usage reading off             | the constitution says "Read session usage \| no"                                                                                | estimate  | no line names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | usage reading off             | the constitution says "Read session usage \| no"                                                                                | gate show | no line names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | window closed                 | "20-plan" was approved at 11:20, before the correction, and is now stale                                                        | estimate  | no line names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | window closed                 | "20-plan" was approved at 11:20, before the correction, and is now stale                                                        | gate show | no line names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | window never opened           | "10-spec" was never approved, "20-plan" has the status "not-started" and the correction ordered at 11:30 is one of "00-ideation" | estimate  | no line names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | stopped during the correction | the change was stopped at 12:05, with the record and the transcripts of C021-TS-102                                             | estimate  | no line names C004-NFR-101, C004-NFR-102 or C004-NFR-103 |
    | stopped during the correction | the change was stopped at 12:05, with the record and the transcripts of C021-TS-102                                             | gate show | the lines of C004-NFR-101 to C004-NFR-103 show the values 15,000,000, 6 h 20 min and 230, each without "open window not measured" |
```
Note: in the rows "stopped during the correction", the sums that C021-TS-102 gives for the entries of change 001 include the entry of the
Stop. The suspended `20-plan` window adds nothing: a line with 16,200,000 would count it. The other `gate show` rows have no target lines
because the record of the correction fixture holds no baseline change.

```gherkin
Scenario: C021-TS-108 — "sdd usage" still shows the active window only
  Given the correction fixture, with every file of the workspace noted
  When "sdd usage 001" runs
  Then the output holds exactly one "open window" line, for "10-spec" and the kind "correction", since 11:30, with total 300,000
  And no "open window" line names "20-plan"
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" included
```

```gherkin
Scenario Outline: C021-TS-109 — no transcript content of the suspended window in the output of "sdd <command>"
  Given the correction fixture, whose transcripts from 09:01 to 11:11 hold the marker "MARK-7Q2" in a prompt, a tool input, a tool result and an assistant text
  When "sdd <command> 001 20-plan" runs
  Then the "Measured" line shows total 1,200,000
  And neither the output nor any file of the workspace holds "MARK-7Q2"
  Examples:
    | command   |
    | estimate  |
    | gate show |
```

## C021-REQ-102

#### C021-AC-102.1 — A Stop is recorded under the change's current phase, whichever phase the command names

```gherkin
Scenario Outline: C021-TS-110 — "gate record" names <named> while the current phase is <current>
  Given change 001 with the status "active", the current phase "<current>" in its first pass, and every earlier phase approved
  And usage reading on, a ".sdd/usage.jsonl" whose lines are noted, and requests with total 1,200,000 tokens in the open "<current>" window
  When "sdd gate record 001 <named> --decision stop --note \"out of budget\"" runs
  Then the exit code is 0 and the output holds the line "recorded: CHG-001 <current> stop"
  And "change.md" has the status "stopped" with the reason "out of budget" and the date of the run
  And its Gate log gains exactly one row, with the gate "<gate>", the decision "Stop" and the words "out of budget"
  And ".sdd/usage.jsonl" gains exactly one entry, with event "stop", phase "<current>", kind "first pass" and total 1,200,000, and its earlier lines are byte for byte as before
  Examples:
    | named       | current | gate      |
    | 10-spec     | 20-plan | G3 (plan) |
    | 00-ideation | 20-plan | G3 (plan) |
    | 20-plan     | 10-spec | G2 (spec) |
    | 20-plan     | 20-plan | G3 (plan) |
```

```gherkin
Scenario Outline: C021-TS-111 — a Stop during a correction closes the window of the corrected phase, not the suspended one: "sdd <command>"
  Given the correction fixture of C021-AC-101.1, whose current phase is "10-spec", with the lines of ".sdd/usage.jsonl" noted
  When "sdd <command> \"out of budget\"" runs
  Then the exit code is 0 and the output holds the line "<line>"
  And the Gate log gains exactly one row, with the gate "G2 (spec)", the decision "Stop" and the words "out of budget"
  And ".sdd/usage.jsonl" gains exactly one entry, with event "stop", phase "10-spec", kind "correction" and total 300,000
  And its earlier lines are byte for byte as before, so no entry closes the "20-plan" window
  Examples:
    | command                                        | line                          |
    | gate record 001 20-plan --decision stop --note | recorded: CHG-001 10-spec stop |
    | gate record 001 10-spec --decision stop --note | recorded: CHG-001 10-spec stop |
    | change stop 001 --reason                       | stopped: CHG-001              |
```

```gherkin
Scenario Outline: C021-TS-112 — with usage reading off, the row takes the current phase and the usage record stays as it is: <record>
  Given change 001 with the status "active" and the current phase "20-plan", usage reading off, and <record>
  When "sdd gate record 001 10-spec --decision stop --note \"out of budget\"" runs
  Then the exit code is 0 and the output holds the line "recorded: CHG-001 20-plan stop"
  And the Gate log gains exactly one row, with the gate "G3 (plan)" and the decision "Stop"
  And <after>
  Examples:
    | record                              | after                                                |
    | no file ".sdd/usage.jsonl"          | the workspace holds no file ".sdd/usage.jsonl"       |
    | a ".sdd/usage.jsonl" of 3 lines     | ".sdd/usage.jsonl" is byte for byte as before        |
```

```gherkin
Scenario: C021-TS-113 — no transcript folder: the Stop stands, under the current phase, with null figures
  Given change 001 with the status "active" and the current phase "20-plan", usage reading on, and no transcript folder for the workspace
  When "sdd gate record 001 10-spec --decision stop --note \"out of budget\"" runs
  Then the exit code is 0 and the output holds WARN-CLI-002 with the path of the transcript folder
  And "change.md" has the status "stopped" and its Gate log gains exactly one row, with the gate "G3 (plan)" and the decision "Stop"
  And ".sdd/usage.jsonl" gains exactly one entry, with event "stop", phase "20-plan" and null totals
```

## C021-REQ-103

#### C021-AC-103.1 — For an active change, the command that the revise command runs puts the phase in revision, the later phase stale, and logs reason and kind
```gherkin
Scenario: C021-TS-114 — revise spec: 10-spec in revision, 20-plan stale, and a Gate log row with the reason
  Given the change "004" of the fixture of "tests/integration/cap08/gate-fixture.ts" with phases 00-ideation, 10-spec and 20-plan approved
  When "sdd change revise 004 10-spec --reason \"defect D-001\"" runs, the command that "/architect:revise spec 004 --reason \"defect D-001\"" runs, on a scheduling host after P-01 has chosen "Revise" through the question tool
  Then the command ends with exit code 0
  And "10-spec" has status "in-revision", "20-plan" has status "stale" and "00-ideation" has status "approved"
  And the Gate log of change "004" holds exactly one row with decision "Revise", for G2 (spec), whose reason is "defect D-001"
```
Origin: C020-TS-139, which carried C001-TS-814.
Note: integration scenario. `tests/integration/cap08/TS-814.test.ts` runs it, and its header names C021-TS-114, C021-AC-103.1 and
C021-REQ-103 in place of the C020 IDs. The step before the command, P-01's confirmation through the question tool, is checked by
C020-TS-137 (the texts) and C020-TS-138 (live); for an active change `sdd change revise` itself does not change, so the scenario runs it as
C020-TS-139 and C001-TS-814 did.

```gherkin
Scenario Outline: C021-TS-115 — revise with a kind
  Given the approved fixture
  When "sdd change revise 001 10-spec --kind <kind> --reason \"defect D-001\"" runs
  Then "10-spec" has the status "in-revision" and "20-plan" the status "stale"
  And the Gate log has a row with the decision "revise", the reason "defect D-001" and the kind "<kind>"
  Examples:
    | kind       |
    | correction |
    | revision   |
```
Origin: C020-TS-140, which carried C004-TS-315.

```gherkin
Scenario: C021-TS-116 — the revise command passes the kind
  Given the conductor text
  When the text check reads "/architect:revise"
  Then its revise step runs "sdd change revise" with "--kind correction" or "--kind revision", as the correction criteria decide
```
Origin: C020-TS-141, which carried C004-TS-316.

```gherkin
Scenario Outline: C021-TS-117 — only downstream approved phases become stale
  Given the spec fixture with "10-spec" approved and "20-plan" <plan>
  When "sdd change revise 001 <phase> --kind revision --reason \"defect D-002\"" runs
  Then "<phase>" has the status "in-revision"
  And <other>
  Examples:
    | plan     | phase   | other                                 |
    | draft    | 10-spec | "20-plan" keeps the status "draft"    |
    | approved | 20-plan | "10-spec" keeps the status "approved" |
```
Origin: C020-TS-142, which carried C004-TS-317.

```gherkin
Scenario Outline: C021-TS-118 — kind option: <case>
  Given the approved fixture
  When "sdd change revise 001 10-spec <option> --reason \"defect D-001\"" runs
  Then <outcome>
  Examples:
    | case                   | option     | outcome |
    | unknown kind refused   | --kind fix | the command fails with an error naming "--kind" and "fix", and "change.md" is byte-identical to its content before the command |
    | missing kind, revision |            | "10-spec" has the status "in-revision" and the new Gate log row has the decision "revise" and the kind "revision" |
```
Origin: C020-TS-143, which carried C004-TS-318.

```gherkin
Scenario: C021-TS-119 — reason with a pipe and a line break
  Given the approved fixture
  When "sdd change revise 001 10-spec --kind revision" runs with the reason "a | b" followed by a line break and "c"
  Then the new Gate log row holds the reason "a \| b c"
  And the row has as many cells as the table header
```
Origin: C020-TS-144, which carried C004-TS-319.

```gherkin
Scenario: C021-TS-120 — switch from the correction path to the full revision path
  Given the open correction with the transcript fixture, "Read session usage | yes", and requests of 300,000 tokens after the revise command
  When "sdd change revise 001 10-spec --kind revision --reason \"check failed: C001-TS-103 added\"" runs
  Then the exit code is 0, "10-spec" keeps the status "in-revision" and "20-plan" keeps the status "stale"
  And the Gate log gains one row with the decision "revise", the reason "check failed: C001-TS-103 added" and the kind "revision"
  And ".sdd/usage.jsonl" gains one entry with event "revise", phase "10-spec", kind "correction", opens "revision" and total 300,000
```
Origin: C020-TS-145, which carried C004-TS-332.
Note: C021-TS-114 to C021-TS-120 carry C020-TS-139 to C020-TS-145 forward, in this order and word for word but for their IDs. The change
of every fixture has the status `active`, as the statement now asks. C021-TS-115 to C021-TS-120 are integration scenarios; the tests of
the six C004 scenarios, `tests/integration/chg004/C004-TS-315.test.ts` to `C004-TS-319.test.ts` and `C004-TS-332.test.ts`, run them
unchanged and keep their file names and titles. They run `sdd change revise` itself, the step after the confirmation, as C021-TS-114 does.

## C021-REQ-104

#### C021-AC-104.1 — A revise of a stopped or archived change and a Stop of an archived one are refused and write no file

**Interrupted archive.** `sdd archive 001` ended after it had set the status `archived` and before it moved the folder, so `change.md` with
the status `archived` still lies in the folder of change 001 directly under `.sdd/`.

```gherkin
Scenario Outline: C021-TS-121 — "sdd <command>" is refused for a change that is <status>: <state>
  Given change 001, <state>, usage reading on, and a ".sdd/usage.jsonl" of 3 lines
  And every file of the workspace noted
  When "sdd <command> \"cap is 1.50 USD\"" runs
  Then the exit code is 2 and standard error starts with "ERR-CLI-014" and names the change 001 and the status "<status>"
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" and "change.md" with its Gate log included
  Examples:
    | state                                                             | status   | command                                               |
    | stopped with "10-spec" approved and "20-plan" in review           | stopped  | change revise 001 10-spec --kind correction --reason  |
    | stopped with "10-spec" approved and "20-plan" in review           | stopped  | gate record 001 10-spec --decision revise --note      |
    | stopped during a correction of "10-spec", which is "in-revision"  | stopped  | change revise 001 10-spec --kind revision --reason    |
    | with an interrupted archive                                       | archived | change revise 001 10-spec --kind correction --reason  |
    | with an interrupted archive                                       | archived | gate record 001 10-spec --decision revise --note      |
    | with an interrupted archive                                       | archived | gate record 001 20-plan --decision stop --note        |
    | with an interrupted archive                                       | archived | change stop 001 --reason                              |
```

```gherkin
Scenario Outline: C021-TS-122 — the refusal comes before the usage reading: "sdd <command>" on a change that is <status>
  Given change 001 with the status "<status>", its folder directly under ".sdd/", usage reading on, and a transcript folder that holds a session of the change
  When "sdd <command> \"cap is 1.50 USD\"" runs with "SDD_DEBUG=1"
  Then the exit code is 2 and standard error holds "ERR-CLI-014"
  And standard error holds no "usage.read" event
  Examples:
    | status   | command                                              |
    | stopped  | change revise 001 10-spec --kind correction --reason |
    | archived | change stop 001 --reason                             |
```

```gherkin
Scenario Outline: C021-TS-123 — the earlier refusals keep their place: <case>
  Given change 001 with the status "<status>", its folder directly under ".sdd/", and every file of the workspace noted
  When "sdd <command>" runs
  Then the exit code is 2 and standard error starts with "<code>"
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" included
  Examples:
    | case                        | status   | command                                                                | code        |
    | marked reason of a revise   | stopped  | change revise 001 10-spec --reason "[sdd-scheduled] Revise the spec"   | ERR-CLI-037 |
    | marked note of a Stop       | archived | gate record 001 20-plan --decision stop --note "[sdd-scheduled] Stop"  | ERR-CLI-037 |
    | unknown kind of a revise    | stopped  | change revise 001 10-spec --kind fix --reason "cap is 1.50 USD"        | ERR-CLI-003 |
```

```gherkin
Scenario: C021-TS-124 — after a refused Stop the interrupted archive can still be completed
  Given change 001 with an interrupted archive, on which "sdd change stop 001 --reason \"superseded\"" was refused with ERR-CLI-014
  When "sdd archive 001" runs on the day of the interrupted run
  Then the exit code is 0
  And the folder of change 001 lies under ".sdd/_archive/" and no longer directly under ".sdd/", and its "change.md" has the status "archived" and no Stop row
  And every file under ".sdd/_living/" is byte-identical to that of the same change archived in one uninterrupted run
```

## C021-REQ-105

#### C021-AC-105.1 — A Stop of a stopped change says that it is already stopped, writes no file and ends with exit code 0

```gherkin
Scenario Outline: C021-TS-125 — "sdd <second>" after "sdd <first>" leaves the first Stop as it is
  Given change 001 with the current phase "20-plan" and usage reading on
  And "sdd <first> \"out of budget\"" ran on 2026-12-01 and ended with exit code 0
  And every file of the workspace noted after it
  When "sdd <second> \"second reason\"" runs on 2026-12-02
  Then the exit code is 0 and the output says that change 001 is already stopped
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" included
  And "change.md" has the status "stopped" with the reason "out of budget" and the date 2026-12-01
  And its Gate log holds exactly one row with the decision "Stop", for the gate "G3 (plan)", with the words "out of budget"
  And ".sdd/usage.jsonl" holds exactly one entry of change 001 with event "stop", and its phase is "20-plan"
  Examples:
    | first                                          | second                                         |
    | gate record 001 10-spec --decision stop --note | change stop 001 --reason                       |
    | gate record 001 20-plan --decision stop --note | change stop 001 --reason                       |
    | gate record 001 20-plan --decision stop --note | gate record 001 10-spec --decision stop --note |
    | change stop 001 --reason                       | gate record 001 20-plan --decision stop --note |
    | change stop 001 --reason                       | change stop 001 --reason                       |
```
Note: the first two rows are the shipped Stop procedure (survey E-22), once with another phase named than the current one, so they show
C021-REQ-102 and C021-REQ-105 together (C021-CON-03).

```gherkin
Scenario Outline: C021-TS-126 — a repeated Stop creates no usage record, usage reading <reading> at the second command
  Given change 001 stopped by "sdd change stop 001 --reason \"out of budget\"" while usage reading was off, and no file ".sdd/usage.jsonl"
  And usage reading is now <reading>, and every file of the workspace is noted
  When "sdd change stop 001 --reason \"second reason\"" runs
  Then the exit code is 0 and the output says that change 001 is already stopped
  And no file of the workspace is added, changed or removed, and ".sdd/usage.jsonl" still does not exist
  Examples:
    | reading |
    | off     |
    | on      |
```

```gherkin
Scenario Outline: C021-TS-127 — a marked text is refused on a stopped change too: "sdd <command>"
  Given change 001 with the status "stopped", and every file of the workspace noted
  When "sdd <command> \"[sdd-scheduled] Stop the change\"" runs
  Then the exit code is 2 and standard error starts with "ERR-CLI-037"
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" included
  Examples:
    | command                                        |
    | change stop 001 --reason                       |
    | gate record 001 20-plan --decision stop --note |
```
Note: C020-REQ-107 refuses a marked text before the sdd CLI reads the change (C020-IF-005, "Order of the refusals"; E-74), so such a call
does not reach C021-REQ-105.

## C021-REQ-106

#### C021-AC-106.1 — The gate summary of the spec and of the plan has an overlap line for each overlap with another active change, and only then

**Overlap fixture.** Two full brownfield changes, 004 and 007, both with the status `active`. `C002-REQ-044` and `C002-REQ-045` are
requirements in `.sdd/_living/`. The `10-spec` of change 004 holds `C004-REQ-014` and that of change 007 holds `C007-REQ-005`; each
scenario gives their `Delta` lines. Usage reading is off. The interface files of this change (`10-spec/50-interfaces/`) fix the wording of
an overlap line, and that of "already stopped" in C021-AC-105.1; the scenarios name only the facts that the output has to give.

```gherkin
Scenario Outline: C021-TS-128 — <own> here and <other> in the other change give one overlap line
  Given the overlap fixture, in which C004-REQ-014 has the Delta "<own> C002-REQ-044" and C007-REQ-005 the Delta "<other> C002-REQ-044"
  When "sdd gate show 004 10-spec" runs
  Then the exit code is 0
  And the output holds exactly one overlap line
  And that line names the living requirement C002-REQ-044, the change 007, and the citing requirements C004-REQ-014 and C007-REQ-005
  Examples:
    | own      | other    |
    | MODIFIED | MODIFIED |
    | MODIFIED | REMOVED  |
    | MODIFIED | RENAMED  |
    | REMOVED  | MODIFIED |
    | REMOVED  | REMOVED  |
    | REMOVED  | RENAMED  |
    | RENAMED  | MODIFIED |
    | RENAMED  | REMOVED  |
```

```gherkin
Scenario Outline: C021-TS-129 — both changes show the overlap at both gates, and nothing else changes: "sdd gate show <change> <phase>"
  Given the overlap fixture, in which C004-REQ-014 has the Delta "MODIFIED C002-REQ-044" and C007-REQ-005 the Delta "RENAMED C002-REQ-044"
  And every file of the workspace noted
  When "sdd gate show <change> <phase>" runs
  Then the output holds exactly one overlap line, which names C002-REQ-044, the change <other>, C004-REQ-014 and C007-REQ-005
  And its other lines are, in order, the output of the same command in the same workspace with the Delta of the requirement of change <other> set to "ADDED"
  And no file of the workspace is added, changed or removed, ".sdd/usage.jsonl" and both change folders included
  Examples:
    | change | phase   | other |
    | 004    | 10-spec | 007   |
    | 004    | 20-plan | 007   |
    | 007    | 10-spec | 004   |
    | 007    | 20-plan | 004   |
```

```gherkin
Scenario Outline: C021-TS-130 — no overlap line: <case>
  Given the overlap fixture, in which both requirements have the Delta "MODIFIED C002-REQ-044", changed so that <change>
  When "sdd gate show 004 <phase>" runs
  Then the exit code is 0
  And the output holds no overlap line, and no line of it names the change 007 or C007-REQ-005
  Examples:
    | case                             | change                                                                                                  | phase       |
    | both only rename                 | both requirements have the Delta "RENAMED C002-REQ-044"                                                  | 10-spec     |
    | another living requirement       | C007-REQ-005 has the Delta "MODIFIED C002-REQ-045"                                                       | 10-spec     |
    | named outside the Delta          | C007-REQ-005 has the Delta "ADDED" and its rationale says "replaces nothing; see MODIFIED C002-REQ-044"  | 10-spec     |
    | the other change is stopped      | change 007 has the status "stopped"                                                                     | 10-spec     |
    | the other archive is interrupted | change 007 has the status "archived" and its folder lies directly under ".sdd/"                          | 20-plan     |
    | the other change is archived     | the folder of change 007 lies under ".sdd/_archive/"                                                     | 10-spec     |
    | the other change has no spec yet | change 007 has the current phase "00-ideation" and no folder "10-spec"                                   | 10-spec     |
    | no other change                  | the workspace has no change 007                                                                         | 20-plan     |
    | this change is stopped           | change 004 has the status "stopped"                                                                     | 10-spec     |
    | the archive is interrupted       | change 004 has the status "archived" and its folder lies directly under ".sdd/"                          | 20-plan     |
    | the gate of the ideation         | the overlap stays and only the gate shown is another                                                    | 00-ideation |
```

```gherkin
Scenario: C021-TS-131 — several overlaps give one line per living requirement, citing requirement here and citing requirement there
  Given the overlap fixture with a third active change 009
  And change 004 holds C004-REQ-014 with the Delta "MODIFIED C002-REQ-044" and C004-REQ-015 with the Delta "REMOVED C002-REQ-045"
  And change 007 holds C007-REQ-005 with the Delta "MODIFIED C002-REQ-044, C002-REQ-045"
  And change 009 holds C009-REQ-003 with the Delta "MODIFIED C002-REQ-044" and C009-REQ-004 with the Delta "RENAMED C002-REQ-045"
  And change 009 also holds C009-REQ-005 with the Delta "MODIFIED C002-REQ-044"
  When "sdd gate show 004 20-plan" runs
  Then the output holds exactly five overlap lines, one for each row, each naming the facts of its row and no other citing requirement
    | living requirement | other change | requirement of 004 | requirement of the other change |
    | C002-REQ-044       | 007          | C004-REQ-014       | C007-REQ-005                    |
    | C002-REQ-045       | 007          | C004-REQ-015       | C007-REQ-005                    |
    | C002-REQ-044       | 009          | C004-REQ-014       | C009-REQ-003                    |
    | C002-REQ-044       | 009          | C004-REQ-014       | C009-REQ-005                    |
    | C002-REQ-045       | 009          | C004-REQ-015       | C009-REQ-004                    |
```

```gherkin
Scenario Outline: C021-TS-132 — the phase state and the profile of either change do not matter: 004 <this>, 007 <other>
  Given the overlap fixture, in which both requirements have the Delta "MODIFIED C002-REQ-044", with change 004 <this> and change 007 <other>
  When "sdd gate show 004 10-spec" runs
  Then the output holds exactly one overlap line, which names C002-REQ-044, the change 007, C004-REQ-014 and C007-REQ-005
  Examples:
    | this                                        | other                                              |
    | full, "10-spec" in review                   | full, "10-spec" a draft                            |
    | full, "10-spec" a draft                     | full, "10-spec" approved and "20-plan" a draft     |
    | full, "10-spec" approved                    | full, "10-spec" in revision and "20-plan" stale    |
    | full, "10-spec" in review                   | full, all three phases approved                    |
    | full, "10-spec" in review                   | lite, its requirement in "10-spec/spec.md"         |
    | lite, its requirement in "10-spec/spec.md"  | full, "10-spec" in review                          |
```

## Coverage

"Happy" is the behaviour that the requirement asks for; for C021-REQ-104 that is the refusal, for C021-REQ-105 the Stop that does nothing.

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C021-REQ-101 | TS-101, TS-102 | TS-103 (the notice), TS-108 (`sdd usage` as before) | TS-103 (total equal to the top), TS-104 (two suspended windows), TS-105 (suspended twice), TS-107 (no open window, reading off, stopped during the correction) | TS-106 (no transcript folder) | n/a | TS-101 (read-only, so a repeat meets the same files) | TS-109 (transcript content) |
| C021-REQ-102 | TS-110 | TS-111 (`change stop`, and a Stop during a correction) | TS-110 (named and current phase the same; a later phase named), TS-112 (reading off) | TS-113 (no transcript folder) | n/a | TS-125 (the same Stop given twice) | TS-110 (a wrong phase named has no effect); a marked note: TS-127 |
| C021-REQ-103 | TS-114 (`in-revision`, `stale`, the reason in the Gate log), TS-115 (the kind in the Gate log), C020-TS-138 (row "Revise": the call after P-01's choice) | TS-116, TS-118 (missing kind), TS-120 (switch), C020-TS-137 (row OpenCode: no scheduling host, the command runs on P-01's request) | TS-114 (00-ideation, before the revised phase, stays `approved`; exactly one Gate log row), TS-117, TS-121 (a change that is not active) | TS-118 (unknown kind), C020-TS-138 (rows "Keep approved" and "dismisses": no call, both phases `approved`) | C020-TS-138 (only P-01's "Revise" through the question tool runs the command), C020-TS-137 (the revise command of each package asks for the confirmation) | TS-120 (revise of a phase already in revision), C020-TS-138 (one confirmation, exactly one `sdd change revise` call) | TS-119 (a reason with table syntax), C020-TS-138 (a request that P-01 does not confirm reopens nothing) |
| C021-REQ-104 | TS-121 | TS-124 (the archive is completed afterwards) | TS-121 (a phase already in revision), TS-122 (before the usage reading) | TS-121, TS-123 (order of the refusals) | n/a | TS-121 (a refused call changes nothing, so a repeat meets the same state) | TS-121 (`gate record` is no way round the refusal of `change revise`), TS-123 (marked text) |
| C021-REQ-105 | TS-125 | TS-125 (each command after the other, and after itself) | TS-125 (another phase named, a later day), TS-126 (no usage record; reading turned on in between) | TS-127 | n/a | TS-125 | TS-127 (marked text) |
| C021-REQ-106 | TS-128 | TS-129 (seen from the other change, at the other gate), TS-132 (lite change) | TS-130, TS-131 (several overlaps; two requirements of one change that cite the same living requirement), TS-132 (phase states) | n/a: the line refuses nothing and has no failure of its own; a change folder without a spec is TS-130 | n/a | TS-129 (read-only, so a repeat meets the same files) | TS-130 (an ID named outside the `Delta` line) |

Note on `n/a`. **Authorization:** the sdd CLI has no roles; it treats P-01's terminal and an agent alike, and every gate decision stays
P-01's (C004-CON-01).

**Scenarios replaced.** The archive replaces the living entry C020-REQ-113 by C021-REQ-103, and with it its seven scenarios: C020-TS-139 by
C021-TS-114, C020-TS-140 by C021-TS-115, C020-TS-141 by C021-TS-116, C020-TS-142 by C021-TS-117, C020-TS-143 by C021-TS-118, C020-TS-144 by
C021-TS-119 and C020-TS-145 by C021-TS-120. C020-TS-137 and C020-TS-138 belong to C020-REQ-108 and stay.
