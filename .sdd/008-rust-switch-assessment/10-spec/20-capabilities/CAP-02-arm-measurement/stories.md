---
id: "C008-CAP-02"
artifact: spec/stories
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Measurement of the arms"
id_block: { US: 201-299, REQ: 201-299, TS: 201-299 }
---
# C008-CAP-02 — Measurement of the arms: user stories

The Bun-compiled arm and the measures that compare the arms: warm and cold timings on REF-WIN, binary sizes on six
targets, and runner timings as a second view. Scope: `../../10-context/scope.md`; current code and evidence references:
`../../10-context/current-state.md`.

### C008-US-201 — A Bun-compiled arm without source changes
- **As a** P-01 spec owner and maintainer
- **I want** the existing CLI entry `src/cli.ts` compiled unchanged with `bun build --compile` into one executable, whose `guard-path` and `guard-bash` commands form the Bun arm
- **So that** the single-executable route is measured on the same corpora and with the same timings as the Rust port
- **Value / outcome:** C008-GOAL-01 (the single-executable go is one of the four conclusions), C008-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-02
- **Context & notes:** Q-bunarm-01; C008-DEC-001 (the single executable stays measured); C008-OA-001 (the route the analysis recommended); ideation §8 bullet 4 (no separate guard entry exists); C008-CON-01 (no source change). Its run over the corpora with the driver of C008-US-102 shows whether Bun's Node compatibility holds for the guard code on Windows; a failure is a finding of the report, not a blocker of the spike (ideation §9 row 4). A differing case, or a platform target for which it does not build, fails its safety gates and so rules out single-executable go (Q-gates-01; C008-US-401).
- **Out of scope:** source changes that would make Bun pass.
- **Requirements:** C008-REQ-201, C008-REQ-202, C008-REQ-209, C008-REQ-113
- **Traces to:** ideation §8 bullet 4, §9 row 4; C008-DEC-002

### C008-US-202 — Warm-run timings of each arm on REF-WIN
- **As a** P-01 spec owner and maintainer
- **I want** the p50 and p95 whole-process time of the guard over at least 50 warm runs on REF-WIN with Defender on, for four configurations: Node with `sdd.mjs` without the compile cache, Node with the compile cache, the Bun arm and the Rust guard
- **So that** I know what each route gains per guarded call on the reference machine, beside the cheaper compile-cache lever
- **Value / outcome:** C008-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C008-CAP-02
- **Context & notes:** The method of the existing guard figure (spec evidence E-33: spawned process timed from before the spawn to its return, eight hook inputs in rotation, one warm-up run, 50 timed runs, nearest-rank p95). The recorded Node figures spread from about 145 to 224 ms and were taken on another Node version (spec evidence E-35), so all four configurations are timed in the same session, and the report names the Node version (ideation §4.1 item 2). The compile cache needs Node 22.8.0 or later (C008-R-003, low confidence). The machine and versions are recorded with each result, as `bench/lib.mjs` does today (spec evidence E-34), with the identifier of the bench session. Only the compile-cache configuration runs with `NODE_COMPILE_CACHE`, an inherited value included (C008-REQ-214).
- **Requirements:** C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-214
- **Traces to:** ideation §4.1 item 2, §8 bullets 5 and 7; C008-DEC-002 consequences; C008-R-003

### C008-US-203 — Cold-run timings on fresh copies
- **As a** P-01 spec owner and maintainer
- **I want** the time of the first run of each configuration after its executable file is written or copied, repeated over 50 fresh copies (Q-coldstart-01) on REF-WIN with Defender on
- **So that** the cost of the first run of a new file, which every plugin install and update meets, is known apart from the warm figure
- **Value / outcome:** C008-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C008-CAP-02
- **Context & notes:** Ideation §4.1 item 2 (cold runs); §9 row 2 (Defender or SmartScreen can hide the gain). A plugin is copied into a new cache folder at every version (C008-R-001 §A), so its files are new at each update. The copies have the same content, so the figure is the first run of a new file, not of a new build. Fresh copy and cold run, the Node configurations included: glossary delta. Each copy is deleted after its run; a copy that cannot be deleted is retried and recorded, never left silently (C008-REQ-213).
- **Requirements:** C008-REQ-206, C008-REQ-207, C008-REQ-208, C008-REQ-213, C008-REQ-214
- **Traces to:** ideation §4.1 item 2, §9 row 2, §11 (sample size)

### C008-US-204 — Binary size per target
- **As a** P-01 spec owner and maintainer
- **I want** the size of the Rust guard binary and of the Bun executable for each of the six targets (Windows x64 and arm64, macOS x64 and arm64, Linux x64 and arm64), built on GitHub-hosted runners
- **So that** the packaging cost of each route, as a download or inside the plugin, is known per platform
- **Value / outcome:** C008-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C008-CAP-02
- **Context & notes:** Ideation §4.1 item 4; runner labels and Rust target tiers: C008-R-002; packaging routes and GitHub file-size limits: C008-R-001 §C, §D; Q-packaging-01 (a one-time download is acceptable). The Bun size is the open packaging input of the single-executable route (C008-OA-001 gives an unmeasured 75 to 110 MB per platform). A target that does not build is recorded as such, and the arm then fails its safety gates, since a go ships to all six (Q-gates-01). "Target" here is a platform target (glossary delta).
- **Requirements:** C008-REQ-209, C008-REQ-210, C008-REQ-211
- **Traces to:** ideation §4.1 item 4, §8 bullet 7; Q-repo-01

### C008-US-205 — Timings on GitHub-hosted runners
- **As a** P-01 spec owner and maintainer
- **I want** the warm-run timings of C008-US-202 repeated on the GitHub-hosted runners of the five other targets
- **So that** the report has a second view of the speed figures beside REF-WIN
- **Value / outcome:** C008-GOAL-02
- **Priority:** Should · **Size hint:** S · **Capability:** C008-CAP-02
- **Context & notes:** Ideation §8 bullet 7; C008-AS-02 (runner figures give a second view if REF-WIN is not representative). The decision figures stay those of REF-WIN (C008-CON-04).
- **Requirements:** C008-REQ-212, C008-REQ-206
- **Traces to:** ideation §8 bullet 7, §10 row 2
