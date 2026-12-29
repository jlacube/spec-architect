---
id: "C004-CAP-05"
artifact: spec/acceptance
change: "CHG-004"
phase: 10-spec
status: draft
capability: "conductor"
---
# C004-CAP-05 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Test kinds (conductor text, author text, `@text`, `@eval`) and the round
fixture: `../CAP-02-quality/acceptance.md`.

## C004-REQ-501

#### C004-AC-501.1 — Fix, alignment and re-review briefs name the input pack generated for them

```gherkin
@text
Scenario Outline: C004-TS-501 — input pack in the brief of a <dispatch>
  Given the conductor text
  When the text check reads the step of the phase skills that dispatches a <dispatch>
  Then it tells the conductor to run the input-pack verb for the phase before the dispatch, against the review baseline in a first pass and against the last approval in a revision
  And to name the path of that pack in the brief
  Examples:
    | dispatch   |
    | fix round  |
    | alignment  |
    | re-review  |
```

## C004-REQ-502

#### C004-AC-502.1 — The review baseline is recorded before each critique

```gherkin
@text
Scenario: C004-TS-502 — review baseline step before the critic
  Given the conductor text
  When the text check reads every step of the phase skills that dispatches "sdd-critic"
  Then each tells the conductor to run "sdd review-baseline <NNN> <phase>" for the phase before that dispatch
```

```gherkin
@eval
Scenario: C004-TS-503 — review baseline recorded before the first critique and the re-review
  Given the round fixture before its first critique, whose first report holds the major "CR-1"
  When the conductor runs the review steps of "10-spec" up to the end of its first re-review
  Then its transcript shows a run of "sdd review-baseline 001 10-spec" before each Agent call to "sdd-critic"
```

## C004-REQ-503

#### C004-AC-503.1 — Authors allocate the IDs of one type and block in one call

```gherkin
@text
Scenario: C004-TS-504 — one id next call per type and block
  Given the author text
  When the text check reads every instruction on ID allocation
  Then it tells to allocate the IDs of one type and block for a step in one "sdd id next <TYPE> --change <NNN> --count <n>" call
  And no text tells to run "sdd id next" once per ID
```

## C004-REQ-504

#### C004-AC-504.1 — Authors run the phase lint only after their last write

```gherkin
@text
Scenario: C004-TS-505 — phase lint at the end
  Given the author text
  When the text check reads every instruction on running "sdd lint"
  Then it tells to run the phase lint once after the last write of the dispatch, and again after fixing its findings
  And no text tells to run the phase lint after each file
```

```gherkin
@text
Scenario: C004-TS-506 — post-write lint unchanged
  Given "plugins/architect/hooks/hooks.json" of the source plugin
  When the text check reads it
  Then it still registers "sdd hook post-write" on "PostToolUse" for Write and Edit (C001-REQ-705)
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C004-REQ-501 | TS-501 | TS-213 (the brief of a fix round and an alignment) | TS-501 (revision baseline) | n/a: a missing baseline is refused by the CLI, C004-REQ-404 | n/a | n/a | TS-213 (no long excerpt of the pack) |
| C004-REQ-502 | TS-502 | TS-503 | TS-503 (first critique and re-review) | n/a: no failure mode | n/a | n/a | n/a |
| C004-REQ-503 | TS-504 | n/a: one rule | n/a: one rule | n/a: an invalid count is refused, C004-REQ-401, TS-404 | n/a | n/a: authors do not allocate in parallel calls (C004-REQ-401) | n/a |
| C004-REQ-504 | TS-505 | n/a: one rule | TS-506 (per-file lint kept) | n/a: no failure mode | n/a | n/a | n/a |

Notes on `n/a`: **authorization** — the conductor and the authors act for P-01 alone; the spawn allowlist (C001-REQ-217)
is unchanged. **concurrency/idempotency** — the rules bind one agent's own steps; parallel dispatch stays C001-REQ-216.
**abuse** — the rules on ID allocation and lint give no input an agent could misuse beyond the CLI checks named.
