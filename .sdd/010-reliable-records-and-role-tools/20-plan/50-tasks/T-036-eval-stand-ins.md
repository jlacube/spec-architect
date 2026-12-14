---
id: C010-T-036
title: "Eval stand-ins, fixtures and the guard recheck"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-024]
implements: [C010-REQ-217, C010-REQ-503, C010-REQ-602]
satisfies_ac: [C010-AC-217.1, C010-AC-503.1, C010-AC-602.1]
verified_by: [C010-TS-261, C010-TS-512, C010-TS-607]
components: [C010-COMP-015]
risk_refs: [C010-RISK-009, C010-RISK-022, C010-RISK-024]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-036 — Eval stand-ins, fixtures and the guard recheck

## Intent

Build what the new eval cases share: the stand-ins of C010-ADR-005, the fixtures of the acceptance files as eval workspaces, and the script that gives recorded calls to the final guards. No paid session runs here.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `evals/harness/overlay.mjs` › `build()` | the map from a plugin path to its new content, part of the cache key |
| add | `evals/chg010/` › stand-ins for `gh`, `sdd` and the critic | by the table of C010-ADR-005 |
| add | `evals/chg010/fixtures.mjs` | settled, majors, record and gate fixture, made by the CLI of the plugin; second session and branch with a pull request |
| add | `evals/chg010/guard-recheck.mjs` | reads the transcripts of given runs, gives each Bash, PowerShell, Write and Edit call to `sdd guard-bash` or `sdd guard-path` on standard input, and lists each decision that differs from the run |
| add | `tests/unit/evals/chg010-harness.test.ts` | each stand-in and the recheck without a session |

## Preconditions

- C010-T-024 done: the formats of records and commits are final. If CHG-004 already replaces agent files in its relay, that way is extended (C010-ADR-005).

## Step outline (no production code)

1. Build the parameter of `build()` and the stand-ins, each with its test. `architectReal()` still refuses the replaced critic.
2. Test that the stand-in `sdd` ends with code 1 on `now` and passes every other call on, those of the hooks included, a `guard-schedule` call of
   CHG-020 among them (C020-COMP-008; the bundle that the stand-in wraps has six hook commands).
3. Build the fixtures with the CLI, so that they hold what it writes.
4. Build the recheck. It starts no recorded command.

## Verification

- `node scripts/test.mjs unit/evals`
- `npm run check`

## Done when

- [ ] Each stand-in behaves as its row in C010-ADR-005 says, shown by a test
- [ ] A refused call is still refused with the stand-in `sdd` in place
- [ ] The recheck finds a planted difference
