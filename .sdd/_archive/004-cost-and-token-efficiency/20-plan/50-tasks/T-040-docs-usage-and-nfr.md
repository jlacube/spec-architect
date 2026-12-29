---
id: C004-T-040
title: "Docs: README usage reading, C004-NFR-101 in place of C001-NFR-106, plugin README"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-08
status: done
depends_on: [C004-T-025]
implements: [C004-REQ-103, C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301]
satisfies_ac: [C004-AC-103.1]
verified_by: [C004-TS-105]
components: [C004-COMP-016]
risk_refs: []
estimate: S
report: { commit: fc456e1b, completed_at: 2026-12-19, notes: "README usage reading section, plugin README layout and verbs, C004-NFR-101 named in place of C001-NFR-106, four pending rows in docs/nfr-results.md; C004-TS-105 passes" }
---

# C004-T-040 — Docs: README usage reading, C004-NFR-101 in place of C001-NFR-106, plugin README

## Intent

Write the README section on usage reading (what it reads and writes, local files only, nothing sent off the machine, off until
the constitution says `yes`; C004-REQ-103), name C004-NFR-101 where the docs cite C001-NFR-106 as in force, and add the four
`pending` rows of C004-DOD-009 to `docs/nfr-results.md`. The 0.1.0 entry of `CHANGELOG.md` and the archive of CHG-001 stay as
history.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `README.md` | a section whose heading holds "usage reading", with the strings of C004-TS-105 |
| modify | `docs/dogfood.md` | the citation at line 104 (E-84) names C004-NFR-101 |
| modify | `docs/nfr-results.md` | the citations at lines 28, 52 and 360 (E-85); rows for C004-NFR-101 to C004-NFR-103 and C004-NFR-301 with metric, threshold, method, result `pending` and the note of C004-DOD-009 |
| modify | `plugins/architect/README.md` | the workspace layout (:162) names `usage.jsonl`, `review-baseline.json` and `packs/`; the new verbs in the command list |
| add | `tests/integration/chg004/` | text test of C004-TS-105 |

## Preconditions

- C004-T-025 done (the auditor row of the plugin README was changed there).

## Step outline (no production code)

1. Write the usage section from C004-IF-003 and the template comment; link, do not copy the contract.
2. Replace each citation of C001-NFR-106 as in force; keep the 0.1.0 CHANGELOG entry and `.sdd/_archive/001-architect-agent-suite/`
   unchanged.
3. Add the four rows of `docs/nfr-results.md`.
4. Write the text test; run `readme-targets.test.ts`; commit.

## Verification

- `npm test -- chg004`, `npm test -- cap02`
- `git diff --stat` of the commit lists no file under `.sdd/_archive/001-architect-agent-suite/` and leaves the 0.1.0 entry of `CHANGELOG.md` unchanged

## Done when

- [ ] C004-TS-105 passes
- [ ] No doc cites C001-NFR-106 as in force; the history entries are unchanged
- [ ] `docs/nfr-results.md` holds the four rows with the result `pending`
