---
id: "C008-OA-006"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "Crates of the Rust guard"
---

# C008-OA-006 — Crates of the Rust guard

## Problem

Decide which crates the Rust guard (C008-COMP-001) links, and which parts it writes itself, for its three fidelity
spots: the hook input as `JSON.parse` reads it, the JavaScript regular expressions and string functions of the seven
ported modules, and the path rules that `src/io/paths.ts` builds on `node:path` (`win32` on Windows, `posix`
elsewhere) and on Node's `realpathSync.native` and `statSync` (ideation survey §8.1 and E-15; Architecture §2,
C008-COMP-001). The path rules are the main parity risk (ideation survey §8.1, last bullet).

Binding: C008-IF-001 Inputs fixes the reference behaviour: standard input decoded as UTF-8 with U+FFFD for invalid
bytes; `JSON.parse` semantics (duplicate keys keep the last value, a lone surrogate escape accepted, a byte-order mark
is no white space); a lone surrogate written as U+FFFD only on output. Every linked crate needs a licence expression
the constitution's allowlist satisfies (C008-NFR-801). The parity gate counts every differing decision
(C008-REQ-402). Facts read by the architect on 2026-11-28: `src/io/paths.ts:156` uses a negative look-ahead
(`/^[a-zA-Z]:(?!\\)/`), which the `regex` crate does not support (C008-R-002); `src/hooks/guard-bash.ts:142` and `:386`
use `\d`, which is ASCII in a JavaScript pattern without the `u` flag but Unicode by default in the `regex` crate;
`src/hooks/guard-path.ts:74` tests `raw.trim() === ""`, and JavaScript's `trim` removes U+FEFF where Rust's
`str::trim` keeps it, so a path of one U+FEFF with `cwd` inside `.sdd/` would be denied by the TypeScript and could be
allowed by a naive port; `node:path`'s `win32.resolve` reads the `=<drive>:` variables for a drive-relative path.
Facts of crate behaviour not verified in this session are marked "to verify"; the spike's first parser and path tests
settle them.

Out of scope: the licence-check tool (C008-OA-007); the MCP crate of the stretch step (`rmcp`, C008-ADR-006).

## Criteria

| Criterion | Weight |
|---|---|
| Fidelity to the TypeScript guard (`JSON.parse`, JavaScript patterns and string functions, `node:path`, libuv's realpath, stat and error codes) | 35% |
| Small port effort within the time box | 20% |
| Evidence value for a migration (exercises crates a full port would use) | 20% |
| Low dependency and maintenance risk (few mature crates, little hand-written unsafe code) | 15% |
| Licence allowlist met with no exception (C008-NFR-801) | 10% |

## Candidates

- **A — Standard library only:** an own JSON reader with `JSON.parse` semantics, every pattern written as code, a port
  of the `node:path` functions used and of libuv's error mapping, and a hand-declared Windows call for the hard-link
  count. No crate.
- **B — Common crates, known gaps:** `serde_json` for the hook input, `regex` for the patterns, `windows-sys` for the
  link count, a port of the `node:path` functions; `serde_json`'s differences from `JSON.parse` accepted as limits.
- **C — Path crates:** `serde_json`, `regex`, a crate that models Windows paths on every system (for example
  `typed-path`), a prefix-stripping crate (for example `dunce`) and `windows-sys`; path semantics from the crates.
- **D — Operating-system semantics:** `serde_json` and `regex`; `std::path::absolute` and `std::fs::canonicalize`
  instead of a port of `node:path`.
- **E — Faithful core, common crates at the edges:** an own JSON reader with `JSON.parse` semantics; `regex` for the
  patterns without look-around, with ASCII classes only; look-around and anchored checks as code; a port of the
  `node:path` functions used (win32 and posix) and of libuv's error mapping; `windows-sys` for the link count.

## Scores

| Candidate | Fidelity | Small effort | Evidence value | Low dependency risk | Licences met | Weighted |
|---|---|---|---|---|---|---|
| A — Standard library only | 5 | 3 | 3 | 4 | 5 | 4.05 |
| B — Common crates, known gaps | 3 | 4 | 5 | 4 | 5 | 3.95 |
| C — Path crates | 2 | 4 | 3 | 3 | 5 | 3.05 |
| D — Operating-system semantics | 1 | 5 | 2 | 5 | 5 | 3.00 |
| E — Faithful core, common crates at the edges | 5 | 3 | 4 | 4 | 5 | 4.25 |

- **A.** Every semantic is the port's own, so each can follow the ECMAScript and Node definitions; the JSON reader
  and the path port cost effort (3); evidence 3: the path port is what a migration needs, but no crate is tried;
  hand-written `extern "system"` declarations are a little unsafe code (4).
- **B.** `serde_json` reports an error for a lone surrogate escape when it decodes into a Rust string, stops at a
  nesting depth of 128 and rejects a number beyond the range of an `f64` (to verify); `JSON.parse` accepts all three,
  so a hook input that the TypeScript allows (a non-Architect caller, for example) would be denied: fidelity 3 on
  stated contract items of C008-IF-001. Highest evidence value: the crates a migration would use everywhere.
- **C.** A path crate's normalisation follows its own rules, not `win32.resolve` (root and UNC parsing, `..` above the
  root, trailing dots and spaces), so every difference becomes a parity question; more crates to keep (3).
- **D.** `std::path::absolute` on Windows calls the operating system's full-path function, which strips trailing dots
  and spaces and maps device names that `win32.resolve` keeps, and on other systems keeps `..` that `posix.resolve`
  removes: the main parity risk taken in full (1). Least code (5).
- **E.** The contract items of C008-IF-001 come from code that follows `JSON.parse`, `node:path` and libuv; the patterns
  run on `regex` with its Unicode features off, so a Unicode class fails to compile and every class is ASCII as in the
  JavaScript patterns (fidelity 5). Effort like A (3); evidence 4: `regex` and `windows-sys` are tried, the JSON reader
  is not what a migration would use for its other files.

All crates named here publish licence expressions the allowlist satisfies (`regex` and `windows-sys`: MIT OR
Apache-2.0; to be confirmed by the check of C008-OA-007), so the licence criterion does not separate the candidates;
it stays as a gate.

## Sensitivity

E leads A by 0.20, all of it from evidence value; with an evidence weight of 0, A and E tie and E keeps the crates a
migration would try. B passes E only if the fidelity weight falls to about 20% while evidence value rises to about 35%
(E 4.10, B 4.25); that is not plausible while one differing decision fails the safety gates (C008-REQ-402).

## Presented

1. E — Faithful core, common crates at the edges (Recommended)
2. A — Standard library only
3. B — Common crates, known gaps

## Recommendation

**E**, because it writes the three fidelity spots to the reference definitions while still trying the two crates a
migration would use, at the same effort as the standard-library-only port.

## Rejected

- C — Path crates: path semantics from a crate's own rules make every Windows path rule a parity question.
- D — Operating-system semantics: the operating system's normalisation differs from `win32.resolve` and
  `posix.resolve`, the main parity risk taken in full.
