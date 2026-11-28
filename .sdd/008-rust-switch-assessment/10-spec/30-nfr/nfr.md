---
id: "C008-SPEC-NFR"
artifact: spec/nfr
change: "CHG-008"
phase: 10-spec
status: draft
id_block: { NFR: "101-899 by category, as in CHG-001: 3xx reliability, 4xx compatibility, 8xx licensing" }
---
# C008 — Non-functional requirements

The constitution's NFR defaults and the NFRs of the archived changes bind the shipped runtime, which CHG-008 does not
change (C008-CON-01). Two of them are references of the assessment report, not thresholds of the spike: the hook decision
time (≤ 300 ms p95, Node start-up included) and the path guard (0 false allows over at least 200 cases)
(`../10-context/current-state.md`). The thresholds of the four conclusions are criteria of the assessment report
(C008-REQ-401 to C008-REQ-406), not NFRs, so that a no-go meets the DoD (C008-CON-06; DOD-G-05). The NFRs below are the
spike's own qualities; all are `Delta: ADDED`. Terms: `../40-domain/glossary-delta.md`.

No NFR is set for the repeatability of the timings across bench sessions: no threshold exists, and the recorded Node
figures spread from about 145 to 224 ms on one machine (spec evidence E-35, `../evidence/spec-evidence.md`), so the
criteria compare configurations within one bench session (C008-REQ-203).

## 3. Reliability

### C008-NFR-301 — Parity driver fidelity on the Node arm
- **Category:** Reliability / functional correctness
- **Statement:** WHEN the parity driver runs the Node arm over the guard corpora on REF-WIN, THE parity driver SHALL keep the differing decisions within the threshold.
- **Metric:** differing decisions in the parity result of the Node arm without the compile cache, error readings included (glossary delta)
- **Threshold:** 0 over every applicable case on REF-WIN
- **Method:** one run of the parity driver (C008-REQ-106 to C008-REQ-112) with the Node arm, its `sdd.mjs` built from the comparison commit, at which the in-process corpus tests pass
- **Environment:** REF-WIN
- **Rationale:** C008-CON-03 (the corpora are the single reference). The in-process tests decide every applicable case as the corpus records it (spec evidence E-23, E-25), so a differing decision of the Node arm means that the driver or the process boundary changes a decision, and the parity results of the Bun arm and the Rust guard, which the safety gates read (C008-REQ-402), could not be trusted. Unlike the Rust guard's parity (Q-parity-01), this threshold binds the DoD: it checks the driver, not an arm
- **Components:** C008-COMP-006
- **DoD:** C008-DOD-013

## 4. Compatibility

### C008-NFR-401 — Shipped runtime unchanged by the spike
- **Category:** Compatibility / co-existence
- **Statement:** WHILE CHG-008 is implemented, THE spike SHALL keep the changes to the shipped runtime within the threshold.
- **Metric:** files under `src/`, `plugins/` and `scripts/`, and the file `package.json`, that a commit of a CHG-008 task changes (a commit whose message starts with a C008 task ID; constitution, Language & conventions)
- **Threshold:** 0 files
- **Method:** `git log --name-only` over the commits of the CHG-008 tasks, filtered by these paths, at the end of implementation
- **Environment:** the repository
- **Rationale:** C008-CON-01, C008-NG-03: `src/`, the plugins with `hooks.json` and `.mcp.json`, and the npm package, which `scripts/` builds from `src/` (ideation survey §6, `../../00-ideation/evidence/baseline-survey.md`); C008-CON-02 (the crate in a folder of its own); the Bun arm compiles `src/cli.ts` as it is (C008-REQ-201)
- **Components:** the new components that C008-CON-08 binds: C008-COMP-001, C008-COMP-003, C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010, C008-COMP-011, C008-COMP-013
- **DoD:** C008-DOD-014

## 8. Licensing

### C008-NFR-801 — Licences of the linked crates
- **Category:** Compliance
- **Statement:** WHEN the spike builds the Rust guard or the Rust sdd-mcp server for a platform target, THE spike SHALL keep the linked crates outside the licence allowlist within the threshold.
- **Metric:** linked crates (glossary delta) of the release build whose SPDX licence expression cannot be satisfied with the licences of the constitution's allowlist (MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0, 0BSD), per platform target; build-only crates are listed in the effort record (C008-REQ-118) and not counted
- **Threshold:** 0 on each platform target built
- **Method:** licence check over the resolved dependency graph of each release build (`cargo metadata` for the platform target, normal dependencies), for example with `cargo-deny`; the effort record gives the result
- **Environment:** the runner builds of the six platform targets (C008-REQ-209)
- **Rationale:** constitution, Forbidden technologies (licence allowlist of bundled packages; C001-REQ-1114). A Rust binary carries its linked crates as `sdd.mjs` carries its bundled packages, so the sizes and the effort that the spike measures hold for a binary that a migration could ship. C008-AS-04 leaves the crate outside the constitution's code rules; this NFR applies the allowlist to it as evidence for a migration
- **Components:** C008-COMP-008, C008-COMP-010
- **DoD:** C008-DOD-015
