---
id: "C004-CAP-05"
artifact: spec/stories
change: "CHG-004"
phase: 10-spec
status: draft
capability: "conductor"
id_block: { US: 501-599, REQ: 501-599, TS: 501-599 }
---
# C004-CAP-05 — conductor: user stories

Scoped briefs and fewer CLI calls by the specialists. Terms: `../../40-domain/glossary-delta.md`.

### C004-US-501 — Scoped briefs for fixes, alignments and re-reviews
- **As a** P-01 spec owner
- **I want** fix, alignment and re-review dispatches to get a generated input pack instead of the whole phase
- **So that** later dispatches stop reloading content that did not change
- **Value / outcome:** C004-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-05
- **Context & notes:** DEC-002; 80.9 % of the specialists' tokens go to loading content (ideation §2). First drafts read as today (C004-NG-01). Relied on only after the eval pair of C004-NFR-302 passes (DEC-002).
- **Requirements:** C004-REQ-501, C004-REQ-502
- **Traces to:** ideation §4.1 (G-3); DEC-002

### C004-US-502 — Fewer CLI calls by authors
- **As a** P-05 workspace agent
- **I want** to allocate my IDs in one call per type and run the phase lint once, after my last write
- **So that** a draft spends its time on writing, not on CLI calls
- **Value / outcome:** C004-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C004-CAP-05
- **Context & notes:** DEC-002; applies to first drafts too (ideation §5; critic CR-5: the rules stand in `sdd-conventions`, the author agents and further skills). The post-write quick lint stays (E-106).
- **Requirements:** C004-REQ-503, C004-REQ-504
- **Traces to:** ideation §4.1 (G-3)
