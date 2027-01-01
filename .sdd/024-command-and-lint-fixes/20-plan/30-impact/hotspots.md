---
id: "C024-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-024"
phase: 20-plan
status: draft
---
# CHG-024 — Hotspots

Commit `a0a19336`. ripwire is not installed, so no hotspot verb ran: churn is the number of commits of `git log --format=%h -- <file>`, one
call per file; complexity was not measured. Evidence E-65 to E-70.

## 1. Ranking

| File | Churn | Complexity | Component | Risk |
|---|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | 112 | generated bundle | all but C024-COMP-007 | every source task rebuilds it, so parallel tasks conflict in it (E-65) |
| `src/cli/commands.ts` | 45 | not measured; about 870 lines | C024-COMP-005 | refusals, new forms and exit codes in one file; open tasks of CHG-010 change it (E-65, E-66) |
| `src/gate/gate.ts` | 14 | not measured; about 320 lines | C024-COMP-006 | two small calls, but a missed one changes what a gate refuses; open tasks of CHG-010 change it (E-65, E-66) |
| `plugins/architect/skills/sdd-conventions/SKILL.md` | 13 | long lines | C024-COMP-007 | preloaded by every agent, anchored by the host tables (E-67) |
| `plugins/architect/skills/gate-protocol/SKILL.md` | 10 | not measured | C024-COMP-007 | pinned lines and size budget (E-67) |

## 2. Other touched files

| Touched file | Churn | Component |
|---|---|---|
| `plugins/architect/skills/phase-ideation/SKILL.md` | 9 | C024-COMP-007 |
| `plugins/architect/skills/phase-spec/SKILL.md`, `phase-plan/SKILL.md` | 8 each | C024-COMP-007 |
| `src/cli/run.ts` | 7 | C024-COMP-005 |
| `src/cli/writing-commands.ts` | 6 | C024-COMP-005 |
| `src/lint/engine.ts` | 5 | C024-COMP-002 |
| `src/workspace/status.ts` | 5 | C024-COMP-004 |
| `plugins/architect/agents/sdd-auditor.md` | 3 | C024-COMP-007 |
| `src/hooks/session-start.ts` | 2 | C024-COMP-004 |
| `src/cli/check.ts`, `src/trace/matrix.ts`, `src/trace/write.ts`, `plugins/architect/commands/lint.md` | 1 each | C024-COMP-003, -005, -007 |

## 3. Places that other changes change too

| Change | State | Shared places | What it means | Evidence |
|---|---|---|---|---|
| CHG-022 | plan approved, not started | `cap07/TS-705.test.ts`, the test runner and check scripts, `package.json`; with consent also `src/mcp/tools/shell.ts`, the bundles and `CHANGELOG.md` | no shared source file of the components; build this change after it and read the speed test and the commands again | E-68 |
| CHG-023 | specification not written | `scripts/`, test helpers and test files that start processes or make temp folders, `tests/replay/`, `evals/`; `src/` and the packages are out of scope | new tests of this change are candidates for its rework; it starts only on a separate go | E-69 |
| CHG-010 | plan approved, not started | `commands.ts`, `run.ts`, `check.ts`, `writing-commands.ts`, `engine.ts`, `status.ts`, `gate.ts`, the auditor agent, the `sdd-conventions`, `gate-protocol` and `phase-ideation` skills, the two mirror tests | its plan is rebased on this change; its new writing commands need the treatment statement, and its `defect add` synopsis lacks `--change` | E-66, E-70 |

## 4. Order inside this change

- C024-COMP-001 first; it is new and has no caller yet.
- The filter of C024-COMP-002 and C024-COMP-003 and the full-judgement calls of C024-COMP-006 belong in one step: between them a gate would
  judge less than today (inference).
- C024-COMP-004 and C024-COMP-005 share `status` (`commands.ts` calls `changeLine()`): not in parallel.
- C024-COMP-007 after C024-COMP-005: an installed CLI without `--report` rejects the new calls as unknown options (inference).

## Evidence

- **E-65** `src/cli/commands.ts:778-821` › `ROWS` — churn of the files of sections 1 and 2.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-66** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-011-lint-by-phase-and-marker-dates.md:29` › `-` — targets `src/lint/engine.ts`; `commands.ts` in `C010-T-003` to `C010-T-006`, `C010-T-010`, `C010-T-014` to `C010-T-016`, `C010-T-018`, `C010-T-019`, `C010-T-021`, `C010-T-023`, `C010-T-024`; `implementation` not-started.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent; target lists read by pattern, not task by task
- **E-67** `plugins/architect/targets/copilot.json:256-276` › `-` — anchors of `sdd-conventions`; size budgets in `scripts/check/size.mjs`.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
- **E-68** `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md:399` › `-` — the conditional edit of the command tool; the other targets from the test-case and task rows of the same file.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent; status read from its `change.md`
- **E-69** `.sdd/023-fewer-processes-and-temp-folders-on-wind/00-ideation/ideation.md:97-103` › `-` — scope and hand-over; no plan exists yet.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
- **E-70** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-027-agent-tools-and-conventions.md:30` › `-` — texts: `C010-T-026` (critic), `C010-T-027` (auditor, conventions), `C010-T-029` (gate protocol, ideation skill); mirror tests in `C010-T-003`.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
