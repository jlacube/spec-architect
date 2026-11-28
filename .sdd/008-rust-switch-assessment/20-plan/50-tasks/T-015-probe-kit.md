---
id: "C008-T-015"
title: "Probe kit and probe-record helper"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-05"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-302, C008-REQ-305, C008-REQ-307]
satisfies_ac: [C008-AC-302.1, C008-AC-305.1, C008-AC-307.1]
verified_by: [C008-TC-308, C008-TC-311]
components: [C008-COMP-009]
risk_refs: [C008-RISK-012, C008-RISK-014, C008-RISK-015]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-015 — Probe kit and probe-record helper

## Intent

Prepare everything the probes of C008-T-028 to C008-T-031 need, before any arm exists: the scratch-project template, the
hand-wired hook configurations per host and launch form, the fixed prompts, the fail-safe stand-ins and their procedures
(C008-ADR-008, with the EICAR test file of Q-probe-01 for the blocked case), the security-probe steps, the OpenCode
configuration of the stretch step, and a helper that writes probe records valid against C008-IF-006 (C008-REQ-302,
C008-REQ-305, C008-REQ-307). The probes run outside this repository and change neither the shipped plugin nor this
repository's hook configuration (C008-CON-01).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/probes/README.md` | the probe procedures: scratch project, host start with its log (Claude Code `--debug`, the Copilot CLI log), the fixed prompts of the four probe calls of C008-CAP-03 acceptance, how a session without a tool call or with another `agent_type` is repeated, the five fail-safe cases per command kind (C008-ADR-008 table, the blocked case by EICAR), the timeout variants of C008-TS-309, the security steps (C008-ADR-008, Download tool), the OpenCode steps |
| add | `spikes/c008/probes/scratch/` | template of the probe repository: a Git repository with a `.sdd/` folder and `src/`, made outside this repository by a script of the kit |
| add | `spikes/c008/probes/claude-code/`, `spikes/c008/probes/copilot-cli/`, `spikes/c008/probes/opencode/` | hook or server configurations per arm, guard form and launch form (Claude Code exec and shell forms; Copilot CLI `exec`, `bash`, `powershell`, `command`), with placeholders for the executable paths |
| add | `spikes/c008/probes/node/exit-3.mjs`, `spikes/c008/probes/node/sleep.mjs` | Node stand-ins of the exit-3 and timeout cases (C008-ADR-008 table) |
| add | `spikes/c008/probes/eicar.mjs` | the EICAR helper: holds the test string as at least two parts and assembles it only in memory at run time; `write <path>` writes the test file at probe time; `check` searches the tracked files of `HEAD` and the files of `spikes/c008/` in the working tree for the whole string (the assembled string passed to `git grep -F` as an argument, never written to a file) and ends non-zero on a hit (C008-RISK-014) |
| add | `spikes/c008/tools/probes/run.ts` | probe-record helper: reads an answers file per probe, adds the host version, the session state of `tools/lib/session.ts` and the evidence paths, validates against C008-IF-006 and writes the record |
| add | `spikes/c008/tools/test/probe-record.test.ts` | records of each kind built from fixture answers valid against C008-IF-006; on Claude Code a started arm cannot be recorded with a decision "not produced" (C008-REQ-302) |

## Preconditions

- C008-T-002 done.

## Step outline (no production code)

1. Write the scratch-project script: it creates the probe repository under the temporary folder, never inside this
   repository, and removes it after the probe.
2. Isolate the host from the installed Architect plugin: the probe repository's settings disable the user-level
   Architect plugin for the session, and the Architect agent comes from a copy of `plugins/architect/` of the comparison
   commit with `hooks/hooks.json` removed, placed in the probe repository and loaded as a local plugin for that session
   (for example with Claude Code's `--plugin-dir` option; the README records the method used). Only the hand-wired hook
   may run; the debug log of each probe shows it, with `agent_type` "architect:sdd-spec-writer" (C008-CAP-03 acceptance,
   `@probe`). The same check is made for Copilot CLI's hooks.
3. Write the configurations, the prompts and the Node stand-ins; the native stand-in is `c008-stand-in` of C008-T-016.
4. Write the EICAR procedure: the file is written at probe time by `eicar.mjs write` into the probe repository under the
   hook's executable name, and Defender's detection is read from its history afterwards; P-01 is told before the probe;
   the file is never committed (Q-probe-01). The kit assembles the test string at probe time from at least two parts;
   no committed file holds it in one piece, the README and this plan included: they name the string, never quote it
   (C008-RISK-014; C008-ADR-008). Run `eicar.mjs check` before this task's commit.
5. Write the record helper and its tests; probe logs and screenshots are kept as `.txt`, `.json` or image files beside
   the records, never as Markdown in `.sdd/` (`30-impact/blast-radius.md` M10).
6. Log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "probe" "spikes/c008/tools/test/**/*.test.ts"`
- The scratch-project script creates and removes a probe repository under the temporary folder, and `git status --porcelain` of this repository is unchanged by it
- `node spikes/c008/probes/eicar.mjs check` ends with exit 0 and reports no file holding the whole test string

## Done when

- [ ] The probe-record tests pass on REF-WIN for the launch, fail-safe, security and OpenCode kinds
- [ ] The kit holds one configuration per native arm, guard form, host and launch form, and the five fail-safe procedures per command kind
- [ ] A search of `spikes/c008/` and of the tracked files for the whole EICAR test string, with the string assembled the same way (`eicar.mjs check`), finds nothing; C008-T-011 and C008-T-027 repeat it before each push
- [ ] Progress reported
