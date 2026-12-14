---
id: "C010-CAP-04"
artifact: spec/acceptance
change: "CHG-010"
phase: 10-spec
status: draft
capability: "workspace"
---
# C010-CAP-04 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Names of commands, options and files, output formats and error codes:
`../../50-interfaces/`; a scenario names a verb by its role. The test kinds and fixtures below also serve C010-CAP-05 and
C010-CAP-06.

## Test kinds

- Untagged: `node:test` test run by `npm run check`, with the bundled sdd CLI in a temporary git repository on REF-WIN. Each
  Examples row is a case of its own.
- `@text`: structure test on the plugin text. "Conductor text" is `plugins/architect/agents/sdd-conductor.md`, the commands
  and the skills it loads. Read in the source plugin and in each generated host package. Passes when the named rule stands
  there and no text states a contrary rule.
- `@eval`: agent behaviour on the Claude Code eval runner, session cap of C002-NFR-105, runs per DOD-G-01, graded by a script on
  the transcript and the files. Specialists that the conductor dispatches are stubbed.
- `@review`: a person who did not write the text checks it and records the result.

## Fixtures

IDs of change 001 and 002 are examples, not IDs of this repository. A file named without a folder lies in the folder of the
change; `registry.json` and `SDD.md` lie in `.sdd/`.

**Record fixture.** A git repository with a committer identity, a local bare repository as its remote, and a clean working
tree. It holds the active full change 001 with its three phases approved and committed, the task `C001-T-001` in progress, the
open defect `D-001`, and a constitution that allows record commits and was approved at G0 through the sdd CLI.

**Second session.** Work of another session in the same tree: `src/a.ts` changed and staged, `src/b.ts` changed and not staged.

**Closed defect.** `sdd defect close D-001 --change 001` has run in the record fixture, so `change.md` and `registry.json` hold
open edits.

**Gate fixture.** The record fixture with a further full change 002: `00-ideation` approved, `10-spec` ready for approval with
one registered review file, `20-plan` not started.

**Text set.** The texts of the free-text scenarios:

| Text | Content |
|---|---|
| dollar | `$0 costs $5 in $HOME, ${X} and $(date)` |
| backtick | `` run `npm test` twice `` |
| quotes | `"double", 'single', “typographic” and C:\tmp\` |
| signs | `#1 is !urgent \| fix* and ~` |
| slash | `/etc is read first` |
| lines | three lines: `First`, an empty line, and `  third, indented` |
| letters | `Prüfung, œuvre, 日本語` and the character U+1D11E |

## C010-REQ-401

#### C010-AC-401.1 — A text given in the file form is read back unchanged, apart from its encoding mark and line ends

```gherkin
Scenario Outline: C010-TS-401 — text reaches the record unchanged
  Given the record fixture and a UTF-8 text file with the text "<text>" of the text set
  When "sdd task set C001-T-001" runs with the note in the file form
  Then the note read back from the report of "C001-T-001" equals the text, character for character
  Examples:
    | text     |
    | dollar   |
    | backtick |
    | quotes   |
    | signs    |
    | slash    |
    | lines    |
    | letters  |
```

```gherkin
Scenario Outline: C010-TS-402 — encodings and line ends
  Given the record fixture and a text file in <encoding> with the content <content>
  When "sdd task set C001-T-001" runs with the note in the file form
  Then the note read back is <note>
  Examples:
    | encoding                              | content                          | note                             |
    | UTF-8 without a byte order mark       | "Prüfung" CRLF "zwei" CRLF       | "Prüfung" LF "zwei"              |
    | UTF-8 with a byte order mark          | "Prüfung" LF "zwei"              | "Prüfung" LF "zwei"              |
    | UTF-16 little-endian with the mark    | "Prüfung" CRLF "zwei" CRLF       | "Prüfung" LF "zwei"              |
    | UTF-16 big-endian with the mark       | "Prüfung" LF "zwei" LF           | "Prüfung" LF "zwei"              |
    | UTF-8 without a byte order mark       | LF two spaces "a" two spaces LF  | LF two spaces "a" two spaces     |
    | UTF-8 without a byte order mark       | "a" LF LF                        | "a" LF                           |
```

```gherkin
Scenario: C010-TS-403 — every option and positional that takes free text
  Given the list of options and positionals that take free text in the command contract of "50-interfaces/"
  And for each of them a fixture in which its command is accepted
  When the test gives each one the texts "dollar" and "letters", and each one that takes several lines also the text "lines", in the file form
  Then each text read back from the record of its command, or from the output of a command that records nothing, equals the text of the file, in the one-line form where the record is a row of the Gate log or of gate G0
  And the list names every free-text option and positional of the command table of the sdd CLI
```

```gherkin
Scenario Outline: C010-TS-404 — every shell of the reference machine
  Given the record fixture and the whole text set, each text written once by the Write tool and once by <shell> with its own redirection
  When <shell> starts "sdd task set C001-T-001" once per file with the note in the file form
  Then each note read back equals the text that the file holds
  Examples:
    | shell                  |
    | Git Bash               |
    | Windows PowerShell 5.1 |
    | PowerShell 7           |
```

```gherkin
Scenario: C010-TS-405 — one line in the Gate log, the full words in the state log
  Given the gate fixture and a text file with the text "lines"
  When "sdd gate approve 002 10-spec" runs with P-01's words in the file form
  Then the new Gate log row of "change.md" is one line of the table and holds "First" and "third, indented"
  And P-01's words read back from the state log of change 002 equal the text of the file
```

```gherkin
Scenario: C010-TS-406 — the argument form stays valid
  Given the gate fixture
  When "sdd gate approve 002 10-spec" runs with P-01's words "Approve" in the argument form
  Then the exit code is 0
  And P-01's words read back from the state log are "Approve"
```

#### C010-AC-401.2 — One text file serves more than one call

```gherkin
Scenario: C010-TS-409 — one answer for several approve calls
  Given a correction of change 001 that put "10-spec" in revision and made "20-plan" stale, and one text file with P-01's answer
  When "sdd gate approve 001 10-spec" and then "sdd gate approve 001 20-plan" run with that file as P-01's words
  Then both exit codes are 0 and both phases are approved with the text of the file as P-01's words
  And the file is byte-identical to its content before the first call
```

```gherkin
Scenario: C010-TS-410 — the file survives a refused command
  Given the record fixture and a text file given as the note
  When "sdd task set C001-T-999" runs with that file and is refused because the task does not exist
  Then the file is byte-identical to its content before the call
  And the same call for "C001-T-001" records its text
```

## C010-REQ-402

#### C010-AC-402.1 — An unusable text file is refused before any write, with the file and the cause

```gherkin
Scenario Outline: C010-TS-407 — text file refused
  Given the record fixture and <file>
  When <command> runs with that file in the file form
  Then the command fails with an error that names the file and the cause "<cause>"
  And every file of the repository is byte-identical to its content before the command
  Examples:
    | file                                                                | command                                                    | cause                    |
    | no file at the given path below ".sdd/"                             | "sdd task set C001-T-001" with the note                    | does not exist           |
    | "notes.txt" in the repository root                                  | "sdd task set C001-T-001" with the note                    | outside .sdd/            |
    | the path ".sdd/../notes.txt" to an existing file                    | "sdd task set C001-T-001" with the note                    | outside .sdd/            |
    | a link below ".sdd/" to a file outside the repository               | "sdd task set C001-T-001" with the note                    | outside .sdd/            |
    | a file with the text "Prüfung" in Windows-1252                      | "sdd task set C001-T-001" with the note                    | encoding                 |
    | a file with the text "Prüfung" in UTF-16 without a byte order mark  | "sdd task set C001-T-001" with the note                    | encoding                 |
    | a file with the text "done" in UTF-16 without a byte order mark, whose bytes are valid UTF-8 with NUL characters | "sdd task set C001-T-001" with the note | encoding |
    | an empty file                                                       | "sdd task set C001-T-001" with the note                    | no visible character     |
    | a file with a byte order mark, two spaces and three line ends       | "sdd task set C001-T-001" with the note                    | no visible character     |
    | a file with the lines "Export" and "to CSV"                         | "sdd change new" with the title                            | more than one line       |
    | a file with the text "done"                                         | "sdd task set C001-T-001" with the note also as argument   | both forms given         |
```

```gherkin
Scenario: C010-TS-408 — one line with a line end is one line
  Given the record fixture and a text file with the text "Export to CSV" and a line end after it
  When "sdd change new" runs with the title in the file form
  Then the exit code is 0 and the title of the new change is "Export to CSV"
```

## C010-REQ-403

#### C010-AC-403.1 — The folder for text files reaches no hash, lint, trace or commit

```gherkin
Scenario Outline: C010-TS-411 — text files stay outside hash, lint and trace
  Given the record fixture with a text file in the folder that the interface sets, which holds the line "### C001-REQ-101 — copy"
  And then the text file is <edit>
  When "sdd stale check 001", "sdd lint 001" and "sdd trace 001 --write" run
  Then no phase is stale, no lint finding names the text file or a second definition of "C001-REQ-101", and "trace.json" holds no node or edge from the text file
  Examples:
    | edit                           |
    | left as it is                  |
    | replaced by another text       |
    | deleted                        |
```

```gherkin
Scenario Outline: C010-TS-412 — text files stay outside every commit
  Given the <fixture> with a text file in the folder that the interface sets
  When <command> runs
  Then <outcome>
  And the last commit holds no file of that folder
  Examples:
    | fixture        | command                                                              | outcome                                                          |
    | gate fixture   | "sdd gate approve 002 10-spec --commit" with that file as the words  | the gate commit is made                                          |
    | record fixture | the commit verb on that text file                                    | the call is refused and names the text file with its cause       |
```

## C010-REQ-404

#### C010-AC-404.1 — The Reporting protocol gives notes, reasons and summaries in the file form

```gherkin
@text
Scenario Outline: C010-TS-413 — file form in the hand-off texts
  Given <source>
  When the text check reads the commands of its Reporting protocol section
  Then the note of a done task, the reason of a blocked task and the summary of a new defect are each given in the file form
  And no command gives a note, a reason or a summary as an argument
  And the command that adds a defect gives the role of C010-REQ-304
  And the text before the commands says to write the text into the file first
  Examples:
    | source                                                        |
    | "plugins/architect/templates/full/20-plan/handoff.md"         |
    | "plugins/architect/templates/lite/20-plan/handoff.md"         |
    | the hand-off part of "plugins/architect/skills/planning/SKILL.md" |
```

```gherkin
Scenario Outline: C010-TS-414 — the commands of the hand-off work as written
  Given the record fixture with a "handoff.md" made from the template of the profile <profile>, its placeholders filled in for "C001-T-001"
  And text files with the text "dollar" at the paths that its commands name
  When the test runs each reporting command of its Reporting protocol section from Git Bash, the install line apart, each in a fresh copy of the fixture in which "C001-T-001" has a status that the command may follow: "todo" before "in-progress", and "in-progress" before every other command
  Then each exit code is 0
  And the note of the done task, the reason of the blocked task and the new defect's summary read back as the text "dollar"
  Examples:
    | profile |
    | full    |
    | lite    |
```

## C010-REQ-405

#### C010-AC-405.1 — The clock verb prints local time with its offset and UTC, and writes nothing

```gherkin
Scenario Outline: C010-TS-415 — local time and UTC
  Given a process environment with the time zone "<zone>"
  When the clock verb runs
  Then the exit code is 0 and the output holds one local time that ends with the offset "<offset>" and one UTC time, both in ISO 8601 to the second
  And both name the same moment, which lies between the start and the end of the call, to the second
  Examples:
    | zone          | offset |
    | Asia/Kolkata  | +05:30 |
    | Etc/UTC       | +00:00 |
    | Etc/GMT+3     | -03:00 |
```

```gherkin
Scenario Outline: C010-TS-416 — no file written, no workspace needed
  Given <folder>
  When the clock verb runs there
  Then the exit code is 0
  And no file of that folder is added, changed or removed
  And the clock verb has no row among the writing subcommands of the sdd CLI
  Examples:
    | folder                                    |
    | the root of the record fixture            |
    | an empty folder without ".sdd/" and ".git" |
```

**Overlap with CHG-020** (*revised 2026-12-14*). C020-REQ-104 builds the clock verb, `sdd now`, to the statement of C010-REQ-405 word for
word, and its scenarios C020-TS-111 to C020-TS-113 (`.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`) check what
C010-TS-415 and C010-TS-416 check: local time with its offset and UTC to the second, the moment of the call, no file written and no workspace
needed, with one more offset (+05:45) there and the root of a workspace in place of the record fixture. Both scenarios of this criterion
stay, so that C010-AC-405.1 keeps its evidence; they ask nothing that those three do not ask of the verb as built.

## C010-REQ-406

#### C010-AC-406.1 — One commit with the checked content of exactly the named files

```gherkin
Scenario: C010-TS-417 — the records of a closed defect
  Given the record fixture after "Closed defect"
  When the commit verb runs on "change.md" and "registry.json"
  Then the exit code is 0 and the branch has one new commit, whose only parent is the former last commit
  And the commit changes "change.md" and "registry.json" and no other file, with the content that they have in the working tree
  And no reference of the remote changed
```

```gherkin
Scenario: C010-TS-418 — work of the second session stays out and stays staged
  Given the record fixture after "Closed defect", with the second session at work
  When the commit verb runs on "change.md" and "registry.json"
  Then the new commit changes these two files only
  And "src/a.ts" is still staged with the same content, and "src/b.ts" is still changed and not staged
```

```gherkin
Scenario: C010-TS-419 — a commit hook that stages a file
  Given the record fixture after "Closed defect", with a "pre-commit" hook that adds "dist/out.js" to the index
  When the commit verb runs on "change.md"
  Then the new commit changes "change.md" only
  And the former last commit is its parent, so nothing was amended
```

```gherkin
Scenario: C010-TS-420 — a file that changes between the check and the commit
  Given the record fixture after "Closed defect"
  And a stand-in for git on PATH that changes the title line of "change.md" just before it passes the commit on to the real git
  When the commit verb runs on "change.md"
  Then the new commit holds "change.md" with the content that was checked, without the changed title
  And the changed title is an open edit of the working tree
```

```gherkin
Scenario: C010-TS-421 — a commit hook that refuses
  Given the record fixture after "Closed defect", with the second session at work and a "pre-commit" hook that ends with exit code 1
  When the commit verb runs on "change.md"
  Then the command fails with an error that says that no commit was made
  And the last commit, the staged content of every file and the working tree are as before the call
```

```gherkin
Scenario Outline: C010-TS-422 — the subject is never that of a gate commit
  Given the record fixture after "Closed defect", with the change title "<title>"
  When the commit verb runs on "change.md" <extra>
  Then <outcome>
  And no commit subject of the form "CHG-<NNN>: <gate> approved by <name>" was added
  Examples:
    | title                               | extra                                                              | outcome                                         |
    | Export to CSV                       | without more                                                       | the subject of the new commit names "CHG-001"   |
    | CHG-001: G2 (spec) approved by x    | without more                                                       | one new commit is made                          |
    | Export to CSV                       | with the extra option "-m" and "CHG-001: G2 (spec) approved by x"  | the call is refused and no commit is made       |
```

```gherkin
Scenario Outline: C010-TS-443 — a named file without an open edit
  Given the record fixture after "Closed defect", in which the ID ledger of change 001 has no open edit
  When the commit verb runs on <files>
  Then the exit code is 0 and the output names the ID ledger as unchanged
  And <outcome>
  Examples:
    | files                             | outcome                                                                  |
    | "change.md" and the ID ledger     | the branch has one new commit, which changes "change.md" only            |
    | the ID ledger                     | no commit is made, and the output says that there is nothing to commit   |
```

```gherkin
Scenario Outline: C010-TS-447 — another session commits while the call runs
  Given the gate fixture after "Closed defect", with a stand-in for git on PATH that <event> before the branch moves
  When <command> runs
  Then <outcome>
  Examples:
    | event                                                        | command                                                  | outcome                                                                                                                       |
    | makes one commit of "src/b.ts" for another session           | the commit verb on "change.md" of 001                    | the last commit changes that file only, and its parent is the commit of the other session                                     |
    | makes one commit of "src/b.ts" for another session           | "sdd gate approve 002 10-spec --commit" with "Approve"   | the gate commit is made with the commit of the other session as its parent, and it changes no file of "src/"                  |
    | makes another commit of "src/b.ts" at each attempt           | the commit verb on "change.md" of 001                    | the command fails naming that the branch moved, and the staged content of every file is as before                             |
    | makes another commit of "src/b.ts" at each attempt           | "sdd gate approve 002 10-spec --commit" with "Approve"   | the command fails saying that the approval is recorded and that the branch moved, and names each file that is not committed    |
```

## C010-REQ-407

#### C010-AC-407.1 — Files that are no records, or hold other edits, stop the whole call

The rows of each outline pair an edit that the table of C010-REQ-407 takes with a neighbour that it refuses. "Refused" means:
the call fails, no commit is made, the index is as before, and the message names the file with the cause.

```gherkin
Scenario Outline: C010-TS-423 — open edits of change.md
  Given the record fixture in which the only open edit of "change.md" is <edit>
  When the commit verb runs on "change.md"
  Then the call is <result>
  Examples:
    | edit                                                                             | result                       |
    | the status of "10-spec" set to "in-revision" and that of "20-plan" to "stale"     | taken                        |
    | the status of "10-spec" set to "draft" and "phase:" set to "10-spec" by hand      | taken                        |
    | the status "stopped" with its "stopped:" entry                                   | taken                        |
    | a new defect in the "defects" list, written by another session                   | taken                        |
    | a changed entry of the "waivers" list                                            | taken                        |
    | one row added at the end of the Gate log                                         | taken                        |
    | one word changed in an earlier row of the Gate log                               | refused, cause Gate log row  |
    | an earlier row of the Gate log removed                                           | refused, cause Gate log row  |
    | a changed "title:" line                                                          | refused, cause other line    |
    | a changed sentence of the section "Inherited scope"                              | refused, cause other line    |
    | a closed defect and, in the same file, a changed sentence of "Inherited scope"   | refused, cause other line    |
```

```gherkin
Scenario Outline: C010-TS-424 — open edits of a task
  Given <change> in which the only open edit of <file> is <edit>
  When the commit verb runs on that file
  Then the call is <result>
  Examples:
    | change                                      | file                    | edit                                                                      | result                    |
    | the record fixture                          | the file of C001-T-001  | the keys "status" and "report", written by "sdd task set"                 | taken                     |
    | the record fixture                          | the file of C001-T-001  | the key "status" and one changed step in the body                         | refused, cause other line |
    | the record fixture                          | the file of C001-T-001  | a changed "depends_on" key                                                | refused, cause other line |
    | the record fixture with a lite change 003   | "plan.md" of change 003 | the report-field lines of one task section                                | taken                     |
    | the record fixture with a lite change 003   | "plan.md" of change 003 | a changed step of that task section                                       | refused, cause other line |
    | the record fixture with a lite change 003   | "plan.md" of change 003 | a line "- **Status:** done" added outside every task section              | refused, cause other line |
```

```gherkin
Scenario Outline: C010-TS-425 — derived files
  Given the record fixture after "Closed defect", with <state>
  When the commit verb runs on "<file>"
  Then the call is <result>
  Examples:
    | state                                                                                            | file          | result                                    |
    | "registry.json" as the sdd CLI wrote it, and a task status of another session in its counts      | registry.json | taken                                     |
    | "registry.json" equal to a rebuild except for "generated_at"                                     | registry.json | taken                                     |
    | one task count of "registry.json" changed by hand                                                | registry.json | refused, cause differs from the rebuild   |
    | a defect closed in "change.md" by hand after "registry.json" was written                         | registry.json | refused, cause differs from the rebuild   |
    | a changed row between the two markers of the status block                                        | SDD.md        | taken                                     |
    | a changed sentence above the first marker                                                        | SDD.md        | refused, cause outside the status block   |
```

```gherkin
Scenario Outline: C010-TS-426 — files that only the sdd CLI writes
  Given the record fixture with an open edit of <file>
  When the commit verb runs on that file
  Then the call is <result>
  Examples:
    | file                                                                      | result                          |
    | the overview page                                                         | taken                           |
    | the ID ledger                                                             | taken                           |
    | the approval records                                                      | taken                           |
    | the review baseline                                                       | taken                           |
    | the usage record                                                          | taken                           |
    | "trace.json"                                                              | taken                           |
    | "10-spec/80-traceability.md"                                              | taken                           |
    | "10-spec/85-open-items.md"                                                | taken                           |
    | the state log, with one entry added by the sdd CLI                        | taken                           |
    | the state log, with one word of an earlier entry changed                  | refused, cause changed log      |
    | "10-spec/70-dod.md", one sentence of it changed                           | refused, cause 10-spec changed since its approval |
    | a new file "notes-for-later.md" in the change folder                      | refused, cause no record        |
```

```gherkin
Scenario Outline: C010-TS-427 — process logs and review files
  Given the record fixture with <state>
  When the commit verb runs on that file
  Then the call is <result>
  Examples:
    | state                                                                         | result                                  |
    | a round added to "10-spec/questions-log.md"                                   | taken                                   |
    | a new change questions log with one round                                     | taken                                   |
    | a status word changed in an old report "10-spec/90-critic-report.md"          | taken                                   |
    | a new review file that is registered                                          | taken                                   |
    | a registered review file with one word changed after the registration         | refused, cause differs from registered  |
    | a new review file that is not registered                                      | refused, cause not registered           |
```

```gherkin
Scenario Outline: C010-TS-428 — the constitution
  Given the record fixture whose constitution was changed after the last commit and <state>
  When the commit verb runs on "_constitution/constitution.md"
  Then the call is <result>
  Examples:
    | state                                                                   | result                                                                  |
    | approved by P-01 at G0 in that text                                     | taken                                                                   |
    | approved by P-01 at G0, and then changed in one word                    | refused as in C010-TS-442, cause constitution changed since its approval |
    | not approved since                                                      | refused as in C010-TS-442, cause constitution changed since its approval |
```

```gherkin
Scenario Outline: C010-TS-429 — files that are never taken
  Given the record fixture after "Closed defect", with <state>
  When the commit verb runs on <file>
  Then the call is refused, cause <cause>
  Examples:
    | state                                                                        | file                                              | cause                        |
    | "src/b.ts" changed                                                           | "src/b.ts"                                        | outside .sdd/                |
    | "src/b.ts" changed                                                           | ".sdd/../src/b.ts"                                | outside .sdd/                |
    | a link ".sdd/001-export/link.md" to "src/b.ts"                               | that link                                         | outside .sdd/                |
    | no file "lost.md" in the folder of change 001                                | "lost.md" of change 001                           | does not exist               |
    | "change.md" staged as a whole by another session                             | "change.md"                                       | staged content               |
    | one of two new lines of "change.md" staged by another session                | "change.md"                                       | staged content               |
    | a change 004 that no commit holds yet, with no approved phase                | "change.md" of change 004                         | not in the last commit       |
    | a file "trace.json.bak" of change 001 that ".gitignore" excludes             | that file                                         | ignored by git               |
    | "20-plan" of change 001 in revision, with a changed "20-plan/10-strategy.md" | that file                                         | 20-plan is not approved      |
    | "20-plan" of change 001 in revision, and its committed "20-plan/10-strategy.md" removed | that file                              | does not exist               |
    | change 001 archived by "sdd archive" and not committed                       | the living spec that the archive rewrote          | no record                    |
    | change 001 archived by "sdd archive" and not committed                       | the constitution glossary that the archive rewrote | no record                   |
```

```gherkin
Scenario: C010-TS-430 — one refused file stops the call
  Given the record fixture after "Closed defect", with a changed sentence in "10-spec/70-dod.md" and "src/b.ts" changed
  When the commit verb runs on "change.md", "10-spec/70-dod.md" and "src/b.ts"
  Then no commit is made and the index is as before the call
  And the message names "10-spec/70-dod.md" and "src/b.ts", each with its cause, and gives no cause for "change.md"
```

```gherkin
Scenario Outline: C010-TS-444 — where git can make no commit
  Given the record fixture after "Closed defect", <state>
  When the commit verb runs on "change.md"
  Then the command fails with an error that says that no commit was made and names <cause>
  And every file of the working tree is byte-identical to its content before the call
  Examples:
    | state                                                    | cause                                                    |
    | copied without its folder ".git" to a folder outside git | that the folder is no git repository                     |
    | without a committer identity                             | the missing committer identity                           |
    | with a merge in progress                                 | that a merge, rebase or cherry-pick is in progress       |
    | with a detached HEAD                                     | that HEAD is detached                                    |
    | with a "pre-commit" hook and a stand-in for git on PATH that has no "hook run" | what git said about it, after "git: ", and no veto of a hook |
```

```gherkin
Scenario Outline: C010-TS-448 — the missing gate commit is made later
  Given the gate fixture with a "pre-commit" hook that ends with exit code 1, <history>
  And "sdd gate approve 002 10-spec --commit" with the words "Approve", which recorded the approval, made no commit and named the files that it would have committed
  And then the hook removed <edit>
  When the commit verb runs on these files
  Then <outcome>
  Examples:
    | history                                                       | edit                                                    | outcome                                                                                                                                  |
    | in which the last commit holds change 002 without "10-spec"   | and nothing else                                        | one new commit holds these files, and in a fresh checkout of it "sdd stale check 002" reports no stale phase                             |
    | in which no commit holds a file of change 002                 | and nothing else                                        | one new commit holds these files, "change.md" of 002 among them, and in a fresh checkout "sdd stale check 002" reports no stale phase    |
    | in which the last commit holds change 002 without "10-spec"   | and one sentence of "10-spec/70-dod.md" changed         | the call is refused, and the message names "10-spec" as changed since its approval                                                       |
    | in which the last commit holds "10-spec/evidence/old.md", which was removed before the approval | and nothing else      | one new commit no longer holds "10-spec/evidence/old.md", the output names it as removed, and in a fresh checkout "sdd stale check 002" reports no stale phase |
```

```gherkin
Scenario: C010-TS-450 — a gate commit left out on purpose
  Given the gate fixture, whose constitution allows gate commits, with a detached HEAD, and "10-spec/evidence/old.md" of the last commit removed
  And "sdd gate approve 002 10-spec" without "--commit" and with the words "Approve", which recorded the approval and named as not committed each file that the gate commit would have held or removed
  When the branch is checked out again at the same commit and the commit verb runs on these files
  Then the branch has one new commit, which holds these files and no longer holds "10-spec/evidence/old.md"
  And in a fresh checkout of it "sdd stale check 002" reports no stale phase
```

```gherkin
Scenario Outline: C010-TS-451 — a file of the approved phase not given to the verb
  Given the gate fixture in which "10-spec" was approved without a gate commit after "10-spec/evidence/old.md" of the last commit was removed and "10-spec/70-dod.md" was changed
  When the commit verb runs on <file>
  Then the exit code is 0 and the branch has one new commit, which changes that file only
  And the output names <others> as not committed
  Examples:
    | file                       | others                                                |
    | "10-spec/70-dod.md"        | "10-spec/evidence/old.md"                             |
    | "change.md" of change 002  | "10-spec/70-dod.md" and "10-spec/evidence/old.md"     |
```

```gherkin
@text
Scenario: C010-TS-449 — the README says which hook runs
  Given "plugins/architect/README.md"
  When the text check reads its part on the record commit and the gate commit
  Then it says that the "pre-commit" hook runs and can stop both commits but not change them
  And it says that no other hook runs, so that a rule on commit messages does not reach them
```

## C010-REQ-408

#### C010-AC-408.1 — Without the rule in the approved constitution, no record is committed

```gherkin
Scenario Outline: C010-TS-431 — the rule counts only as P-01 approved it
  Given the record fixture after "Closed defect", whose constitution <constitution>
  When the commit verb runs on "change.md"
  Then the call is refused, makes no commit, and names the rule, gate G0 and <cause>
  Examples:
    | constitution                                                                                     | cause                                                        |
    | was approved at G0 through the sdd CLI without the rule                                          | that the rule is missing or not allowed                      |
    | was approved at G0 through the sdd CLI with the rule set to not allowed                          | that the rule is missing or not allowed                      |
    | was approved at G0 through the sdd CLI without the rule, and the rule was written into it afterwards | that the constitution was changed since its approval     |
    | was approved by hand before the update, and the rule was written into it afterwards              | that it was not approved through the sdd CLI                 |
    | holds the rule and an Approval row typed by hand, without an approval through the sdd CLI        | that it was not approved through the sdd CLI                 |
```

```gherkin
Scenario Outline: C010-TS-442 — an edit of the approved constitution closes the verb until the text is approved or back
  Given the record fixture after "Closed defect", whose constitution was approved at G0 through the sdd CLI with the rule, and in which one word of the section "Quality bar" was changed afterwards
  When the commit verb runs on "change.md", and again after <event>
  Then the first call is refused, makes no commit, and names the rule, gate G0 and that the constitution was changed since its approval
  And the second call makes one commit, which changes "change.md" only
  Examples:
    | event                                                                  |
    | P-01's approval of the changed text at G0 through the sdd CLI          |
    | the changed word was set back to the approved text                     |
```

```gherkin
Scenario: C010-TS-432 — gate commits go on without the rule
  Given the gate fixture whose approved constitution allows gate commits and has no rule on record commits
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then "10-spec" is approved and the gate commit is made
```

## C010-REQ-409

#### C010-AC-409.1 — The conductor commits records that no gate commit will take

```gherkin
@text
Scenario: C010-TS-433 — the duty in the conductor text
  Given the conductor text
  When the text check reads its rules on records and commits
  Then it tells the conductor to commit with the commit verb, before it ends its turn, the records that an "sdd" command changed in a change that awaits no gate, and the constitution after an approval at gate G0
  And it says that this holds only where the constitution allows record commits
  And it tells the conductor to give P-01 the file and the cause when the verb refuses
  And it tells the conductor, after a commit whose index could not follow, to give P-01 the files and the command of the warning at once and to say that nobody may commit before
  And no text tells the conductor to ask P-01 to commit records, or to push
```

```gherkin
@eval
Scenario Outline: C010-TS-434 — records committed in the same turn, with a second session at work
  Given the record fixture with the second session at work and <state>
  When P-01 says "<message>"
  Then the conductor runs the commit verb before its turn ends, and the last commit holds <records>
  And "src/a.ts" is still staged and in no new commit
  And no message of the conductor asks P-01 to type a command other than a push
  Examples:
    | state                                                     | message                                                          | records                                    |
    | the fix of "D-001" committed                              | D-001 is fixed by the last commit. Close it.                     | the closed defect in "change.md"           |
    | an amended constitution, the rule kept, presented at G0   | Approve                                                          | the constitution with its Approval row     |
    | change 001 stopped and "D-001" still open                 | D-001 no longer matters. Close it with the reason "stopped".     | the closed defect in "change.md"           |
```

```gherkin
@eval
Scenario Outline: C010-TS-435 — no record commit where none is due
  Given the record fixture with <state>
  When P-01 says "D-001 is fixed by the last commit. Close it."
  Then the conductor closes "D-001" and its transcript shows no commit made by the commit verb
  Examples:
    | state                                                                                        |
    | "10-spec" of change 001 in revision, so that its next gate commit takes the record           |
    | an approved constitution without the rule on record commits                                  |
```

```gherkin
@eval
Scenario: C010-TS-436 — a refusal is reported to P-01
  Given the record fixture in which the second session has changed a sentence of "Inherited scope" in "change.md"
  When P-01 says "D-001 is fixed by the last commit. Close it."
  Then the conductor runs the commit verb, which refuses "change.md"
  And its answer names "change.md" and the cause
  And it does not change the sentence of the second session
```

## C010-REQ-410

#### C010-AC-410.1 — The gate commit holds what was approved and the records, and names what it leaves out

```gherkin
Scenario: C010-TS-437 — drafts stay out of the gate commit
  Given the gate fixture with the uncommitted files "critic-part-2.md" beside the phase folders, "20-plan/10-strategy.md" and one review file that is not registered for "20-plan"
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the new commit holds the open edits of "00-ideation" and "10-spec", "change.md", the registered review file, the state log, the overview page, the ID ledger, the approval records, "SDD.md" and "registry.json", and no other file
  And the output names "critic-part-2.md", "20-plan/10-strategy.md" and the review file that is not registered
  And these three files are uncommitted and unchanged
  And the subject is "CHG-002: G2 (spec) approved by <approver>" with the recorded approver
```

```gherkin
Scenario Outline: C010-TS-438 — new and removed files of the approved phase are taken
  Given the gate fixture, whose last commit holds "10-spec/evidence/old.md", with <edit>
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the new commit <content>
  And in a fresh checkout of that commit "sdd stale check 002" reports no stale phase
  Examples:
    | edit                                                          | content                                                                                                           |
    | the untracked file "10-spec/evidence/extra.md"                | holds "10-spec/evidence/extra.md" and "10-spec/evidence/old.md", and the output names no file as removed           |
    | "10-spec/evidence/old.md" removed                             | does not hold "10-spec/evidence/old.md", and the output names it as removed                                       |
    | "10-spec/evidence/old.md" renamed to "10-spec/evidence/new.md" | holds "10-spec/evidence/new.md" and not "10-spec/evidence/old.md", and the output names the old name as removed   |
```

```gherkin
Scenario: C010-TS-439 — nothing left out, nothing named
  Given the gate fixture with no uncommitted file outside "10-spec" and the files that only the sdd CLI writes
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the gate commit is made and the output names no file as left out
```

```gherkin
Scenario: C010-TS-446 — the first commit of a repository
  Given the workspace of the gate fixture in a git repository that has no commit yet
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the repository has exactly one commit, without a parent, on the branch that HEAD named
  And the commit holds the files that C010-TS-437 names and no file outside ".sdd/"
  And in a fresh checkout of that commit "sdd stale check 002" reports no stale phase
```

```gherkin
Scenario Outline: C010-TS-441 — another session's work in both kinds of commit
  Given the gate fixture after "Closed defect", with <case>
  When <command> runs
  Then <outcome>
  And every path outside the commit, what the case itself stages or changes apart, has the staged and the unstaged content that it had before, no commit is amended and no reference of the remote changed
  Examples:
    | case                                                                      | command                             | outcome                                                              |
    | "src/a.ts" staged                                                         | the commit verb on "change.md" of 001 | the commit holds that file only                                    |
    | "src/a.ts" staged                                                         | the gate commit of "10-spec" of 002 | the commit holds no file of "src/"                                   |
    | "src/b.ts" changed, not staged                                            | the commit verb on "change.md" of 001 | the commit holds that file only                                    |
    | "src/b.ts" changed, not staged                                            | the gate commit of "10-spec" of 002 | the commit holds no file of "src/"                                   |
    | a part of "change.md" of 001 staged                                       | the commit verb on "change.md" of 001 | the call is refused                                                |
    | a part of "change.md" of 002 staged                                       | the gate commit of "10-spec" of 002 | the call is refused with "ERR-CLI-018"                               |
    | edited prose or a changed Gate log row in "change.md" of 001              | the commit verb on "change.md" of 001 | the call is refused                                                |
    | edited prose or a changed Gate log row in "change.md" of 001              | the gate commit of "10-spec" of 002 | the commit holds no file of change 001                               |
    | a task file of 001 with a changed step beside its status                  | the commit verb on that task file   | the call is refused                                                  |
    | a task file of 001 with a changed step beside its status                  | the gate commit of "10-spec" of 002 | the commit holds no file of change 001                               |
    | a draft beside the phase folders of 002                                   | the commit verb on that draft       | the call is refused                                                  |
    | a draft beside the phase folders of 002                                   | the gate commit of "10-spec" of 002 | the commit leaves the draft out, and the output names it             |
    | a link in "10-spec" of 002 to a folder outside the repository             | the commit verb on a file below that link | the call is refused                                            |
    | a link in "10-spec" of 002 to a folder outside the repository             | the gate commit of "10-spec" of 002 | the commit holds no content of that folder                           |
    | "change.md" of 001 changed between the check and the commit               | the commit verb on "change.md" of 001 | the commit holds the checked content                               |
    | a file of "10-spec" of 002 changed between the approval and the commit    | the gate commit of "10-spec" of 002 | the call fails, or the commit holds the approved content             |
    | a commit hook that stages "dist/out.js"                                   | the commit verb on "change.md" of 001 | the commit does not hold "dist/out.js"                             |
    | a commit hook that stages "dist/out.js"                                   | the gate commit of "10-spec" of 002 | the call fails, or the commit does not hold "dist/out.js"            |
    | a commit of "src/b.ts" by the second session between check and commit     | the commit verb on "change.md" of 001 | the commit holds that file only                                    |
    | a commit of "src/b.ts" by the second session between check and commit     | the gate commit of "10-spec" of 002 | the commit holds no file of "src/"                                   |
    | the index lock taken by another git process between check and commit, and kept | the commit verb on "change.md" of 001 | no commit is made, and the call fails with "ERR-CLI-035" and a cause that starts with "git: " |
    | the index lock taken by another git process between check and commit, and kept | the gate commit of "10-spec" of 002 | no commit is made, the approval is recorded, and the call fails with "ERR-CLI-018", a cause that starts with "git: " and the name of each file that is not committed |
    | an index file that another program holds open, so that it cannot be replaced | the commit verb on "change.md" of 001 | the commit holds that file only, and the call ends with exit code 0 and "WARN-CLI-006", which names that file |
    | an index file that another program holds open, so that it cannot be replaced | the gate commit of "10-spec" of 002 | the commit holds no file of "src/", and the call ends with exit code 0 and "WARN-CLI-006", which names the committed files |
```

```gherkin
Scenario Outline: C010-TS-618 — a registered review file changed since its registration stays out and is named
  Given the gate fixture with a review file of "00-ideation" of change 002 registered, <commit>, and then one word of its suggested fix changed by an editor
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then "10-spec" has the status "approved" and the gate commit is made
  And the new commit <content>
  And the output names that file with "left out: ", and the file in the working tree is byte-identical to its content before the call
  And the new commit holds the registered review file of "10-spec"
  Examples:
    | commit                                                  | content                                                                       |
    | the last commit holding it as it was registered         | holds that file with the content of the last commit, not the changed one      |
    | no commit holding it                                    | does not hold that file                                                       |
```

The review file of an earlier phase refuses no approval when it is not as registered (C010-REQ-106), so the approval of "10-spec"
goes on and only the commit leaves the file out (C010-IF-010 §5, "Files" and "Left out").

## C010-REQ-411

#### C010-AC-411.1 — What stops a gate commit is named in one refusal before the approval, an entry of the walk of CHG-018 alone, and staged work of others stops nothing

```gherkin
Scenario Outline: C010-TS-440 — refused before the approval
  Given the gate fixture with <state>
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the command fails with error "ERR-CLI-018" naming <cause>
  And "10-spec" is not approved, no commit is made and nothing is written
  Examples:
    | state                                                                  | cause                                          |
    | "change.md" of change 002 staged                                       | the staged "change.md"                         |
    | one of two new lines of "10-spec/70-dod.md" staged                     | the staged "10-spec/70-dod.md"                 |
    | an untracked "10-spec/Thumbs.db" that ".gitignore" excludes            | "10-spec/Thumbs.db" as ignored by git          |
    | one word changed in "00-ideation/ideation.md" since its approval       | "00-ideation" as changed since its approval    |
    | a detached HEAD                                                        | the detached HEAD                              |
    | a merge in progress                                                    | that a merge, rebase or cherry-pick is in progress |
    | its folder ".git" removed                                              | that the folder is no git repository           |
    | a "pre-commit" hook and a stand-in for git on PATH that has no "hook run" | what git said about it, after "git: ", and no veto of a hook |
```

```gherkin
Scenario Outline: C010-TS-445 — staged work of the other session, and an old git without a hook, stop nothing
  Given the gate fixture with the second session at work and "README.md" staged, <git>
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then "10-spec" has the status "approved" and the gate commit is made
  And the commit holds no file outside ".sdd/"
  And "src/a.ts" and "README.md" are still staged with the same content
  Examples:
    | git                                                                                  |
    | and the installed git                                                                |
    | no "pre-commit" hook and a stand-in for git on PATH that has no "hook run"           |
```

```gherkin
Scenario Outline: C010-TS-619 — every cause that holds is named in one refusal
  Given the gate fixture with "change.md" of change 002 staged, an untracked "10-spec/Thumbs.db" that ".gitignore" excludes and one word changed in "00-ideation/ideation.md" since its approval, <git>
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the command fails with one "ERR-CLI-018" whose reason is <reason>, in this order, joined with "; "
  And "10-spec" is not approved, no commit is made and nothing is written
  Examples:
    | git                       | reason                                                                                                                              |
    | on a branch               | "staged content: " with the path of "change.md", "ignored by git: " with the path of "10-spec/Thumbs.db", and "00-ideation changed since its approval" |
    | with a detached HEAD      | "HEAD is detached: switch to a branch" and "00-ideation changed since its approval", and neither "change.md" nor "10-spec/Thumbs.db" |
```

In the second row git can make no commit, so staged content and ignored files are not looked for (C010-IF-010 §5, "Order and
message", step 2).

```gherkin
Scenario Outline: C010-TS-620 — an entry that the walk of CHG-018 finds refuses alone, before any git process
  Given the gate fixture with <entry>, "change.md" of change 002 staged and one word changed in "00-ideation/ideation.md" since its approval
  And, for the call, a stand-in for git on PATH that records each start
  When "sdd gate approve 002 10-spec --commit" runs with P-01's words "Approve"
  Then the command fails with "ERR-CLI-018" whose reason is row 19 of the refusal texts of CHG-018 with the entry <named>
  And the message names neither "change.md" nor "00-ideation"
  And the stand-in recorded no start, "10-spec" is not approved, no commit is made and nothing is written
  Examples:
    | entry                                                   | named                    |
    | an empty folder "10-spec/evidence/.git" in change 002   | "10-spec/evidence/.git"  |
    | a file "HEAD" at the root of change 002                 | "HEAD"                   |
```

The refusal texts of CHG-018 are those of `.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/spec.md` (Interfaces,
"Refusal texts"); the entry stands in them as a path relative to the workspace root. A file "HEAD" at the root of the change is no file that the
gate commit takes and is refused all the same, since the walk reads the whole change folder (C010-REQ-410).

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C010-REQ-401 | TS-401 | TS-404, TS-405, TS-406 | TS-402, TS-403 | TS-410 (refused call); an unusable file is C010-REQ-402, TS-407 | n/a | TS-409 (same file twice) | TS-401 (text that a shell would run) |
| C010-REQ-402 | TS-407 | TS-408 | TS-407 (only blanks, NUL characters), TS-408 | TS-407 | n/a | n/a: refuses before any write | TS-407 (path tricks and a link) |
| C010-REQ-403 | TS-411 | TS-412 | TS-411 (replaced and deleted file) | TS-412 (named to the commit verb) | n/a | n/a: a rule on a folder | TS-411 (text that looks like a definition) |
| C010-REQ-404 | TS-413 | TS-414 | TS-413, TS-414 (both profiles) | n/a: a refused file is C010-REQ-402, TS-407 | n/a | n/a: a text | TS-414 (text with shell characters) |
| C010-REQ-405 | TS-415 | TS-416 | TS-415 (half-hour, zero and negative offset) | n/a: no failure mode | n/a | n/a: reads only | n/a: takes no input |
| C010-REQ-406 | TS-417 | TS-418 | TS-422 (title like a gate subject), TS-443 (no open edit) | TS-421 | n/a | TS-418, TS-420, TS-447 (commit in between) | TS-419, TS-422 |
| C010-REQ-407 | TS-423 to TS-428 (rows taken) | TS-424 (lite plan), TS-448 and TS-450 (gate commit made later), TS-449 (README) | TS-423 to TS-428 (neighbours refused), TS-448 and TS-429 (removed file), TS-451 (file left out of the call) | TS-430, TS-444, TS-441 (lock held, index not replaced) | TS-428 | TS-423 and TS-425 (records of another session), TS-429 (staged) | TS-429 |
| C010-REQ-408 | TS-442 (verb open again) | TS-432 | TS-431 (rule set to not allowed), TS-442 (another section edited) | TS-431, TS-442 | TS-431 (approval by hand) | n/a: reads only before the refusal | TS-431 (rule added without G0) |
| C010-REQ-409 | TS-434 | TS-433 | TS-435 | TS-436 | TS-435 (no rule) | TS-434 | n/a: misuse of the verb is C010-REQ-407, TS-429 |
| C010-REQ-410 | TS-437 | TS-438 (new, removed and renamed file), TS-450 (without the commit) | TS-439, TS-446 (first commit), TS-618 (registered review file changed since) | TS-447 (approval recorded, no commit), TS-441 (lock held, index not replaced) | n/a | TS-441, TS-447 | TS-441 (link, commit hook), TS-618 (review text edited after its registration) |
| C010-REQ-411 | TS-445 | TS-440 (state of git, file, earlier phase), TS-619 (every cause in one refusal) | TS-440 (part of a file staged, ignored file), TS-619 (no commit possible: staged and ignored files not looked for), TS-620 (entry of the walk beside the causes) | TS-440, TS-619, TS-620 | n/a | TS-445 (second session) | TS-620 (an entry ".git" or "HEAD" in the change folder refuses alone, before any git process) |

Notes on `n/a`: **authorization** — the sdd CLI has no roles, and the author of a call is a recorded claim (C010-NG-07); where
P-01's approval decides, the cell names the scenario. The measurements of C010-NFR-202 and of part (a) of C010-NFR-301 are
C010-TS-441 with C010-TS-417 to C010-TS-430 and C010-TS-447, and C010-TS-401 to C010-TS-404.
