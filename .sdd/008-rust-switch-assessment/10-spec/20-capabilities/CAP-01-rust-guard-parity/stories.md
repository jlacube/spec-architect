---
id: "C008-CAP-01"
artifact: spec/stories
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Rust guard spike and parity"
id_block: { US: 101-199, REQ: 101-199, TS: 101-199 }
---
# C008-CAP-01 — Rust guard spike and parity: user stories

The Rust port of the path guard and the bash guard, the process-level driver that runs the guard corpora against every
arm, and the record of what the port took. Scope: `../../10-context/scope.md`; current code and evidence references:
`../../10-context/current-state.md`.

### C008-US-101 — A Rust guard that answers the hook like the TypeScript guard
- **As a** P-01 spec owner and maintainer
- **I want** a Rust binary that reads the same hook input as `sdd guard-path` and `sdd guard-bash` and gives the same decision output
- **So that** a host could launch it in place of `node sdd.mjs`, and the spike measures a real first piece of a rewrite
- **Value / outcome:** C008-GOAL-02, C008-GOAL-03, C008-GOAL-04
- **Priority:** Must · **Size hint:** L · **Capability:** C008-CAP-01
- **Context & notes:** C008-DEC-001 (the guard is the first piece of the working route); C008-DEC-002 (path and bash guard, the 969 lines of ideation survey §8.1). The Claude Code form it reproduces: spec evidence E-1 to E-12. Its own Cargo crate outside `src/` (C008-CON-02, C008-AS-04). Fidelity risk: the Windows path rules (ideation survey E-15; ideation §9 row 1). It replaces `sdd guard-path` and `sdd guard-bash` only (Q-scope-01, which settles Q-entry-01); the Copilot CLI probes use a hand-wired hook command (C008-REQ-301). Exact parity is the target of the port: a case it misses at the end of the spike is a finding of the report that rules out a go for the Rust guard, not a failure of the change (Q-parity-01; C008-CON-06). The fault seam serves the Rust guard tests only (C008-REQ-120).
- **Out of scope:** the Copilot form `sdd hook guard --host copilot` (spec evidence E-13 to E-16; Q-scope-01); the post-write, session-start and SubagentStop hooks; an export of the guard's rule data for the OpenCode permission generator (ideation survey E-25).
- **Requirements:** C008-REQ-101, C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420
- **Traces to:** ideation §5 (in scope), §8 bullets 1 and 2; Q-spike-01

### C008-US-102 — One process-level driver for every arm
- **As a** P-01 spec owner and maintainer
- **I want** a driver that runs each case of the two JSON guard corpora as a separate process of a chosen arm, with the case's hook input on standard input, and records that arm's decision for each case
- **So that** the Node, Bun and Rust arms are judged on the same cases through the same process boundary that a host uses
- **Value / outcome:** C008-GOAL-03
- **Priority:** Must · **Size hint:** M · **Capability:** C008-CAP-01
- **Context & notes:** Ideation §8 bullet 3; C008-CON-03 (the corpora are the reference; the in-process tests stay). Corpus shape, fixture and environment stubs: spec evidence E-18 to E-24; the fixture builder is reusable and a case's environment stub must reach the child process (spec evidence E-22, E-24). Precedents for spawning a guard: spec evidence E-26 (Copilot form only), E-27 (single cases of the Claude Code form). Arms: Node with `sdd.mjs`, the Bun arm (C008-US-201), the Rust guard (C008-US-101). The driver runs only on corpora committed at the commit it names (C008-REQ-121) and gives every arm the same working folder (C008-REQ-107).
- **Requirements:** C008-REQ-106, C008-REQ-107, C008-REQ-108, C008-REQ-109, C008-REQ-110, C008-REQ-111, C008-REQ-113, C008-REQ-121
- **Traces to:** ideation §8 bullet 3; C008-DEC-002 consequences

### C008-US-103 — Parity result of the Rust guard
- **As a** P-01 spec owner and maintainer
- **I want** the Rust guard's result over every applicable corpus case: the number of decisions that differ from the TypeScript guard's, the number of false allows among them, and the list of the differing cases
- **So that** the report can tell whether the port keeps the guard's safety bar
- **Value / outcome:** C008-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-01
- **Context & notes:** Target: zero differing decisions and zero false allows (ideation §4.1 item 3; constitution NFR default "Path guard"); a false allow is a case that the TypeScript guard denies and the Rust guard allows. Cases that still differ at the end of the spike are listed in the report (ideation §9 row 1) as findings, not failures of the change: any differing decision rules out a go for the arm (C008-US-401; Q-parity-01). A shell case matches on decision and rule code, a path case on decision only (spec evidence E-18, E-23). Per-platform expectations and platform-bound fixtures (spec evidence E-18, E-22) make the result per platform: REF-WIN and the GitHub-hosted runners of the other targets (ideation §8 bullet 7); a platform target with no result because the arm did not build fails the arm's safety gates (Q-gates-01).
- **Requirements:** C008-REQ-112, C008-REQ-113, C008-REQ-114
- **Traces to:** ideation §4.1 item 3, §9 row 1; C008-DEC-002 consequences

### C008-US-104 — Effort and dependency record of the spike
- **As a** P-01 spec owner and maintainer
- **I want** the spike to record the hours spent, the lines of TypeScript ported and of Rust written, who wrote the code, and every crate pulled in with its version and licence
- **So that** the cost of a full port is extrapolated from measured figures (C008-US-403)
- **Value / outcome:** C008-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-01
- **Context & notes:** Measures of C008-DEC-002 consequences ("hours spent, lines ported and crates pulled in with their licences"). Lines are counted as the ideation survey counts them (non-empty lines; ideation survey header), so that they scale over its module sizes; the ported lines of each module stand beside the module's total (C008-REQ-116). Who wrote the code (P-01 by hand, an agent session under P-01's review, or both) is recorded because C008-AS-03 reads the hours as one fluent maintainer's effort; the plan sets the authoring mode and the record states it (Q-effort-02). The time box and the stop limit are set in 20-plan (C008-CON-07). The licence list is input for C001-REQ-1114 in a migration (`../../10-context/current-state.md`).
- **Requirements:** C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118
- **Traces to:** ideation §4.1 item 5; C008-DEC-002 consequences
