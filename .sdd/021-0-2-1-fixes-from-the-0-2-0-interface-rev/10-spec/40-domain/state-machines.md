---
id: "C021-SPEC-STATES"
artifact: spec/state-machines
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — State rules of a stopped and an archived change

Delta to C001 `state-machines.md` §2 (change status). No status and no transition is added, so its diagram stands. The table replaces
its row "active, Stop at a gate" and adds the cases that it leaves open. Codes and printed texts: C021-IF-001, "Gate events".

## 1. Change status: Stop and Revise

| From | Event | Guard | To | Effect |
|---|---|---|---|---|
| active | Stop | — | stopped | reason and date (C001-REQ-815); one Gate log row and, with usage reading on, one usage entry, all under the current phase (C021-REQ-102) |
| active | Revise | — | active | the phase statuses of C021-REQ-103 |
| stopped | Stop | — | stopped | none; the command succeeds (C021-REQ-105) |
| stopped | Revise | — | stopped | refused (C021-REQ-104) |
| archived, folder directly under `.sdd/` | Stop, Revise | — | archived | refused, so that `sdd archive` can still complete it (C021-REQ-104, C001-REQ-924) |
| archived, folder under `.sdd/_archive/` | Stop, Revise | — | archived | refused by the change lookup (C005-REQ-117) |

An approval of a stopped or archived change is refused as before. No command leads from stopped back to active (C021-NG-01).

## 2. Invariants

- **C021-INV-01** A change is stopped once: its reason and date, its one Stop row in the Gate log and its one usage entry with the event
  `stop` are those of the first Stop. Changes that 0.2.0 stopped with two rows or two entries keep them (C021-CON-02).
- **C021-INV-02** A gate event is recorded only while the change has the status `active`. A refused command and a repeated Stop are no gate
  events. This makes C001-INV-06 exact for gate events; it stands.
- **C021-INV-03** A Stop closes the open window of the current phase or none. The suspended window of a later phase gets no closing entry and
  is no open window after the Stop (C021-IF-002 §2).
