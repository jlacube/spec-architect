---
id: "C013-SPEC-DOD"
artifact: spec/dod
change: "CHG-013"
phase: 10-spec
status: draft
---
# CHG-013 — Definition of Done (lite)

"E-nn" is an entry of `../00-ideation/evidence/baseline-survey.md`. "The final commit" is the last implementation commit of CHG-013.

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C013-DOD-001 | Every scenario from C013-TS-101 to C013-TS-126 and from C013-TS-128 to C013-TS-132 is automated and passes on REF-WIN at the final commit; the Linux rows of C013-TS-113 are asked through the option `windows` of C013-IF-001. The report says for C013-TS-108 and C013-TS-111 which form of the record each one ran with, or that the record shows none | test-report | C013-REQ-101, C013-REQ-102, C013-REQ-103, C013-REQ-104, C013-REQ-105, C013-REQ-106, C013-REQ-108, C013-REQ-109 |
| C013-DOD-002 | The measurement of C013-NFR-001 reports 0 for each of its counts (a), (b) and (c): the corpus test for the Claude Code hook, the replay for the Copilot guard hook and the sdd MCP server. A list gives for each row that (c) names the IDs of its corpus cases | test-report | C013-NFR-001 |
| C013-DOD-003 | The record of the shell facts is in the repository in a commit before the first commit of CHG-013 that changes `src/hooks/guard-bash.ts`. A reviewer who did not write it has held it against the method of C013-NFR-002: 0 facts have no result, and each result names shell, version, typed word and received words. Each form that joins a table (`spec.md`, Domain notes) has a refused corpus case. Any other spelling that the record shows to be rewritten, and that no table of C013-REQ-102 to C013-REQ-104 names, has a defect of this spec; a path that row 7 of C013-REQ-106 allows needs none | review-record | C013-NFR-002 |
| C013-DOD-004 | C013-TS-127 is executed at the final commit: a reviewer has found each statement of the table of C013-REQ-107 in its document and has compared it with the behaviour that C013-DOD-001 proves, with no contradiction | review-record | C013-REQ-107 |
| C013-DOD-005 | At the final commit `npm run build` leaves `plugins/architect/scripts/sdd.mjs` unchanged in `git status --porcelain`, and the four replay reports that E-32 names are written from that bundle and that corpus: each holds every case of `tests/guards/bash-corpus.json`, and the replay part of the release check (`scripts/release/replay.ts`) reports no finding for the mechanisms `copilot-hooks` and `sdd-mcp-server` | command-output | global |
| C013-DOD-006 | The commits that change `src/hooks/guard-bash.ts` and the bundle are ancestors of the commit that the public `main` points to after the push that first publishes a description of the gaps (`change.md`, Publication): the folder `.sdd/013-git-option-hole-in-the-command-filter/`, or the spec of CHG-010, whose Q-guardhole-01 and C010-REQ-501 describe gap 1. No earlier push to any public branch holds one of the two | command-output | global |

## Inherited global items

- **DOD-G-01** — applies to every scenario of the change; C013-DOD-001 and C013-DOD-004 are its instances. No scenario is at level `eval`, so the
  eval floor does not come into play.
- **DOD-G-02** — applies at the final commit.
- **DOD-G-03** — applies to this repository's `.sdd/`.
- **DOD-G-04** — applies to C013-IF-001 and C013-IF-002 in `spec.md`, which stand in for `50-interfaces/` in a lite change.
- **DOD-G-05** — applies to C013-NFR-001 (C013-DOD-002), to C013-NFR-002 (C013-DOD-003) and to the inherited decision time of a hook, measured by
  `bench/guards.mjs` on REF-WIN with the new check in the bundle.
- **DOD-G-06** — applies: `sdd archive 013` adds the nine ADDED requirements to `../../_living/CAP-packaging-safety.md`.
- **DOD-G-07** — applies, also to a defect that a result of the record of C013-NFR-002 opens (C013-REQ-103, C013-REQ-106).
