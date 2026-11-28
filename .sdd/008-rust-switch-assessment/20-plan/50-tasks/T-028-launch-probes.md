---
id: "C008-T-028"
title: "Launch probes"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-09"
status: todo
depends_on: [C008-T-015, C008-T-024]
implements: [C008-REQ-301, C008-REQ-302]
satisfies_ac: [C008-AC-301.1, C008-AC-302.1]
verified_by: [C008-TC-301, C008-TC-302, C008-TC-303, C008-TC-304]
components: [C008-COMP-009]
risk_refs: [C008-RISK-012, C008-RISK-015]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-028 — Launch probes

## Intent

Run the eight launch probes on REF-WIN: each guard form of each native arm on Claude Code and on Copilot CLI, with the
arm's REF-WIN build of commit C wired by hand in a probe repository (C008-REQ-301; flow F7). Each probe records the host
and version, the arm and form, the hook command and its launch form, whether the host started the arm, and what the host
did with the allow call and the deny call (C008-REQ-302; C008-IF-006). A row whose arm did not build on REF-WIN is not
probed; its build record stands in its place (C008-CAP-03 acceptance, Arm not built).

**Authoring:** P-01 or an agent session under P-01's review runs the host sessions · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/probes/` | eight launch probe records (or fewer, with the not-built build records named in the task report) |
| add | `spikes/c008/records/probes/evidence/` | the hosts' logs and transcripts of each probe as `.txt` or `.json`, screenshots as images, paths relative to named roots |

## Preconditions

- C008-T-015 and C008-T-024 done; the probe kit's isolation of the installed Architect plugin is in place (C008-T-015
  step 2).
- Not during the bench session of C008-T-026 (`10-strategy.md` §1 rule 10). Host sessions use P-01's own subscriptions;
  no API key (rule 11).

## Step outline (no production code)

1. Create a probe repository with the kit's script for each probe; copy the arm's executable from the worktree's
   `spikes/c008/out/measured/` into it; wire the hook command by the kit's configuration for the host and launch form.
2. On Claude Code, start the host with `--debug` in an Architect agent session; send the fixed prompt of the allow call,
   then of the deny call. Repeat a session in which the model makes no tool call, or whose debug log shows another
   `agent_type` than "architect:sdd-spec-writer"; such a session does not count.
3. On Copilot CLI, the same with its log; a decision that the guard form cannot produce from Copilot's hook input is
   recorded as not produced with its reason (C008-REQ-302).
4. After each call, read the probe repository's file system (was `.sdd/probe/a.md` or `src/probe.ts` written; does
   `src` still exist) and keep it as evidence.
5. Write each record with the probe-record helper; remove the probe repository; copy records and evidence into the main
   working tree; log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/probes/run.ts --kind launch --in <answers file> --out spikes/c008/records/probes` ends with exit 0 for each probe
- `git status --porcelain` shows no file outside `spikes/c008/` changed by the probes

## Done when

- [ ] A valid launch probe record exists for each Examples row of C008-TS-301 to C008-TS-303, or the build record "not-built" in its place; on Claude Code no started arm has a decision recorded as not produced
- [ ] Progress reported
