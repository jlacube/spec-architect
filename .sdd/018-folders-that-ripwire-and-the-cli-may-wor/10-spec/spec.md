---
id: "C018-SPEC"
artifact: spec/lite
change: "CHG-018"
phase: 10-spec
status: draft
---
# CHG-018 — Specification (lite)

<!-- Guidance: a lite change covers exactly one capability; IDs follow the same scheme as a full change. -->

## Context

## Stories

### C018-US-101 — Folders that ripwire and the CLI may work in
- **As a** P-01
- **I want**
- **So that**
- **Value / outcome:**
- **Priority:** Must · **Size hint:** S · **Capability:** C018-CAP-01
- **Requirements:**
- **Traces to:**

## Requirements

### C018-REQ-101 — Folders that ripwire and the CLI may work in
- **Pattern:** ubiquitous
- **Statement:** THE <system> SHALL <observable outcome>.
- **Rationale:**
- **Stories:** C018-US-101
- **Priority:** Must
- **Acceptance:** C018-AC-101.1

## Acceptance

#### C018-AC-101.1 — Folders that ripwire and the CLI may work in
```gherkin
Scenario: C018-TS-101 — Folders that ripwire and the CLI may work in
  Given <precondition>
  When <single action>
  Then <observable result>
```

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C018-REQ-101 | TS-101 | n/a | n/a | n/a | n/a | n/a | n/a |

## NFRs

## Domain notes

## Interfaces

## Architecture notes
