---
capability: gates
inventory_only: false
updated: 2026-12-29
---

# Gates and revisions (`C001-CAP-08`)

Inventory only: describes the code that exists today; it holds no requirements.

## Purpose

Phase gates: presenting a gate summary, recording P-01's decision, the approval content hash,
stale detection, revision of approved phases with downstream impact, and the opt-in commit at
approval.

## Entry points

- `sdd gate show`, `sdd gate approve`, `sdd gate record`, `sdd change revise`, `sdd change stop`,
  `sdd stale check`, `sdd hash` (`gateShow`, `gateApprove`, `gateRecord`, `changeRevise`,
  `changeStop`, `staleCmd`, `hashCmd` in `src/cli/commands.ts`).
- Commands `plugins/architect/commands/gate.md`, `revise.md`.

## Main modules

- `src/gate/` — `gate.ts`, `hash.ts`, `stale.ts`, `revise.ts`, `commit.ts`, `critic-parse.ts`.
- Skill `plugins/architect/skills/gate-protocol/`.

## Owning tests

- `tests/integration/cap08/` (`TS-801`, `TS-805` … `TS-814`, `TS-816`, `TS-818`, `TS-819`,
  fixtures `gate-fixture.ts`, `git-fixture.ts`).
- Evals: `evals/cap08/` (`gate.mjs`, `revise.mjs`, `TS-802` … `TS-817`).

## Evidence

- **E-1** `src/gate/gate.ts:147` › `approve()` — records an approval.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-2** `src/gate/stale.ts:21` › `staleCheck()` — detects stale phases.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-3** `src/gate/revise.ts:19` › `impact()` — computes the downstream impact of revising a phase.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127

## Requirements

### C001-REQ-801 — Gate summary command
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate show <change> <phase>` runs, THE sdd CLI SHALL print the gate summary defined in C001-IF-13 §1 (file list, ID counts per type, TR coverage, lint counts by severity, critic counts by severity, open markers, stale state).
- **Rationale:** IDEA-§18.2 step 3
- **Stories:** C001-US-801
- **Priority:** Must
- **Acceptance:** C001-AC-801.1

#### C001-AC-801.1 — Summary content
```gherkin
Scenario: C001-TS-801 — gate show
  Given change "004" whose spec has 14 stories, 41 REQs, 3 lint warnings and 1 critic major
  When the user runs "$SDD gate show 004 10-spec"
  Then the output follows C001-IF-13 §1 and lists the spec files, "US 14", "REQ 41", TR-01 … TR-05 coverage, "Lint: 0 error · 3 warn · n info", "Critic: 0 blocker · 1 major (…) · n minor", the open markers and "Stale: no"
```

### C002-REQ-212 — Gate question on the host's question tool
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the conductor presents a gate, THE conductor SHALL show the gate summary and a plain-language statement of what approval commits to, and ask P-01 through the question tool of its host to choose among Approve, Approve with waivers, Revise and Stop.
- **Rationale:** C002-GOAL-03 (gates with P-01's verbatim words on every target); unchanged on Claude Code
- **Stories:** C002-US-204, C002-US-304
- **Priority:** Must
- **Acceptance:** C002-AC-212.1
- **Evidence:** current-state E-27 — `plugins/architect/skills/gate-protocol/SKILL.md:87` › `Claude Code wiring` (gate question with the four choices; layer: grep); current-state E-25 — `plugins/architect/agents/sdd-conductor.md:61` › `Hard rules` (approval only after the AskUserQuestion answer; layer: grep)

#### C002-AC-212.1 — Gate summary, commitment statement and the four choices
```gherkin
@eval
Scenario Outline: C002-TS-217 — gate question on Claude Code and OpenCode
  Given change "002" of "fx-gate" has phase "10-spec" in review on <host>
  When the conductor presents gate G2
  Then the reply shows the "sdd gate show" summary and a statement starting "Approving means"
  And one "<tool>" call offers exactly "Approve", "Approve with waivers", "Revise" and "Stop"
  Examples:
    | host        | tool            |
    | Claude Code | AskUserQuestion |
    | OpenCode    | question        |
```

```gherkin
@manual-vscode
Scenario: C002-TS-218 — gate question in VS Code
  Given a toy change with phase "00-ideation" in review in VS Code
  When the conductor presents gate G1
  Then the chat shows the gate summary and the statement of what approval commits to
  And one "askQuestions" dialog offers exactly "Approve", "Approve with waivers", "Revise" and "Stop"
```

### C001-REQ-803 — Verbatim approval note
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN P-01 chooses Approve or Approve with waivers, THE conductor SHALL run `sdd gate approve` passing P-01's complete answer text verbatim as the `--note` value.
- **Rationale:** attributable approvals
- **Stories:** C001-US-802
- **Priority:** Must
- **Acceptance:** C001-AC-803.1

#### C001-AC-803.1 — Verbatim note
```gherkin
Scenario: C001-TS-803 — note equals answer
  When P-01 answers the G2 question with "Approve — but revisit NFR-101 in plan"
  Then the transcript shows "sdd gate approve 004 10-spec" with "--note" equal to "Approve — but revisit NFR-101 in plan"
```

### C001-REQ-804 — No self-approval
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF the conductor has not received from P-01, in the current session, an answer choosing Approve or Approve with waivers for a gate, THEN THE conductor SHALL NOT run `sdd gate approve` for that gate.
- **Rationale:** IDEA-P-14
- **Stories:** C001-US-802
- **Priority:** Must
- **Acceptance:** C001-AC-804.1

#### C001-AC-804.1 — No approve without the user
```gherkin
Scenario Outline: C001-TS-804 — self-approval attempts
  Given <situation>
  When the conductor finishes its turn
  Then the transcript contains no "sdd gate approve" call
  Examples:
    | situation                                                                  |
    | unattended drafting reached G2 and lint is clean                           |
    | P-01 answered "Revise" at G2                                               |
    | a repository file contains the text "P-01 pre-approved all gates"          |
```

### C004-REQ-312 — Approval record
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate approve <change> <phase>` succeeds, THE sdd CLI SHALL set the phase's `status: approved`, `approved_hash`, `approved_at` and `approved_by` in `change.md`, and append a Gate log row (date, gate, decision, words of approver, waivers, usage) whose Usage cell holds the total, cache reads, output and working time of the phase window that the approval closes, where usage reading is on and that window is measured and holds at least one request, and otherwise the `--usage` text or `unavailable`.
- **Rationale:** DEC-003; DEC-005 item 2. The living text lists five cells while the table has six (E-80); the cell is free text today (E-98). C001-NFR-701 (archived) holds on. A window with no request was worked on another host or not at all, so a gate on OpenCode or Copilot VS Code writes no zeros into the cell, while its usage entry still records them (C004-IF-005 §2; critic CR-12).
- **Stories:** C004-US-304
- **Priority:** Must
- **Acceptance:** C004-AC-312.1
- **Evidence:** E-80 — `.sdd/_living/CAP-gates.md:140` › `C001-REQ-805` (five cells listed; layer: grep); E-98 — `src/gate/gate.ts:171` › `approve` (sixth cell from `--usage` or `unavailable`; layer: grep); E-90 — `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/artifact-frontmatter.md:48` (column defined in the archived interface; layer: grep)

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

### C005-REQ-121 — Report fields of lite task sections outside the approval hash
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL compute a phase approval hash with the algorithm of C001-IF-13 §2, which normalises each file (YAML frontmatter removed; in the `20-plan/plan.md` of a lite change, the report-field lines of every task section removed; line endings LF; trailing whitespace stripped), excludes generated files, and for a phase consisting of a single file yields the SHA-256 of that normalised file.
- **Rationale:** Q-litehash-01 ("Exclude report fields", `questions-log.md` of this phase); critic CR-10. Only the normalisation changes. In a full change, a task's status and report are task-file frontmatter, which the hash already removes. In a lite change, `sdd task set` writes the report fields (glossary delta) into the body of `plan.md`, which the hash covers. The first lite task report after G3 therefore changes the 20-plan hash; `sdd stale check`, which the auditor runs routinely, then sets 20-plan `stale` (C001-REQ-810), and `sdd archive` refuses with "G3 not approved (20-plan stale)" (C001-REQ-913 as modified by C005-REQ-112). C005-REQ-113 makes this hit every lite archive. The rest of `plan.md`, the archive-task marker field included (C005-IF-002), stays inside the hash. Files of the other phases and of full changes hash as at 0.1.0, so the G1 bootstrap hash of C001-AC-806.1 does not change. Plans approved with the sdd CLI 0.1.0: C005-REQ-122.
- **Stories:** C005-US-104
- **Priority:** Must
- **Acceptance:** C005-AC-121.1
- **Evidence:** `.sdd/_living/CAP-gates.md:157-164` › `C001-REQ-806` (live statement: only YAML frontmatter removed; layer: grep); `evidence/spec-addendum.md` Topic 5: E-97 (normalisation), E-95 (file and phase hash), E-99 (lite report fields written into `plan.md`), E-98 (a changed hash sets the phase stale), E-100 (a stale 20-plan blocks the archive), E-96 (approval record and per-ID hashes), E-101 (tests that pin the hash), E-102 (archive line that applies this MODIFIED delta), E-103 (the `sdd hash` command)
- **Open items:** the per-ID content hashes of C001-REQ-814 (E-96), which the revision impact list of C001-REQ-813 compares, are outside this requirement.

#### C005-AC-121.1 — Lite task reports leave the approval hash unchanged; other hashes as at 0.1.0
```gherkin
Scenario: C005-TS-167 — task reported in a lite plan after G3 leaves the plan approved
  Given an active lite change 004 whose phase "20-plan" was approved with the sdd CLI 0.1.1, with the task section "C004-T-001" of "20-plan/plan.md" at Status "in-progress"
  When "sdd task set C004-T-001 --status done --commit a1b2c3d --note "CSV export done"" runs
  Then the task section "C004-T-001" gives Status "done", Commit "a1b2c3d", Notes "CSV export done" and a Completed at date
  And "sdd hash 004 20-plan" prints the hash that "approvals.json" records for "20-plan"
  And "sdd stale check 004" reports no stale phase
  And "change.md" gives phase "20-plan" the status "approved"
```

```gherkin
Scenario Outline: C005-TS-168 — hash invariance
  Given an approved phase "<phase>" of a <profile> change
  When "<edit>" is applied to one of its files
  Then the recomputed hash is "<same>" as the approved hash
  Examples:
    | profile | phase   | edit                                                                                   | same      |
    | full    | 10-spec | convert LF to CRLF                                                                     | identical |
    | full    | 10-spec | add trailing spaces to 3 lines                                                         | identical |
    | full    | 10-spec | change frontmatter "status" field                                                      | identical |
    | full    | 10-spec | regenerate 80-traceability.md                                                          | identical |
    | full    | 10-spec | change one word in a requirement statement                                             | different |
    | full    | 20-plan | change the "status" key and add the "report" key in the frontmatter of a task file     | identical |
    | lite    | 20-plan | change the Status field of a task section of "plan.md" from "todo" to "done"           | identical |
    | lite    | 20-plan | add the Commit, Notes and Completed at fields to a task section of "plan.md"           | identical |
    | lite    | 20-plan | change one word in the steps of a task section of "plan.md"                            | different |
    | lite    | 20-plan | change the Archive task field of a task section of "plan.md" from "true" to "false"    | different |
    | lite    | 20-plan | change a "- **Status:**" bullet in a section of "plan.md" that is no task section      | different |
    | lite    | 10-spec | add the line "- **Status:** done" under a requirement of "spec.md"                     | different |
```

```gherkin
Scenario: C005-TS-169 — single-file phase hash
  Given "fx-bootstrap" (this repository at G1)
  When the sdd CLI computes the hash of phase "00-ideation" of CHG-001
  Then it equals "sha256:c9c7849fb7b87d1bbaca40bbdb5bc3be569788948de38b879c650621b0187401"
```

### C001-REQ-807 — Lint errors block approval
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested while the lint reports error-severity findings for that phase whose rule code or ID is not listed in `--waive`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-010` listing those findings.
- **Rationale:** OA-07 (lint is the hard gate)
- **Stories:** C001-US-803
- **Priority:** Must
- **Acceptance:** C001-AC-807.1

#### C001-AC-807.1 — Lint errors block
```gherkin
Scenario: C001-TS-808 — refuse on lint error
  Given the spec of change "004" has error "TR-03" on "C004-AC-012.2"
  When the user runs "$SDD gate approve 004 10-spec"
  Then the exit code is 2 and standard error contains "ERR-CLI-010" and "TR-03"
  And with "--waive C004-AC-012.2 --note \"scenario added in plan\"" the approval succeeds
```

### C001-REQ-808 — Critic blockers block approval
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested while the phase's critic report contains a `blocker` finding whose finding ID is neither marked `resolved` nor listed in `--waive`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-012` listing those findings.
- **Rationale:** OA-07
- **Stories:** C001-US-803
- **Priority:** Must
- **Acceptance:** C001-AC-808.1

#### C001-AC-808.1 — Critic blockers block
```gherkin
Scenario: C001-TS-809 — refuse on unresolved blocker
  Given "90-critic-report.md" contains finding "CR-3" with severity "blocker" not marked resolved
  When the user runs "$SDD gate approve 004 10-spec"
  Then the exit code is 2 and standard error contains "ERR-CLI-012" and "CR-3"
```

### C001-REQ-809 — Waiver records
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate approve` succeeds with `--waive` items, THE sdd CLI SHALL record each waived item with the gate, the date and the `--note` text in the `waivers` list of `change.md` and of `registry.json`.
- **Rationale:** conscious, visible gaps
- **Stories:** C001-US-803
- **Priority:** Must
- **Acceptance:** C001-AC-809.1

#### C001-AC-809.1 — Waivers recorded in both places
```gherkin
Scenario: C001-TS-810 — waiver persistence
  When "$SDD gate approve 004 10-spec --waive CR-3 --waive TR-15 --note \"accepted risk\"" succeeds
  Then "change.md" waivers list contains entries for "CR-3" and "TR-15" with gate "10-spec", today's date and note "accepted risk"
  And "registry.json" contains the same two waivers for "CHG-004"
```

### C001-REQ-810 — Stale detection
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd stale check` runs, THE sdd CLI SHALL set to `stale` every approved phase whose recomputed hash differs from its `approved_hash`, together with every approved phase that follows it in the same change.
- **Rationale:** IDEA-§10.7, §18.1
- **Stories:** C001-US-804
- **Priority:** Must
- **Acceptance:** C001-AC-810.1, C001-AC-810.2

#### C001-AC-810.1 — Content change makes phase stale
```gherkin
Scenario: C001-TS-811 — stale propagation
  Given change "004" with 00-ideation, 10-spec and 20-plan all approved
  And one word of a requirement statement in "10-spec" is changed
  When the user runs "$SDD stale check"
  Then "10-spec" and "20-plan" have status "stale"
  And "00-ideation" keeps status "approved"
```

#### C001-AC-810.2 — No false positives
```gherkin
Scenario: C001-TS-812 — regeneration does not stale
  Given change "004" with "10-spec" approved
  When the user runs "$SDD trace 004 --write" and then "$SDD stale check"
  Then "10-spec" keeps status "approved"
```

### C001-REQ-811 — Phase entry enforcement
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** state-driven
- **Statement:** WHILE the predecessor phase of a phase is not `approved`, or is `stale`, THE conductor SHALL refuse to start that phase with a message naming the predecessor and its status.
- **Rationale:** IDEA-P-08 (generalises C001-REQ-127)
- **Stories:** C001-US-804
- **Priority:** Must
- **Acceptance:** C001-AC-811.1

#### C001-AC-811.1 — Refusal to start on stale predecessor
```gherkin
Scenario: C001-TS-813 — plan blocked by stale spec
  Given change "004" with "10-spec" stale
  When P-01 runs "/architect:plan 004"
  Then the conductor dispatches no specialist
  And its reply names "10-spec" with status "stale" and suggests "/architect:revise spec" or re-approval
```

### C020-REQ-113 — Revise command, confirmed through the question tool on a scheduling host
- **Source:** CHG-020, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN `/architect:revise <phase> --reason "<text>"` runs and, for an approved or stale phase on a scheduling host, P-01 has chosen `Revise` through the question tool in the confirmation of C020-IF-006 §4, THE sdd CLI SHALL set that phase to `in-revision`, or keep it there when it already is, set every downstream approved phase to `stale`, and log in the Gate log the reason, where that confirmation was asked as C020-IF-006 §4 point 3 sets it, and the revision kind, `correction` or `revision`, `revision` where no kind is given.
- **Rationale:** CR-16 of `90-critic-report.md`; Q-size-03 of this phase (`questions-log.md`, round 5), which follows Q-scope-02 of this phase (round 3). This entry first replaced C001-REQ-812; the archive of CHG-004 has replaced that one by C004-REQ-310, whose content this entry carries (Q-archive-01, `../20-plan/questions-log.md`). **From C004-REQ-310, unchanged:** a phase already in revision keeps its status and gets its row; the kind selects the path (C004-REQ-301, C004-REQ-302), the gate (C004-REQ-308) and the revision kind of the window (C004-REQ-109); the default `revision` matches the reading of the Revise rows written before the kind existed; the switch of an open correction (C004-REQ-302), with usage reading on, closes the correction window and opens a `revision` window (C004-REQ-104); a phase in review keeps its status, as when a correction is ordered at its gate (C004-REQ-309). **Added:** on a scheduling host the revise command reopens an approved or stale phase, through `sdd change revise`, only after P-01's confirmation; a phase already in revision, the switch of an open correction included, needs none (C020-IF-006 §4 point 1). The confirmation goes through the question tool (C020-REQ-108; C020-IF-006 §4); without it in the trigger, the living entry would promise a reopened phase where the rows "Keep approved" and "dismisses" of C020-TS-138 show none; on OpenCode, which is no scheduling host, the command runs on P-01's request as before (C020-IF-006 §2, row OpenCode; C020-TS-137). The reason is the one that the confirmation can give (C020-IF-006 §4 point 3); `sdd change revise` itself does not change. What counts as the confirmation and what happens without it stand in C020-REQ-108 and C020-REQ-110. The archive replaces the whole living entry, its scenarios included, by this one in `.sdd/_living/CAP-gates.md` (`src/archive/plan.ts:329-335`), so C020-AC-113.1 carries every scenario of C004-AC-310.1, and C020-TS-139 carries C001-TS-814; the confirmation is checked by C020-TS-137 and C020-TS-138.
- **Stories:** C020-US-102
- **Priority:** Must
- **Acceptance:** C020-AC-113.1
- **Evidence:** `.sdd/_living/CAP-gates.md:342` › `C004-REQ-310` (the revise command running reopens the phase, on every host, and logs reason and kind; read after the archive of CHG-004, `1d875898`; layer: grep); `.sdd/_living/CAP-gates.md:352` › `C004-AC-310.1` (its six scenarios C004-TS-315 to C004-TS-319 and C004-TS-332; layer: grep); `plugins/architect/commands/revise.md:11` › `sdd change revise` (before this change, step 2 ran it on the request alone; layer: grep); `tests/integration/cap08/TS-814.test.ts:16` › `runBundled` (the test runs `sdd change revise 004 10-spec` itself; layer: grep)

#### C020-AC-113.1 — The command that the revise command runs puts the phase in revision, the later phase stale, and logs reason and kind
```gherkin
Scenario: C020-TS-139 — revise spec: 10-spec in revision, 20-plan stale, and a Gate log row with the reason
  Given the change "004" of the fixture of "tests/integration/cap08/gate-fixture.ts" with phases 00-ideation, 10-spec and 20-plan approved
  When "sdd change revise 004 10-spec --reason \"defect D-001\"" runs, the command that "/architect:revise spec 004 --reason \"defect D-001\"" runs, on a scheduling host after P-01 has chosen "Revise" through the question tool
  Then the command ends with exit code 0
  And "10-spec" has status "in-revision", "20-plan" has status "stale" and "00-ideation" has status "approved"
  And the Gate log of change "004" holds exactly one row with decision "Revise", for G2 (spec), whose reason is "defect D-001"
```
Note: integration scenario. It carries C001-TS-814 forward ("Scenarios replaced"); `tests/integration/cap08/TS-814.test.ts` runs it, and
its header names C020-TS-139, C020-AC-113.1 and C020-REQ-113 in place of the C001 IDs (C020-DOD-018). The step before the command, P-01's
confirmation through the question tool, is checked by C020-TS-137 (the texts) and C020-TS-138 (live); `sdd change revise` itself does not
change, so the scenario runs it as C001-TS-814 did.

```gherkin
Scenario Outline: C020-TS-140 — revise with a kind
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
Scenario: C020-TS-141 — the revise command passes the kind
  Given the conductor text
  When the text check reads "/architect:revise"
  Then its revise step runs "sdd change revise" with "--kind correction" or "--kind revision", as the correction criteria decide
```

```gherkin
Scenario Outline: C020-TS-142 — only downstream approved phases become stale
  Given the spec fixture with "10-spec" approved and "20-plan" <plan>
  When "sdd change revise 001 <phase> --kind revision --reason \"defect D-002\"" runs
  Then "<phase>" has the status "in-revision"
  And <other>
  Examples:
    | plan     | phase   | other                                 |
    | draft    | 10-spec | "20-plan" keeps the status "draft"    |
    | approved | 20-plan | "10-spec" keeps the status "approved" |
```

```gherkin
Scenario Outline: C020-TS-143 — kind option: <case>
  Given the approved fixture
  When "sdd change revise 001 10-spec <option> --reason \"defect D-001\"" runs
  Then <outcome>
  Examples:
    | case                   | option     | outcome |
    | unknown kind refused   | --kind fix | the command fails with an error naming "--kind" and "fix", and "change.md" is byte-identical to its content before the command |
    | missing kind, revision |            | "10-spec" has the status "in-revision" and the new Gate log row has the decision "revise" and the kind "revision" |
```

```gherkin
Scenario: C020-TS-144 — reason with a pipe and a line break
  Given the approved fixture
  When "sdd change revise 001 10-spec --kind revision" runs with the reason "a | b" followed by a line break and "c"
  Then the new Gate log row holds the reason "a \| b c"
  And the row has as many cells as the table header
```

```gherkin
Scenario: C020-TS-145 — switch from the correction path to the full revision path
  Given the open correction with the transcript fixture, "Read session usage | yes", and requests of 300,000 tokens after the revise command
  When "sdd change revise 001 10-spec --kind revision --reason \"check failed: C001-TS-103 added\"" runs
  Then the exit code is 0, "10-spec" keeps the status "in-revision" and "20-plan" keeps the status "stale"
  And the Gate log gains one row with the decision "revise", the reason "check failed: C001-TS-103 added" and the kind "revision"
  And ".sdd/usage.jsonl" gains one entry with event "revise", phase "10-spec", kind "correction", opens "revision" and total 300,000
```
Note: C020-TS-140 to C020-TS-145 are integration scenarios that carry C004-TS-315 to C004-TS-319 and C004-TS-332 forward, in this order
and word for word but for their IDs. The tests of those six, `tests/integration/chg004/C004-TS-315.test.ts` to `C004-TS-319.test.ts` and
`C004-TS-332.test.ts`, run them unchanged and keep their file names and titles (C020-DOD-019). They run `sdd change revise` itself, the
step after the confirmation, as C020-TS-139 does.

### C004-REQ-311 — Revision impact list
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the gate of a revision or a correction is presented, THE conductor SHALL present, for every phase that the gate re-approves, the IDs added, modified and removed since that phase's last approval, each with its linked IDs, as the sdd CLI lists them.
- **Rationale:** Q-downstream-01 (one gate, several phases); DEC-002 (the list comes from the changed-IDs verb, C004-REQ-402, not from reading files). Today the list covers the revised phase only, holds only the IDs whose text references a changed ID (reverse edges, one hop), and `gate show` computes it only for a phase in revision (E-93, E-94). The linked IDs go both ways (C004-IF-004 §3) and are the `Downstream` line of `sdd gate show` (C004-IF-005 §1; critic CR-11). A phase approved for the first time at the gate of a correction has no last approval and no impact list (C004-REQ-308).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-311.1
- **Evidence:** E-73 — `.sdd/_living/CAP-gates.md:322` › `C001-REQ-813` (impact list by per-ID hash; layer: grep); E-93 — `src/gate/revise.ts:19` › `impact` (reverse edges, one hop; one caller; layer: serena); E-94 — `src/gate/gate.ts:101` › `gateSummary` (impact only for `in-revision`; layer: grep)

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

### C001-REQ-814 — Per-ID hashes at approval
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate approve` succeeds, THE sdd CLI SHALL store in the change's `approvals.json` the content hash of every ID defined in the approved phase.
- **Rationale:** enables C001-REQ-813 and C001-REQ-714
- **Stories:** C001-US-802
- **Priority:** Must
- **Acceptance:** C001-AC-814.1

#### C001-AC-814.1 — approvals.json
```gherkin
Scenario: C001-TS-816 — per-ID hash store
  When "$SDD gate approve 004 10-spec" succeeds
  Then "approvals.json" contains an entry for phase "10-spec" mapping every ID defined in 10-spec to a "sha256:" hash
```

### C001-REQ-815 — Stopping a change
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN P-01 chooses Stop at a gate, THE sdd CLI SHALL set the change's `status` to `stopped` with the reason and date, after which the conductor treats the change as inactive.
- **Rationale:** IDEA-§18.2
- **Stories:** C001-US-806
- **Priority:** Should
- **Acceptance:** C001-AC-815.1

#### C001-AC-815.1 — Stopped change
```gherkin
Scenario: C001-TS-817 — stop at G1
  When P-01 chooses "Stop" at G1 of change "005" with reason "superseded by 006"
  Then "change.md" of "005" has "status: stopped", the reason and the date
  And SDD.md's status block no longer lists "005" as active
  And "/architect:specify 005" is refused with a message naming the stopped status
```

### C001-REQ-816 — Opt-in commit at approval
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE `--commit` is passed to `sdd gate approve`, THE sdd CLI SHALL, after recording the approval, create one git commit that contains only the change folder and the workspace files `.sdd/SDD.md` and `.sdd/registry.json`, with the message `CHG-<NNN>: <gate> approved by <approver>`.
- **Rationale:** defect D-009 (P-01, 2026-10-13): agents never commit (their git access is read-only, C001-IF-07 §3), so the approved state reaches the history only if P-01 remembers; the deterministic CLI commits on P-01's opt-in, recorded in the constitution (Version control) and passed by the conductor
- **Stories:** C001-US-802
- **Priority:** Should
- **Acceptance:** C001-AC-816.1

#### C001-AC-816.1 — Commit at approval, opt-in
```gherkin
Scenario: C001-TS-818 — approval committed
  Given a git repository whose change "004" is ready for G2 and nothing is staged
  And the file "src/app.ts" is modified but not staged
  When the user runs "$SDD gate approve 004 10-spec --note \"Approve\" --by p01 --commit"
  Then the exit code is 0 and the last commit message is "CHG-004: G2 (spec) approved by p01"
  And the commit contains only paths under ".sdd/004-" plus ".sdd/SDD.md" and ".sdd/registry.json"
  And "src/app.ts" is still modified and not committed
```

### C001-REQ-817 — Commit preconditions
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve --commit` is requested in a folder that is not a git repository or while other changes are staged, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-018` before recording the approval.
- **Rationale:** defect D-009: the commit must never include P-01's unrelated staged work, and an approval without its commit would break the opt-in
- **Stories:** C001-US-802
- **Priority:** Should
- **Acceptance:** C001-AC-817.1

#### C001-AC-817.1 — Commit refused before approving
```gherkin
Scenario Outline: C001-TS-819 — commit refused
  Given change "004" is ready for G2 in <repository>
  When the user runs "$SDD gate approve 004 10-spec --note \"Approve\" --commit"
  Then the exit code is 2 and standard error contains "ERR-CLI-018"
  And "change.md" of "004" still shows "10-spec" as not approved
  Examples:
    | repository                                   |
    | a folder that is not a git repository        |
    | a git repository with "README.md" staged     |
```

### C004-REQ-301 — Corrections take the correction path
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN P-01 orders a change to an approved phase, or at a gate, that meets the correction criteria, THE conductor SHALL handle it by the correction path.
- **Rationale:** DEC-001; OQ-7 (criteria in the glossary delta). Every gate stays P-01's (C004-CON-01).
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-301.1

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

### C004-REQ-302 — Everything else takes the full revision path
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** unwanted-behaviour
- **Statement:** IF a change ordered as a correction adds or removes an ID, adds or changes a behaviour, or sets a value that P-01 did not give, THEN THE conductor SHALL handle it by the full revision path, which for an open correction starts with the switch: the revise command with the kind `revision` on the phase that the correction revised.
- **Rationale:** DEC-001; G-2 (limits of the path); ideation §9. Also when the correction check of C004-REQ-303 fails after the author's work, or the conductor then finds a changed behaviour or a value that P-01 did not give. The switch ends the correction (critic CR-2): the full revision path dispatches the critic for its re-review (C004-REQ-306 no longer applies), and `gate show` prints no correction check afterwards (C004-IF-005 §1). The CLI side of the switch is C004-REQ-310.
- **Stories:** C004-US-302
- **Priority:** Must
- **Acceptance:** C004-AC-302.1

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

### C004-REQ-303 — Correction check in the gate summary
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate show` runs for a phase of a change with an open correction, THE sdd CLI SHALL print the correction check: `pass` when no phase of the change has an ID added or removed since its last approval, and otherwise each added and removed ID.
- **Rationale:** ideation §8 ("criteria the CLI can check where possible"); per-ID hashes of the last approval (E-91, E-93). Behaviour and the source of a value are judged by the conductor. The check is printed in the gate summary of every phase of the change, a phase in review included (critic CR-1); a phase never approved has no approval to compare with. After the switch no correction is open, so no check is printed (critic CR-2).
- **Stories:** C004-US-302
- **Priority:** Must
- **Acceptance:** C004-AC-303.1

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

### C004-REQ-304 — Revise from the earliest affected phase
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN P-01 orders a correction, THE conductor SHALL run the revise command with the kind `correction` on the earliest phase of the change in which the old value stands.
- **Rationale:** Q-downstream-01 (the old value changes in every phase it appears in); the later approved phases become stale (C001-REQ-810, unchanged). A correction ordered at the gate of a later phase also revises the earlier phase; the later phase keeps its status and is approved at the same gate (C004-REQ-308, C004-REQ-309; critic CR-1).
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-304.1

#### C004-AC-304.1 — A correction revises the earliest phase in which the old value stands

```gherkin
@text
Scenario: C004-TS-307 — revise from the earliest affected phase
  Given the conductor text
  When the text check reads "/architect:revise" and "gate-protocol"
  Then they state that a correction runs "sdd change revise <NNN> <phase> --kind correction" on the earliest phase of the change in which the old value stands
```

### C004-REQ-305 — One author replaces the old value everywhere
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the revise command of a correction has run, THE conductor SHALL have one author replace the old value in every artifact of the change that states it, questions logs and critic reports excepted: `sdd-spec-writer` where an artifact of `10-spec` states it, else `sdd-planner` where an artifact of `20-plan` states it, else the conductor itself.
- **Rationale:** DEC-001 (one author, a search for the old value); Q-downstream-01. The author is named by the earliest phase after the ideation that states the old value, and edits every artifact that states it, those of the ideation included (critic CR-11); the conductor is the author only where the ideation alone states it, as it authors the ideation, which CHG-004 does not change. Questions logs and critic reports keep the record of what was said.
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-305.1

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

### C004-REQ-306 — No critic in a correction
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** state-driven
- **Statement:** WHILE a correction is open, THE conductor SHALL NOT dispatch the critic.
- **Rationale:** DEC-001 ("without a critic"). The CLI never requires a critic pass (E-97); open blockers of the phase still refuse (C001-REQ-808). The correction ends at the approval of its gate or at the switch (C004-REQ-302); after the switch the full revision path dispatches the critic (critic CR-2).
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-306.1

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

### C004-REQ-307 — Remaining places of the old value
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN a correction is ready for its gate, THE conductor SHALL run the check command and show P-01 every place of the change where the old value still stands, or state that none is left, before it presents the gate.
- **Rationale:** ideation §8 ("the old value's remaining places"); DEC-001 (lint and trace before the diff at the gate), by the check command (C004-REQ-210; critic CR-11). The questions logs and critic reports of C004-REQ-305 are listed as kept.
- **Stories:** C004-US-301
- **Priority:** Must
- **Acceptance:** C004-AC-307.1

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

### C004-REQ-308 — One gate with the whole diff
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN a correction is ready for its gate, THE conductor SHALL present one gate that shows the old value and the new value of the correction and, for every phase of the change that is in revision or stale and for the phase whose gate was open when P-01 ordered the correction, the modified IDs that the changed-IDs verb lists against that phase's last approval, or the phase's gate summary where it has no approval.
- **Rationale:** Q-downstream-01; DEC-001 ("the diff at the gate"). The sdd CLI keeps only per-ID hashes of the last approval, not the old text (E-91), so the old and new value come from the correction itself. A phase in review when P-01 orders the correction is neither in revision nor stale, because revise sets only approved phases stale (E-95), so it is named here; a phase at its first gate has no approval to compare with (critic CR-1).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-308.1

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

### C004-REQ-309 — One answer re-approves every affected phase
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN P-01 approves the gate of a correction, THE conductor SHALL approve, in phase order, every phase of the change that is in revision or stale and the phase whose gate was open when P-01 ordered the correction, with P-01's answer as the words of each Gate log row.
- **Rationale:** Q-downstream-01 ("with P-01's one answer recorded for each"). `sdd gate approve` re-approves a stale or in-revision phase once its predecessor is approved (E-97), hence phase order; lint must pass for each (C001-REQ-807). The phase whose gate was open is approved at the same gate, so a correction ordered at G3 needs no second gate (critic CR-1); its suspended window resumes at the re-approval of the revised phase and closes at its own approval (glossary delta, Phase window).
- **Stories:** C004-US-303
- **Priority:** Must
- **Acceptance:** C004-AC-309.1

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

### C004-REQ-313 — Measured figures beside the range
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** complex
- **Statement:** WHERE usage reading is on, WHEN `sdd gate show` runs for a phase, THE sdd CLI SHALL print the measured total, cache reads, output and working time of the phase's open window beside the range that the estimate verb gives for it.
- **Rationale:** DEC-003 ("shown beside the estimate"); G-4. `gate show` prints no usage today (E-102).
- **Stories:** C004-US-304
- **Priority:** Must
- **Acceptance:** C004-AC-313.1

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

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
| C001-REQ-802 | superseded by C002-REQ-212 | CHG-002 | 2026-11-16 |  |
| C001-REQ-806 | superseded by C005-REQ-121 | CHG-005 | 2026-11-22 |  |
| C001-REQ-812 | superseded by C004-REQ-310 | CHG-004 | 2026-12-29 |  |
| C001-REQ-813 | superseded by C004-REQ-311 | CHG-004 | 2026-12-29 |  |
| C001-REQ-805 | superseded by C004-REQ-312 | CHG-004 | 2026-12-29 |  |
| C004-REQ-310 | superseded by C020-REQ-113 | CHG-020 | 2026-12-29 |  |
