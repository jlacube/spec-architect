---
id: "C008-T-020"
title: "Bash guard decision"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-06"
status: todo
depends_on: [C008-T-017, C008-T-018]
implements: [C008-REQ-102, C008-REQ-103, C008-REQ-104, C008-REQ-119]
satisfies_ac: [C008-AC-102.1, C008-AC-102.2, C008-AC-102.3, C008-AC-103.1, C008-AC-104.1, C008-AC-119.1]
verified_by: [C008-TC-106, C008-TC-107, C008-TC-108, C008-TC-109, C008-TC-110, C008-TC-111, C008-TC-112, C008-TC-113, C008-TC-116, C008-TC-117, C008-TC-118, C008-TC-153]
components: [C008-COMP-001]
risk_refs: [C008-RISK-016]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-020 — Bash guard decision

## Intent

Port `src/hooks/guard-bash.ts` with its tokeniser, the allowlist constants and the Rust copy of `WRITING_COMMANDS` of
`src/cli/writing-commands.ts`: the `guard-bash` form returns the decision and the rule code of `sdd guard-bash` for the
same hook input, working folder, environment (with `CLAUDE_PLUGIN_DATA`) and file system (C008-REQ-102, C008-REQ-103,
C008-REQ-104, C008-REQ-119; spec evidence E-8 to E-12). The writing table is ported as it stands at the commit read; the
rows that CHG-004's corpus tasks add come in C008-T-021.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/rust/rust-guard/src/tokenise.rs` | port of the tokeniser of `src/hooks/guard-bash.ts`, regular expressions as `regex` patterns with ASCII classes or code (C008-ADR-004 item 4) |
| add | `spikes/c008/rust/rust-guard/src/guard_bash.rs` | port of `decideBash`: decision order, allowlist constants, `--cwd` checks, `CLAUDE_PLUGIN_DATA`, relative `cwd` against the working folder; deny messages with the command quoted as `JSON.stringify` quotes it |
| add | `spikes/c008/rust/rust-guard/src/writing_commands.rs` | the rows of `WRITING_COMMANDS` at the commit read, as data |
| modify | `spikes/c008/rust/rust-guard/src/main.rs` | the `guard-bash` form wired to the decision |
| modify | `spikes/c008/tools/effort/ported.ts` | the items of `hooks/guard-bash.ts` and `cli/writing-commands.ts` ported |

## Preconditions

- C008-T-017 and C008-T-018 done.

## Step outline (no production code)

1. Port the tokeniser and the constants from the HEAD of a dev worktree; the TypeScript copy stays the source of truth
   for the OpenCode permission generator (C008-COMP-001, Owned data).
2. Port the decision in the order of C008-TS-107's rows; then the environment and working-folder rows of C008-TS-110 and
   C008-TS-111, and the hostile commands of C008-TS-109.
3. Run the suite with `--only` per TS ID of `verified_by` other than C008-TS-112; fix until each row passes or is a
   listed finding.
4. Run the parity driver with the Rust guard over the corpora of the dev worktree into `spikes/c008/out/dev/`; the shell
   cases are C008-TS-112's dev reading. List the differing shell cases in the task report.
5. Add the ported items; log the hours; commit by path.

## Verification

- `cargo build --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <Rust guard descriptor> --node <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev --only C008-TS-107` (and each other TS ID of `verified_by` but C008-TS-112)
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/parity/run.ts --arm <Rust guard descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev`
- After an early end of the port (`10-strategy.md` §1 rule 1): the task report marks each command above that failed or was not run

## Done when

- [ ] Every row of C008-TS-106 to C008-TS-111, C008-TS-113, C008-TS-116 to C008-TS-118 and C008-TS-153 that uses the `guard-bash` form passes, or is listed in the task report as a finding
- [ ] The dev parity result's differing shell cases are listed in the task report
- [ ] Or, when the port ended by the 90-hour stop or by P-01 while this task was open: the closing session of `10-strategy.md` §1 rule 1 (Early end of the port) listed in the task report each item above that does not hold, as a finding or as not run, and set the task `done` with the reason
- [ ] Progress reported
