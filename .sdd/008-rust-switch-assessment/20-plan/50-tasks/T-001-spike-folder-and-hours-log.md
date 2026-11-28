---
id: "C008-T-001"
title: "Spike folder, README, ignore rules and hours log"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-01"
status: todo
depends_on: []
implements: [C008-REQ-115, C008-REQ-117, C008-NFR-401]
satisfies_ac: [C008-AC-115.1, C008-AC-117.1]
verified_by: [C008-TC-144, C008-TC-147, C008-TC-903]
components: [C008-COMP-010]
risk_refs: [C008-RISK-021, C008-RISK-023]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-001 — Spike folder, README, ignore rules and hours log

## Intent

Create the one spike folder of C008-ADR-001 with its map, its local ignore rules, the TypeScript settings of the tools
(C008-ADR-002 item 1), the hours log that every later task appends to (C008-REQ-115, C008-REQ-117; `10-strategy.md` §1
rule 2) and the DoD evidence index. Nothing outside `spikes/c008/` changes (C008-CON-08, C008-NFR-401).

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/README.md` | map of the folder (C008-ADR-001 table), the tool commands and options of `10-strategy.md` §1 rule 12, the spike's test command, the measurement-worktree procedure, the shell rule on `NODE_OPTIONS` (rule 9), the commit rule (rule 6), the pinned versions once known (filled by C008-T-008 and C008-T-016) |
| add | `spikes/c008/.gitignore` | `out/`, `rust/target/`, `*.exe`, `*.pdb` |
| add | `spikes/c008/tools/tsconfig.json` | `strict`, `noEmit`, `allowImportingTsExtensions`, `erasableSyntaxOnly`; includes `spikes/c008/tools/**/*.ts` and the files they import (C008-ADR-002 item 1) |
| add | `spikes/c008/records/hours-log.md` | header with the measuring rule of `10-strategy.md` §1 rule 2 (session wall-clock from first prompt to hand-back, review time timed by P-01, quarter hours, sums without deduction for parallel sessions or overlapping reviews, split per bucket and part, the meaning of each part; Q-hours-01) and the authoring mode stated once: "agent sessions under P-01's review" (Q-authoring-01); one table: date, task, bucket (`rust_guard`, `rest_of_spike`, `mcp_server`), part (`code`, `tests`, `parity-fixes`, for `rust_guard` only), kind (session or review), start, end, hours, note (for a session of C008-T-016 to C008-T-022, its planned length, `10-strategy.md` §1 rule 1, Taking a limit) |
| add | `spikes/c008/dod-evidence.md` | one row per item of `10-spec/70-dod.md` (C008-DOD-001 to C008-DOD-019, DOD-G-01 to DOD-G-07): evidence type, path of the evidence, commit, task; rows filled by the tasks that produce the evidence |

## Preconditions

- 20-plan approved (G3).

## Step outline (no production code)

1. Create the folder and the five files above; write them with LF line endings (`30-impact/blast-radius.md` M6).
2. In the README, state the rules that every tool follows: records written once, LF only, paths relative to `<repo>`,
   `<tmp>` or `<home>` (C008-IF-009 §1), no `package.json` script (C008-CON-08), commits by path with the task ID first.
3. Check that the tools' `tsconfig.json` compiles an empty set without error.
4. Log this task's hours as the first line of the hours log; before the commit, `git diff --cached --name-only` lists
   only paths under `spikes/c008/`; commit by path (rule 6).
5. The main working tree holds CHG-004's uncommitted edits under `src/`, `plugins/` and `tests/`
   (`30-impact/blast-radius.md` §5), so the check that the root `tsconfig.json`, `scripts/test.mjs` and `npm run check`
   do not see the folder runs in a dev worktree of this task's commit (`10-strategy.md` §1 rule 4), not in the main
   working tree: `npm ci --ignore-scripts`, then `npm run check` ends with exit 0 and `git status --porcelain` is empty
   afterwards (`30-impact/blast-radius.md` M1, M2; C008-TC-903). A failure that the same check shows at the parent
   commit is not caused by this task: report it to the conductor.

## Verification

- `node node_modules/typescript/bin/tsc -p spikes/c008/tools/tsconfig.json`
- `git show --name-only --format= HEAD` after the commit lists only paths under `spikes/c008/`
- In the dev worktree of this task's commit: `npm run check` ends with exit 0, then `git status --porcelain` prints nothing
- `git check-ignore spikes/c008/out/x.exe spikes/c008/rust/target/x` prints both paths

## Done when

- [ ] The five files exist with LF endings and the README holds the command table of `10-strategy.md` §1 rule 12
- [ ] The hours log states the measuring rule and the authoring mode and holds this task's line (C008-TS-144, C008-TS-147 read it later)
- [ ] This task's commit lists no path outside `spikes/c008/`
- [ ] Progress reported
