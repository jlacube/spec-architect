---
id: C004-PLAN-STRATEGY
artifact: plan/strategy
change: CHG-004
phase: 20-plan
status: draft
---
# Strategy

## 3. Milestones

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C004-M-01 | One | Ship part 1 | Tests pass | C004-T-001 |
| C004-M-02 | Two | Ship part 2 | Tests pass | C004-T-001 |
| C004-M-03 | Three | Ship part 3 | Tests pass | C004-T-001 |
| C004-M-04 | Four | Ship part 4 | Tests pass | C004-T-001 |

## 4. Demos

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C004-T-001 | C004-M-01 | `thing report --part 1` | part 1 of the report is printed | C004-TS-101 | — | — |
| C004-T-001 | C004-M-02 | `thing report --part 2` | part 2 of the report is printed | C004-TS-101 | — | — |
| — | C004-M-03 | — | — | — | external-dependency | The report server of part 3 is not delivered yet. |
| C004-T-001 | C004-M-04 | `thing report --part 4` | part 4 of the report is printed | C004-TS-101 | — | — |
