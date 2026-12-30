---
id: "C021-CAP-03"
artifact: spec/stories
change: "CHG-021"
phase: 10-spec
status: draft
capability: "workspace"
id_block: { US: 301-399, REQ: 301-399, TS: 301-399 }
---
# C021-CAP-03 — workspace: user stories

### C021-US-301 — A phase that does not exist is refused
- **As a** P-01 spec owner
- **I want** every sdd command to refuse a phase value that is not one of the three phases, and an input pack to be written only in the `packs/` folder of its change
- **So that** a phase value never leads a write outside the change folder, and a mistyped phase is not answered with "no change"
- **Value / outcome:** C021-GOAL-01
- **Priority:** Must · **Size hint:** S · **Capability:** C021-CAP-03
- **Context & notes:** D1, the one deviation rated major; `pack` and `changes` are the two commands without the check (survey §1). Windows and POSIX path forms both count (ideation §4.1, G-1; C021-R-001). Whether the final path gets a second check is open until `60-architecture/` (ideation §11).
- **Out of scope:** commands that take a whole folder as argument and write there by design (survey E-12)
- **Requirements:** C021-REQ-301, C021-REQ-302
- **Traces to:** ideation §4.1 (G-1), §8 (D1)
