---
id: "C004-SPEC-ERRORS"
artifact: spec/error-catalogue
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Error catalogue

Codes added by CHG-004 to the catalogue of C001 `errors.md` §1, §2 and C002 `errors.md` §5, in the same form (C001-NFR-601);
`src/cli/errors.ts` mirrors them and its comparison test reads this file too. Errors exit 2 (C004-IF-001), warnings 0.
Usage errors of the new options and verbs are ERR-CLI-003 with a `<detail>` that names the option and the value (an invalid
`--count`, `--kind`, `--name` or `--ids` entry, a `--since` value that starts with `-`); an unknown change is ERR-CLI-002; a
stopped or archived change, where a verb refuses one, is ERR-CLI-014.

## 1. CLI errors (`ERR-CLI-*`)

| Code | Condition | Message | Fix | Spec |
|---|---|---|---|---|
| ERR-CLI-023 | The baseline named to `sdd changes` or `sdd pack` does not exist (C004-IF-004 §2); nothing is written. `<baseline>` is `approval`, `review` or the revision as given; `<phase>` is the phase, or `any phase` when `changes` runs without `--phase` and no phase has the baseline. `<reason>` is `the phase has no approval`, `no review baseline is recorded for the phase`, `<revision> is not a commit of this repository` or `not a git repository` | `no baseline <baseline> for <phase>: <reason>` | Name an existing baseline: `approval` after `sdd gate approve`, `review` after `sdd review-baseline`, or a commit that `git log` lists | C004-REQ-404 |

## 2. CLI warnings

| Code | Condition | Message | Fix | Spec |
|---|---|---|---|---|
| WARN-CLI-002 | Usage reading is on and the transcript folder of C004-IF-003 §2 does not exist. A gate event goes on and its entry has null figures; `sdd usage` appends no baseline entry; `sdd estimate` and `sdd gate show` print `not measured` for the open window | `no session transcripts at <folder>; usage not measured` | Run Claude Code in this repository on this machine, or set `CLAUDE_CONFIG_DIR` to the folder it uses | C004-REQ-106, C004-REQ-111, C004-REQ-115 |
| WARN-CLI-003 | A gate event was recorded in `change.md`, and appending its usage entry to `.sdd/usage.jsonl` failed; the gate event stands | `usage entry not recorded: could not write .sdd/usage.jsonl (<detail>)` | Check disk space and permissions of `.sdd/`; the record misses this one event | C004-REQ-104 |
| WARN-CLI-004 | `sdd usage` finds no entry of the change and cannot compute every one of its baseline entries (C004-IF-003 §9); nothing is appended. `<reason>` is `not a git repository`; `no gate commit "CHG-<NNN>: <gate> approved by <name>" was found for its approvals`; `no time found for the Gate log row <date> <gate> <decision>` (no revise or stop call or prompt between the times of the rows around it, or a time out of the Gate log order); or `no request of it was found in the session transcripts` (every window of the change holds no request) | `no baseline entries for CHG-<NNN>: <reason>` | Baseline entries need the gate commits of `gate approve --commit` and the change's session transcripts on this machine; without them the change stays out of every range and profile baseline. Nothing was appended, so a later run can try again | C004-REQ-111 |
