---
id: "C008-T-014"
title: "Effort recorder"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-05"
status: todo
depends_on: [C008-T-009]
implements: [C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118, C008-NFR-801]
satisfies_ac: [C008-AC-115.1, C008-AC-116.1, C008-AC-117.1, C008-AC-118.1]
verified_by: [C008-TC-144, C008-TC-145, C008-TC-146, C008-TC-147, C008-TC-148]
components: [C008-COMP-010]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-014 — Effort recorder

## Intent

Write the effort recorder (flow F6): it sums the hours log by bucket with the authoring mode (C008-REQ-115,
C008-REQ-117), counts at a given commit the non-empty lines of each module of ideation survey §8.1 and of what the Rust
code reproduces from it, of `src/` and of the Rust product and test files, by the Grep count of the pattern "."
(C008-REQ-116), lists the linked and build-only crates of each binary with version and licence from the licence module of
C008-T-009, and merges the licence checks per platform target (C008-REQ-118, C008-NFR-801). It writes the effort record of
C008-IF-007.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/effort/hours.ts` | reader of `spikes/c008/records/hours-log.md`: sums per bucket and, for `rust_guard`, per part into `code`, `tests` and `parity_fixes` with their total (C008-IF-007); session and review lines added without deduction (`10-strategy.md` §1 rule 2; Q-hours-01); mode; `mcp_server` written exactly when the stretch record states a reached outcome ("completed" or "reached, not completed"), as the sum of the `mcp_server` lines, 0 when the log has none, and left out when it states "not reached" |
| add | `spikes/c008/tools/effort/stretch.ts` | reader of the stretch record named by `--stretch` (`spikes/c008/records/stretch-step.md`, C008-T-022): returns its outcome, one of "completed", "reached, not completed" or "not reached"; a missing record or another outcome is an error of the recorder |
| add | `spikes/c008/tools/effort/lines.ts` | line counts read from `git show <commit>:<path>`, so the working tree never enters the count; the counting rule stated in the record (C008-TS-146); ported lines per module from a list of the functions, constants and types that the Rust code reproduces; the server's product and test lines written with `mcp_server`, 0 when `spikes/c008/rust/rust-sdd-mcp/` does not exist at the commit |
| add | `spikes/c008/tools/effort/ported.ts` | the list of ported TypeScript items per module, with what each module ported in part does not reproduce (C008-TS-145); filled by C008-T-021 |
| add | `spikes/c008/tools/effort/run.ts` | entry with the options of `10-strategy.md` §1 rule 12; the stretch outcome read from `--stretch`; crates and licence checks merged from `--licence` |
| add | `spikes/c008/tools/test/effort.test.ts` | the five-line sample of C008-TS-146 counted 4; a fixture hours log with parallel sessions and a review line summed per bucket and part without deduction; a module whose ported lines would exceed its total refused; tests named "stretch" for: a "not reached" record (no `mcp_server`), a "completed" record, a "reached, not completed" record with a log that has no `mcp_server` line (`mcp_server` 0), and a reached record whose licence folder holds no server licence check (no server crates, no server licence check) |

## Preconditions

- C008-T-009 done.

## Step outline (no production code)

1. Write the hours reader against the format that C008-T-001 set; a line in an unknown bucket, a `rust_guard` line
   without a part, session lines of one session (same task, start and end) whose hours do not add up to end minus start within a quarter
   hour, or a
   header without the measuring rule is an error of the recorder, not a silent skip. The record's `hours.log` names the
   hours log, whose header states the measuring rule; C008-IF-007 has no field for the rule itself.
2. Write the line counter on `git show` of the commit; the seven module paths are those of C008-TS-145.
3. Write the stretch reader and the outcome rule: the stretch outcome comes from the stretch record, never from the
   presence of `mcp_server` lines, so a reached step that P-01 stopped before its first session still reads as reached
   (C008-TS-144 row "reached").
4. Write the crate merge: for `c008-rust-guard`, and for `c008-rust-sdd-mcp` when the server built, linked and
   build-only crates of all platform targets with their licence expressions; the licence check per binary and platform
   target taken from the files that the runner jobs wrote for the guard (C008-T-027) and, for the server, from
   `licence-c008-rust-sdd-mcp-windows-x64.json`. The server counts as built when the licence folder holds that file,
   which C008-T-024 writes only when the server built at commit C; a reached step whose server did not build, or has no
   code, gives no server crates and no server licence check (C008-DOD-015 "if built").
5. Write the tests; log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "effort|stretch|C008-TS-146" "spikes/c008/tools/test/**/*.test.ts"`

## Done when

- [ ] The effort tests pass on REF-WIN and an effort record written from fixtures is valid against C008-IF-007
- [ ] `mcp_server` is present exactly when the stretch record states a reached outcome, 0 included; the server's crates and licence check are present exactly when its licence check file is
- [ ] Progress reported
