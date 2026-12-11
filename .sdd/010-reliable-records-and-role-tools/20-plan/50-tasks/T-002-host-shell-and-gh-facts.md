---
id: C010-T-002
title: "Facts on text files, texts with a slash, gh aliases and toolchains"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-01
status: todo
depends_on: []
implements: [C010-REQ-401, C010-REQ-501, C010-REQ-502, C010-REQ-506]
satisfies_ac: [C010-AC-401.1, C010-AC-501.1, C010-AC-502.1, C010-AC-506.1]
verified_by: [C010-TS-402, C010-TS-505, C010-TS-507, C010-TS-519]
components: [C010-COMP-002, C010-COMP-012]
risk_refs: [C010-RISK-014]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-002 — Facts on text files, texts with a slash, gh aliases and toolchains

## Intent

Test the four groups of facts that the file form, the free-text check, the pull request view and the version probes rest on. The task changes only `docs/`, so it can run before CHG-004 is finished.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/spikes/S-11-host-texts-and-gh.md` | the record: per fact the program and its version, the input, the result and what follows |
| add | `docs/spikes/s11/` | a data file with the cases, a runner that gives them to each shell, and the results as JSON; the words are printed by `docs/spikes/s09/print-words.mjs` |

## Preconditions

- REF-WIN with Git Bash, Windows PowerShell 5.1, PowerShell 7, the installed `gh`. Commands stand in the data file, never in a typed command.

## Step outline (no production code)

1. **Text files (C010-AS-04).** Write one text with letters outside ASCII with the Write tool of Claude Code, `write_file` of the sdd MCP server, the write tool of the Copilot CLI (one short session, spending rule of
   C005-T-024) and the redirection of each shell. Record the first bytes, the encoding and the line ends.
2. **Texts with a `/`.** Give Git Bash each text with a `/` that C010-TS-519 allows, quoted as there, and record the words that a native program receives. Add the refused texts of row 3 as a control.
3. **`gh` aliases (C010-DOD-014).** With an empty configuration folder in `GH_CONFIG_DIR` and no token, try to set an alias under the name of each command of C010-REQ-502 and of its first word, then run the five
   commands. The output holds the version of `gh` and shows whether an alias ran.
4. **Toolchains (C010-REQ-501).** In a folder whose files name a toolchain that is not installed, run `cargo --version`, `rustc --version` and `go version` without a network. Record whether one tries to fetch; a tool
   that is not installed is recorded as not tested.
5. Open a defect per contradiction: a file form that C010-IF-009 §2 does not read (C010-REQ-401), a changed text (C010-REQ-506), an alias that runs (C010-REQ-502 and C010-REQ-503).
   When no tool fetches, tell the conductor: the row of the hook callers may become one for every caller.

## Verification

- `node docs/spikes/s11/<runner>` ends with `0 facts without a result`
- `npm run check`

## Done when

- [ ] Each fact has a result or the reason why it could not be tested
- [ ] Each contradiction has a defect that names the tasks that wait for it
- [ ] The alias part meets the wording of C010-DOD-014, and the record holds no token
