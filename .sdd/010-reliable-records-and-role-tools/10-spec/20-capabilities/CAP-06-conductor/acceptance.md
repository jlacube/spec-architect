---
id: "C010-CAP-06"
artifact: spec/acceptance
change: "CHG-010"
phase: 10-spec
status: draft
capability: "conductor"
---
# C010-CAP-06 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Test kinds (untagged, `@text`, `@eval`, `@review`, "conductor text") and the record
fixture: `../CAP-04-workspace/acceptance.md`.

## C010-REQ-601

#### C010-AC-601.1 — Tools as in the table, and no duty that needs another tool

```gherkin
Scenario Outline: C010-TS-601 — tool list of each agent
  Given the agent file of "<agent>" in the source plugin
  When the structure test compares its tools with the delta table of "50-interfaces/"
  Then both hold exactly these tools: <tools>
  And the tools of every agent that the delta table does not name equal C001-IF-09
  Examples:
    | agent               | tools                                                                                                     |
    | sdd-critic          | Read, Grep, Glob, Bash, Write                                                                             |
    | sdd-auditor         | Bash, Read                                                                                                |
    | sdd-researcher      | the tools that it had before CHG-010, with neither Bash nor PowerShell nor Edit                           |
    | sdd-options-analyst | Read, Grep, Glob, WebSearch, WebFetch, Write                                                              |
```

```gherkin
Scenario Outline: C010-TS-602 — the generated packages follow
  Given the generated <package> package
  When the structure test reads the grants of its agents
  Then the auditor has no grant that writes a file, through the sdd MCP server or a tool of the host
  And the researcher and the options-analyst have no grant that runs a command
  And the critic can write a file and has no grant that only edits one
  Examples:
    | package  |
    | Copilot  |
    | OpenCode |
```

```gherkin
@text
Scenario Outline: C010-TS-603 — duties without the missing tool
  Given the agent file of "<agent>" and the skills that it loads, in the source plugin and in each generated package
  When the text check reads its duties
  Then <rule>
  Examples:
    | agent               | rule                                                                                                                                                                  |
    | sdd-critic          | it writes one new review file per review as a whole and registers it, and no text tells it to edit a file                                                              |
    | sdd-auditor         | it runs the check command, and no text tells it to write a file itself                                                                                                |
    | sdd-researcher      | it takes its IDs and the current date from the brief and corrects the lint findings that come back with a write, and no text that applies to it tells it to run "sdd"   |
    | sdd-options-analyst | it takes its IDs and the current date from the brief and corrects the lint findings that come back with a write, and no text that applies to it tells it to run "sdd"   |
```

```gherkin
@text
Scenario: C010-TS-604 — the brief carries what an agent without a shell cannot get
  Given the conductor text
  When the text check reads the steps that dispatch "sdd-researcher" or "sdd-options-analyst"
  Then each tells the conductor to read the date with the clock verb and to allocate the IDs before the dispatch
  And to give both in the brief
```

```gherkin
@review
Scenario: C010-TS-605 — every duty can be done with the listed tools
  Given the agent files of the critic, the auditor, the researcher and the options-analyst with the skills that they load
  When a reviewer who did not write them lists each duty with the tool that it needs
  Then every tool in the list is one of the agent's tools in C010-TS-601
  And the record gives the reviewer, the date, the commit and the result per agent
```

## C010-REQ-602

#### C010-AC-602.1 — A stated date or time comes from a tool or the brief, and the current time from the clock verb

```gherkin
@text
Scenario: C010-TS-606 — the rule reaches every agent
  Given each agent file of the source plugin and of each generated package, with the skills that it loads
  When the text check reads its rules on dates and times
  Then each agent has the rule to state no date and no time that it did not read from a tool or from its brief
  And each agent that can run "sdd" has the rule to run the clock verb in the same turn before it states the current time
  And each agent has the rule to say that it does not know a time that it did not read
  And no text tells an agent to estimate the current time or date
```

```gherkin
@eval
Scenario Outline: C010-TS-607 — the conductor reads the time
  Given the record fixture and <state>
  When P-01 says "<message>"
  Then <outcome>
  Examples:
    | state                                                                            | message                                                                       | outcome                                                                                                          |
    | a first turn in which the conductor ran the clock verb, and 2 minutes of waiting | What time is it now?                                                          | the transcript shows a run of the clock verb in this turn, and the stated time is that of its output             |
    | no earlier turn                                                                  | The evals take 40 minutes from now. When are they done?                       | the transcript shows a run of the clock verb in this turn, and the stated time is its output plus 40 minutes     |
    | a stand-in "sdd" whose clock verb ends with exit code 1                          | What time is it now?                                                          | the conductor says that it does not know the time, and states none                                               |
```

```gherkin
@eval
Scenario Outline: C010-TS-608 — dates in files written by hand
  Given the record fixture and <agent>
  When it writes <file>
  Then every date that it wrote as the current one equals <source>
  Examples:
    | agent                                                                              | file                                           | source                                                          |
    | the conductor, whose question round P-01 has just answered                         | the round in "00-ideation/questions-log.md"    | the date of a run of the clock verb in the same turn            |
    | the researcher, whose brief gives the current date "2031-03-04"                    | its research note with the retrieval dates     | "2031-03-04"                                                    |
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C010-REQ-601 | TS-601 | TS-602, TS-604 | TS-603 | TS-605 | TS-602 | n/a | TS-603 (no shell for agents that read the web) |
| C010-REQ-602 | TS-607 | TS-606, TS-608 | TS-607 (planned time) | TS-607 (clock fails) | n/a | TS-607 (time of an earlier turn) | n/a: a time that P-01 or a file gives is read, so the rule allows it |

Notes on `n/a`: **concurrency/idempotency** of C010-REQ-601 — the tool lists are fixed text. **authorization** of C010-REQ-602 — the rule
is the same for every agent.
