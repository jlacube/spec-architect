---
id: C021-ADR-001
artifact: plan/adr
change: CHG-021
phase: 20-plan
status: accepted
---
# C021-ADR-001 — The pack writer checks the whole label itself

## Context and problem

An input pack has to land in `packs/` of the change that the command names (C021-REQ-302). In 0.2.0 a phase value with `..` in it reached
the file name through the default label (D1). C021-REQ-301 closes that way at the command line. Ideation §11 left open whether the path of
the pack gets a second check. Without a decision, an implementer would choose between no check, a check of the name and a check of the
resolved path.

## Considered options

The architecture weighed three candidates and P-01 approved the spec with its choice at G2 (2026-12-30), so there is no options file:
[architecture §6.1](../../10-spec/60-architecture/architecture.md).

1. A — the allowlist of the phase values only.
2. B — A, and the label rule of `--name` applied by the pack writer to every label. **Chosen.**
3. C — A, and a containment check of the resolved path.

## Decision outcome

**B.** `writePack()` checks the final label, the default one included, before it creates a folder or a file. Rule, reason, limits and the
condition for a new look at the choice stand in §6.1 and are not repeated here.

## Consequences

- Good: the pack writer keeps C021-REQ-302 without relying on its caller (C021-CON-07), and no code resolves a path for it.
- Bad: no command line can trigger the check, so only a unit test of the pack writer shows it. That test is part of the task that builds
  the check; the test of the phase value at the command line does not replace it.
- A broken rule is a defect of the CLI and ends with ERR-CLI-016. No code is added to the catalogue.
- The check of `--name` in the front-end stays, because it gives the user a usage error (ERR-CLI-003).
- Components: C021-COMP-005 (check), C021-COMP-001 (phase values and `--name`). Constraint: C021-CON-07.
