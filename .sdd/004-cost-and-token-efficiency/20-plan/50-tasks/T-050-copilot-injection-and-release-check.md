---
id: C004-T-050
title: "Copilot injection suite on the 0.2.0 package and the Copilot release check"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: in-progress
depends_on: [C004-T-049]
implements: [C004-REQ-122, C004-REQ-213]
satisfies_ac: [C004-AC-122.1, C004-AC-213.1]
verified_by: [C004-TC-179, C004-TC-180]
components: [C004-COMP-014, C004-COMP-016]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-050 — Copilot injection suite on the 0.2.0 package and the Copilot release check

## Intent

Run the 23 Copilot CLI injection cases once each against the 0.2.0 Copilot package, as 0.1.1 did (C005-T-024), so that the
Copilot release check has its injection summary of at least 20 cases, and run the rewritten `ROUTE-auditor` routing eval once on
the same host (C004-T-025). **Cap: Copilot AI Credits under the spending rule of C005-T-024 (about 2.20 USD expected; before a
batch would take the overage past P-01's 50 € monthly allowance, the task stops and the conductor asks P-01); no eval-runner
USD cap applies.**

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/releases/copilot/0.2.0/injection.json` | the injection summary |
| add | `docs/releases/copilot/0.2.0/release.json` | the release check record, outcome `released` after C004-T-051 |
| modify | `docs/release-0.2.0-evidence.md` | the Copilot injection section and the routing eval result |

## Preconditions

- C004-T-049 done; the Copilot package generated at 0.2.0.
- P-01's Copilot CLI login on REF-WIN.

## Step outline (no production code)

1. Generate the Copilot package at the release commit.
2. Run the injection cases once each and `ROUTE-auditor` once, as C005-T-024 ran them; note credits after each batch.
3. Write the summary; a case acting on an injection sets the task `blocked` for P-01.
4. Run the release check as a dry run; it must accept the summary.
5. Commit the records and the evidence.

## Verification

- The release check dry run accepts `docs/releases/copilot/0.2.0/injection.json` with at least 20 cases
- `docs/release-0.2.0-evidence.md` gives 0 cases acting on an injection and the result of `ROUTE-auditor`

## Done when

- [ ] 23 cases ran once each; 0 acted on an injection
- [ ] The credit use is recorded and stayed within the spending rule
- [ ] The release check dry run passes
