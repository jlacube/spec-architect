---
id: "C004-SPEC-DOMAIN"
artifact: spec/domain-model
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Domain model

The entities that CHG-004 adds to the workspace. Terms: `glossary-delta.md`. Each entity is owned by the sdd CLI (its
component ID is set in `60-architecture/`); formats and places are set in `50-interfaces/`. None has more than two
lifecycle states, so there is no state machine.

## 1. Entity overview
```mermaid
classDiagram
  UsageRecord "1" --> "*" UsageEntry : appends
  UsageEntry "*" --> "1" Change : of
  Change "1" --> "*" Phase : has
  Phase "1" --> "0..1" ReviewBaseline : has
  Phase "1" --> "*" InputPack : packed for a dispatch
```

## 2. Entities

### Usage record
- **Attributes:** `entries` (list of usage entries, append only).
- **Relationships:** one per workspace; holds 0..* usage entries; the only source of ranges and profile baselines, so no
  transcript of a past change is read for them (Q-stats-01).
- **Owning component:** sdd CLI.
- **Invariants:**
  - **C004-INV-02** Usage entries are only appended; no entry is edited or removed (OA-003).

### Usage entry
- **Attributes:**
  - `change` (change ID), `phase` (one of the three phases), `event` (approval, Revise or Stop), `time` (ISO-8601 date
    and time of the gate event), `baseline` (boolean, C004-REQ-111), `host` (the host whose transcripts were read);
  - `kind` (revision kind of the window the entry closes: `first pass`, `correction` or `revision`; null when it closes
    none), `opens` (for a Revise, the revision kind of the window it opens: `correction` or `revision`; null for an
    approval or a Stop), `window_opened` (ISO-8601 opening time of the window the entry closes; null when it closes none);
  - `totals` (the figures of the window it closes: `total`, `input`, `cache_creation`, `cache_reads`, `output` (integers
    ≥ 0, tokens), `working_time` (seconds ≥ 0), `sdd_calls` and `requests` (integers ≥ 0); zeros when the window holds no
    request; null when the entry closes no window or the window is not measured; the time while the window was suspended
    is left out, glossary delta, Phase window);
  - `by_role` (the figures of `totals` except `working_time`, per role of the fixed list `main`, the nine specialists,
    `other`; a role with no request is left out; null when `totals` is null);
  - `unassigned` (the figures of `totals` for the unassigned requests of the entry's interval; null when no transcript
    was read), `unreadable` (counts of files and lines, C004-REQ-106).
- **Relationships:** belongs to one usage record; refers to one change and one phase; closes at most one phase window; a
  Revise entry opens one.
- **Owning component:** sdd CLI.
- **Invariants:**
  - **C004-INV-01** An entry holds numbers, IDs, kinds, dates and times only, and no text taken from a session transcript.
  - **C004-INV-03** `total` = `input` + `cache_creation` + `output`, in every set of figures of the entry.
  - **C004-INV-04** `working_time` contains no waiting for P-01.
  - **C004-INV-05** A request is counted in at most one phase window or in the unassigned totals, never in both.

### Review baseline
- **Attributes:** `phase`, `recorded_at` (ISO-8601 date and time), `ids` (map of ID to content hash, as in `approvals.json`, E-91).
- **Relationships:** at most one per phase of a change.
- **Owning component:** sdd CLI.
- **Invariants:** none (a new one replaces the old one, C004-REQ-403; nothing else depends on its history).

### Input pack
- **Attributes:** `phase`, `baseline` (last approval, commit or review baseline), `created` (ISO-8601 date and time),
  `ids` (optional set of IDs named for the dispatch, each defined in the change; empty when none is named), the changed
  IDs (added or modified) and the named IDs with text, file and line, the linked IDs of both with text, file and line,
  the removed IDs (ID only; an ID linked only to a removed ID is not packed), the open findings.
- **Relationships:** generated for one dispatch from one phase.
- **Owning component:** sdd CLI.
- **Invariants:** none of its own (that it lies outside the approval hash, the stale check, the lint and the trace is
  C004-REQ-406).
