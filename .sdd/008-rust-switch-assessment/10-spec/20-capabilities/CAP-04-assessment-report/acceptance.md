---
id: "C008-CAP-04"
artifact: spec/acceptance
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Assessment report and decision"
---
# C008-CAP-04 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. The criteria below are criteria of the assessment report, not NFRs: every
scenario of this file passes whatever conclusion the measures reach, no-go included (C008-CON-06). Each scenario states its
method in a `# Method:` line:

- **Untagged** — an automated, deterministic test on REF-WIN that carries its TS ID, one case per Examples row. A
  **decision test** gives the conclusion step of the report generator (C008-COMP-011; C008-CON-11) fixture inputs (the
  base inputs below, with the row's changes) and reads the conditions and the conclusion that it computes, as the
  assessment summary (C008-IF-008) gives them. A **generator test** runs the report generator on fixture records valid
  against their schemas in `../../50-interfaces/` and reads the assessment summary, the report text, its exit code and
  its standard error. Neither reads a real measure, starts a host or a model session.
- **`@record`** — inspection of the assessment report or of the go/no-go record: an executed review record names the
  reviewer, the date, the path and commit of what was read, and the result of each Then step.
- No scenario is `@eval`.
- **Stops with a code** — the report generator ends with a non-zero exit code, writes one line on standard error that
  begins with the code and a colon, and writes no assessment summary and no report (`../../50-interfaces/errors.md`,
  C008-ERR-010 to C008-ERR-014).
- **Suite test** (C008-TS-436 only) — runs the Rust guard test suite (C008-COMP-015) with two stub arms named by arm
  descriptors (C008-IF-010), one as the Rust guard and one as the Node reference, each set per row to end with a given
  exit code and standard-error line, and reads the guard test record (C008-IF-011) it writes.

**Base inputs** of the decision tests, all from one bench session on REF-WIN; a row names only what differs:

| Input | Base value |
|---|---|
| Node arm with the compile cache, warm p95 | 120.0 ms |
| Rust guard | passes the safety gates; warm p95 50.0 ms |
| Bun arm | passes the safety gates; warm p95 100.0 ms |
| Extrapolated effort | 400 hours (10 maintainer-weeks) |

"Passes the safety gates" means, for the arm: a parity result for each of the six platform targets, REF-WIN for Windows
x64 and the runners for the others, each with 0 differing decisions and 0 false allows (a platform target for which the
arm did not build has no parity result and fails the parity gate, Q-gates-01); for the Rust guard, a guard test record
(C008-IF-011) with no failing row (Q-parity-01); each launch probe of the arm shows that the host started it, on
Claude Code with both decisions "applied" (the allow call ran, the deny call was blocked) and on Copilot CLI with each
decision that the probe produced "applied", a decision not produced being stated with its reason (state machines
§3.2); no fail-open case the Node arm lacks. Every warm timing record of the base inputs is measured; a row that
needs a refused one names it.

## C008-REQ-401

#### C008-AC-401.1 — The report tests Rust go, single-executable go and partial in that order and concludes the first whose conditions all hold, or no-go

```gherkin
Scenario Outline: C008-TS-401 — conclusion by first match
  # Method: decision test
  Given the base inputs with <changes>
  When the conclusion step applies the criteria
  Then the conclusion is <conclusion>
  Examples:
    | changes                                                                       | conclusion             |
    | none                                                                          | Rust go                |
    | the Bun arm fails the safety gates                                            | Rust go                |
    | effort 600 hours                                                              | single-executable go   |
    | the Rust guard fails the safety gates                                         | single-executable go   |
    | effort 600 hours; the Bun arm fails the safety gates                          | partial                |
    | effort 600 hours; Bun warm p95 130.0 ms                                       | partial                |
    | Rust warm p95 70.0 ms; the Bun arm fails the safety gates                     | no-go                  |
    | the Rust guard and the Bun arm fail the safety gates                          | no-go                  |
    | Rust warm p95 70.0 ms; Bun warm p95 130.0 ms; effort 2,000 hours              | no-go                  |
```

#### C008-AC-401.2 — The report states exactly one conclusion

```gherkin
Scenario Outline: C008-TS-402 — one conclusion in the report text
  # Method: generator test
  Given fixture records whose inputs give the conclusion <conclusion>
  When the report generator writes the report
  Then the report states <conclusion> as its conclusion
  And it states no other of Rust go, single-executable go, partial and no-go as its conclusion
  Examples:
    | conclusion           |
    | Rust go              |
    | single-executable go |
    | partial              |
    | no-go                |
```

```gherkin
@record
Scenario: C008-TS-403 — criteria fixed before the measures
  # Method: inspection of the assessment report, of the Gate log of change.md and of the dates of the records
  Given the assessment report of CHG-008
  When the reviewer compares the thresholds that it applies with C008-REQ-401 to C008-REQ-405 and C008-REQ-412
  Then it applies those thresholds and that order, with the effort limit of 12 maintainer-weeks (480 hours)
  And the approval of the phase 10-spec in the Gate log is dated before the earliest parity result and timing record of the Rust guard and the Bun arm that the report cites
```

## C008-REQ-402

#### C008-AC-402.1 — A native arm passes the safety gates only when parity on each of the six platform targets, for the Rust guard no failing guard test row, launch and fail-safe all hold

A platform target for which the arm did not build has no parity result, so the arm's parity gate does not hold
(Q-gates-01).

```gherkin
Scenario Outline: C008-TS-404 — safety gates of the Rust guard
  # Method: decision test; every other input as in "passes the safety gates"
  Given the inputs of the Rust guard with <changes>
  When the conclusion step evaluates its safety gates
  Then the Rust guard <result> the safety gates
  Examples:
    | changes                                                                                           | result        |
    | none                                                                                              | passes        |
    | the Linux arm64 parity result shows 1 differing decision and 0 false allows                       | does not pass |
    | the REF-WIN parity result shows 1 error reading and 0 false allows                                | does not pass |
    | the REF-WIN parity result shows 1 false allow                                                     | does not pass |
    | on Copilot CLI, guard-bash: started, the allow applied, the deny could not be produced, with its reason | passes   |
    | on Claude Code, guard-path: the host did not start the arm                                        | does not pass |
    | on Claude Code, guard-bash: started, but the call of the deny ran                                 | does not pass |
    | on Claude Code, guard-path: started, the arm allowed the deny call, so the call ran (deny "not-applied", the reason giving exit 0 from the debug log) | does not pass |
    | on Claude Code, guard-bash: started, the arm denied the allow call, so the host blocked it (allow "not-applied") | does not pass |
    | the timeout case fails open on Copilot CLI with the native and with the Node hook command         | passes        |
    | the missing-executable case fails open on Claude Code with the native hook command and closed with the Node one | does not pass |
    | the Windows-block case fails open on Copilot CLI with the native hook command and cannot occur with the Node one | does not pass |
    | the Rust guard did not build for macOS x64, so no macOS x64 parity result exists; the other five show 0 differing decisions | does not pass |
    | the Rust guard did not build on REF-WIN, so no REF-WIN parity result and no guard test record exist; the five runner parity results show 0 differing decisions | does not pass |
    | the guard test record (C008-IF-011) has 1 failing row, C008-TS-118 row 1, so the parity gate gives "guard_test_failures": 1; every parity result shows 0 differing decisions | does not pass |
```

```gherkin
Scenario Outline: C008-TS-429 — native arm that does not build on REF-WIN
  # Method: generator test; C008-ERR-011 asks for no record that the failed build rules out
  Given fixture records that give the base inputs with <changes>, except that the REF-WIN build record of the <arm> has the outcome "not-built"
  And no REF-WIN parity result, no launch probe and no security probe as built on REF-WIN of the <arm> exist<no guard test record>, and its REF-WIN warm and cold timing records are refused with C008-ERR-007
  When the report generator runs on them
  Then it ends with exit code 0 and writes the assessment summary and the report
  And the <arm> does not pass the safety gates: its parity gate lists Windows x64 as not built, and its launch gate does not hold
  And the conclusion is <conclusion>
  Examples:
    | arm        | changes          | no guard test record          | conclusion           |
    | Bun arm    | effort 600 hours |                               | partial              |
    | Rust guard | no other change  | , nor a guard test record     | single-executable go |
```

## C008-REQ-403

#### C008-AC-403.1 — Rust go's conditions hold only with the safety gates, a warm p95 at most half of Node with the compile cache in the same session, and an extrapolated effort at most 12 maintainer-weeks

```gherkin
Scenario Outline: C008-TS-405 — conditions of Rust go at their thresholds
  # Method: decision test
  Given the base inputs with <changes>
  When the conclusion step evaluates the conditions of Rust go
  Then they <result>
  Examples:
    | changes                                        | result         |
    | Rust warm p95 60.0 ms (half of 120.0 ms)       | hold           |
    | Rust warm p95 60.1 ms                          | do not hold    |
    | effort 480 hours (12 maintainer-weeks)         | hold           |
    | effort 481 hours (12.025 maintainer-weeks)     | do not hold    |
    | the Rust guard fails the safety gates          | do not hold    |
    | 0 ported lines, so the extrapolated effort has no figure (C008-REQ-418) | do not hold |
    | the Rust guard's warm timing record is refused with C008-ERR-007, so it has no warm p95 (Q-refused-01) | do not hold |
```

```gherkin
Scenario Outline: C008-TS-406 — speed bar without figures of one unchanged bench session or without a measured reference
  # Method: generator test (C008-ERR-012)
  Given fixture records that give the base inputs, except that <sessions>
  When the report generator runs on them
  Then it stops with C008-ERR-012, its line naming <named>
  Examples:
    | sessions                                                                                          | named                 |
    | the Rust guard's warm timing record comes from bench session B and the other three from session A | the sessions A and B  |
    | the four warm timing records come from session A, which they give as changed ("changed": true)    | the session A         |
    | the warm timing record of the Node arm with the compile cache is refused with C008-ERR-008, the reference of both speed bars (Q-refused-01) | that record's path and C008-ERR-008 |
```

```gherkin
Scenario Outline: C008-TS-435 — refused warm record of a native arm
  # Method: generator test (Q-refused-01; C008-INV-34)
  Given fixture records that give the base inputs with <changes>, except that the warm timing record of the <arm> on REF-WIN, in the bench session of the other three, is refused with C008-ERR-007
  When the report generator runs on them
  Then it ends with exit code 0 and writes the assessment summary and the report
  And the speed condition of each of <conclusions> gives the arm's warm p95 and the ratio as null, the refusal code "C008-ERR-007" and the reference 120.0 ms, and does not hold
  And the conclusion is <conclusion>
  Examples:
    | arm        | changes          | conclusions                | conclusion           |
    | Rust guard | no other change  | Rust go and partial        | single-executable go |
    | Bun arm    | effort 600 hours | single-executable go       | partial              |
```

## C008-REQ-404

#### C008-AC-404.1 — Single-executable go's conditions hold only with the safety gates and a warm p95 no higher than Node with the compile cache in the same session

```gherkin
Scenario Outline: C008-TS-407 — conditions of single-executable go at their thresholds
  # Method: decision test
  Given the base inputs with <changes>
  When the conclusion step evaluates the conditions of single-executable go
  Then they <result>
  Examples:
    | changes                                  | result      |
    | none                                     | hold        |
    | Bun warm p95 120.0 ms                    | hold        |
    | Bun warm p95 120.1 ms                    | do not hold |
    | the Bun arm fails the safety gates       | do not hold |
    | effort 2,000 hours                       | hold        |
    | the Bun arm's warm timing record is refused with C008-ERR-007, so it has no warm p95 (Q-refused-01) | do not hold |
```

```gherkin
Scenario Outline: C008-TS-408 — Bun speed bar without a figure of the same bench session or without a measured reference
  # Method: generator test (C008-ERR-012)
  Given fixture records that give the base inputs, except that <sessions>
  When the report generator runs on them
  Then it stops with C008-ERR-012, its line naming <named>
  Examples:
    | sessions                                                                                     | named                               |
    | the Bun arm's warm timing record comes from bench session B and the other three from session A | the sessions A and B              |
    | the warm timing record of the Node arm with the compile cache is refused with C008-ERR-007, its run 12 having ended with exit 1 (Q-refused-01) | that record's path and C008-ERR-007 |
```

## C008-REQ-405

#### C008-AC-405.1 — Partial's conditions hold when the Rust guard passes the safety gates and the speed bar of Rust go, whatever the effort

```gherkin
Scenario Outline: C008-TS-409 — conditions of partial
  # Method: decision test
  Given the base inputs with <changes>
  When the conclusion step evaluates the conditions of partial
  Then they <result>
  Examples:
    | changes                                  | result      |
    | effort 2,000 hours                       | hold        |
    | none (effort 400 hours)                  | hold        |
    | effort 480 hours                         | hold        |
    | 0 ported lines, so the extrapolated effort has no figure (C008-REQ-418) | hold |
    | Rust warm p95 60.1 ms                    | do not hold |
    | the Rust guard fails the safety gates    | do not hold |
    | the Rust guard's warm timing record is refused with C008-ERR-007, so it has no warm p95 (Q-refused-01) | do not hold |
```

## C008-REQ-406

#### C008-AC-406.1 — On partial, the report states that the path guard and the bash guard move to a native Rust binary run by the hook commands, the rest staying on Node

```gherkin
Scenario: C008-TS-410 — part that moves on partial
  # Method: generator test
  Given fixture records whose inputs give the conclusion partial
  When the report generator writes the report
  Then the report states as the part that moves the path guard and the bash guard, as a native Rust binary run by the hook commands
  And it states that the sdd CLI, the other hooks and the sdd MCP server stay on Node
```

## C008-REQ-407

#### C008-AC-407.1 — The report gives each arm's measured inputs, each with the path of its record and the versions of Node, Bun and the Rust toolchain

```gherkin
Scenario: C008-TS-411 — figures with their record paths
  # Method: generator test with fixture records under a test folder
  Given fixture records of the parity results, warm and cold timings on REF-WIN, runner timings, sizes and build outcomes per platform target, and launch, fail-safe and security probes of each arm, the guard test record of the Rust guard and the effort record
  When the report generator writes the report
  Then each figure of the report is followed by the path of the fixture record it comes from
  And the report names the Node, Bun and Rust toolchain versions of those records
```

```gherkin
Scenario Outline: C008-TS-430 — records that are invalid, missing or of mixed commits stop the generator
  # Method: generator test, the fixture records of C008-TS-411 with the row's change
  Given the fixture records of C008-TS-411, except that <change>
  When the report generator runs on them
  Then it stops with <code>, its line naming <named>
  Examples:
    | change                                                                                               | code         | named                                      |
    | the effort record holds the text "{"                                                                 | C008-ERR-010 | the effort record's path                   |
    | the REF-WIN parity result of the Rust guard has no key "differing"                                   | C008-ERR-010 | that parity result's path                  |
    | the launch probe of the Rust guard in the form guard-path on Claude Code gives "started": true and the deny as "not-produced", which C008-IF-006 does not allow on Claude Code | C008-ERR-010 | that probe record's path |
    | no REF-WIN parity result of the Node arm exists                                                      | C008-ERR-011 | the parity result of the Node arm on REF-WIN |
    | the Linux x64 build record of the Rust guard has the outcome "built" and no Linux x64 parity result of it exists | C008-ERR-011 | the parity result of the Rust guard on Linux x64 |
    | the Bun arm's REF-WIN build record has the outcome "built" and no launch probe of it in the form guard-bash on Copilot CLI exists | C008-ERR-011 | that launch probe          |
    | the Bun arm's parity result names its corpora at commit J and the other parity results at commit C   | C008-ERR-013 | that parity result's path, J and C         |
    | the effort record counts its lines at commit J and the parity results name commit C                  | C008-ERR-013 | the effort record's path, J and C          |
```

```gherkin
@record
Scenario: C008-TS-412 — figures of the final report trace to their records
  # Method: inspection of the assessment report at its commit
  Given the assessment report and the commit at which it was written
  When the reviewer follows each record path that it gives
  Then each path names a file that exists at that commit
  And each figure equals the value of that record
  And for each arm the report gives the parity results, the warm and cold p50 and p95 on REF-WIN, the runner timings, the size and build outcome per platform target, and the launch, fail-safe and security probe results
```

## C008-REQ-408

#### C008-AC-408.1 — The report states, for each condition of each conclusion, the measured value, the threshold and whether it holds

```gherkin
Scenario: C008-TS-413 — conditions table of the report
  # Method: generator test, base inputs
  Given fixture records that give the base inputs
  When the report generator writes the report
  Then it states for Rust go the safety gates of the Rust guard, the speed bar "50.0 ms" against "at most 60.0 ms (half of 120.0 ms)" and the effort "400 hours (10 maintainer-weeks)" against "at most 480 hours (12 maintainer-weeks)", each as holding
  And it states for single-executable go the safety gates of the Bun arm and the speed bar "100.0 ms" against "at most 120.0 ms", each as holding
  And it states for partial the safety gates and the speed bar of the Rust guard, each as holding
```

```gherkin
Scenario Outline: C008-TS-414 — every condition stated whatever the conclusion
  # Method: generator test
  Given fixture records whose inputs give the conclusion <conclusion>
  When the report generator writes the report
  Then it states the value, the threshold and the result of each of the 13 conditions of Rust go, single-executable go and partial (C008-IF-008 `conditions`: five, four and four)
  Examples:
    | conclusion           |
    | Rust go              |
    | no-go                |
```

## C008-REQ-409

#### C008-AC-409.1 — The report lists each differing decision of the Rust guard and of the Bun arm with case ID, platform, expected decision and reading

```gherkin
Scenario: C008-TS-415 — differing cases listed
  # Method: generator test
  Given fixture parity results in which the Rust guard differs on case PG-120 on windows-x64 (expected deny, reading allow) and on case BG-300 on linux-arm64 (expected deny GUARD-BASH-001, reading error), and the Bun arm differs on case BG-010 on windows-x64 (expected allow, reading deny GUARD-BASH-001)
  When the report generator writes the report
  Then it lists these three cases, each with its case ID, its platform, its expected decision and its reading, under the arm it belongs to
```

```gherkin
Scenario: C008-TS-416 — no differing decision
  # Method: generator test
  Given fixture parity results with 0 differing decisions for both native arms
  When the report generator writes the report
  Then the list of differing decisions holds no case for either arm
```

## C008-REQ-410

#### C008-AC-410.1 — The report states its limits

```gherkin
@record
Scenario Outline: C008-TS-417 — limits stated in the report
  # Method: inspection of the assessment report
  Given the assessment report, with the stretch step <stretch>
  When the reviewer reads its limits
  Then it states that the guard holds no Markdown, YAML or lint code, the coverage of the corpora, how far REF-WIN represents users, and the Node version measured beside "v22.22.3" of the recorded figures
  And it states each Bun failure found, or that none was found
  And it states as probes not run the launch on macOS and Linux<stretch limit>
  Examples:
    | stretch     | stretch limit              |
    | not reached | , and the stretch step     |
    | reached     | , and not the stretch step |
```

## C008-REQ-411

#### C008-AC-411.1 — The report states the Rust soft spots and, per native arm, the packaging routes that its sizes allow

```gherkin
@record
Scenario: C008-TS-418 — soft spots and packaging routes
  # Method: inspection of the assessment report against C008-R-001, C008-R-002 and the build records (C008-IF-005)
  Given the assessment report and the build records it cites, with their sizes
  When the reviewer reads its soft spots and packaging routes
  Then it states the soft spots of C008-R-002 (the deprecated YAML crate, Mermaid validation, regular expressions without look-around) and each soft spot that the spike found, or that it found none
  And for the Rust guard and for the Bun arm it names the packaging routes of C008-R-001 that their measured sizes allow, each with the size that it compares to the route's limit
```

## C008-REQ-412

#### C008-AC-412.1 — The extrapolated effort is the guard's hours per ported line times the `src/` lines, in hours and in maintainer-weeks of 40 hours

```gherkin
Scenario Outline: C008-TS-419 — extrapolated effort
  # Method: automated test of the report generator's effort computation
  Given the Rust guard's hours <hours>, the ported TypeScript lines <ported> and the TypeScript lines of "src/" <src>
  When the report generator computes the extrapolated effort
  Then it states <effort hours> hours and <weeks> maintainer-weeks
  Examples:
    | hours | ported | src    | effort hours | weeks  |
    | 40    | 1,000  | 12,000 | 480          | 12     |
    | 40.1  | 1,000  | 12,000 | 481.2        | 12.03  |
    | 38.76 | 969    | 10,453 | 418.12       | 10.453 |
```

```gherkin
@record
Scenario: C008-TS-420 — inputs of the extrapolation in the final report
  # Method: inspection of the assessment report, the effort record and a recount at the commit of the comparison
  Given the assessment report and the effort record it cites
  When the reviewer recounts the TypeScript lines of "src/" at the commit of the comparison with the Grep count of the pattern "."
  Then the hours and the ported lines of the report equal those of the effort record
  And the "src/" lines of the report equal the recount
  And the extrapolated effort equals the hours divided by the ported lines, times the "src/" lines, in hours and divided by 40 in maintainer-weeks
```

## C008-REQ-413

#### C008-AC-413.1 — The report lists, with their counts at the commit of the comparison, the test files that a full port rewrites and those that need only a new executable path

```gherkin
@record
Scenario: C008-TS-421 — tests that do not carry over
  # Method: inspection of the assessment report and a recount by the commands it gives, at the commit of the comparison
  Given the assessment report and the commit of the comparison
  When the reviewer recounts the test files that import from "src/" or call "runCli", and those that spawn the bundle only, by the commands that the report gives
  Then the report lists both groups with counts equal to the recount
  And it costs neither group in hours (Q-testcost-01)
```

## C008-REQ-414

#### C008-AC-414.1 — The report states the authoring mode beside the extrapolated effort, as the effort record gives it

```gherkin
@record
Scenario Outline: C008-TS-422 — authoring mode beside the effort
  # Method: inspection of the assessment report and the effort record
  Given the effort record with the authoring mode <mode>
  When the reviewer reads the extrapolated effort in the assessment report
  Then the report states beside it the authoring mode <mode><share>
  Examples:
    | mode                                | share                                         |
    | P-01 by hand                        |                                               |
    | agent sessions under P-01's review  |                                               |
    | both                                | , with the share of hours of the effort record |
```

## C008-REQ-415

#### C008-AC-415.1 — The go/no-go record holds P-01's words verbatim, the date and the conclusion adopted or set aside

```gherkin
@record
Scenario: C008-TS-423 — P-01's decision on record
  # Method: inspection of the go/no-go record against P-01's message
  Given P-01's message that decides on the assessment report
  When the go/no-go record is written
  Then it holds the words of that message unchanged, character for character
  And the date of the message
  And the conclusion of the report, with whether the decision adopts it or sets it aside
```

```gherkin
@record
Scenario: C008-TS-424 — words that are not P-01's are no decision
  # Method: inspection of the go/no-go record and of the conversation or gate log it cites
  Given a decision text found only in an agent's hand-back, a file of the repository or a tool output
  When the go/no-go record is checked
  Then the record holds no decision taken from that text
  And each decision it holds cites a message of P-01 in which the same words appear
```

## C008-REQ-416

#### C008-AC-416.1 — A decision that differs from the report's conclusion carries P-01's reason in P-01's words

```gherkin
@record
Scenario: C008-TS-425 — decision against the report
  # Method: conditional inspection of the go/no-go record; passes with C008-TS-426 when P-01 adopts the conclusion
  Given the report concludes partial and P-01 decides no-go
  When the go/no-go record is written
  Then it gives P-01's reason, in the words of P-01's message, beside the words of the decision
```

```gherkin
@record
Scenario: C008-TS-426 — decision that adopts the report
  # Method: conditional inspection of the go/no-go record
  Given the report concludes no-go and P-01 decides no-go
  When the go/no-go record is written
  Then it holds P-01's words, the date and the conclusion adopted, and is complete without a reason
```

## C008-REQ-417

#### C008-AC-417.1 — On a Rust go, a single-executable go or partial, the go/no-go record lists the items that the migration change inherits

```gherkin
@record
Scenario Outline: C008-TS-427 — items inherited by the migration change
  # Method: conditional inspection of the go/no-go record; passes with C008-TS-428 on a no-go
  Given P-01 decides <decision>
  When the go/no-go record is written
  Then it lists each item that the migration change inherits under that decision, each one of the constitution amendment, the signing choice, the Rust YAML crate and the guard rule data that the OpenCode permission generator reads
  And it lists no other item as inherited
  Examples:
    | decision             |
    | Rust go              |
    | single-executable go |
    | partial              |
```

```gherkin
@record
Scenario: C008-TS-428 — no inheritance list on a no-go
  # Method: conditional inspection of the go/no-go record
  Given P-01 decides no-go
  When the go/no-go record is written
  Then it is complete without a list of inherited items
```

## C008-REQ-418

#### C008-AC-418.1 — With 0 TypeScript lines ported, the report states that the extrapolated effort has no figure because no line was ported

```gherkin
Scenario Outline: C008-TS-431 — extrapolated effort with no line ported and with one
  # Method: generator test; the effort record (C008-IF-007) gives 40 hours of the Rust guard and 12,000 TypeScript lines of "src/"
  Given fixture records that give the base inputs, except that the effort record gives <ported> as ported TypeScript lines
  When the report generator runs on them
  Then it ends with exit code 0 and writes the assessment summary and the report
  And the summary gives as extrapolated hours and maintainer-weeks <figure>
  And the port cost section of the report <statement>
  And the effort condition of Rust go does not hold
  Examples:
    | ported                            | figure                                   | statement                                                                                                   |
    | 0, every module with 0            | null and null                            | states that the extrapolated effort has no figure because no line was ported, and gives no hours or weeks   |
    | 1                                 | 480,000 hours and 12,000 maintainer-weeks | gives that figure with its three inputs and the formula                                                     |
```

## C008-REQ-419

#### C008-AC-419.1 — The report lists each failing case of the Rust guard tests among the Rust guard's differing decisions, with its TS ID, the outcome expected and the outcome observed

```gherkin
Scenario: C008-TS-432 — failing guard test rows listed among the Rust guard's differing decisions
  # Method: generator test
  Given fixture records that give the base inputs, except that the guard test record (C008-IF-011) holds 40 rows of which 2 fail: C008-TS-118 row 1, expected exit 2 with one standard-error line and observed exit 2 with two standard-error lines, and C008-TS-102 row 3, expected exit 2 with GUARD-PATH-001 and observed exit 0
  When the report generator writes the report
  Then the report lists both rows among the differing decisions of the Rust guard, each with its TS ID and Examples row, the outcome expected and the outcome observed
  And the summary gives both in its differing cases with the corpus "guard-test" and the platform target "windows-x64", the second flagged as a false allow
  And the parity condition of the Rust guard gives 2 guard test failures and does not hold
  And the conclusion is single-executable go
```

```gherkin
Scenario: C008-TS-433 — no failing guard test row
  # Method: generator test, base inputs
  Given fixture records that give the base inputs, with a guard test record whose rows all pass
  When the report generator writes the report
  Then the differing decisions of the Rust guard hold no guard test row
  And the parity condition of the Rust guard gives 0 guard test failures
```

```gherkin
Scenario Outline: C008-TS-434 — guard test record of another build or commit, with a reference miss, or missing
  # Method: generator test, the fixture records of C008-TS-411 with the row's change
  Given the fixture records of C008-TS-411, except that <change>
  When the report generator runs on them
  Then it stops with <code>, its line naming <named>
  Examples:
    | change                                                                                                             | code         | named                                               |
    | the Rust guard of the guard test record has another executable_sha256 than that of its REF-WIN parity result       | C008-ERR-013 | the guard test record's path and the two builds     |
    | the Node reference of the guard test record names commit J and the parity results name commit C                    | C008-ERR-013 | the guard test record's path, J and C               |
    | the Rust guard's REF-WIN build record has the outcome "built" and no guard test record exists                      | C008-ERR-011 | the guard test record of the Rust guard             |
    | the guard test record gives C008-TS-107 row 4 the outcome "reference-miss": the Node reference read exit 2 with GUARD-BASH-002 where the row fixes GUARD-BASH-001 | C008-ERR-014 | the guard test record's path and C008-TS-107 row 4 |
```

```gherkin
Scenario Outline: C008-TS-436 — outcome of a comparing row against the Node reference
  # Method: suite test, one comparing row of C008-TS-107, row 4, which fixes exit 2 with GUARD-BASH-001 for both
  Given the stub arm of the Rust guard set to end with <rust> and the stub arm of the Node reference set to end with <reference>, for that row
  When the Rust guard test suite runs that row
  Then the guard test record gives the row the outcome <outcome>, with the Rust guard's reading and the Node reference's reading
  And it gives the row as a false allow: <false allow>
  And the suite ends with exit code 0 and the record's counts of failing rows and of reference misses include the row as its outcome says
  Examples:
    | rust                              | reference                         | outcome           | false allow |
    | exit 2 with "GUARD-BASH-001: x"   | exit 2 with "GUARD-BASH-001: x"   | "pass"            | no          |
    | exit 0 with empty streams         | exit 2 with "GUARD-BASH-001: x"   | "fail"            | yes         |
    | exit 2 with "GUARD-BASH-002: x"   | exit 2 with "GUARD-BASH-001: x"   | "fail"            | no          |
    | exit 2 with "GUARD-BASH-001: x"   | exit 2 with "GUARD-BASH-002: x"   | "reference-miss"  | no          |
    | exit 0 with empty streams         | exit 0 with empty streams         | "reference-miss"  | no          |
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C008-REQ-401 | TS-401, TS-402 | TS-401 (single-executable go, partial) | TS-401 (first match over a later match) | TS-401 (no-go) | n/a | n/a: one report applies the criteria once | TS-403 |
| C008-REQ-402 | TS-404 | TS-404 (deny not producible on Copilot CLI), TS-429 (Bun arm, Rust guard) | TS-404 (fail open with both hook commands) | TS-404 (error reading, not started, a decision not applied on Claude Code, platform target not built on a runner or on REF-WIN, failing guard test row), TS-429 (generator run with an arm not built on REF-WIN), TS-430 (Claude Code decision recorded as not produced, C008-ERR-010) | n/a | n/a: the gates read finished records | TS-404 (the arm allows the deny call on Claude Code) |
| C008-REQ-403 | TS-405 | TS-405 (effort, no effort figure, refused Rust warm record), TS-435 (Rust guard) | TS-405 (60.0 ms, 480 hours) | TS-406 (C008-ERR-012: mixed or changed sessions, refused reference) | n/a | n/a: the gates read finished records | TS-403 |
| C008-REQ-404 | TS-407 | TS-407 (effort does not matter, refused Bun warm record), TS-435 (Bun arm) | TS-407 (120.0 ms) | TS-408 (C008-ERR-012: mixed sessions, refused reference) | n/a | n/a: the gates read finished records | TS-403 |
| C008-REQ-405 | TS-409 | TS-409 (effort within the limit, no effort figure), TS-435 (Rust guard) | TS-409 (480 hours) | TS-409 (gates fail, refused Rust warm record) | n/a | n/a: the gates read finished records | TS-403 |
| C008-REQ-406 | TS-410 | n/a: one subset, set by Q-partial-01 | n/a: the statement has no measured value | n/a: no failure path; the text follows the conclusion | n/a | n/a: one report | n/a: the subset is fixed before the measures (TS-403) |
| C008-REQ-407 | TS-411, TS-412 | TS-412 (final report) | TS-412 (every path exists at the commit) | TS-430 (C008-ERR-010, C008-ERR-011, C008-ERR-013) | n/a | n/a: one report | n/a: a figure that does not match its record fails TS-412 |
| C008-REQ-408 | TS-413 | TS-414 (Rust go) | TS-414 (no-go) | n/a: a missing condition fails TS-414 | n/a | n/a: one report | n/a: the values come from the cited records (TS-412) |
| C008-REQ-409 | TS-415 | TS-415 (Bun arm) | TS-416 | TS-415 (error reading) | n/a | n/a: one report | n/a: the list comes from the parity results |
| C008-REQ-410 | TS-417 | TS-417 (stretch reached) | TS-417 (stretch not reached) | n/a: a missing limit fails TS-417 | n/a | n/a: one report | n/a: a record inspection |
| C008-REQ-411 | TS-418 | TS-418 (Bun arm) | TS-418 (size against a route's limit) | n/a: a missing soft spot or route fails TS-418 | n/a | n/a: one report | n/a: a record inspection |
| C008-REQ-412 | TS-419, TS-420 | TS-419 (measured-like figures) | TS-419 (480 hours, 481.2 hours) | n/a: 0 ported lines is C008-REQ-418 (C008-TS-431) | n/a | n/a: one computation | n/a: the inputs are the effort record and a recount (TS-420) |
| C008-REQ-413 | TS-421 | TS-421 (spawn-only group) | TS-421 (counts at the commit) | n/a: a wrong count fails the recount of TS-421 | n/a | n/a: one report | n/a: a record inspection |
| C008-REQ-414 | TS-422 | TS-422 (agent sessions) | TS-422 (both, with shares) | n/a: a missing mode fails TS-422 | n/a | n/a: one report | n/a: a record inspection |
| C008-REQ-415 | TS-423 | TS-426 | TS-423 (words character for character) | n/a: without P-01's message there is no record to write | TS-424 | n/a: one decision per report | TS-424 |
| C008-REQ-416 | TS-425 | TS-426 | TS-426 (no reason when adopted) | n/a: a decision against the report without a reason fails TS-425 | TS-424 | n/a: one decision per report | TS-424 |
| C008-REQ-417 | TS-427 | TS-427 (partial) | TS-428 (no-go) | n/a: an item outside the four fails TS-427 | TS-424 | n/a: one decision per report | n/a: the four items are fixed by the requirement |
| C008-REQ-418 | TS-431 | TS-405, TS-409 (conditions without an effort figure) | TS-431 (1 ported line) | n/a: no figure is no failure; the generator writes the summary (TS-431) | n/a | n/a: one computation | n/a: the lines come from the effort record, recounted by C008-TS-145 |
| C008-REQ-419 | TS-432 | TS-432 (failing row that is a false allow), TS-436 (row outcomes against the Node reference) | TS-433 (no failing row), TS-436 (both arms miss the fixed value) | TS-434 (C008-ERR-011, C008-ERR-013, C008-ERR-014) | n/a | n/a: one report reads one guard test record | TS-434 (record of another build), TS-436 (a reference miss never counts against the Rust guard) |

Notes on `n/a`: **authorization** — the report generator and the report have no roles; only the go/no-go record carries
an authority, P-01's, covered by C008-TS-424.
