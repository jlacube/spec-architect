---
id: "C008-SPEC-IF"
artifact: spec/interfaces-registry
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — Interface registry

The interfaces of the spike. None is part of the shipped runtime (C008-CON-01): C008-IF-001 reproduces the existing
Claude Code guard forms, C008-IF-002 restates the existing corpus format, the others are records of the spike.
C008-IF-011 carries the Rust guard tests into the assessment report, so that a failing row is a finding that rules out a
go for the Rust guard, not a failure of the spike's run (Q-parity-01), and keeps the Node reference's reading of each
comparing row, so that a row whose fixed value the Node reference misses is refused as a defect of the row
(C008-ERR-014), not counted against the Rust guard. The JSON
Schemas are 2020-12 documents with `urn:sdd:c008:<name>` identifiers; the records reference the shared definitions of
C008-IF-010 by that identifier.

| ID | Name | Kind | File | Provider | Consumers | REQs |
|---|---|---|---|---|---|---|
| C008-IF-001 | Guard forms CLI contract | CLI | `guard-cli.md` | C008-COMP-001; the Node arm C008-COMP-002 (reference) and the Bun arm C008-COMP-003 meet it | C008-COMP-006, C008-COMP-007, C008-COMP-015, C008-COMP-009 (through the probe hosts) | C008-REQ-101, C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-109, C008-REQ-119, C008-REQ-120, C008-REQ-420 |
| C008-IF-002 | Guard corpus (parity driver input) | JSON document | `guard-corpus.schema.json` | C008-COMP-004 | C008-COMP-006 | C008-REQ-106, C008-REQ-107, C008-REQ-108, C008-REQ-112, C008-REQ-121 |
| C008-IF-003 | Parity result | JSON document | `parity-result.schema.json` | C008-COMP-006 | C008-COMP-011 | C008-REQ-109, C008-REQ-110, C008-REQ-112, C008-REQ-113, C008-REQ-114, C008-NFR-301 |
| C008-IF-004 | Timing record | JSON document | `timing-record.schema.json` | C008-COMP-007 | C008-COMP-011 | C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-207, C008-REQ-208, C008-REQ-212, C008-REQ-213, C008-REQ-214, C008-REQ-403, C008-REQ-404 |
| C008-IF-005 | Build record | JSON document | `build-record.schema.json` | C008-COMP-008 | C008-COMP-009, C008-COMP-011 | C008-REQ-201, C008-REQ-209, C008-REQ-210, C008-REQ-211 |
| C008-IF-006 | Probe record | JSON document | `probe-record.schema.json` | C008-COMP-009 | C008-COMP-011 | C008-REQ-302, C008-REQ-305, C008-REQ-307, C008-REQ-310, C008-REQ-311, C008-REQ-402 |
| C008-IF-007 | Effort record | JSON document | `effort-record.schema.json` | C008-COMP-010 | C008-COMP-011 | C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118, C008-REQ-418, C008-NFR-801 |
| C008-IF-008 | Assessment summary | JSON document | `assessment-summary.schema.json` | C008-COMP-011 | C008-COMP-012, P-01 | C008-REQ-401, C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-406, C008-REQ-407, C008-REQ-408, C008-REQ-409, C008-REQ-412, C008-REQ-414, C008-REQ-418, C008-REQ-419 |
| C008-IF-009 | Assessment report and go/no-go record | conventions | `assessment-report.md` | C008-COMP-011, C008-COMP-012 | P-01 | C008-REQ-406, C008-REQ-407, C008-REQ-410, C008-REQ-411, C008-REQ-413, C008-REQ-414, C008-REQ-415, C008-REQ-416, C008-REQ-417 |
| C008-IF-010 | Spike record common definitions | JSON document | `spike-common.schema.json` | C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010, C008-COMP-015 | C008-COMP-011 | C008-REQ-112, C008-REQ-206, C008-REQ-210, C008-REQ-407 |
| C008-IF-011 | Guard test record | JSON document | `guard-test-record.schema.json` | C008-COMP-015 | C008-COMP-011 | C008-REQ-101, C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420, C008-REQ-402, C008-REQ-419 |

## Interfaces defined elsewhere

- The sdd MCP server's tool contract, C002-IF-002: the Rust sdd-mcp server (C008-COMP-013) reproduces its `write_file`
  tool and its error result in the stretch step (C008-REQ-309); the TypeScript server C008-COMP-014 provides it.
- The hook protocols of the probe hosts (Claude Code command hooks, Copilot CLI hook entries): external, as documented
  in C008-R-001 §A and §B and observed by the probes (C008-REQ-302, C008-REQ-305).

Error codes of the spike: `errors.md`.
