---
id: C004-T-001
title: "Commit the measuring script and the baseline evidence"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-01
status: done
depends_on: []
implements: [C004-REQ-111]
satisfies_ac: [C004-AC-111.1]
verified_by: [C004-TC-187]
components: [C004-COMP-006]
risk_refs: []
estimate: S
report: { commit: 197277f, completed_at: 2026-11-27, notes: "measuring script and baseline documents tracked unchanged; npm run check passes" }
---

# C004-T-001 — Commit the measuring script and the baseline evidence

## Intent

Put the untracked measuring script and the baseline documents under version control, unchanged, so that the method that
C004-COMP-006 follows (E-109 to E-112) and the indicative baselines of C004-NFR-101 to C004-NFR-103 can be read from a clone.
The usage engine does not import the script (C004-ADR-002, Consequences); it stays as the reference.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `scripts/measure/session-usage.mjs` | committed as it stands in the working tree |
| add | `docs/chg004-usage/` | every file of the folder, committed as it stands |

## Preconditions

- `git ls-files scripts/measure docs/chg004-usage` prints nothing (`30-impact/blast-radius.md` §1).

## Step outline (no production code)

1. List the files of both folders and check that none holds a secret, a transcript excerpt or a path to a transcript file;
   a file that does goes to the conductor before anything is committed.
2. Check that `scripts/measure/session-usage.mjs` runs with Node built-ins only and is outside `plugins/architect/`, so the
   plugin does not ship it.
3. Commit both folders in one commit whose message starts with this task's ID.

## Verification

- `git ls-files scripts/measure docs/chg004-usage`
- `git show --stat HEAD`

## Done when

- [ ] Both folders are tracked and unchanged in content
- [ ] No transcript text, secret or transcript path is committed
- [ ] `npm test` still passes (no test reads the new files)
