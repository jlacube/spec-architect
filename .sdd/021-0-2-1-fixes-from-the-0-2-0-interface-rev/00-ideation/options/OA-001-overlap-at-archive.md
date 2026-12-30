---
id: C021-OA-001
artifact: ideation/option-analysis
change: CHG-021
phase: 00-ideation
status: draft
title: "Overlap at archive"
---

# C021-OA-001 — Overlap at archive

## Problem

Two active changes can modify or remove the same living requirement. Decide what the sdd CLI does about it, and at which
point. P-01 asked for a warning in the archive preview (Q-scope-01, `../questions-log.md`); this analysis also answers
whether that warning alone is enough.

State today:

- `sdd archive` reads only the change that it archives. The planner looks at no other active change
  (`src/archive/plan.ts:229-425`), so neither the preview nor the real run mentions an overlap.
- The archive that runs first succeeds. The other change then cites a requirement that is gone: the lint reports
  LINT-DELTA-001 (`src/lint/rules/delta-001.ts:33`), and its own archive is refused with ERR-CLI-009
  (`src/archive/plan.ts:318-324`).
- The usual repair is to cite the new requirement instead. An archive replaces the whole cited entry
  (`src/archive/plan.ts:329-336`), so a repair that changes only the citation deletes what the first change added, and no
  lint finding or refusal shows it (CR-4 in
  `.sdd/_archive/020-scheduling-tools-in-the-conductor-s-tool/20-plan/90-critic-report.md`).

The real case is D-009 of CHG-004 (`.sdd/_archive/004-cost-and-token-efficiency/change.md`): C004-REQ-310 and C020-REQ-113
both modified C001-REQ-812. The plan of CHG-020 recorded the overlap on 2026-12-13 (Q-archive-01,
`.sdd/_archive/020-scheduling-tools-in-the-conductor-s-tool/20-plan/questions-log.md`), but the plan of CHG-004, which
archived first, did not cover it. It was found after the archive had written its files; they were restored with git, and
the plan was revised.

Binding: a small fix release that has to work in existing 0.2.0 workspaces. The dry run writes nothing (C001-REQ-921).
CHG-010, approved but not built, rewrites the gate summary (C010-REQ-208, MODIFIED C001-REQ-801).

Out of scope: lint engine changes for C004-RISK-034; merging two versions of a requirement automatically.

**Overlap** here means: the change to archive modifies or removes a living requirement that a requirement of another
active change, not stopped, cites as MODIFIED, REMOVED or RENAMED. RENAMED counts on the citing side, because that archive
also fails once the cited entry is gone.

## Criteria

| Criterion | Weight |
|---|---|
| Overlap seen before the living file changes | 30% |
| Found early enough to plan for it | 20% |
| Compatible with 0.2.0 workspaces | 20% |
| Small fix | 20% |
| Low friction for an accepted overlap | 10% |

## Candidates

- **A — Warning at archive only:** the preview and the real run print one warning per overlap, with the living
  requirement, the other change and its requirement, and what that change must do next. The archive goes on, exit code 0.
- **B — Refusal without an option:** `sdd archive` refuses while an overlap exists, unless the call names the overlap in
  a new option.
- **C — Warning at archive and a line at the gates:** A, and `sdd gate show` for the spec and the plan prints the same
  overlap in one line, only when there is one.
- **D — Lint rule:** a new warning-level finding on each of the two changes from the moment both specs hold the Delta;
  nothing at archive.
- **E — Instruction only (do less):** no CLI change. The text of `/architect:archive` tells the conductor to search the
  other active changes for the cited IDs before it asks P-01 to confirm.

## Scores

| Candidate | Overlap seen before the living file changes | Found early enough to plan for it | Compatible with 0.2.0 workspaces | Small fix | Low friction for an accepted overlap | Weighted |
|---|---|---|---|---|---|---|
| A — Warning at archive only | 4 | 2 | 5 | 4 | 5 | 3.90 |
| B — Refusal without an option | 5 | 2 | 2 | 3 | 2 | 3.10 |
| C — Warning at archive and a line at the gates | 5 | 4 | 4 | 3 | 4 | 4.10 |
| D — Lint rule | 3 | 5 | 3 | 2 | 3 | 3.20 |
| E — Instruction only | 2 | 1 | 5 | 5 | 4 | 3.20 |

- **Seen before the living file changes.** `/architect:archive` always runs the preview and asks P-01 before it applies
  (`plugins/architect/commands/archive.md`, steps 1 to 3), so A is seen there; a direct `sdd archive` in a terminal prints
  the warning and archives in the same run (4). B cannot be missed. C has the gates as a second, independent point. D is a
  count in the gate summary (`src/gate/gate.ts:148`), and `sdd check` does not list warnings. E depends on the model.
- **Early enough.** At archive both specs are approved, so A and B come after the point where the order or the text could
  have been planned. C shows it at G2 and G3: the Gate log of CHG-004 has twelve G3 approvals from 2026-12-19 to
  2026-12-27, all after Q-archive-01 of CHG-020, and the summary of each could have shown it. D shows it while the spec is
  written.
- **Compatible.** A adds output only when an overlap exists and keeps the exit code. B makes an archive that works in
  0.2.0 fail. C adds a conditional line to a summary that CHG-010 rewrites, so CHG-010 has to keep one more line. D adds
  findings to specs that are already approved.
- **Small.** E is text only. A is one check in the planner, one warning text and one sentence in the archive command.
  C uses the same check at a second place, with its contract text and tests. B adds an option and its refusal. D needs
  data the rules do not have: a rule sees the changes in scope and the living files (`src/lint/types.ts:97-109`), so
  `sdd lint <NNN>` cannot see the other change's Delta.
- **Friction.** In D-009 the plan of CHG-020 had already accepted the overlap. A then costs nothing; C repeats a line at
  each gate; B needs the option each time; D leaves a standing finding.

## Sensitivity

- C leads A by 0.20. Moving 7 points of weight from "Found early enough to plan for it" to "Small fix" puts A ahead.
  That is plausible if P-01 values a minimal 0.2.1 above early notice.
- One point less for C on "Small fix" or on "Found early enough to plan for it" makes the two equal at 3.90.
- B, D and E are at least 0.70 behind A. No change of one point on one criterion brings any of them level with A.

**Is the archive warning alone enough?** It is enough to stop an unnoticed overlap at the last moment, in the D-009 case
too. It is not enough to avoid the rework, because both specs are approved by then. In every candidate the text must tell
the other change to cite the new requirement **and** carry its content over; otherwise the repair itself can lose content
(CR-4 above). No candidate checks that this was done.

## Presented

1. C — Warning at archive and a line at the gates (Recommended)
2. A — Warning at archive only

## Recommendation

**C** (4.10 against 3.90 for A): it includes the warning that P-01 asked for and also shows the overlap at G2 and G3, while
the order of the archives and the text of the requirements can still be planned. No near tie: the gap is above 0.10. The
new behaviour should be specified as an added requirement, not as a change of C001-REQ-801, because C010-REQ-208 already
modifies that one and 0.2.1 would create the kind of overlap that it warns about.

## Rejected

- B — Refusal without an option: breaks an archive that works in 0.2.0, comes as late as the warning, and asks for an
  extra option even when P-01 has accepted the overlap (3.10).
- D — Lint rule: the earliest notice, but it needs new data in the lint engine and is only a count at the gate (3.20).
- E — Instruction only: depends on the conductor doing the search, and does nothing for `sdd archive` in a terminal
  (3.20).
