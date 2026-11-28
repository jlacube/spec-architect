---
id: "C008-ADR-004"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-004 — Rust guard: faithful core, `regex` and `windows-sys` at the edges

## Context and problem

The Rust guard must decide as the TypeScript guard does for the same hook input, working folder, environment and file
system (C008-REQ-101, C008-REQ-102); one differing decision fails its parity gate (C008-REQ-402). Its fidelity spots are
named in C008-COMP-001: `JSON.parse`, the JavaScript regular expressions, and the Windows path rules that
`src/io/paths.ts` emulates with `node:path` (ideation survey E-15), the main parity risk. The `regex` crate has no
look-around (C008-R-002), and Rust's standard functions differ from their JavaScript and Node namesakes in several
places (C008-OA-006, Problem). Every linked crate must meet the licence allowlist (C008-NFR-801).

## Considered options

Analysis: [C008-OA-006](OA-006-guard-crate-set.md).

- E — Faithful core, common crates at the edges (4.25, recommended).
- A — Standard library only (4.05).
- B — Common crates with `serde_json`'s gaps accepted (3.95).
- Rejected: C — path semantics from path crates; D — operating-system path semantics.

## Decision outcome

Chosen: **E**, because it writes the three fidelity spots to their reference definitions and still tries the two
crates a migration would use, at the effort of a standard-library-only port.

1. **Linked crates.** `regex` with default features off and the `std` feature only (no Unicode tables), and
   `windows-sys` on the `*-pc-windows-msvc` targets only, with the features of the file-information call. No other
   crate in the library or the binary; versions are pinned in `Cargo.lock`.
2. **Hook input.** An own reader in the library, iterative, with `JSON.parse` semantics: white space is tab, line feed,
   carriage return and space only (a byte-order mark is an error); no depth limit; duplicate keys keep the last value;
   any JSON number accepted, out-of-range ones included; a lone surrogate escape accepted. Standard input is decoded
   first as UTF-8 with U+FFFD for invalid bytes (C008-IF-001 Inputs).
3. **Strings.** Every string taken from the hook input keeps JavaScript's UTF-16 meaning: a lone surrogate stays
   distinct from U+FFFD in comparisons and becomes U+FFFD only where Node converts it, at a file-system call and on
   output (C008-IF-001 Output). Lengths and cuts count UTF-16 code units, as `slice` does. String functions follow
   ECMAScript, not their Rust namesakes, where the two differ: `trim` removes the ECMAScript white space and line
   terminators (U+FEFF included), `toLowerCase` is the full Unicode mapping.
4. **Patterns.** Each regular expression of the seven modules becomes a `regex` pattern with ASCII classes (`[0-9]`,
   `(?i-u:…)`) or plain code; look-around (`src/io/paths.ts:156`) and simple anchored checks are code. With the Unicode
   features off, a Unicode class cannot compile, so no pattern silently widens `\d` or `(?i)`.
5. **Paths.** A module ported from Node's `lib/path.js` (MIT; its notice kept in the file) for the functions the
   modules call: `resolve`, `isAbsolute`, `parse` (root), `dirname`, in the `win32` and `posix` variants, `win32.resolve`
   with its reading of the `=<drive>:` variables included. `realpathSync.native` becomes `std::fs::canonicalize` with
   the `\\?\` and `\\?\UNC\` prefixes removed as libuv removes them; whether a failure counts as Node's `ENOENT` or
   `ENOTDIR` follows libuv's mapping of the operating system's error code (`uv_translate_sys_error`, MIT), not
   `std::io::ErrorKind`, whose grouping differs (for example for an invalid file name on Windows). The hard-link count
   of `statSync` comes from `GetFileInformationByHandle` on a handle opened as libuv's `stat` opens it (links followed)
   on Windows, and from `MetadataExt::nlink` elsewhere.
6. **Platform selection.** The rules select `win32` or `posix` by the operating system the guard runs on, as `CURRENT`
   does in `src/io/paths.ts:22`; no rule emulates the other platform at run time.

## Consequences

- Good: the contract items of C008-IF-001 Inputs and Output rest on code that follows `JSON.parse`, ECMAScript string
  functions, `node:path` and libuv; the remaining risk is in the port's correctness, which the parity results and the
  guard test record show case by case.
- Good: linked crates per target are `regex` (with `regex-automata` and `regex-syntax`) everywhere and the
  `windows-sys` family on the Windows targets, all published under MIT OR Apache-2.0 (to be confirmed by
  C008-ADR-005's check); the per-target difference exercises the per-target licence check (C008-NFR-801).
- Bad: the JSON reader, the path port and the error mapping are product lines a migration with `serde_json` would not
  write for its other files; the effort record counts them, and the report states that the reader is guard-specific
  (C008-REQ-411, soft spots).
- Risk: the facts of `serde_json`'s behaviour that ruled it out (C008-OA-006, candidate B) are unverified; if the
  first parser tests show `serde_json` matching `JSON.parse` on lone surrogates, depth and number range, replacing the
  reader is a follow-up for the migration, not for the spike.
- Spec observation, reported to the conductor: C008-IF-001 Inputs lists `CLAUDE_PLUGIN_DATA` as the only environment
  input, while `win32.resolve` also reads the hidden `=<drive>:` variables for a drive-relative `cwd` on Windows; the
  port keeps that behaviour.
- Affected: C008-CON-02, C008-CON-03; C008-COMP-001 (and C008-COMP-013, which links the library).
