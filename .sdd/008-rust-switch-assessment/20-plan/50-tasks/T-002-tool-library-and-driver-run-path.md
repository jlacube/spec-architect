---
id: "C008-T-002"
title: "Shared tool library and parity driver run path"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-01"
status: todo
depends_on: [C008-T-001]
implements: [C008-REQ-106, C008-REQ-107, C008-REQ-108, C008-REQ-109, C008-REQ-110, C008-REQ-112]
satisfies_ac: [C008-AC-106.1, C008-AC-107.1, C008-AC-108.1, C008-AC-109.1, C008-AC-110.1, C008-AC-112.1]
verified_by: [C008-TC-121, C008-TC-122, C008-TC-123, C008-TC-124, C008-TC-125, C008-TC-126, C008-TC-127, C008-TC-128, C008-TC-129, C008-TC-130, C008-TC-131, C008-TC-132, C008-TC-133, C008-TC-135, C008-TC-137, C008-TC-138, C008-TC-150, C008-TC-152]
components: [C008-COMP-006, C008-COMP-004]
risk_refs: [C008-RISK-018]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-002 — Shared tool library and parity driver run path

## Intent

Write `spikes/c008/tools/lib/`, the one code path of C008-CON-09 that the parity driver, the Rust guard test suite and
the spike bench share, and the parity driver from its checks to its parity result (C008-REQ-106 to C008-REQ-110,
C008-REQ-112; flow F2 of `10-spec/60-architecture/architecture.md`). The driver imports `tests/guards/fixture.ts`
unchanged and reproduces the shell fixture and `bashHookInput` of `tests/guards/bash-corpus.test.ts` lines 28-55 without
importing that file (C008-COMP-006). The commit check, the hard cleanup cases and the whole-corpus checks follow in
C008-T-003.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/lib/arm.ts` | arm descriptor (C008-IF-010) read and checked: kind, executable or `sdd.mjs`, `source_commit`, versions; C008-ERR-005 |
| add | `spikes/c008/tools/lib/corpus.ts` | both corpora loaded through `loadCorpus` and `loadBashCorpus`, checked against C008-IF-002; C008-ERR-003 |
| add | `spikes/c008/tools/lib/fixtures.ts` | path fixture by `buildFixture`, shell fixture by the rules of `tests/guards/bash-corpus.test.ts:46-55`, hook inputs by `hookInput` and by the rules of `bashHookInput`, raw stdin passed as written; C008-ERR-006; removal of the fixture base at the end of every run |
| add | `spikes/c008/tools/lib/spawn.ts` | one process per start: arguments, working folder, standard input written whole then closed, both streams captured, 60 s limit that ends the process tree (on Windows the tree, not the direct child only) |
| add | `spikes/c008/tools/lib/env.ts` | case environment: the parent's without `SDD_DEBUG` and `SDD_TEST_FAULT`, the case's `env` object applied, null removing (C008-REQ-108) |
| add | `spikes/c008/tools/lib/reading.ts` | reading of C008-REQ-109: allow, deny with rule code, or error; streams of an error reading cut to 2,000 characters (C008-IF-003) |
| add | `spikes/c008/tools/lib/roots.ts`, `spikes/c008/tools/lib/record.ts` | named roots `<repo>`, `<tmp>`, `<home>`; the change folder found at run time: `.sdd/008-rust-switch-assessment/`, or `.sdd/_archive/008-rust-switch-assessment/` when the first is absent, so that the tools that read the spec (C008-T-004, C008-T-012) still run on `main` after `sdd archive 008` (C008-T-037); record writer with LF only and SHA-256 of the written bytes |
| add | `spikes/c008/tools/parity/run.ts` | driver entry with the options of `10-strategy.md` §1 rule 12: checks, fixtures, the case loop with "not run" by platform rule or `requires`, comparison with the expectation, and the parity result of C008-IF-003 (arm and versions, platform target, commit, counts, differing cases, cases not run); exit 0 whatever the readings |
| add | `spikes/c008/tools/test/support/` | stub arm script (logs process ID, arguments, working folder, environment and standard input; ends as configured per case; prints a version on `--version`), builder of the test corpora P1 to P5 and S1 to S3 in a temporary Git repository at commit K (C008-CAP-01 acceptance, Shared terms) |
| add | `spikes/c008/tools/test/driver-run.test.ts` | driver tests of the TS IDs in `verified_by`, one case per Examples row, names starting with the TS ID |

## Preconditions

- C008-T-001 done. Node v22.13.0 on REF-WIN, or the version then installed; the README records it.

## Step outline (no production code)

1. Write the library modules in the order of the table; each is erasable TypeScript run by type stripping
   (C008-ADR-002). The library depends on `node:` modules and the closure of `tests/guards/fixture.ts` only.
2. Write the driver: check the arm descriptor, load and check the corpora, build both fixtures, then per case either
   record "not run" with its rule or start one process in the case's guard form with the repository root as working
   folder (C008-REQ-106, C008-REQ-107); read it, compare it with the case's expectation for the platform, and write the
   parity result; remove the fixture base in every outcome.
3. Write the stub arm and the test-corpora builder; the stub reads its behaviour per case from a file that the test
   writes.
4. Write the driver tests. C008-TS-124 to C008-TS-126 use the repository's corpora at the HEAD of a dev worktree until
   commit C exists; C008-T-024 runs them again at commit C. C008-TS-132 and C008-TS-133 take about two minutes each and
   stay in the suite.
5. Run the spike's test command filtered to these TS IDs on REF-WIN; log the hours; commit by path.

## Verification

- `node node_modules/typescript/bin/tsc -p spikes/c008/tools/tsconfig.json`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-1(2[1-9]|3[0-35-8]|5[02])" "spikes/c008/tools/test/**/*.test.ts"`
- After the run, no stub process is running (`tasklist` filtered by the stub's name)

## Done when

- [ ] The driver tests of C008-TS-121 to C008-TS-133, C008-TS-135, C008-TS-137, C008-TS-138, C008-TS-150 and C008-TS-152 pass on REF-WIN, each Examples row a case
- [ ] Every parity result that the tests write is valid against C008-IF-003
- [ ] No file under `tests/guards/` changed; `tests/guards/bash-corpus.test.ts` is not imported
- [ ] Progress reported
