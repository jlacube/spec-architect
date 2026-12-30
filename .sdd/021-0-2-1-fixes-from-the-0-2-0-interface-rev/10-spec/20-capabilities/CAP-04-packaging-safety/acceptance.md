---
id: "C021-CAP-04"
artifact: spec/acceptance
change: "CHG-021"
phase: 10-spec
status: draft
capability: "packaging-safety"
---
# C021-CAP-04 — Acceptance criteria and scenarios

Untagged scenarios are automated text tests. A `@review` scenario is manual and needs an executed record that names the reviewer,
the date and the commit or release read. The entry of a version in `CHANGELOG.md` runs from its level-2 heading to the next one; the
text tests read line breaks as spaces.

## C021-REQ-401

#### C021-AC-401.1 — The 0.2.0 entry holds the release notes of CHG-004, CHG-006 and CHG-007

```gherkin
Scenario: C021-TS-401 — the 0.2.0 entry has a part for each of the three changes
  Given "CHANGELOG.md", and a version in "plugins/architect/.claude-plugin/plugin.json" that may be later than "0.2.0"
  When the text test reads the entry of "0.2.0"
  Then the entry has a level-3 part for each of "CHG-004", "CHG-006" and "CHG-007"
```

```gherkin
@review
Scenario: C021-TS-402 — the 0.2.0 entry carries the planned texts
  Given the CHANGELOG entry of C021-TS-401, the rollout and rollback section of the CHG-006 plan and the communication section of the CHG-007 rollout
  When a reviewer compares each user-visible change listed there and each change of CHG-004 to the entry
  Then every one of them stands in the entry
  And the record names the reviewer, the date, the CHANGELOG commit and the result per item
```

Origin: C021-TS-401 carries over C004-TS-148 and reads the 0.2.0 entry in place of the entry of the current version; C021-TS-402
carries over C004-TS-149 and refers to C021-TS-401.

## C021-REQ-402

#### C021-AC-402.1 — No version heading says "not yet tagged"

```gherkin
Scenario: C021-TS-403 — version headings without "not yet tagged"
  Given "CHANGELOG.md" with an entry for each of "0.1.0", "0.1.1", "0.2.0" and "0.2.1"
  When the text test reads every heading of the file
  Then no heading holds "not yet tagged", in upper or lower case
```

## C021-REQ-403

#### C021-AC-403.1 — The 0.2.0 entry says what is opt-in and what applies at once in an existing workspace

```gherkin
Scenario: C021-TS-404 — effect of 0.2.0 on an existing workspace
  Given the 0.2.0 entry of "CHANGELOG.md"
  When the text test reads the text between its heading and its first level-3 part
  Then that text says that usage reading stays off in an existing workspace until the workspace opts in
  And it says that the new checks of 0.2.0 apply in an existing workspace at once
  And the entry no longer says that an existing workspace "keeps 0.1.1 behaviour at every gate"
```

## C021-REQ-404

#### C021-AC-404.1 — The Copilot install notes give the typed and the displayed command name together

```gherkin
Scenario: C021-TS-405 — both command names in the install notes
  Given the Copilot target package built by the generator
  When the text test reads the numbered step of its install notes that offers the commands as "/architect:<name>"
  Then the same step says that the command list of VS Code shows a command as "architect <name>.prompt"
```

## C021-REQ-405

#### C021-AC-405.1 — The 0.2.1 entry describes each fix, both overlap notices and the corrected texts

```gherkin
Scenario Outline: C021-TS-406 — the 0.2.1 entry names each subject
  Given the 0.2.1 entry of "CHANGELOG.md"
  When the text test looks for a list item that holds all of <words>
  Then there is at least one
  Examples:
    | words                                             |
    | "sdd pack", "sdd changes", "phase"                |
    | "sdd estimate", "sdd gate show", "correction"     |
    | "Stop", "current phase"                           |
    | "revise", "stopped"                               |
    | "sdd archive", "overlap", "WARN-CLI-007"          |
    | "sdd gate show", "overlap"                        |
    | "0.2.0", "Copilot"                                |
```

```gherkin
@review
Scenario: C021-TS-407 — a reader who knows only 0.2.0 understands the 0.2.1 entry
  Given the 0.2.1 entry of "CHANGELOG.md"
  When a reviewer who did not write it compares it to C021-REQ-101, C021-REQ-102, C021-REQ-104 to C021-REQ-106, C021-REQ-201, C021-REQ-301, C021-REQ-302 and C021-REQ-402 to C021-REQ-404
  Then the effect of each of them for a user stands in the entry, and no statement of the entry contradicts one of them
  And no item needs the names "D1" to "D4" to be understood
  And the record names the reviewer, the date, the CHANGELOG commit and the result per requirement
```

## C021-REQ-406

#### C021-AC-406.1 — The packages of 0.2.0 are published at version 0.2.1

```gherkin
@review
Scenario: C021-TS-408 — published packages of 0.2.1
  Given P-01 has published the GitHub release of 0.2.1 and "architect-sdd" 0.2.1 on npm
  When a reviewer lists the assets of the release, downloads each package into a new empty folder and runs "npm view architect-sdd@0.2.1 version"
  Then the release has exactly the assets "architect-0.2.1.zip", "architect-0.2.1-plugin.zip", "architect-copilot-0.2.1.zip" and "zip.sha256"
  And "zip.sha256" holds the SHA-256 of the downloaded "architect-copilot-0.2.1.zip"
  And the npm command prints "0.2.1", and each of the three zips gives the version "0.2.1" in its "plugin.json"
  And "sdd changes 004 --phase 30-build --since HEAD", run in a demo repository with the CLI of each of the four packages, fails with "ERR-CLI-003"
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C021-REQ-401 | C021-TS-401 | C021-TS-402 | C021-TS-401 | n/a | n/a | n/a | n/a |
| C021-REQ-402 | C021-TS-403 | n/a: one rule for every heading | C021-TS-403 | n/a | n/a | n/a | n/a |
| C021-REQ-403 | C021-TS-404 | n/a: one statement in one entry | n/a: no range of values | n/a | n/a | n/a | n/a |
| C021-REQ-404 | C021-TS-405 | n/a: only the Copilot notes name this form | n/a: no range of values | n/a | n/a | n/a | n/a |
| C021-REQ-405 | C021-TS-406 | C021-TS-407 | n/a: no range of values | n/a | n/a | n/a | n/a |
| C021-REQ-406 | C021-TS-408 | n/a: one fixed set of packages | C021-TS-408 | C021-TS-408 | n/a: only P-01 holds the accounts; C021-CON-06 | n/a: a version is published once | C021-TS-408 |

For C021-REQ-401 to C021-REQ-405, error, authorization, concurrency and abuse do not apply: each states content of a file in the
repository, with no input, no actor and no running process; a wrong text fails the scenario of its row.
