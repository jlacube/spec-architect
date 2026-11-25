---
id: "C007-SPEC-IF"
artifact: spec/interfaces-registry
change: "CHG-007"
phase: 10-spec
status: draft
---
# C007 — Interface registry

Interface added by CHG-007. The contracts of CHG-001, CHG-002, CHG-005 and CHG-006 stay in force, with the deltas below.
Components: `../60-architecture/architecture.md`.

| ID | Name | Kind | File | Provider | Consumers | REQs |
|---|---|---|---|---|---|---|
| C007-IF-01 | Plan demos and lite checkpoints | Conventions (Markdown) | `plan-demos.md` | C007-COMP-01 (writes the plan files), C007-COMP-02 and C007-COMP-05 (carry the form) | C007-COMP-03 (§4, when the parts are written and confirmed), C007-COMP-04 (§2 to §5, what its items use of them, in the words of the self-contained rubric), C007-COMP-06, C007-COMP-07, C007-COMP-08 (§6, hash unaffected), C007-COMP-09; P-01 at G3; P-02 (carrier tasks, evidence place) | C007-REQ-101, C007-REQ-102, C007-REQ-103, C007-REQ-107, C007-REQ-109, C007-REQ-110, C007-REQ-112, C007-REQ-113, C007-REQ-114, C007-REQ-115, C007-REQ-116, C007-REQ-117, C007-REQ-118, C007-REQ-119, C007-REQ-120, C007-REQ-121, C007-REQ-122, C007-REQ-123, C007-REQ-124, C007-REQ-125, C007-REQ-127, C007-REQ-203, C007-REQ-204, C007-REQ-205, C007-REQ-301, C007-REQ-302 |

Error and rule codes: `errors.md`.

## Deltas to the contracts in force

The archived contract files are not edited; the delta is stated here or where the last column says.

| Part | Contract | Delta | Stated in |
|---|---|---|---|
| §3, line of `20-plan/plan.md` | C001-IF-06 | checkpoint table, optional `Try it` | C007-IF-01 §11 |
| §3, body sections of a task | C001-IF-03 | demo-run step, demo-run entry, optional `Try it` line | C007-IF-01 §11 |
| §2.2, table of "Caps above 0.50 USD" | C002-IF-010 | three cap exceptions | below |

**No delta to C001-IF-04.** Its §2 gives the global items of the constitution their form, `DOD-G-<nn>`, and their place. C007-IF-01
§2.4 (rule 6) reads that form in the `Scenarios` cell of a demo table and nowhere else; the model's IDs and TR-12 stay as they are
(C007-CON-07). The row of a feature milestone holds it beside its TS IDs only, that of a release or close milestone also alone or
in a mix (C007-IF-01 §2.2). That a global item counts as a DoD ID there is the conductor's reading of Q-reldemo-01 (C007-IF-01
§13).

**Cap exceptions of the planner eval cases** (C007-NFR-101). The session cap was 1.00 USD first (P-01 answer to Q-early-02,
2026-11-23, "3 runs, cap 1.00 USD") and is 1.50 USD since P-01's answer of 2026-11-25 (`../questions-log.md`, "Revision
decision — 2026-11-25"). Session 1 of case F ran at 1.00 USD.
Each planner eval case is one case row of the Claude Code eval runner; the plan names its row ID and its case file. The rows
are entries of `CAP_EXCEPTIONS` in `evals/harness/caps.mjs`, in the form of the four rows that CHG-005 added (E-180). The test
that pins that list and its length, `tests/integration/cap06/cap-exceptions.test.ts`, follows
(`../60-architecture/architecture.md` §9.4).

| Row | Host | Auth | Row's own caps | Session cap | Rerun cap | Runs |
|---|---|---|---|---|---|---|
| planner eval case F | `claude-code` | `subscription` | 0.50 USD, 30 turns | 1.50 USD | none | every session of the case |
| planner eval case L | `claude-code` | `subscription` | 0.50 USD, 30 turns | 1.50 USD | none | every session of the case |
| planner eval case R | `claude-code` | `subscription` | 0.50 USD, 30 turns | 1.50 USD | none | every session of the case |

The match, the refusals and the meaning of a session cap are those of C002-IF-010 §2.2; no text of it but the table changes.
