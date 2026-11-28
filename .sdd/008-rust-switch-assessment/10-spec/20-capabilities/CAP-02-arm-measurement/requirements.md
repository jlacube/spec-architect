---
id: "C008-CAP-02"
artifact: spec/requirements
change: "CHG-008"
phase: 10-spec
status: draft
capability: "Measurement of the arms"
---
# C008-CAP-02 — Requirements

Terms: `../../40-domain/glossary-delta.md` (configuration, bench session, bench input, warm run, cold run, fresh copy,
refused timing record, platform target, runner). Evidence: "spec evidence E-nn" is `../../evidence/spec-evidence.md`.
Every requirement is ADDED (`../../10-context/current-state.md`). The speed figures are inputs of the assessment report;
the thresholds that turn them into a conclusion are criteria of C008-CAP-04, not NFRs (C008-CON-06). Components:
`../../60-architecture/architecture.md` §2. Acceptance: `acceptance.md`.

### C008-REQ-201 — Bun arm built from the CLI entry, unchanged
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike SHALL build the Bun arm with `bun build --compile` from `src/cli.ts` at the commit from which the Node arm's `sdd.mjs` was built, with no file under `src/` changed for the build.
- **Rationale:** ideation §8 bullet 4 (no separate guard entry exists); C008-CON-01; Q-bunarm-01; C008-DEC-001 (the single executable stays measured). The same commit, the comparison commit (C008-ERR-013), makes the two TypeScript arms run the same source.
- **Stories:** C008-US-201
- **Components:** C008-COMP-003
- **Priority:** Must
- **Acceptance:** C008-AC-201.1

### C008-REQ-202 — A Bun failure does not stop the spike
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the Bun arm fails to build on REF-WIN or fails a case of the guard corpora, THEN THE spike SHALL complete the measures of the Node arm and the Rust guard.
- **Rationale:** ideation §9 row 4 (Bun failures are findings, not blockers); a failed case appears in the parity result (C008-REQ-112), a failed build as a platform target not built (C008-REQ-211), and both in the report (C008-REQ-410). Either fails the Bun arm's safety gates (C008-REQ-402; Q-gates-01), which rules out single-executable go and leaves the other conclusions open. No source change makes the Bun arm pass (C008-US-201, Out of scope; C008-REQ-201).
- **Stories:** C008-US-201
- **Components:** C008-COMP-003
- **Priority:** Must
- **Acceptance:** C008-AC-202.1

### C008-REQ-203 — Four configurations in one bench session
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the spike bench measures warm runs on REF-WIN, THE spike bench SHALL time the four configurations in one bench session with Defender real-time protection on.
- **Rationale:** the recorded Node figures spread from about 145 to 224 ms over sessions and Node versions on the same machine (spec evidence E-35), so only figures of one session compare; C008-CON-04; ideation §4.1 item 2, §8 bullet 5. The speed bars read this session (C008-REQ-403, C008-REQ-404).
- **Stories:** C008-US-202
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-203.1

### C008-REQ-204 — Warm-run method
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike bench SHALL time each warm run as the wall-clock time of one spawned process from before its start to its end, over the eight bench inputs in rotation, with one warm-up run and at least 50 timed warm runs per configuration.
- **Rationale:** the method of the existing guard figure (spec evidence E-33: whole process, Node start-up and standard input included, the repository as working folder), so that the Node figures compare with the recorded ones; C008-DEC-002 consequences (at least 50 runs). The bench inputs are those of `bench/guards.mjs` (glossary delta).
- **Stories:** C008-US-202
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-204.1

### C008-REQ-205 — Compile-cache configuration
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the configuration is the Node arm with the compile cache, THE spike bench SHALL start each of its runs with the environment variable `NODE_COMPILE_CACHE` naming a cache folder of that configuration, with no change to `sdd.mjs`.
- **Rationale:** C008-R-003 (the variable switches the cache on without a code change; the API needs Node 22.8.0 or later, low confidence); C008-CON-01; REF-WIN runs Node v22.13.0 (spec evidence E-35). The warm-up run fills the cache, so the warm runs read it; a cold run starts with an empty cache (glossary delta, fresh copy). The other configurations run without the variable (C008-REQ-214). A cache that does not engage refuses the configuration's warm record (C008-ERR-008); as that record is the reference of both speed bars, the report generator then stops until the session is redone (C008-ERR-012; Q-refused-01), and the strict bench test C008-TS-210 shows that the cache engages on REF-WIN's Node.
- **Stories:** C008-US-202
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-205.1

### C008-REQ-206 — Timing record
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the spike bench finishes the warm runs or the cold runs of a configuration, THE spike bench SHALL write a timing record with the configuration, the kind of run, the identifier of its bench session, the p50 and the p95 (nearest rank), every run time, the machine (operating system, processor, cores, memory), the versions of Node, Bun and the Rust toolchain, the state of Defender real-time protection and of Smart App Control, the commit of each arm, and, for cold runs, how the fresh copies were made.
- **Rationale:** `bench/lib.mjs` records the machine and the Node version with each result (spec evidence E-34); ideation §4.1 item 2 (the report names the Node version); the figures trace back to their runs (C008-REQ-407). The session identifier lets the report check that the speed bars compare records of one session (C008-REQ-203; C008-ERR-012).
- **Stories:** C008-US-202, C008-US-203, C008-US-205
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-206.1

### C008-REQ-207 — Cold runs on 50 fresh copies
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the spike bench measures cold runs on REF-WIN, THE spike bench SHALL time the cold run of 50 fresh copies of each configuration, with Defender real-time protection on and the bench inputs of the warm runs in rotation.
- **Rationale:** Q-coldstart-01 ("50 each": 200 cold runs over four configurations); ideation §4.1 item 2, §9 row 2; a plugin is copied into a new cache folder at every version (C008-R-001 §A), so its files are new at each update. The copies have the same content: the figure is the first run of a new file, not of a new build (C008-US-203).
- **Stories:** C008-US-203
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-207.1

### C008-REQ-208 — Fresh copies deleted
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the cold run of a fresh copy has ended, THE spike bench SHALL delete that copy and, for the compile-cache configuration, its cache folder.
- **Rationale:** Q-coldstart-01 ("each copy deleted after its run"); 50 copies of the Bun executable would take several gigabytes at the 75 to 110 MB per platform that C008-OA-001 estimates. A deletion that fails: C008-REQ-213.
- **Stories:** C008-US-203
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-208.1

### C008-REQ-209 — Builds on the six platform targets
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike SHALL build the Rust guard and the Bun arm for each of the six platform targets on the runner of that platform target.
- **Rationale:** ideation §4.1 item 4, §8 bullet 7; runner labels and Rust target tiers: C008-R-002; free runners on the public repository (Q-repo-01; C008-CON-04).
- **Stories:** C008-US-204, C008-US-201
- **Components:** C008-COMP-008
- **Priority:** Must
- **Acceptance:** C008-AC-209.1

### C008-REQ-210 — Size record per platform target
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a build of the Rust guard or of the Bun arm for a platform target succeeds, THE spike SHALL record the size in bytes of the built executable with the platform target, the runner label, the toolchain version and the build settings.
- **Rationale:** ideation §4.1 item 4; packaging routes and GitHub file-size limits: C008-R-001 §C, §D; Q-packaging-01. The build settings (for the Rust guard its release profile, for the Bun arm the options of `bun build`) decide the size. The Bun size is the open packaging input of the single-executable route (C008-OA-001).
- **Stories:** C008-US-204
- **Components:** C008-COMP-008
- **Priority:** Must
- **Acceptance:** C008-AC-210.1

### C008-REQ-211 — A platform target that does not build
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the build of the Rust guard or of the Bun arm fails for a platform target, THEN THE spike SHALL record the platform target as not built for that arm, with the build's error message.
- **Rationale:** C008-US-204 (a target that does not build is recorded as such); C008-R-002 (target tiers); the report gives it (C008-REQ-407). The arm then has no parity result for that platform target and fails its safety gates (C008-REQ-402; Q-gates-01): a go ships to the six platform targets.
- **Stories:** C008-US-204
- **Components:** C008-COMP-008
- **Priority:** Must
- **Acceptance:** C008-AC-211.1

### C008-REQ-212 — Warm runs on the runners
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the Rust guard or the Bun arm has been built for a platform target other than Windows x64, THE spike bench SHALL time the warm runs of every configuration that runs on that platform target's runner, by the method of C008-REQ-204.
- **Rationale:** ideation §8 bullet 7; C008-AS-02 (a second view if REF-WIN is not representative). The decision figures stay those of REF-WIN (C008-CON-04; C008-REQ-403, C008-REQ-404).
- **Stories:** C008-US-205
- **Components:** C008-COMP-007, C008-COMP-008
- **Priority:** Should
- **Acceptance:** C008-AC-212.1

### C008-REQ-213 — A fresh copy that cannot be deleted
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the deletion of a fresh copy or of its compile-cache folder fails, THEN THE spike bench SHALL attempt it again before the next cold run starts and after the last cold run of the configuration, and list in the cold timing record each path that still exists after the last attempt, with the error.
- **Rationale:** C008-REQ-208 (each copy deleted after its run): no copy is left behind without a record. A copy left takes disk space (C008-REQ-208) and shows in the listing of C008-DOD-016; the timing record states how the copies were made and removed (C008-REQ-206).
- **Stories:** C008-US-203
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-213.1

### C008-REQ-214 — Variables removed from the environment of each run
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE spike bench SHALL start each run with `SDD_DEBUG` and `SDD_TEST_FAULT` removed from the environment that the bench inherits, and, for every configuration other than the Node arm with the compile cache, with `NODE_COMPILE_CACHE` removed as well.
- **Rationale:** an inherited `NODE_COMPILE_CACHE` would switch the cache on for the Node arm without the compile cache (C008-R-003), whose figures would then no longer be those of a run without it. C008-REQ-205 sets the variable for the compile-cache configuration only, so the variable and the arm descriptor are the only differences between configurations (C008-COMP-007). `SDD_DEBUG` makes the Node and Bun arms write trace lines to standard error (spec evidence E-32; C008-IF-001 Output), which adds time to their runs and not to the Rust guard's; `SDD_TEST_FAULT` would force the Rust guard's exit 3 (C008-REQ-120), which the bench would refuse (C008-ERR-007). The precedent `runBundled` removes both (spec evidence E-27, E-32), as the parity driver does (C008-REQ-108). Applies to warm and cold runs; the timing record lists the variables removed (C008-IF-004 `removed_env`).
- **Stories:** C008-US-202, C008-US-203
- **Components:** C008-COMP-007
- **Priority:** Must
- **Acceptance:** C008-AC-214.1
