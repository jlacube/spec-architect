---
id: "{{P}}-PLAN"
artifact: plan/lite
change: "{{CHANGE}}"
phase: 20-plan
status: draft
---
# {{CHANGE}} — Plan (lite)

## Strategy

### Checkpoints
<!-- Guidance: one or more rows, in the order in which they are reached; one complete row at least. A demo fills After, Steps, Expected result and Scenarios (TS IDs, and DoD IDs beside them where the demo proves such an item; a release or close row may give DoD IDs alone: DOD-nnn of the change or DOD-G-nn of the constitution). A demo exception fills Reason (foundation, no-visible-effect or external-dependency) and Why, and with foundation also After, Steps and Expected result of the smallest check that runs. After is the covered task that comes last in the Ordered task list, the archive task left out unless it is the only covered task. -->

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|

## Tasks

### {{P}}-T-001 — {{NAME}}
- **Status:** todo
- **Depends on:**
- **Implements:** {{P}}-REQ-101
- **Satisfies AC:** {{P}}-AC-101.1
- **Verified by:** {{P}}-TS-101, {{P}}-TC-001
- **Estimate:** S
- **Targets:**
- **Verification:**
- **Done when:**
- **Try it:** <!-- optional: one command, request or user action and what it shows; leave the line out when the task has none -->

## Test mapping
| TC | TS | Level | Location |
|---|---|---|---|
| {{P}}-TC-001 | {{P}}-TS-101 | unit | |
<!-- Guidance: one row per test case, defining every TC that a task lists under Verified by; Level is unit, integration, e2e, eval or manual. -->

## Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
