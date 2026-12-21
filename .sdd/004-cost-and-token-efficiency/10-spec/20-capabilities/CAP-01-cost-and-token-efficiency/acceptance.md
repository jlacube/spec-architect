---
id: "C004-CAP-01"
artifact: spec/acceptance
change: "CHG-004"
phase: 10-spec
status: draft
capability: "cost-and-token-efficiency"
---
# C004-CAP-01 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`; entry fields: `../../40-domain/domain-model.md`. Command names, the usage
record `.sdd/usage.jsonl`, output formats and error texts: `../../50-interfaces/`. Change numbers, times and figures inside
the scenarios are examples of the test workspace.

**Verification levels.** No tag: `node:test` test run by `npm run check`. A CLI test runs the bundled CLI on a fixture
workspace; a text test reads a shipped text (template, README, CHANGELOG, skill, generated host package) and passes when
each quoted string stands in the named section, compared without regard to case. `@eval`: scripted eval of the conductor
on Claude Code at the dev tier, session cap of C002-NFR-105 (0.50 USD), graded by a script on the session transcript and
the workspace files; the specialists that the conductor dispatches are stubbed by the eval relay. `@review`: a person who
did not write the text checks it and records the result.

**Fixture workspace.** A temporary git repository set up with the CLI, holding change 002 of profile full unless a
scenario says otherwise. "Usage reading on": its constitution holds the section `## Usage` with the row
"Read session usage | yes"; "off": any other state.

**Sample transcripts.** JSONL files that the test writes into the transcript folder that the CLI reads for the workspace
(how a test points the CLI to it: `50-interfaces/`). "A request 100/20/500/30 at 10:05" is one assistant record at 10:05
with its own message ID and the usage input 100, cache creation 20, cache reads 500, output 30 (total 150); "a request of
400" gives input 400 and nothing else. A turn starts at a user record of P-01's prompt; a dispatch is a subagent
transcript started from a turn. Times are UTC on 2026-12-01; the test fixes the time of each gate event. "The entry" is
the line that the scenario's gate event or usage run appends to `.sdd/usage.jsonl`.

## C004-REQ-101

#### C004-AC-101.1 — The template ships the Usage setting off, with a comment on what `yes` reads and writes
```gherkin
Scenario: C004-TS-101 — usage reading is off in the constitution template
  Given the file "plugins/architect/templates/constitution/constitution.md"
  When the text test reads its section "## Usage"
  Then the section holds a table with the header "Setting | Value" and the row "Read session usage | no"
  And an HTML comment in the section states "session transcripts", ".sdd/usage.jsonl", "token totals", "working time", "role", "phase", "kind" and "sdd calls"
```

## C004-REQ-102

#### C004-AC-102.1 — No transcript is opened unless the constitution sets usage reading to `yes`
```gherkin
Scenario Outline: C004-TS-102 — the CLI opens no transcript while usage reading is off
  Given a fixture workspace whose constitution <setting>
  And the transcript folder holds 2 sample transcripts with 10 requests in the 10-spec window of change 002
  And "10-spec" of change 002 is "in-review"
  When "<command>" runs
  Then the file-access log of the run shows no file below the transcript folder opened
  And ".sdd/usage.jsonl" does not exist

  Examples:
    | setting                                              | command                                             |
    | has no section "## Usage"                            | sdd gate approve 002 10-spec --note Approve --by p01 |
    | gives "Read session usage" the value "no"            | sdd gate approve 002 10-spec --note Approve --by p01 |
    | gives "Read session usage" an empty value            | sdd usage 002                                       |
    | gives "Read session usage" the value "no"            | sdd gate show 002 10-spec                           |
```

```gherkin
Scenario Outline: C004-TS-103 — a "yes" outside the Usage table does not switch reading on
  Given a fixture workspace whose constitution gives "Read session usage" the value "no" in its "## Usage" table
  And the constitution holds the text "Read session usage | yes" <place>
  And the transcript folder holds 2 sample transcripts
  When "sdd usage 002" runs
  Then the file-access log of the run shows no file below the transcript folder opened
  And ".sdd/usage.jsonl" does not exist

  Examples:
    | place                                         |
    | inside an HTML comment of the "## Usage" section |
    | as a row of the "## Version control" table    |
```

```gherkin
Scenario: C004-TS-104 — no constitution, no transcript read
  Given a fixture workspace whose file ".sdd/_constitution/constitution.md" has been deleted
  And the transcript folder holds 2 sample transcripts
  When "sdd usage 002" runs
  Then the file-access log of the run shows no file below the transcript folder opened
  And ".sdd/usage.jsonl" does not exist
```

## C004-REQ-103

#### C004-AC-103.1 — The README states what usage reading reads and writes, that it stays local and that it is off by default
```gherkin
Scenario: C004-TS-105 — README section on usage reading
  Given the repository's "README.md"
  When the text test reads its section whose heading holds "usage reading"
  Then the section states "session transcripts" and ".sdd/usage.jsonl"
  And it states "local files only" and "sends nothing off the machine"
  And it states "off", "Read session usage" and "yes"
```

## C004-REQ-104

#### C004-AC-104.1 — With usage reading on, each gate event appends exactly one entry
```gherkin
Scenario Outline: C004-TS-106 — each gate event appends one entry and leaves the earlier lines as they were
  Given a fixture workspace with usage reading on and a ".sdd/usage.jsonl" of 3 lines
  And change 002 has "10-spec" approved and "20-plan" in review
  When "<command>" runs and exits 0
  Then ".sdd/usage.jsonl" has 4 lines and its first 3 lines are byte for byte as before
  And line 4 is an entry with change "CHG-002", event "<event>" and phase "<phase>"

  Examples:
    | command                                                                 | event    | phase   |
    | sdd gate approve 002 20-plan --note Approve --by p01                    | approval | 20-plan |
    | sdd change revise 002 10-spec --kind correction --reason "cap is 1.50 USD" | revise   | 10-spec |
    | sdd change stop 002 --reason "superseded by 003"                        | stop     | 20-plan |
```

```gherkin
Scenario: C004-TS-107 — the first gate event creates the usage record
  Given a fixture workspace with usage reading on and no file ".sdd/usage.jsonl"
  And "10-spec" of change 002 is "in-review"
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs and exits 0
  Then ".sdd/usage.jsonl" exists with exactly 1 line, an entry with change "CHG-002", event "approval" and phase "10-spec"
```

```gherkin
Scenario: C004-TS-108 — a refused approval appends nothing
  Given a fixture workspace with usage reading on and a ".sdd/usage.jsonl" of 3 lines
  And "20-plan" of change 002 is "in-review" and its lint reports 1 error
  When "sdd gate approve 002 20-plan --note Approve --by p01" runs
  Then it exits non-zero and names the lint error
  And ".sdd/usage.jsonl" is byte for byte as before
```

```gherkin
Scenario: C004-TS-157 — no transcript folder: the approval stands with null figures
  Given a fixture workspace with usage reading on, "10-spec" of change 002 in review, and no transcript folder for the workspace
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs
  Then it exits 0 and prints WARN-CLI-002 with the path of the transcript folder
  And "10-spec" has the status "approved" and the new Gate log row has the Usage cell "unavailable"
  And ".sdd/usage.jsonl" gains one entry with change "CHG-002", event "approval", phase "10-spec" and null totals
```

```gherkin
Scenario: C004-TS-158 — a failed append leaves the gate event standing
  Given a fixture workspace with usage reading on, "10-spec" of change 002 in review, and a ".sdd/usage.jsonl" of 3 lines that the test makes read-only, so that its rewrite fails
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs
  Then it exits 0 and prints WARN-CLI-003
  And "10-spec" has the status "approved" and the Gate log gains one row for G2
  And ".sdd/usage.jsonl" is byte for byte as before
```

## C004-REQ-105

#### C004-AC-105.1 — The closing entry gives the tokens by type, the working time and the specialists' `sdd` calls of its window, the tokens and calls also by role
```gherkin
Scenario: C004-TS-109 — the closing entry sums the tokens of its window by type
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And a turn at 10:05 with the prompt "/architect:specify 002" and the requests 100/20/500/30 at 10:06 and 200/0/1000/50 at 10:30
  And a dispatch started in that turn with the request 1000/300/4000/200 at 10:10
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 11:00
  Then the entry has input 1300, cache_creation 320, cache_reads 5500, output 280 and total 1900
```

```gherkin
Scenario: C004-TS-110 — a request recorded twice counts once
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And a turn at 10:05 with the prompt "/architect:specify 002" whose request 100/20/500/30 stands in 2 records with the same message ID
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 11:00
  Then the entry has total 150 and cache_reads 500
```

```gherkin
Scenario: C004-TS-111 — working time leaves out the waiting for P-01
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00 by an approval whose turn ended at 10:00
  And a turn with the prompt "/architect:specify 002" at 10:05 whose last record is at 10:20
  And a turn with the prompt "go on" at 10:40 that presents the gate in its last record at 10:50
  And a turn with the prompt "Approve" at 10:58
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs in that turn at 11:00
  Then the entry has working_time 1620 seconds
```

```gherkin
Scenario: C004-TS-112 — only the specialists' shell calls that name sdd are counted
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And a turn at 10:05 with the prompt "/architect:specify 002" that runs the shell call "sdd gate show 002 10-spec"
  And a dispatch started in that turn that runs the shell calls 'node "C:/p/scripts/sdd.mjs" lint 002 --phase 10-spec', "sdd id next REQ --change 002 --count 4" and "git status"
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 11:00
  Then the entry has sdd_calls 2
```

```gherkin
Scenario: C004-TS-150 — the closing entry splits its figures by role
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And a turn at 10:05 with the prompt "/architect:specify 002" and a request of 400 at 10:06
  And a dispatch of agent type "architect:sdd-spec-writer" started in that turn, with requests of 1000 at 10:10 and 500 at 10:20 and the shell call "sdd lint 002 --phase 10-spec"
  And a dispatch of agent type "general-purpose" started in that turn, with a request of 300 at 10:15
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 11:00
  Then the entry has total 2200 and requests 4
  And its by_role gives "main" total 400 and requests 1, "sdd-spec-writer" total 1500, requests 2 and sdd_calls 1, and "other" total 300 and requests 1
  And its by_role names no other role and gives no working time
```

```gherkin
Scenario Outline: C004-TS-113 — no text of a transcript reaches a file
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And sample transcripts in which every prompt, tool input, tool result, assistant text and subagent description holds the marker "ZQX-MARK-7731"
  When "<command>" runs
  Then no file that the run creates or changes holds "ZQX-MARK-7731"
  And every entry that the run appends holds only numbers, IDs, kinds, dates and times

  Examples:
    | command                                              |
    | sdd gate approve 002 10-spec --note Approve --by p01 |
    | sdd usage 002                                        |
    | sdd gate show 002 10-spec                            |
```

## C004-REQ-106

#### C004-AC-106.1 — The entry counts the transcript files and lines that could not be read
```gherkin
Scenario Outline: C004-TS-114 — unreadable lines are counted and the rest is totalled
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And the transcript "s1.jsonl" holds 10 lines with 3 requests of 500 each in that window, and <fault>
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 11:00
  Then the entry gives 0 unreadable files and 1 unreadable line
  And the entry has total 1500

  Examples:
    | fault                                                         |
    | an 11th line "{not json"                                      |
    | an 11th line that is cut off after 40 characters, at the end of the file |
```

```gherkin
Scenario: C004-TS-115 — a transcript that cannot be opened is counted
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 10:00
  And the transcript "s1.jsonl" holds 3 requests of 500 each in that window
  And the transcript folder holds a folder named "s2.jsonl", which cannot be read as a file
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 11:00
  Then the entry gives 1 unreadable file and 0 unreadable lines
  And the entry has total 1500
```

```gherkin
Scenario: C004-TS-116 — readable transcripts give zero counts
  Given a fixture workspace with usage reading on and 2 sample transcripts whose every line is a valid record
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs
  Then the entry gives 0 unreadable files and 0 unreadable lines
```

## C004-REQ-107

#### C004-AC-107.1 — A turn goes to the change that its prompt names, a phase command without a number naming the change that the command takes, when a window of that change is open at the prompt or the turn itself opens one, else to the change of the previous turn, and from its own revise call on to the change of that call
```gherkin
Scenario Outline: C004-TS-117 — the change of a turn
  Given a fixture workspace with usage reading on, changes 002 and 003 active, the 10-spec window of 002 opened at 09:00
  And change 003 with no entry in ".sdd/usage.jsonl" and no row in its Gate log, whose 00-ideation window opened at 08:00 with the prompt "/architect:ideate 003" in another main session
  And a main session whose turn at 09:10 has the prompt "/architect:specify 002" and a request of 1000
  And whose next turn at 09:20 has the prompt "<prompt>" and a request of 200
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total <total>

  Examples:
    | prompt                                  | total |
    | go on                                   | 1200  |
    | /architect:ideate 003                   | 1000  |
    | continue CHG-003                        | 1000  |
    | look at C003-REQ-101 again              | 1000  |
    | compare 002 with 003                    | 1200  |
```

```gherkin
Scenario: C004-TS-156 — a seeded change named in passing opens no ideation window
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 09:00, and change 003 created with "00-ideation" not started, no entry in ".sdd/usage.jsonl" and no row in its Gate log
  And no prompt "/architect:new" or "/architect:ideate" in the transcripts that names 003, so change 003 has no open window
  And a main session whose turn at 09:10 has the prompt "/architect:specify 002" and a request of 1000
  And whose turn at 09:20 has the prompt "after this we take 003" and a request of 200
  And whose turn at 09:30 has the prompt "go on" and a request of 300
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total 1500 and an unassigned total of 0
```

```gherkin
Scenario: C004-TS-161 — the turn that orders a correction after G3 takes the change by its own revise command
  Given a fixture workspace with usage reading on, change 002 whose every phase is approved, "20-plan" last at 12:00, so that no window of 002 is open at 13:00
  And a new main session whose first turn at 13:00 has the prompt "correction of 002: the cap is 1.50 USD", a request of 100 at 13:01, the shell call "sdd change revise 002 10-spec --kind correction --reason \"cap is 1.50 USD\"" at 13:02, which appended the revise entry of "10-spec" at 13:02, and a dispatch started at 13:05 with a request of 900
  And whose next turn at 13:29 has the prompt "Approve" and a request of 40 at 13:30
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs in that turn at 13:31
  Then the entry has phase "10-spec", kind "correction" and total 940
  And the 100 tokens stand in the unassigned totals of exactly one entry of ".sdd/usage.jsonl" and in the total of none
```

```gherkin
Scenario: C004-TS-162 — an ideation opened in another session during a turn does not move that turn
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 09:00, and change 003 created with "00-ideation" not started, no entry in ".sdd/usage.jsonl" and no row in its Gate log
  And a main session whose turn at 09:10 has the prompt "/architect:specify 002" and a request of 1000
  And whose turn at 09:20 has the prompt "after this we take 003" and requests of 200 at 09:21 and 300 at 09:30
  And another main session whose turn at 09:25 has the prompt "/architect:ideate 003", which opens the 00-ideation window of 003, and a request of 50 at 09:26
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total 1500 and an unassigned total of 0
```

```gherkin
Scenario: C004-TS-163 — the requests of a "/architect:new" turn keep the previous turn's change
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 09:00, and change 003 with no entry in ".sdd/usage.jsonl" and no row in its Gate log
  And a main session whose turn at 09:10 has the prompt "/architect:specify 002" and a request of 1000
  And whose turn at 09:20 has the prompt "/architect:new export to CSV" and a request of 200 at 09:21
  And whose turn at 09:30 has the prompt "/architect:ideate 003", which opens the 00-ideation window of 003, and a request of 300 at 09:31
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total 1200 and an unassigned total of 0
```

```gherkin
Scenario: C004-TS-165 — an entry written between the "/architect:new" and "/architect:ideate" prompts leaves each request in one entry
  Given the workspace of C004-TS-163 with "00-ideation" of change 003 in review, and its main session up to the turn at 09:20
  And "sdd gate approve 002 10-spec --note Approve --by p01" ran at 09:25 from another main session and appended the entry of "10-spec" of change 002
  And the first main session's turn at 09:30 has the prompt "/architect:ideate 003" and a request of 300 at 09:31
  When "sdd gate approve 003 00-ideation --note Approve --by p01" runs at 11:00
  Then the entry of "10-spec" of change 002 has total 1200 and an unassigned total of 0
  And the entry has phase "00-ideation", kind "first pass", window opened 09:30 and total 300
  And each of the requests of 1000, 200 and 300 stands in the total of exactly one entry of ".sdd/usage.jsonl" and in the unassigned totals of none
```

```gherkin
Scenario Outline: C004-TS-166 — a phase command without a number counts for the change that the command takes
  Given a fixture workspace with usage reading on and change 002, whose Gate log holds the G1 approval row of the gate commit "CHG-002: G1 (ideation) approved by p01" at 09:00, which opened its 10-spec window
  And change 003, created at 09:22 by the "/architect:new" turn below, with no row in its Gate log and "00-ideation" in review
  And <other changes>
  And a main session whose turn at 09:10 has the prompt "/architect:specify 002" and a request of 1000
  And whose turn at 09:20 has the prompt "/architect:new export to CSV" and a request of 200 at 09:21
  And whose turn at 09:30 has the prompt "/architect:ideate" and a request of 300 at 09:31
  And whose turn at 09:40 has the prompt "go on" and a request of 400 at 09:41
  When "sdd gate approve 003 00-ideation --note Approve --by p01" runs at 11:00
  Then the entry <entry>

  Examples:
    | other changes                                                   | entry                                                                   |
    | no other change in the workspace                                | has kind "first pass", window opened 09:30 and total 700                |
    | change 001, created at 08:00 with "00-ideation" not started     | closes no window: its kind, window opened and totals are null           |
    | change 004, created at 10:00 with "00-ideation" not started     | has kind "first pass", window opened 09:30 and total 700                |
```

```gherkin
Scenario: C004-TS-167 — a "/architect:revise" turn without a number after G3 takes the change of its revise call
  Given a fixture workspace with usage reading on, change 002 whose every phase is approved, "20-plan" last at 12:00, so that no window of 002 is open at 13:00, and change 003 created at 08:00 with "00-ideation" not started, so that two changes are active
  And a new main session whose first turn at 13:00 has the prompt "/architect:revise spec --reason \"cap is 1.50 USD\"", a request of 100 at 13:01, the shell call "sdd change revise 002 10-spec --kind correction --reason \"cap is 1.50 USD\"" at 13:02, which appended the revise entry of "10-spec" at 13:02, and a dispatch started at 13:05 with a request of 900
  And whose next turn at 13:29 has the prompt "Approve" and a request of 40 at 13:30
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs in that turn at 13:31
  Then the entry has phase "10-spec", kind "correction" and total 940
  And the 100 tokens stand in the unassigned totals of exactly one entry of ".sdd/usage.jsonl" and in the total of none
```

## C004-REQ-108

#### C004-AC-108.1 — Every request of a dispatch goes to the turn that started it
```gherkin
Scenario: C004-TS-118 — a dispatch that runs into the next turn stays with its own turn
  Given a fixture workspace with usage reading on, changes 002 and 003 active, the 10-spec window of 002 opened at 09:00
  And a turn at 09:10 with the prompt "/architect:specify 002" and a request of 500, which starts a dispatch with requests of 1000 at 09:12, 09:25 and 09:40
  And a turn at 09:30 with the prompt "/architect:ideate 003" and a request of 200
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total 3500
```

```gherkin
Scenario: C004-TS-119 — parallel dispatches of one turn all count with that turn
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 09:00
  And a turn at 09:10 with the prompt "/architect:specify 002" that starts 3 dispatches at 09:11 whose records overlap in time, each with requests of 700 in total
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total 2100
```

## C004-REQ-109

#### C004-AC-109.1 — A request goes to the window in which its time falls; a dispatch by the time of its first record
```gherkin
Scenario: C004-TS-120 — a request counts in the window of its time
  Given a fixture workspace with usage reading on, change 002 whose "10-spec" was approved at 11:00, which opened the 20-plan window
  And turns that name 002 with a request of 500 at 10:30 and a request of 700 at 11:30
  When "sdd gate approve 002 20-plan --note Approve --by p01" runs at 12:00
  Then the entry has total 700
```

```gherkin
Scenario: C004-TS-121 — every request of a dispatch takes the time of its first record
  Given a fixture workspace with usage reading on, no entry of change 002 in ".sdd/usage.jsonl", and the gate commits "CHG-002: G1 (ideation) approved by p01" at 09:00 and "CHG-002: G2 (spec) approved by p01" at 11:00
  And a turn at 10:50 with the prompt "/architect:specify 002" that starts a dispatch with requests of 1000 at 10:55, 11:05 and 11:20
  When "sdd usage 002" runs
  Then the baseline entry of the G2 approval at 11:00 has total 3000
  And no other entry of change 002 counts these requests
```

```gherkin
Scenario Outline: C004-TS-122 — the window of a Revise gives its revision kind
  Given a fixture workspace with usage reading on, change 002 with "10-spec" approved at 11:00 and "20-plan" approved at 12:00
  And "sdd change revise 002 10-spec --kind <kind> --reason \"cap is 1.50 USD\"" ran at 13:00
  And a turn at 13:10 that names 002 with a request of 900 at 13:20
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 13:40
  Then the entry has phase "10-spec", kind "<kind>" and total 900
  And the entry of the approval of "10-spec" at 11:00, kind "first pass", is byte for byte as before

  Examples:
    | kind       |
    | correction |
    | revision   |
```

```gherkin
Scenario: C004-TS-160 — a correction ordered at G3 suspends the plan window
  Given a fixture workspace with usage reading on, change 002 whose "10-spec" was approved at 11:00, which opened the 20-plan window, and whose "20-plan" is in review
  And a turn that names 002 with a request of 500 at 12:30
  And "sdd change revise 002 10-spec --kind correction --reason \"cap is 1.50 USD\"" ran at 13:00
  And a turn that names 002 with a request of 900 at 13:20
  And "sdd gate approve 002 10-spec --note Approve --by p01" ran at 13:40 and appended an entry of phase "10-spec", kind "correction" and total 900
  And a turn that names 002 with a request of 300 at 13:50
  When "sdd gate approve 002 20-plan --note Approve --by p01" runs at 14:00
  Then the entry has phase "20-plan", kind "first pass" and total 800
  And the 900 tokens stand in the total of exactly one entry of ".sdd/usage.jsonl"
```

## C004-REQ-110

#### C004-AC-110.1 — Requests without a change or a window are counted in the unassigned totals and in no window
```gherkin
Scenario: C004-TS-123 — a request after the last approval is unassigned
  Given a fixture workspace with usage reading on, change 002 with "20-plan" approved at 12:00
  And a turn at 12:20 that names 002 with a request of 400
  And "sdd change revise 002 10-spec --kind revision --reason \"D-001\"" ran at 13:00
  And a turn at 13:30 that names 002 with a request of 600
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 14:00
  Then the entry has total 600
  And the 400 tokens stand in the unassigned totals of exactly one entry of ".sdd/usage.jsonl" and in the total of none
```

```gherkin
Scenario: C004-TS-124 — a request of a turn that names no change is unassigned
  Given a fixture workspace with usage reading on, the 10-spec window of change 002 opened at 09:00
  And a new main session whose first turn at 09:05 has the prompt "hello" and a request of 50
  And whose next turn at 09:10 has the prompt "/architect:specify 002" and a request of 1000
  When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00
  Then the entry has total 1000 and an unassigned total of 50
```

```gherkin
Scenario: C004-TS-125 — every request is counted exactly once
  Given a fixture workspace with usage reading on and sample transcripts of change 002 whose 9 requests before 12:00 total 5000, 600 of them outside every window
  And "00-ideation" and "10-spec" of change 002 were approved with usage reading on, appending 2 entries
  When "sdd gate approve 002 20-plan --note Approve --by p01" runs at 12:00
  Then the totals of the 3 entries of change 002 plus their unassigned totals sum to 5000
  And their unassigned totals sum to 600
```

## C004-REQ-111

#### C004-AC-111.1 — Baseline entries come from the gate commits and the revise commands, by the same rule, marked as baseline, and are appended once per change
```gherkin
Scenario: C004-TS-126 — baseline entries from gate commits
  Given a fixture workspace with usage reading on and change 005 of profile lite with no entry in ".sdd/usage.jsonl"
  And the gate commits "CHG-005: G1 (ideation) approved by p01" at 09:00, "CHG-005: G2 (spec) approved by p01" at 11:00 and "CHG-005: G3 (plan) approved by p01" at 13:00
  And turns that name 005 with a request of 300 at 08:30, 500 at 10:00 and 700 at 12:00
  When "sdd usage 005" runs
  Then ".sdd/usage.jsonl" gains 3 entries of change "CHG-005", each with baseline "true"
  And they have the times 09:00, 11:00 and 13:00 and the totals 300, 500 and 700
```

```gherkin
Scenario: C004-TS-127 — a revise command in the transcripts opens a baseline window
  Given the workspace of C004-TS-126, extended by a Revise row of G2 and then a second approval row of G2 after the G3 row in the Gate log of change 005, a prompt "/architect:revise 005 10-spec" at 14:00 and the gate commit "CHG-005: G2 (spec) approved by p01" at 15:00
  And a turn at 14:10 that names 005 with a request of 900 at 14:30
  When "sdd usage 005" runs
  Then the baseline entries of change "CHG-005" include a Revise of "10-spec" at 14:00 and an approval of "10-spec" at 15:00
  And the entry of the approval at 15:00 has total 900
```

```gherkin
Scenario: C004-TS-153 — a Revise decided at a gate opens a baseline window
  Given the workspace of C004-TS-126, extended by a turn at 14:00 that names 005 and runs the main-session shell call "sdd gate record 005 10-spec --decision revise --note \"D-001\"", the Revise row of that call in the Gate log of change 005, and the gate commit "CHG-005: G2 (spec) approved by p01" at 15:00
  And a turn at 14:10 that names 005 with a request of 900 at 14:30
  And no prompt "/architect:revise" in the transcripts
  When "sdd usage 005" runs
  Then the baseline entries of change "CHG-005" include a Revise of "10-spec" at 14:00 and an approval of "10-spec" at 15:00
  And the entry of the approval at 15:00 has total 900
```

```gherkin
Scenario: C004-TS-155 — a baseline change whose transcripts are gone gets no entries
  Given a fixture workspace with usage reading on, change 005 of profile lite with no entry in ".sdd/usage.jsonl", and the gate commits of C004-TS-126
  And a transcript folder that holds sample transcripts of change 002 only, none with a request in the intervals of change 005
  When "sdd usage 005" runs
  Then it exits 0 and prints WARN-CLI-004 naming "CHG-005" and the reason "no request of it was found in the session transcripts"
  And ".sdd/usage.jsonl" holds no entry of change "CHG-005", so no range and no profile baseline counts it
```

```gherkin
Scenario Outline: C004-TS-159 — no baseline entries without gate commits
  Given a fixture workspace with usage reading on, change 005 of profile lite with no entry in ".sdd/usage.jsonl", whose Gate log has approval rows of G1 and G2, and <repository>
  And turns that name 005 with requests of 300 at 08:30 and 500 at 10:00
  When "sdd usage 005" runs
  Then it exits 0 and prints WARN-CLI-004 naming "CHG-005" and <reason>
  And ".sdd/usage.jsonl" holds no entry of change "CHG-005"

  Examples:
    | repository                                                                       | reason                 |
    | approvals made without "--commit", so that git holds no gate commit of change 005 | "no gate commit"       |
    | a workspace folder that is not a git repository                                  | "not a git repository" |
```

```gherkin
Scenario: C004-TS-164 — a Gate log row without a time gives no baseline entries
  Given the workspace of C004-TS-126, extended by a Revise row of G2 and then a second approval row of G2 after the G3 row in the Gate log of change 005, and the gate commit "CHG-005: G2 (spec) approved by p01" at 15:00
  And a turn that names 005 with a request of 900 at 14:30
  And neither a prompt "/architect:revise" nor a main-session shell call "change revise" or "gate record" with "--decision revise" that names 005 in the transcripts
  When "sdd usage 005" runs
  Then it exits 0 and prints WARN-CLI-004 naming "CHG-005", the reason "no time found for the Gate log row" and the Revise row of G2
  And ".sdd/usage.jsonl" holds no entry of change "CHG-005", so no range and no profile baseline counts it
```

```gherkin
Scenario: C004-TS-151 — a second run appends nothing and names the entries of the change
  Given the workspace of C004-TS-126 after "sdd usage 005" has appended its 3 baseline entries
  When "sdd usage 005" runs again
  Then ".sdd/usage.jsonl" is byte for byte as before
  And the output lists the 3 baseline entries of change "CHG-005", at 09:00, 11:00 and 13:00
  And it holds no line that starts with "appended:"
```

## C004-REQ-112

#### C004-AC-112.1 — The estimate prints the lowest and highest of each measure for the same phase, profile and kind, with the number of changes
```gherkin
Scenario: C004-TS-128 — range of a phase from three changes
  Given a fixture workspace whose ".sdd/usage.jsonl" holds closing entries of "10-spec", kind "first pass":
    | change  | profile | total      | cache_reads | output  | working_time |
    | CHG-005 | full    | 9,000,000  | 80,000,000  | 300,000 | 7,200        |
    | CHG-006 | full    | 12,000,000 | 95,000,000  | 450,000 | 9,000        |
    | CHG-007 | full    | 11,700,000 | 120,000,000 | 400,000 | 10,800       |
  And change 008 of profile full with "00-ideation" approved
  When "sdd estimate 008 10-spec" runs
  Then it prints total 9,000,000 to 12,000,000, cache reads 80,000,000 to 120,000,000, output 300,000 to 450,000 and working time 7,200 to 10,800 seconds
  And it prints that 3 changes stand behind the range
```

```gherkin
Scenario: C004-TS-129 — other kinds, profiles and phases stay out of the range
  Given the workspace of C004-TS-128, whose ".sdd/usage.jsonl" also holds a "10-spec" entry of kind "correction" of CHG-006 with total 50,000,000, a "10-spec" first-pass entry of the lite change CHG-009 with total 1,000,000 and a "20-plan" first-pass entry of CHG-007 with total 30,000,000
  When "sdd estimate 008 10-spec" runs
  Then it prints total 9,000,000 to 12,000,000
  And it prints that 3 changes stand behind the range
```

```gherkin
Scenario: C004-TS-130 — two windows of one phase and kind count as their sum
  Given a fixture workspace whose ".sdd/usage.jsonl" holds closing entries of "10-spec", kind "revision": CHG-007 with total 941,174, and CHG-010 of profile full with two windows of totals 400,000 and 600,000
  And change 008 of profile full whose "10-spec" is in revision by a Revise of kind "revision"
  When "sdd estimate 008 10-spec" runs
  Then it prints total 941,174 to 1,000,000
  And it prints that 2 changes stand behind the range
```

```gherkin
Scenario Outline: C004-TS-154 — ranges and thresholds read the usage record only
  Given the workspace of <workspace> with usage reading on, whose transcript folder was deleted after its entries were appended
  When "<command>" runs
  Then it exits 0 and prints <figures>

  Examples:
    | workspace   | command                   | figures                                                                |
    | C004-TS-128 | sdd estimate 008 10-spec  | total 9,000,000 to 12,000,000, with 3 changes behind the range         |
    | C004-TS-138 | sdd gate show 008 20-plan | the thresholds 16,000,000, 32,400 and 280 of C004-NFR-101 to C004-NFR-103 |
```

## C004-REQ-113

#### C004-AC-113.1 — A range with fewer than three changes carries `few data` or `no recorded change`
```gherkin
Scenario Outline: C004-TS-131 — label of a thin range
  Given a fixture workspace whose ".sdd/usage.jsonl" holds closing "10-spec" first-pass entries of <count> full changes other than 008
  When "sdd estimate 008 10-spec" runs
  Then the output holds the label "<label>"

  Examples:
    | count | label              |
    | 0     | no recorded change |
    | 1     | few data           |
    | 2     | few data           |
```

```gherkin
Scenario: C004-TS-132 — three changes need no label
  Given a fixture workspace whose ".sdd/usage.jsonl" holds closing "10-spec" first-pass entries of 3 full changes other than 008
  When "sdd estimate 008 10-spec" runs
  Then the output holds neither "few data" nor "no recorded change"
```

## C004-REQ-114

#### C004-AC-114.1 — The conductor runs the estimate before its first dispatch of the phase or revision, and its printed range is in the session
```gherkin
@eval
Scenario: C004-TS-133 — range shown at the start of a phase
  Given the workspace of C004-TS-128 with "10-spec" of change 008 "not-started"
  When P-01 runs "/architect:specify 008" in a conductor session
  Then the transcript shows "sdd estimate 008 10-spec" before the first Agent call
  And the result of that call holds the total, cache-reads, output and working-time ranges and "3 changes"
```

```gherkin
@eval
Scenario: C004-TS-134 — range shown at the start of a correction, with no recorded change
  Given the workspace of C004-TS-128 with every phase of change 008 approved and no entry of kind "correction" in ".sdd/usage.jsonl"
  When P-01 orders in a conductor session: "correction of 008: the eval cap is 1.50 USD, not 1.00 USD"
  Then the transcript shows "sdd estimate 008" for the revised phase after the revise command and before the first Agent call
  And the result of that call holds "no recorded change"
```

The printed output is the stated range; a conductor message that repeats it is allowed and not required (Q-rangeshown-01;
D-006).

## C004-REQ-115

#### C004-AC-115.1 — On OpenCode and Copilot VS Code the stated range is marked as measured on Claude Code
```gherkin
Scenario Outline: C004-TS-135 — host packages mark the range
  Given the host packages generated by "npm run generate -- --target copilot --target opencode"
  When the text test reads the conductor agent of the <host> package
  Then its rule on stating the range states "measured on Claude Code"

  Examples:
    | host     |
    | OpenCode |
    | Copilot  |
```

## C004-REQ-116

#### C004-AC-116.1 — With usage reading on, the estimate output at the end of a step tells P-01 that the measured total passed the stated top
```gherkin
@eval
Scenario: C004-TS-136 — notice when the top is passed
  Given the workspace of C004-TS-128 with usage reading on and "10-spec" of change 008 at step 3 of its phase, the range with the top 12,000,000 stated in the session
  And sample transcripts that put 12,500,000 tokens into the open 10-spec window of 008
  When the conductor completes steps 3 and 4 of the phase
  Then the transcript shows "sdd estimate 008 10-spec" after the end of step 3
  And the result of that call holds "above the top of the range"
```

```gherkin
Scenario: C004-TS-137 — the notice rule depends on usage reading
  Given the conductor's shipped texts that state the range rules (the conductor agent and the skills it preloads)
  When the text test reads the rule on passing the top of the range
  Then the rule states "end of each step", "top" and "usage reading"
  And it states that no notice is given while usage reading is off
```

The printed output is the notice; a conductor message that repeats it is allowed and not required (Q-notice-01).

## C004-REQ-117

#### C004-AC-117.1 — With usage reading on and baseline entries of the profile, the G3 summary shows total, working time and `sdd` calls against their thresholds
```gherkin
Scenario: C004-TS-138 — target line of a full change
  Given a fixture workspace with usage reading on whose ".sdd/usage.jsonl" holds baseline entries of the full change CHG-007 that sum to total 20,000,000, working_time 36,000 and sdd_calls 560
  And entries of the full change 008 from its first window to now, of every kind, that sum to total 15,000,000 (1,000,000 of them kind "correction"), working_time 30,000 and sdd_calls 250
  When "sdd gate show 008 20-plan" runs
  Then it prints total 15,000,000 against the threshold 16,000,000 of C004-NFR-101
  And working time 30,000 seconds against the threshold 32,400 of C004-NFR-102
  And sdd calls 250 against the threshold 280 of C004-NFR-103
```

```gherkin
Scenario: C004-TS-139 — target line of a lite change uses the mean of its baseline changes
  Given a fixture workspace with usage reading on whose ".sdd/usage.jsonl" holds baseline entries of the lite changes CHG-005 (total 10,000,000, working_time 7,200, sdd_calls 400) and CHG-006 (total 12,000,000, working_time 9,000, sdd_calls 300)
  And entries of the lite change 009 that sum to total 9,000,000, working_time 7,000 and sdd_calls 180
  When "sdd gate show 009 20-plan" runs
  Then it prints total 9,000,000 against 8,800,000, working time 7,000 against 7,290 and sdd calls 180 against 175
```

```gherkin
Scenario Outline: C004-TS-152 — one more baseline change leaves the target and quality lines unchanged
  Given the workspace of <workspace>, whose ".sdd/usage.jsonl" also holds baseline entries of the <profile> change <extra> that sum to total 40,000,000, working_time 72,000 and sdd_calls 900, and whose "change.md" lists 3 defects named by Revise rows of its Gate log
  When "sdd gate show <change> 20-plan" runs
  Then it prints the thresholds <thresholds> of C004-NFR-101 to C004-NFR-103, each naming <pinned> and not <extra>
  And its quality line names <pinned> and not <extra>

  Examples:
    | workspace   | profile | extra   | change | thresholds                    | pinned                  |
    | C004-TS-138 | full    | CHG-001 | 008    | 16,000,000, 32,400 and 280    | CHG-007                 |
    | C004-TS-139 | lite    | CHG-011 | 009    | 8,800,000, 7,290 and 175      | CHG-005 and CHG-006     |
```

```gherkin
Scenario Outline: C004-TS-140 — no target line outside its conditions
  Given the workspace of C004-TS-138 changed so that <condition>
  When "<command>" runs
  Then the output holds no line that names C004-NFR-101, C004-NFR-102 or C004-NFR-103

  Examples:
    | condition                                                    | command                   |
    | usage reading is off                                         | sdd gate show 008 20-plan |
    | ".sdd/usage.jsonl" holds baseline entries of lite changes only | sdd gate show 008 20-plan |
    | nothing                                                      | sdd gate show 008 10-spec |
```

## C004-REQ-118

#### C004-AC-118.1 — With baseline entries of the profile, the G3 summary shows the post-gate error count beside the pass line
```gherkin
Scenario: C004-TS-141 — quality line of a lite change
  Given a fixture workspace whose ".sdd/usage.jsonl" holds baseline entries of the lite changes CHG-005 and CHG-006, whose "change.md" each have 1 defect named by a Revise row of the Gate log
  And change 009 of profile lite whose "change.md" lists the defect "D-001" in its defects list and whose Gate log has 1 Revise row that names "D-001"
  When "sdd gate show 009 20-plan" runs
  Then it prints the post-gate error count 1 beside the pass line 1 of C004-NFR-301
```

```gherkin
Scenario Outline: C004-TS-142 — what counts as a post-gate error
  Given the workspace of C004-TS-141 in which the defects list of change 009 holds "D-001" and "D-002" and its Gate log holds <rows>
  When "sdd gate show 009 20-plan" runs
  Then it prints the post-gate error count <count>

  Examples:
    | rows                                                                        | count |
    | no Revise row                                                               | 0     |
    | 1 Revise row with the reason "P-01 sets the cap to 1.50 USD", naming no defect | 0     |
    | 2 Revise rows, of G2 and G3, that both name the defect "D-001"              | 1     |
    | 2 Revise rows that name the defects "D-001" and "D-002"                     | 2     |
```

```gherkin
Scenario: C004-TS-143 — no quality line without baseline entries of the profile
  Given the workspace of C004-TS-141 whose ".sdd/usage.jsonl" holds baseline entries of full changes only
  When "sdd gate show 009 20-plan" runs
  Then the output holds no line that names C004-NFR-301
```

## C004-REQ-119

#### C004-AC-119.1 — The README compares the tokens of planning with Architect and of a plain session, with sources and their limits
```gherkin
Scenario: C004-TS-144 — README comparison cites its sources
  Given the repository's "README.md"
  When the text test reads its section whose heading holds "plain session"
  Then the section holds at least one link to a published source
  And it states "limit" in the same paragraph or list item as each link
```

```gherkin
@review
Scenario: C004-TS-145 — the comparison says what its sources say
  Given the README section of C004-TS-144 and the sources of R-001
  When a reviewer compares each figure and claim of the section with the source it cites
  Then every figure and claim matches its source
  And every source has its limit stated
  And the record names the reviewer, the date, the README commit and the result per source
```

## C004-REQ-120

#### C004-AC-120.1 — The README reports the measured pair with both totals, both working times and the differences, as one example
```gherkin
Scenario: C004-TS-146 — README reports the measured pair
  Given the repository's "README.md" and the record of the measured pair that the plan names (OQ-10)
  When the text test reads the README section whose heading holds "plain session"
  Then it holds the total and the working time of both runs as the record gives them
  And it holds a list of the differences between the two results
  And it states "one example" and "not a general ratio"
```

## C004-REQ-121

#### C004-AC-121.1 — The estimate output that states a range names the README section of the comparison
```gherkin
@eval
Scenario: C004-TS-147 — range output names the comparison
  Given the transcripts of the runs of C004-TS-133 and C004-TS-134
  When the grading script reads the result of the "sdd estimate" call that states the range
  Then that result holds "README" and the heading of the README section of C004-TS-144
```

## C004-REQ-122

#### C004-AC-122.1 — The next release notes contain the notes of CHG-004, CHG-006 and CHG-007
```gherkin
Scenario: C004-TS-148 — release notes name the three changes
  Given "CHANGELOG.md" and the version in "plugins/architect/.claude-plugin/plugin.json"
  When the text test reads the CHANGELOG entry of that version
  Then the entry has a part for each of "CHG-004", "CHG-006" and "CHG-007"
```

```gherkin
@review
Scenario: C004-TS-149 — release notes carry the planned texts
  Given the CHANGELOG entry of C004-TS-148, the rollout and rollback section of the CHG-006 plan and the communication section of the CHG-007 rollout
  When a reviewer compares each user-visible change listed there and each change of CHG-004 to the entry
  Then every one of them stands in the entry
  And the record names the reviewer, the date, the CHANGELOG commit and the result per item
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C004-REQ-101 | TS-101 | n/a: one static text | n/a: one static text | n/a: one static text | n/a | n/a | n/a |
| C004-REQ-102 | TS-102 | TS-106 | TS-102 | TS-104 | n/a | n/a | TS-103 |
| C004-REQ-103 | TS-105 | n/a: one static text | n/a: one static text | n/a: one static text | n/a | n/a | n/a |
| C004-REQ-104 | TS-106 | TS-106 | TS-107 | TS-108, TS-157 (no transcript folder), TS-158 (failed append) | n/a | TS-106 | n/a |
| C004-REQ-105 | TS-109 | TS-111, TS-112, TS-150 | TS-110 | TS-114 | n/a | TS-110 | TS-113 |
| C004-REQ-106 | TS-114 | TS-115 | TS-114, TS-116 | TS-114, TS-115, TS-157 (no transcript folder) | n/a | n/a | n/a |
| C004-REQ-107 | TS-117 | TS-117, TS-156, TS-161 (correction after G3, the turn's own revise call), TS-163 (`/architect:new` turn), TS-166 (phase command without a number), TS-167 (`/architect:revise` without a number after G3) | TS-117, TS-156 (change named in passing), TS-162 (ideation opened in another session during the turn), TS-166 (two changes qualify, so none is named; a change created after the prompt does not qualify) | TS-124, TS-161 (requests before the opening), TS-167 (requests before the revise call) | n/a | TS-162 (two sessions), TS-165 (entry written between the `/architect:new` and `/architect:ideate` prompts) | TS-156 |
| C004-REQ-108 | TS-118 | TS-121 | TS-118 | n/a: a dispatch always starts in a turn | n/a | TS-119 | n/a |
| C004-REQ-109 | TS-120 | TS-122, TS-160 | TS-121 | TS-123 | n/a | TS-160 (overlapping windows, no request in two) | n/a |
| C004-REQ-110 | TS-123 | TS-124 | TS-125 | n/a: the requirement is itself the error path | n/a | TS-125 | n/a |
| C004-REQ-111 | TS-126 | TS-127, TS-153 (Revise decided at a gate) | TS-121 | TS-155 (transcripts gone), TS-159 (no gate commits), TS-164 (Gate log row without a time) | n/a | TS-151 | n/a |
| C004-REQ-112 | TS-128 | TS-130, TS-154 (no transcript folder) | TS-129, TS-130 | TS-131 | n/a | n/a | n/a |
| C004-REQ-113 | TS-131 | TS-131 | TS-131, TS-132 | n/a: the requirement is itself the error path | n/a | n/a | n/a |
| C004-REQ-114 | TS-133 | TS-134 | TS-134 | TS-134 | n/a | n/a | n/a |
| C004-REQ-115 | TS-135 | TS-135 | n/a: one rule per host package | n/a: one static text per host | n/a | n/a | n/a |
| C004-REQ-116 | TS-136 | TS-137 | TS-136 | n/a: no measured total without usage reading, so no notice (TS-137) | n/a | TS-136 | n/a |
| C004-REQ-117 | TS-138 | TS-139, TS-154 (no transcript folder) | TS-140, TS-152 (one more baseline change) | TS-140 | n/a | n/a | n/a |
| C004-REQ-118 | TS-141 | TS-142 | TS-142, TS-143, TS-152 (one more baseline change) | TS-143 | n/a | n/a | n/a |
| C004-REQ-119 | TS-144 | TS-145 | n/a: one static text | n/a: one static text | n/a | n/a | n/a |
| C004-REQ-120 | TS-146 | n/a: one static text | n/a: one static text | n/a: one static text | n/a | n/a | n/a |
| C004-REQ-121 | TS-147 | TS-147 | n/a: one output per range | n/a: every estimate output names the section | n/a | n/a | n/a |
| C004-REQ-122 | TS-148 | TS-149 | n/a: one static text | n/a: one static text | n/a | n/a | n/a |

- **authorization** `n/a`: Architect has no user roles; the CLI runs as the local user, and the only access rule of this
  capability, the usage setting, is C004-REQ-102 (its abuse cell).
- **concurrency/idempotency** `n/a`: the CLI runs one process per call (C001-CON-12) and gate events come one at a time
  from P-01's gates; the cells with a scenario cover append-only writes (TS-106), records repeated in a transcript (TS-110),
  parallel dispatches (TS-119), a window opened by another main session during a turn (TS-162), an entry written by
  another main session between two prompts of a session (TS-165), overlapping windows of one change (TS-160), the single
  count of a request (TS-125), the
  second baseline run (TS-151) and the estimate repeated at each step end (TS-136).
- **abuse** `n/a`: the inputs are P-01's own local transcripts, workspace files and shipped texts; no other party supplies
  them. Planted content (TS-113), a misplaced `yes` (TS-103) and a change named in passing (TS-156) are the abuse cases.
