---
id: "C008-T-017"
title: "JSON reader, ECMAScript strings and hook input"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-06"
status: todo
depends_on: [C008-T-016]
implements: [C008-REQ-101, C008-REQ-102]
satisfies_ac: [C008-AC-101.1, C008-AC-102.1]
verified_by: [C008-TC-102, C008-TC-108, C008-TC-120]
components: [C008-COMP-001]
risk_refs: [C008-RISK-016]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-017 — JSON reader, ECMAScript strings and hook input

## Intent

Port the reading of the hook input as the TypeScript guard reads it: the library's own iterative JSON reader with
`JSON.parse` semantics, strings that keep their UTF-16 meaning, the ECMAScript string functions the modules call, and the
port of `src/hooks/input.ts` (C008-ADR-004 items 2 and 3; C008-IF-001 Inputs). An empty, malformed or non-object input is
a deny with the form's rule code, never a fault (C008-REQ-101, C008-REQ-102; spec evidence E-6).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/rust/rust-guard/src/json.rs` | reader: white space tab, line feed, carriage return and space only (a byte-order mark is an error), no depth limit, last duplicate key wins, any JSON number, lone surrogate escapes kept |
| add | `spikes/c008/rust/rust-guard/src/js_string.rs` | UTF-16 string type with `slice` lengths, ECMAScript `trim` and full-Unicode `toLowerCase`, U+FFFD only where Node converts (file-system call, output) |
| add | `spikes/c008/rust/rust-guard/src/input.rs` | port of `parseHookInput` and `isArchitectAgent` of `src/hooks/input.ts` |
| modify | `spikes/c008/rust/rust-guard/src/main.rs` | malformed input of each form answered with the form's deny |
| modify | `spikes/c008/tools/effort/ported.ts` | the items of `hooks/input.ts` ported |

## Preconditions

- C008-T-016 done.

## Step outline (no production code)

1. Write the reader against `#[cfg(test)]` unit tests drawn from the `JSON.parse` behaviours of C008-ADR-004 item 2;
   the unit tests are development aids whose lines count as Rust test lines (C008-ADR-003 item 6).
2. Write the string type and the functions the seven modules call; only those.
3. Port `src/hooks/input.ts`; read the module at the HEAD of a dev worktree, not in the main working tree, whose
   CHG-004 edits are uncommitted.
4. Run the suite with `--only` on C008-TS-102, C008-TS-108 and C008-TS-120; rows 4 to 6 of C008-TS-108 may wait for the
   bash decision of C008-T-020.
5. Add the ported items to `ported.ts`; log the hours; commit by path.

## Verification

- `cargo test --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <Rust guard descriptor> --node <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev --only C008-TS-102` (and `C008-TS-108`, `C008-TS-120`)
- After an early end of the port (`10-strategy.md` §1 rule 1): the task report marks each command above that failed or was not run

## Done when

- [ ] The rows of C008-TS-102 and C008-TS-120 and rows 1 to 3 of C008-TS-108 pass in `--only` runs on REF-WIN, or each failing row is listed in the task report
- [ ] Or, when the port ended by the 90-hour stop or by P-01 while this task was open: the closing session of `10-strategy.md` §1 rule 1 (Early end of the port) listed in the task report each item above that does not hold, as a finding or as not run, and set the task `done` with the reason
- [ ] Progress reported
