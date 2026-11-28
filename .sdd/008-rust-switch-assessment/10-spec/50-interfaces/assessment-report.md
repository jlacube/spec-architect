---
id: "C008-IF-009"
artifact: spec/interface
change: "CHG-008"
phase: 10-spec
status: draft
kind: conventions
---
# C008-IF-009 — Assessment report and go/no-go record

The layout of the assessment report (C008-COMP-011) and of P-01's go/no-go record (C008-COMP-012). The figures and the
conclusion come from the assessment summary (C008-IF-008), which the report generator computes from the records
(C008-CON-10, C008-CON-11).

## §1 Files

| File | Written by | Content |
|---|---|---|
| Assessment report (Markdown) | the report generator renders the generated parts of §2 from the summary; the implementer (P-02) writes the written parts | §2 |
| Assessment summary (JSON, C008-IF-008) | the report generator | conditions, conclusion, effort, measured inputs, record list |
| Records (C008-IF-003 to C008-IF-007, C008-IF-011) | the spike tools and the implementer | measured inputs |
| Go/no-go record (Markdown) | the conductor, in P-01's words | §4 |

- The report, the summary and the records live in one folder of the repository outside `src/`, `plugins/` and
  `scripts/` (C008-CON-08) and are committed; 20-plan sets the folder (C008-US-402). Runner records are copied from the
  workflow artifacts into it, because artifacts expire.
- Architect agents write only inside `.sdd/` (constitution principle 3), so a go/no-go record that the conductor writes
  lives in the change folder; 20-plan sets its path.
- Paths in committed records and in the report are relative to a named root (`<repo>`, `<tmp>`, `<home>`), so that no
  absolute path of REF-WIN with the user's profile folder is published (the repository is public, Q-repo-01).

## §2 Report sections

In this order.

| § | Section | Content | Part | Requirements |
|---|---|---|---|---|
| 1 | Conclusion | The conclusion of the summary; for partial, the part that moves (`partial_moves`) | generated | C008-REQ-401, C008-REQ-406 |
| 2 | Conditions | One row per condition of each conclusion, in the order of C008-REQ-401: conclusion, condition, arm, measured value, threshold, holds, record paths. The parity row names the platform targets not built and, for the Rust guard, the failing guard test rows, each of which fails it (`../40-domain/state-machines.md` §3.1); the launch row the probes in which the arm did not start, the decisions not applied, and the Copilot CLI decisions not produced with their reasons (§3.2); the speed row a refused warm record of the arm with its code (§3.3) | generated | C008-REQ-402, C008-REQ-403, C008-REQ-404, C008-REQ-405, C008-REQ-408 |
| 3 | Measured inputs per arm | Parity results; the Rust guard's guard test record (rows, failing rows), or that it has none because the Rust guard did not build on REF-WIN; warm and cold p50 and p95 on REF-WIN; runner timings; size and build outcome per platform target; launch, fail-safe and security probe results, and for each probe not run the build record not built that stands in its place (C008-ERR-011); each with its record path; the versions of Node, Bun and the Rust toolchain | generated | C008-REQ-407 |
| 4 | Differing cases | Per native arm: case ID, platform, expected decision, reading; for the Rust guard, then each failing guard test row with its TS ID and Examples row, the outcome expected and the outcome observed. Findings of the spike, weighed in §2 (Q-parity-01) | generated | C008-REQ-409, C008-REQ-419 |
| 5 | Port cost | Extrapolated effort in hours and maintainer-weeks with its three inputs and the formula, or with 0 ported lines the statement that the effort has no figure because no line was ported (C008-REQ-418); the authoring mode beside it; then the test files that a full port rewrites and those that need only a new executable path, with their counts at the comparison commit and the search that counted them; other estimates may stand beside the figure, marked as such | generated (effort, mode), written (tests, other estimates) | C008-REQ-412, C008-REQ-413, C008-REQ-414, C008-REQ-418 |
| 6 | Rust soft spots and packaging routes | The soft spots of C008-R-002 and those found by the spike; for each native arm, the packaging routes of C008-R-001 that its measured sizes allow | written | C008-REQ-411 |
| 7 | Limits | The limits of C008-REQ-410, each in its own paragraph, the Bun failures with the platform targets not built per arm (generated list; a target not built also fails the arm's parity gate in §2, Q-gates-01); differences in deny message text after the rule code (C008-IF-001 Output) | written, with generated lists | C008-REQ-410 |
| 8 | Records | Every record read, with its path and SHA-256 (`inputs` of the summary) | generated | C008-REQ-407 |

## §3 Generated and written parts

1. A generated part reproduces the summary unchanged; generating the report again from the same records gives the
   same generated parts (C008-CON-11).
2. A written part cites figures by their summary field or record path and states no measured figure that is in
   neither (C008-CON-10).
3. The generator marks each generated part with an HTML comment naming the summary file and its SHA-256, so that a
   reviewer can check that no generated part was edited.

## §4 Go/no-go record

The form of the "Decided" table of C008-DEC-001, with the report's conclusion beside P-01's decision.

| Date | Decider | Words (verbatim) | Report | Report conclusion | Decided conclusion | Adopts or sets aside | Reason (verbatim) |
|---|---|---|---|---|---|---|---|

1. One row per decision. `Words` are P-01's words, unedited (C008-REQ-415). `Report` is the path of the assessment
   report and the SHA-256 of its summary.
2. `Decided conclusion` is one of Rust go, single-executable go, partial, no-go. `Adopts or sets aside` compares it with
   `Report conclusion` (C008-REQ-415).
3. `Reason` holds P-01's reason, in P-01's words, when the decision sets the report's conclusion aside, and is empty
   otherwise (C008-REQ-416).
4. When the decided conclusion is Rust go, single-executable go or partial, a second table follows (C008-REQ-417):

   | Item | Inherited under the decision | Note |
   |---|---|---|
   | Constitution amendment (C008-NG-05) | yes or no | |
   | Signing choice (C008-NG-04) | yes or no | |
   | Rust YAML crate (ideation §11) | yes or no | |
   | Guard rule data read by the OpenCode permission generator (ideation survey E-25) | yes or no | |

5. A no-go decision has no second table.
