---
capability: cost-and-token-efficiency
inventory_only: false
updated: 2026-12-29
---
# CAP-cost-and-token-efficiency — Living specification

## Requirements

### C004-REQ-101 — Usage reading setting in the constitution template
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE constitution template SHALL contain a `## Usage` section whose Setting | Value table gives the row `Read session usage` the value `no`, with a comment that names what the sdd CLI reads and writes when the value is `yes`.
- **Rationale:** Q-usage-01; DEC-003. Same form as the Version control section (E-115). The sdd CLI reads the first level-2 heading that starts with `Usage` (C004-IF-003 §1). The comment names token totals by type, working time, role, phase, kind and `sdd` call counts (critic re-review point 3).
- **Stories:** C004-US-101
- **Priority:** Must
- **Acceptance:** C004-AC-101.1

#### C004-AC-101.1 — The template ships the Usage setting off, with a comment on what `yes` reads and writes
```gherkin
Scenario: C004-TS-101 — usage reading is off in the constitution template
  Given the file "plugins/architect/templates/constitution/constitution.md"
  When the text test reads its section "## Usage"
  Then the section holds a table with the header "Setting | Value" and the row "Read session usage | no"
  And an HTML comment in the section states "session transcripts", ".sdd/usage.jsonl", "token totals", "working time", "role", "phase", "kind" and "sdd calls"
```

### C004-REQ-102 — No transcript read without the setting
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** optional-feature
- **Statement:** WHERE the constitution of the workspace does not set usage reading to `yes`, THE sdd CLI SHALL NOT open any session transcript.
- **Rationale:** Q-usage-01 (opt-in per workspace). No rule binds what the CLI reads outside the repository today (E-113).
- **Stories:** C004-US-101
- **Priority:** Must
- **Acceptance:** C004-AC-102.1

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

### C004-REQ-103 — README on usage reading
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL state what usage reading reads and writes, that it reads local files only and sends nothing off the machine, and that it stays off until the constitution sets it to `yes`.
- **Rationale:** ideation §9 (reading transcripts surprises an adopter: "stated in the README"); C004-CON-02.
- **Stories:** C004-US-101
- **Priority:** Must
- **Acceptance:** C004-AC-103.1

#### C004-AC-103.1 — The README states what usage reading reads and writes, that it stays local and that it is off by default
```gherkin
Scenario: C004-TS-105 — README section on usage reading
  Given the repository's "README.md"
  When the text test reads its section whose heading holds "usage reading"
  Then the section states "session transcripts" and ".sdd/usage.jsonl"
  And it states "local files only" and "sends nothing off the machine"
  And it states "off", "Read session usage" and "yes"
```

### C004-REQ-104 — Usage entry at each gate event
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** complex
- **Statement:** WHERE usage reading is on, WHEN the sdd CLI records a gate event, THE sdd CLI SHALL append one usage entry for that event to the usage record.
- **Rationale:** Q-record-01; DEC-003. The entry of a Revise records the time that opens a window, and closes the open window of its phase first, if any; the entry of an approval or a Stop closes the open window of its phase, if any (glossary delta, Phase window). The switch is such a Revise: it closes the correction window and opens a `revision` window (C004-REQ-302, C004-REQ-310). Appended only (C004-INV-02).
- **Stories:** C004-US-102
- **Priority:** Must
- **Acceptance:** C004-AC-104.1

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

### C004-REQ-105 — Content of a usage entry
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL give each usage entry that closes a phase window the total, input, cache creation, cache reads and output tokens, the working time and the count of specialists' `sdd` calls of the requests that the assignment rule gives to that window, with the token figures and the call count also split by role.
- **Rationale:** DEC-005 items 1 and 2; DEC-003 ("totals by token type, role and phase"); output shown beside the total (critic re-review point 2); the count serves C004-NFR-103. Working time is not split by role (C004-IF-003 §6). Totals only (C004-INV-01, C004-NFR-201). Method of the measuring script (E-109, E-110).
- **Stories:** C004-US-102
- **Priority:** Must
- **Acceptance:** C004-AC-105.1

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

### C004-REQ-106 — Unreadable transcripts
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** unwanted-behaviour
- **Statement:** IF a session transcript, or a line of it, cannot be read, THEN THE sdd CLI SHALL record in the usage entry the number of files and lines that it could not read.
- **Rationale:** the transcript format is not documented (C004-AS-04); a total with a known gap is shown as such.
- **Stories:** C004-US-102
- **Priority:** Should
- **Acceptance:** C004-AC-106.1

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

### C004-REQ-107 — A turn belongs to the change its prompt names
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL assign each turn of a main session to the change that its prompt names, a phase command without a change number naming the change that the command takes without one at the prompt's time, where a phase window of that change is open at the prompt's time or the turn itself opens one, by its prompt or by its own revise call, otherwise to the change of the previous turn of the same session, and from a revise call of the turn on to the change of that call.
- **Rationale:** OQ-8; critic CR-7, CR-13, CR-15, CR-16. A prompt names a change by its number or full ID (C004-IF-003 §4 item 1); a prompt that names more than one change names none. A phase command typed without a number (`/architect:ideate`, `/architect:specify`, `/architect:plan`, `/architect:revise`) names the change that the command itself takes without one (`plugins/architect/commands/ideate.md:10-11`, `specify.md:10-11`, `plan.md:10-11`, `revise.md:10`): the single active change in that command's phase at the prompt's time, or for `/architect:revise` the single active change, read from the Gate logs, the gate commits and the time each change was created, so that a change created after the prompt never qualifies; none when zero or several qualify, as when the command asks P-01 (C004-IF-003 §4 items 2 and 3; critic CR-16; C004-TS-166). A `/architect:new` prompt is no phase command and names a change only by number, so its turn keeps the previous turn's change and its requests (size estimate, profile, change folder) count there or as unassigned (C004-IF-003 §4 item 4; critic CR-15; C004-TS-163). No naming rule depends on a later prompt, so an entry written between the `/architect:new` and `/architect:ideate` prompts counts each request as a later entry does (C004-INV-05; C004-TS-165). A session that holds several changes splits at the prompts that name them (ideation critique CR-8). A change named in passing that has no open window, such as a seeded change or an archived change named by a living ID, keeps the turn with the previous turn's change (critic CR-7, CR-12). The window of `00-ideation` opens at the first `/architect:ideate` prompt that names the change (glossary delta, Phase window); the baseline script also opened it at `/architect:new` (E-111). The turn opens a window by its own `/architect:ideate` prompt or by its own revise call (glossary delta: a main-session shell call of `sdd change revise`, or `sdd gate record … --decision revise`), C004-IF-003 §5.3; a window that another session opens during the turn does not count (C004-TS-162). From its own revise call on, a turn counts for the change of that call whatever its prompt names (critic CR-16). So the turn in which P-01 orders a correction after the last G3 approval, with or without the change number, takes the change through its revise call, and the author's dispatch and the next turn ("Approve") count in the correction window; the turn's requests before the revise fall in no window and are unassigned (C004-REQ-110; C004-TS-161, C004-TS-167). Alternative considered for CR-15: keep the `/architect:new` turn with the change of the next `/architect:ideate` prompt and let a request counted by an earlier entry count in no later entry (rejected: every entry would recompute the earlier entries from the transcripts up to their times, to keep the few requests of one turn). Alternative considered for CR-16: require the change number in every phase command (rejected: the commands document the form without it, `plugins/architect/commands/ideate.md:3`, and a phase typed without it would go unmeasured or count for another change). Alternatives considered for CR-7: open the ideation window at the first prompt that names the change (rejected: a passing mention opens it and pulls in later turns) or at the change's creation (rejected: changes are seeded long before their ideation, `.sdd/003-opencode-release/change.md`); give a turn whose prompt names a change without an open window to that change (rejected: it and the following turns that name no change would be unassigned although they continue the previous work). Alternative considered for CR-13: any opening of a window of the named change before the turn's last record (rejected: an ideation opened in another session during the turn moves a turn that names the change in passing, and the end of a turn is unclear when a dispatch runs past the next prompt).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-107.1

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

### C004-REQ-108 — A dispatch belongs to its turn
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL assign every request of a dispatch to the turn in which the conductor started the dispatch.
- **Rationale:** OQ-8; as the baseline (E-111). A dispatch that ends after the turn still counts there.
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-108.1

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

### C004-REQ-109 — A request belongs to the phase window of its time
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL assign each request of a change to the phase window of that change in which the request's time falls, taking for every request of a dispatch the time of the dispatch's first record.
- **Rationale:** OQ-8. The window gives the revision kind (glossary delta), so first passes, corrections and revisions stay apart (OA-003). Time between windows is waiting for P-01 or unassigned work, never a phase. A window suspended by the Revise of an earlier phase holds no time while suspended (critic CR-1), so the time of a request falls in at most one window of its change (C004-INV-05).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-109.1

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

### C004-REQ-110 — Requests that fit no window are shown apart
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** unwanted-behaviour
- **Statement:** IF the assignment rule gives a request no change, or no phase window of its change, THEN THE sdd CLI SHALL count the request in the unassigned totals of the usage entry and in no phase window.
- **Rationale:** OQ-8 ("requests that fit none are shown apart"); ideation §9 (wrong assignment). C004-INV-05. Requests of a turn kept with the previous turn's change (C004-REQ-107) fit a window of that change or count here, so a passing mention never moves them to another change (critic CR-7).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-110.1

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

### C004-REQ-111 — Baseline entries by the same rule
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the usage verb runs for a change whose phases were approved before its usage entries existed, THE sdd CLI SHALL append the change's baseline entries, computed by the assignment rule with the commit times of its gate commits and the times of its Revise and Stop events found in the session transcripts as gate event times, only where the usage record holds no entry of the change, its gate commits exist, every row of its Gate log gets a time in the order of the Gate log and the transcripts hold at least one request of it, and otherwise append none and print the entries that the record holds of the change or a warning that names the change and what is missing.
- **Rationale:** OQ-8 ("the baseline follows the same rule"). One outcome, the guarded append, with its scenarios in C004-AC-111.1: the append (C004-TS-126), Revise events (C004-TS-127, C004-TS-153), the second run (C004-TS-151), missing transcripts (C004-TS-155), missing gate commits (C004-TS-159) and a Gate log row without a time (C004-TS-164) (critic CR-11, CR-14). A Revise or Stop row without a time, or times that break the order of the Gate log, leave the windows of the change unknown, so the whole change gets no entries and a later run can try again (C004-IF-003 §9, all or nothing). Revise events are prompts that run `/architect:revise` and main-session shell calls of `sdd gate record … --decision revise` or `sdd change revise`, each naming the change, checked against the order of its Gate log (critic CR-3; C004-IF-003 §9). Q-baseline-01 (refuse a second run): no change counts twice and the record stays append-only (C004-INV-02); a gap found later cannot be filled. A change whose transcripts are gone gets no entries, so it counts in no range and in no profile baseline (critic CR-4; C004-AS-05). Gate commits have the message form of C001-REQ-816; this repository commits at approval (E-115). Any change may get baseline entries, and they count in ranges (C004-REQ-112); only the baseline changes of C004-NFR-101 make up the profile baselines (critic CR-3). For CHG-005 to CHG-007 the entries are extracted once, early in the implementation, and committed with the usage record (Q-stats-01; `../../10-context/scope.md` §1), so no later estimate or target check needs their transcripts. The recomputed figures may differ from `docs/chg004-usage/baseline.md`; the targets use the recomputed ones. No time limit is set for the usage verb: C004-NFR-104 bounds eval spend and C001-NFR-101 to C001-NFR-103 bound lint and hook times only, and the verb runs once per change to compute its baseline entries, a second run appending nothing (C004-TS-151) (critic CR-12).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-111.1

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

### C004-REQ-112 — Range of a phase
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the estimate verb runs for a phase of a change, THE sdd CLI SHALL print, from the usage entries of the other changes of the same profile for that phase and revision kind, the lowest and the highest total, cache reads, output and working time, with the number of changes behind them.
- **Rationale:** DEC-003; OA-003 (range, count, kinds apart); DEC-005 item 2. A change with two windows of one phase and kind counts their sum. The entries are read from the usage record only, never from transcripts (Q-stats-01); baseline entries of every change count, the baseline changes of C004-NFR-101 and any other (critic CR-3).
- **Stories:** C004-US-104
- **Priority:** Must
- **Acceptance:** C004-AC-112.1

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

### C004-REQ-113 — Few or no recorded changes
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** unwanted-behaviour
- **Statement:** IF fewer than three changes stand behind a range, THEN THE sdd CLI SHALL print with it the label `few data` for one or two changes and `no recorded change` for none.
- **Rationale:** OA-003 ("with fewer than 3 it says few data"); R-001 F (a range is trusted when its basis is known).
- **Stories:** C004-US-104
- **Priority:** Must
- **Acceptance:** C004-AC-113.1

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

### C004-REQ-114 — The conductor states the range
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the conductor starts a phase or a revision of a phase, THE conductor SHALL run the estimate verb for it before it dispatches the first specialist, so that the range it prints is shown to P-01 in the session.
- **Rationale:** DEC-003; G-4. Beside the visible phase plan (C001-REQ-219, unchanged). The printed output is the stated range: in four eval sessions over three rule wordings the conductor ran the estimate and dispatched with no message in between (Q-rangeshown-01, `../../questions-log.md` round 8; D-006).
- **Stories:** C004-US-104
- **Priority:** Must
- **Acceptance:** C004-AC-114.1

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

### C004-REQ-115 — Range on other hosts
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** optional-feature
- **Statement:** WHERE the conductor runs on OpenCode or Copilot VS Code, THE conductor SHALL mark the range that it states as measured on Claude Code.
- **Rationale:** DEC-003 consequences: only Claude Code transcripts are read.
- **Stories:** C004-US-104
- **Priority:** Should
- **Acceptance:** C004-AC-115.1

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

### C004-REQ-116 — Notice when the top is passed
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** state-driven
- **Statement:** WHILE usage reading is on and a phase window is open, THE conductor SHALL run the estimate verb for that phase at the end of each phase step, so that its output, shown to P-01 in the session, tells P-01 when the measured total of the window is above the top of the range.
- **Rationale:** DEC-003; G-4. The words `above the top of the range` in the estimate output are the notice (C004-IF-001, Output); they recur at each later step while the total stays above the top, in command output, not in a conductor message (Q-notice-01, `../../questions-log.md` round 9; same class as D-005 and D-006). Without usage reading the output holds no measured total, so no notice.
- **Stories:** C004-US-104
- **Priority:** Should
- **Acceptance:** C004-AC-116.1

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

### C004-REQ-117 — Target check at G3
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** complex
- **Statement:** WHERE usage reading is on and the usage record holds entries of at least one baseline change of the change's profile, WHEN `sdd gate show` runs for the phase `20-plan`, THE sdd CLI SHALL show the change's total, working time and specialists' `sdd` calls from its first phase window to that gate, each against its threshold in C004-NFR-101, C004-NFR-102 and C004-NFR-103.
- **Rationale:** Q-record-01; Q-targetnum-01. The last G3 approval before the archive gives the measured value. The profile baseline takes the baseline changes of C004-NFR-101 only, so a further change with baseline entries leaves the threshold unchanged (critic CR-3); its figures come from the usage record only (Q-stats-01).
- **Stories:** C004-US-105
- **Priority:** Must
- **Acceptance:** C004-AC-117.1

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

### C004-REQ-118 — Quality count at G3
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** complex
- **Statement:** WHERE the usage record holds entries of at least one baseline change of the change's profile, WHEN `sdd gate show` runs for the phase `20-plan`, THE sdd CLI SHALL show the change's post-gate error count beside the pass line of C004-NFR-301.
- **Rationale:** Q-record-01; Q-quality-01. The count comes from `change.md` (E-128 to E-130); the pass line takes the baseline changes of C004-NFR-101 that have entries, and no other change (critic CR-3). Shown at G3, the count is the count so far; the result of C004-NFR-301 is taken at the archive (critic CR-10).
- **Stories:** C004-US-105
- **Priority:** Must
- **Acceptance:** C004-AC-118.1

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

### C004-REQ-119 — Sourced statement in the README
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL state how the tokens of planning a change with Architect compare with those of a plain session, citing published sources and their limits.
- **Rationale:** DEC-005 item 3; Q-compare-01; sources in R-001.
- **Stories:** C004-US-106
- **Priority:** Must
- **Acceptance:** C004-AC-119.1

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

### C004-REQ-120 — Measured pair in the README
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL report the measured pair with both totals, both working times and the differences between the two results, as one example and not as a general ratio.
- **Rationale:** DEC-005 item 3; ideation §9 (misread as a general ratio). Measured with the Architect version that the next release ships (critic re-review point 6); the toy chain of DEC-005 has no token figures and is not used. Change, rule and spend: OQ-10.
- **Stories:** C004-US-106
- **Priority:** Must
- **Acceptance:** C004-AC-120.1

#### C004-AC-120.1 — The README reports the measured pair with both totals, both working times and the differences, as one example
```gherkin
Scenario: C004-TS-146 — README reports the measured pair
  Given the repository's "README.md" and the record of the measured pair that the plan names (OQ-10)
  When the text test reads the README section whose heading holds "plain session"
  Then it holds the total and the working time of both runs as the record gives them
  And it holds a list of the differences between the two results
  And it states "one example" and "not a general ratio"
```

### C004-REQ-121 — The range names the comparison
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the estimate verb prints a range or `no recorded change`, THE sdd CLI SHALL name in the same output the README section that compares Architect with a plain session.
- **Rationale:** G-8 ("the estimate text and the README"); link, not a copy of the figures. In the CLI output, since that output is the stated range (C004-REQ-114; Q-rangeshown-01; D-006).
- **Stories:** C004-US-106
- **Priority:** Should
- **Acceptance:** C004-AC-121.1

#### C004-AC-121.1 — The estimate output that states a range names the README section of the comparison
```gherkin
@eval
Scenario: C004-TS-147 — range output names the comparison
  Given the transcripts of the runs of C004-TS-133 and C004-TS-134
  When the grading script reads the result of the "sdd estimate" call that states the range
  Then that result holds "README" and the heading of the README section of C004-TS-144
```

### C004-REQ-122 — Release notes of three changes
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE next release notes SHALL contain the release notes of CHG-004, CHG-006 and CHG-007.
- **Rationale:** Q-release-01; DEC-004 item 4; texts of CHG-006 and CHG-007: ideation §11 (OQ-1, OQ-2). Version and evidence: OQ-5.
- **Stories:** C004-US-107
- **Priority:** Must
- **Acceptance:** C004-AC-122.1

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

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
