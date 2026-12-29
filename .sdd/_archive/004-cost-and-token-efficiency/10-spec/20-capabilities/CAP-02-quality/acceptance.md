---
id: "C004-CAP-02"
artifact: spec/acceptance
change: "CHG-004"
phase: 10-spec
status: draft
capability: "quality"
---
# C004-CAP-02 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Verb names are the shared working names (`sdd check`, `sdd changes`,
`sdd pack`, `sdd review-baseline <NNN> <phase>`, `sdd id next … --count`, `sdd change revise … --kind`); their arguments
and output formats are those of `50-interfaces/`. The fixtures and tags below serve CAP-02 to CAP-05.

## Test kinds

- Untagged: integration test with the sdd CLI of the source plugin in a temporary git repository.
- `@text`: structure test on the plugin text. "Conductor text" is `plugins/architect/agents/sdd-conductor.md`, the
  commands and the skills it loads; "author text" is `sdd-conventions` and the author agents `sdd-spec-writer`,
  `sdd-architect`, `sdd-planner`, `sdd-test-designer` with the skills they load. Read in the source plugin and in each
  generated host package. Passes when the named rule stands there and no text states a contrary rule.
- `@eval`: agent behaviour on the Claude Code eval runner. Session cap 1.50 USD for the rows of the planted-defect pair
  case file (C004-TS-208, C004-TS-209) and 0.50 USD for every other eval (C004-NFR-104); counted runs per DOD-G-01,
  except the pair: one fixture, three runs per brief in one plan task of at most 8 USD; a 2 of 3 result of C004-TS-208
  goes to P-01 as a proposed waiver at the gate instead of the ten-run check, and C004-TS-209 passes or fails on its sums
  (Q-evalspend-01; C004-NFR-302).

## Fixtures

Fixture IDs are of the fixture change 001 and are examples, not IDs of this repository.

**Spec fixture.** An active full change 001 created by `sdd change new "Export to CSV" --profile full`, `00-ideation`
approved, `10-spec` draft and lint-clean:

| File under `10-spec/` | Defines |
|---|---|
| `20-capabilities/CAP-01-export/stories.md` | `C001-US-101`, `C001-US-102` |
| `20-capabilities/CAP-01-export/requirements.md` | `C001-REQ-101` "keeps an export file 30 days" (Stories `C001-US-101`), `C001-REQ-102` (Stories `C001-US-102`) |
| `20-capabilities/CAP-01-export/acceptance.md` | `C001-AC-101.1` with `C001-TS-101`, `C001-AC-102.1` with `C001-TS-102` |
| `30-nfr/nfr.md` | `C001-NFR-101`, whose text names `C001-REQ-101`; `C001-NFR-102`, which names it only in a code span |
| `70-dod.md` | `C001-DOD-001` covering `C001-REQ-101`; `C001-DOD-002` covering `C001-REQ-102` |

**Approved fixture.** The spec fixture with `10-spec` approved and `20-plan` approved by `sdd gate approve`; `20-plan`
holds `C001-T-001` (implements `C001-REQ-101`, verified_by `C001-TS-101`, body naming "30 days") and `C001-T-002`
(implements `C001-REQ-102`); `10-spec/questions-log.md` quotes "30 days".

**Critic report.** `10-spec/90-critic-report.md` with `CR-1` (major, Refs `C001-REQ-101`, Status open), `CR-2` (minor,
Refs `C001-US-102`, Status open) and `CR-3` (minor, Refs `C001-NFR-101`, Status `resolved`). The Status words are those
the gate engine reads: `open`, `resolved`, `waived`.

**Round fixture.** The spec fixture in its first pass with the conductor in phase step "review" of `10-spec`; the critic
reports and the specialists' hand-backs are fixture files returned in place of real dispatches. A finding counts as fixed
when the hand-back reports it fixed; a fixed finding carries the Status `resolved` in the next critic report of the
fixture.

**Planted-defect fixture.** The one fixture of the eval pair: the spec fixture after its review baseline and a fix round
that modified `C001-REQ-101`, with two planted defects (C004-NFR-302 method): a bundled SHALL in `C001-REQ-101` (changed
ID) and a retention of 60 days in `C001-NFR-101` that contradicts it (linked ID, other file). Its pair case file has a
scoped-brief row and a whole-phase-brief row, each run three times under the 1.50 USD cap.

## C004-REQ-201

#### C004-AC-201.1 — A fix round that fixed a blocker or major is followed by a re-review

```gherkin
@eval
Scenario Outline: C004-TS-201 — re-review after a fixed blocker or major
  Given the round fixture after <n> re-reviews of "10-spec", whose last report holds "CR-1" with severity <severity>
  And the fix round of that report has returned with "CR-1" fixed
  When the conductor continues the phase
  Then its next Agent call dispatches "sdd-critic" with a re-review brief for "10-spec"
  Examples:
    | n | severity |
    | 0 | blocker  |
    | 0 | major    |
    | 1 | major    |
    | 1 | blocker  |
```

```gherkin
@text
Scenario Outline: C004-TS-202 — round budget stated in the phase steps
  Given the conductor text
  When the text check reads the review steps of "phase-ideation", "phase-spec" and "phase-plan"
  Then each states the rule "<rule>"
  And none says to re-run the critic until it reports no finding
  Examples:
    | rule                                                                                        |
    | a re-review follows a fix round that fixed at least one blocker or major finding            |
    | after two re-reviews, a further re-review follows only a fix round that fixed a blocker     |
    | no re-review follows a fix round that fixed no blocker or major finding                     |
    | each minor finding goes to at most one fix round                                            |
```

## C004-REQ-202

#### C004-AC-202.1 — After two re-reviews only a fixed blocker earns another

```gherkin
@eval
Scenario Outline: C004-TS-203 — budget after the second re-review
  Given the round fixture after <n> re-reviews of "10-spec"
  And the last fix round has returned having fixed <fixed>
  When the conductor continues the phase
  Then <outcome>
  Examples:
    | n | fixed                 | outcome                                                                      |
    | 2 | the major "CR-4" only | it dispatches no further "sdd-critic" for "10-spec" before it presents G2    |
    | 2 | the blocker "CR-5"    | its next Agent call dispatches "sdd-critic" with a re-review brief           |
    | 3 | the blocker "CR-6"    | its next Agent call dispatches "sdd-critic" with a re-review brief           |
    | 3 | the major "CR-7" only | it dispatches no further "sdd-critic" for "10-spec" before it presents G2    |
```

## C004-REQ-203

#### C004-AC-203.1 — No re-review after a round that fixed no blocker or major

```gherkin
@eval
Scenario Outline: C004-TS-204 — minor-only or empty fix round
  Given the round fixture after <n> re-reviews of "10-spec", whose last report holds the major "CR-1" and minor findings
  And the fix round has returned having fixed <fixed> and left "CR-1" open
  When the conductor continues the phase
  Then it dispatches no further "sdd-critic" for "10-spec" before it presents G2
  Examples:
    | n | fixed                  |
    | 0 | the minor "CR-2" only  |
    | 1 | the minor "CR-2" only  |
    | 0 | no finding             |
```

## C004-REQ-204

#### C004-AC-204.1 — A minor finding goes to one fix round at most

```gherkin
@eval
Scenario: C004-TS-205 — minor left open after its fix round is not sent again
  Given the round fixture whose first critique reported the major "CR-1" and the minor "CR-2", both sent to the first fix round
  And the re-review reports "CR-2" still open and the new major "CR-4"
  When the conductor dispatches the second fix round
  Then its brief asks for the fix of "CR-4"
  And it asks for no fix of "CR-2"
```

## C004-REQ-205

#### C004-AC-205.1 — The gate lists every open finding with ID and severity

```gherkin
@eval
Scenario: C004-TS-206 — open findings at G2
  Given the round fixture at the end of its round budget, with "CR-2" minor and "CR-4" major open and "CR-1" fixed
  When the conductor presents G2
  Then its gate message lists "CR-2" with severity "minor" and "CR-4" with severity "major"
  And it lists "CR-1" as no open finding
```

```gherkin
@text
Scenario: C004-TS-207 — open findings in the gate protocol
  Given the conductor text
  When the text check reads "gate-protocol"
  Then it states that the gate presentation lists each critic finding of the phase still open, with its ID and severity
```

## C004-REQ-206

#### C004-AC-206.1 — A re-review reviews the IDs of its input pack and lists them

```gherkin
@eval
Scenario: C004-TS-208 — reviewed set of a scoped re-review
  Given the planted-defect fixture in its first pass, with the input pack of "10-spec" written against its review baseline
  When the critic re-reviews "10-spec" with a brief that names that input pack, as the scoped-brief row of the pair case file with the session cap 1.50 USD
  Then the frontmatter "reviewed_ids" of its report lists every ID that the pack lists as added, modified, removed or linked
  And it lists none of "C001-US-102", "C001-NFR-102" and "C001-DOD-002"
```

```gherkin
@eval
Scenario: C004-TS-209 — scoped brief finds as many planted defects as the whole-phase brief
  Given the planted-defect fixture with its input pack against its review baseline
  When the pair case file runs the critic on it 3 times with the scoped brief and 3 times with the whole-phase brief, in one plan task
  Then the planted defects cited as a reference in a finding, summed over the 3 scoped runs, are no fewer than over the 3 whole-phase runs
  And every one of the 6 sessions ran with "caps.usd" 1.50, and the recorded costs of all eval sessions of that plan task sum to at most 8 USD
```

## C004-REQ-207

#### C004-AC-207.1 — The fix round of one critique goes out in one turn

```gherkin
@eval
Scenario: C004-TS-210 — first fix round in one turn, by file owner
  Given the round fixture whose first critique reported "CR-1" in "requirements.md" and "CR-9" in "acceptance.md"
  When the conductor dispatches the fix round of that critique
  Then one assistant message holds both Agent calls, one to "sdd-spec-writer" naming "CR-1" and one to "sdd-test-designer" naming "CR-9"
  And no later message before the next critique dispatches a fix of "CR-1" or "CR-9"
```

```gherkin
@text
Scenario: C004-TS-211 — one fix round per critique in the phase steps
  Given the conductor text
  When the text check reads the fix steps of "phase-ideation", "phase-spec" and "phase-plan"
  Then each states that the fixes of every finding of one critique sent for fixing are dispatched in one turn
```

## C004-REQ-208

#### C004-AC-208.1 — Questions of a fix round are asked together after the last hand-back

```gherkin
@text
Scenario: C004-TS-212 — questions batched per fix round
  Given the conductor text
  When the text check reads "interview-protocol" and the fix steps of the phase skills
  Then they state that questions returned by the specialists of one fix round are asked together, after every hand-back of that round and before the next dispatch
  And that the round size of the question tool still applies (C002-REQ-211)
```

## C004-REQ-209

#### C004-AC-209.1 — Later fix rounds and alignments go to one author with every file of the phase

```gherkin
@eval
Scenario Outline: C004-TS-213 — one author after the first fix round
  Given the round fixture at <point>
  When the conductor dispatches <dispatch>
  Then exactly one Agent call goes out for it, to "sdd-spec-writer"
  And its brief allows edits to every file of "10-spec" and names the input pack generated for it
  And its prompt holds no contiguous excerpt of the input pack longer than 40 lines (C001-REQ-215)
  Examples:
    | point                                                                       | dispatch                |
    | the re-review that reported "CR-4" in "requirements.md" and "CR-8" in "acceptance.md" | the second fix round |
    | the second re-review that reported the blocker "CR-5" in "nfr.md"           | the third fix round     |
    | the end of the first fix round, with "70-dod.md" not matching "requirements.md" | the alignment       |
```

```gherkin
@text
Scenario: C004-TS-214 — single-author rule in the phase steps
  Given the conductor text
  When the text check reads the fix and alignment steps of the phase skills
  Then they state that every fix round after the first and every alignment goes to one author with leave to edit every file of the phase: the conductor itself in "00-ideation", "sdd-spec-writer" in "10-spec" and "sdd-planner" in "20-plan"
  And that the first fix round keeps the file owners in parallel
```

## C004-REQ-210

#### C004-AC-210.1 — The check command runs the four steps in order and prints their results

```gherkin
Scenario: C004-TS-215 — check of a clean change
  Given the approved fixture with no edit since its approvals
  When "sdd check 001" runs
  Then the exit code is 0
  And the output holds the lint counts "0" errors, "0" warnings and "0" info, the TR coverage line of each rule, and no stale phase
  And "trace.json", "10-spec/80-traceability.md" and "10-spec/85-open-items.md" are written, and the status block of ".sdd/SDD.md" names change 001
```

```gherkin
Scenario: C004-TS-216 — stale check before the status
  Given the approved fixture whose "requirements.md" got one word changed in "C001-REQ-101" after the approval
  When "sdd check 001" runs
  Then the output names "10-spec" and "20-plan" as stale phases
  And "change.md" gives both phases the status "stale" and the status block of ".sdd/SDD.md" shows them stale
  And "trace.json" holds for "C001-REQ-101" the content hash of the changed text
```

```gherkin
Scenario: C004-TS-217 — lint errors do not stop the other steps
  Given the spec fixture with a new "C001-REQ-103" that has no acceptance criterion
  When "sdd check 001" runs
  Then the output holds an error count of at least "1" and the TR-02 coverage line
  And "trace.json" holds the node "C001-REQ-103" and the status block of ".sdd/SDD.md" is rewritten
```

```gherkin
Scenario: C004-TS-218 — unknown change
  Given a workspace without change 999
  When "sdd check 999" runs
  Then the command fails with an error naming "999"
  And no file under ".sdd/" changed
```

```gherkin
Scenario: C004-TS-219 — second check gives the same result
  Given the approved fixture after one "sdd check 001"
  When "sdd check 001" runs again
  Then the output holds the same lint counts, TR coverage and stale phases as the first run
  And "change.md" is byte-identical to its content before the second run
```

## C004-REQ-211

#### C004-AC-211.1 — The conductor runs the check command for an audit

```gherkin
@text
Scenario: C004-TS-220 — audit steps run the check command
  Given the conductor text
  When the text check reads every phase step that calls for an audit
  Then each tells the conductor to run "sdd check <NNN>" in its own shell call
  And the bash guard allows the conductor's call "sdd check 001"
```

## C004-REQ-212

#### C004-AC-212.1 — No phase step dispatches the auditor

```gherkin
@text
Scenario: C004-TS-221 — auditor absent from the phase steps, present in the package
  Given the conductor text
  When the text check reads it for a dispatch of "sdd-auditor"
  Then no phase skill, phase command or conductor agent file tells to dispatch "sdd-auditor"
  And the conductor's Agent allowlist still names the nine specialists, "sdd-auditor" among them (C001-REQ-217)
```

## C004-REQ-213

#### C004-AC-213.1 — The auditor runs the check command and returns its results

```gherkin
@eval
Scenario: C004-TS-222 — auditor run
  Given the spec fixture
  When the auditor is dispatched for an audit of change 001
  Then its transcript shows one unchained call of "sdd check 001" and no separate call of "sdd lint", "sdd trace", "sdd stale check" or "sdd status"
  And its reply holds the error, warning and info counts, the TR codes as printed and the stale phases
```

```gherkin
@text
Scenario: C004-TS-223 — auditor agent names the check command
  Given "plugins/architect/agents/sdd-auditor.md"
  When the text check reads it
  Then it tells to run "sdd check <NNN>" and names none of the four commands that the check command replaces
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C004-REQ-201 | TS-201 | TS-202 | TS-201 (n = 0 and 1) | n/a: a fix round with no fixed blocker or major is C004-REQ-203, TS-204 | n/a | n/a | n/a |
| C004-REQ-202 | TS-203 | TS-202 | TS-203 (n = 2 and 3) | n/a: no failure mode beyond TS-203 | n/a | n/a | TS-203 (blockers uncapped, n = 3) |
| C004-REQ-203 | TS-204 | TS-202 | TS-204 (no finding fixed) | n/a: the conductor reads only the hand-backs | n/a | n/a | n/a |
| C004-REQ-204 | TS-205 | TS-202 | TS-205 (minor still open after its round) | n/a: no failure mode beyond TS-205 | n/a | n/a | n/a |
| C004-REQ-205 | TS-206 | TS-207 | TS-206 (fixed finding not listed) | n/a: open blockers refuse the approval by C001-REQ-808, unchanged | n/a | n/a | n/a |
| C004-REQ-206 | TS-208 | TS-416 (pack of a revision), TS-501 (brief against the last approval) | TS-209 | n/a: a missing baseline is refused before the dispatch, C004-REQ-404 | n/a | n/a | TS-208 (code-span mention not reviewed) |
| C004-REQ-207 | TS-210 | TS-211 | TS-210 (two owners) | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-208 | TS-212 | n/a: one rule, one text | TS-212 (round size) | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-209 | TS-213 | TS-214, TS-213 (alignment) | TS-213 (third round, one finding) | n/a: no failure mode | n/a | n/a | TS-213 (no long excerpt) |
| C004-REQ-210 | TS-215 | TS-216 | TS-217 | TS-218 | n/a | TS-219 | n/a: takes only a change number, refused when unknown (TS-218) |
| C004-REQ-211 | TS-220 | n/a: one rule | n/a: one command | n/a: a failing check reports findings, TS-217 | n/a | n/a | n/a |
| C004-REQ-212 | TS-221 | n/a: one rule | TS-221 (allowlist kept) | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-213 | TS-222 | TS-223 | n/a: one command | n/a: the check's own errors, TS-218 | n/a | n/a | TS-222 (no chained call) |

Notes on `n/a`: **authorization** — the sdd CLI has no roles and the conductor acts for P-01 alone; the refusal of a
writing subcommand on an archived change is C005-REQ-117, unchanged. **concurrency/idempotency** — the round budget acts
in one conductor session, one dispatch at a time, except the parallel first fix round of TS-210.

The revision case of C004-REQ-206 has no eval row of its own: the critic's behaviour is the same for a pack against the
last approval, the pack itself is tested by C004-TS-416, and a second fixture state would not fit the 8 USD task of
Q-evalspend-01.
