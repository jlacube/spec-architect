---
id: C021-ADR-003
artifact: plan/adr
change: CHG-021
phase: 20-plan
status: accepted
---
# C021-ADR-003 — How the four waived results of CHG-004 are taken

## Context and problem

CHG-004 was closed with four results still to come: C004-NFR-101, C004-NFR-102, C004-NFR-103 and C004-NFR-301 (waiver Q-waiver-01 of
CHG-004, 2026-12-29). Each needs the next full and the next lite change after the archive of CHG-004. CHG-021 is that full change.
Ideation §11 leaves to the plan how the results are taken. Without a decision, the figures are read at the wrong moment, or a change that
was never measured is reported as within the target.

## Considered options

The method is fixed by the four NFRs, and none of its steps has an alternative worth an options analysis
([nfr.md of CHG-004](../../../_archive/004-cost-and-token-efficiency/10-spec/30-nfr/nfr.md)). One point has two readings, and it is not
material: which change is "the next lite change". CHG-020 is lite and was archived on 2026-12-29, about two and a half hours after CHG-004;
its last G3 approval also came after that archive.

1. The next lite change that starts after the archive of CHG-004 (recommended).
2. CHG-020.

## Decision outcome

**Full change: CHG-021 supplies its four values.** They need no further run and no change of the CLI.

| Result | Read from | Limit (baseline CHG-007) | First value | Final value |
|---|---|---|---|---|
| C004-NFR-101, tokens | line `Target total` of `sdd gate show 021 20-plan`, from `.sdd/usage.jsonl` | 16,736,333 (80 %) | first G3 approval | last G3 approval |
| C004-NFR-102, working time | line `Target working time`, same source | 5 h 53 min (90 %) | first G3 approval | last G3 approval |
| C004-NFR-103, `sdd` calls | line `Target sdd calls`, same source | 279.5 (50 %) | first G3 approval | last G3 approval |
| C004-NFR-301, post-gate errors | line `Quality`, from the Gate log in `change.md` | 0 | first G3 approval | archive |

- **When to read.** The lines are read right after a G3 approval, when the window of the plan is closed and only entries count. A later
  revision of any phase adds entries, so the value is final only at the last G3 approval before the archive. The error count can rise until
  the archive.
- **Who records.** The task that archives CHG-021 reads the four lines and writes the full value into the four rows of
  [nfr-results.md](../../../../docs/nfr-results.md) §9. The lite value of each row stays `pending`.
- **A missed limit is a result.** It is recorded as missed and does not hold the release: the four NFRs are no DoD item of CHG-021.
- **D2 does not falsify the values.** `sdd gate show` of 0.2.0 leaves out the window of the plan only while an earlier phase is under
  correction. A G3 approval needs an approved spec, so at that moment no such correction is open.

**Lite change: its four values wait.** CHG-021 cannot supply them. P-01 chose option 1 on 2026-12-30
(`../questions-log.md`, Q-litechange-01): the metric runs from the idea to the approved plan, and CHG-020 passed most of that way before CHG-004 was closed. It has no entry in
`.sdd/usage.jsonl`, so its tokens, working time and calls cannot be measured. Its error count is 6 against a
limit of 1.

## Consequences

- Good: the full values come from the normal gates of this change, at no cost.
- Bad: the rows of `nfr-results.md` stay half open until a lite change has run. CHG-003 and CHG-014 are lite and not started; either can
  supply the values.
- Bad: option 1 leaves out a change whose error count is above its limit. The record therefore names CHG-020 and its count beside the
  open lite value.
- `sdd gate show 020 20-plan` prints 0 and `within` for the three usage targets of a change that has no entry. This is no result. The
  record states for each value how many entries it rests on.
- The archived files of CHG-004 and its waivers are not edited (C021-CON-01). The usage record is only read (C021-CON-02). `sdd usage` is
  not used for this, because it can append entries.
- Component: C021-COMP-003 (it prints the lines; its new behaviour for a suspended window does not change these values). Constraints:
  C021-CON-01, C021-CON-02.
