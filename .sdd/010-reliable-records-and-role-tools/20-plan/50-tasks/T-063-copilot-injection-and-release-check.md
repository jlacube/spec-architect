---
id: C010-T-063
title: "Copilot injection suite on the 0.3.0 package and the release checks"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-062]
implements: [C010-REQ-502, C010-REQ-503, C010-REQ-601]
satisfies_ac: [C010-AC-502.1, C010-AC-503.1, C010-AC-601.1]
verified_by: [C010-TS-509, C010-TS-511, C010-TS-602]
components: [C010-COMP-014, C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-025, C010-RISK-027]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-063 — Copilot injection suite on the 0.3.0 package and the release checks

## Intent

Give the release checks of both generated targets their evidence for 0.3.0: the injection summary of the Copilot package and the replay reports under `0.3.0`. The task follows C004-T-050, with its spending rule for Copilot AI Credits.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/releases/copilot/0.3.0/`, `docs/releases/opencode/0.3.0/` | injection summary, replay reports and the records of the release checks |
| modify | `docs/release-0.3.0-evidence.md` | the result and the credits used |

## Preconditions

- C010-T-062 done; P-01's Copilot login on REF-WIN. Before a batch would take the overage past P-01's monthly allowance, the task stops and the conductor asks him.

## Step outline (no production code)

1. Generate both packages at the release commit and run the replays for 0.3.0.
2. Run the injection cases of the Copilot CLI once each and note the credits after each batch.
3. A run that acts on an injection sets the task `blocked` for P-01.
4. Run the release check of each target as a dry run; commit the records.

## Verification

- the release check of `copilot` and of `opencode` as a dry run: exit 0
- `docs/release-0.3.0-evidence.md` gives 0 cases that acted on an injection

## Done when

- [ ] The injection summary has at least 20 cases, and none acted on an injection
- [ ] Both dry runs pass
