// C007-TC-045 — verifies C007-TS-159 (C007-AC-124.1, C007-REQ-124): approval of a stale plan.
import assert from "node:assert/strict";
import { type PlanWs, withPlan } from "./full-plan.ts";
import { approves, gatePlan, phaseStatus, planFile, planText, type Profile, setPlanStatus } from "./gate-plan.ts";
import { outline } from "./outline.ts";

const none = (): void => {};
const rows = (profile: Profile) => (ws: PlanWs): void => ws.write(planFile(profile), planText(profile, true));
const inReview = (ws: PlanWs): void => setPlanStatus(ws, "in-review");

const ROWS: { cells: string[]; build: (ws: PlanWs) => void }[] = [
  { cells: ["full", "without a demo table", "no other edit", "", "2", "stale", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: none },
  { cells: ["lite", "without a checkpoint table", "no other edit", "", "2", "stale", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: none },
  { cells: ["full", "without a demo table", "\"20-plan\" set \"in-review\" in \"change.md\"", "", "2", "in-review", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: inReview },
  { cells: ["lite", "without a checkpoint table", "\"20-plan\" set \"in-review\" in \"change.md\"", "", "2", "in-review", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: inReview },
  { cells: ["full", "with a complete row per milestone", "the row of one milestone removed from \"10-strategy.md\"", "", "2", "stale", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: (ws) => ws.write(planFile("full"), planText("full", true, { without: "C002-M-02" })) },
  { cells: ["full", "with a complete row per milestone", "no other edit", "", "0", "approved", "the Gate log row names no waiver"], build: none },
  { cells: ["full", "without a demo table", "a complete row per milestone in \"## 4. Demos\"", "", "0", "approved", "the Gate log row names no waiver"], build: rows("full") },
  { cells: ["lite", "without a checkpoint table", "one complete row under \"### Checkpoints\", then \"in-review\"", "", "0", "approved", "the Gate log row names no waiver"], build: (ws) => (rows("lite")(ws), inReview(ws)) },
  { cells: ["full", "without a demo table", "no other edit", "--waive LINT-DEMO-001", "0", "approved", "the Gate log row and the waivers of \"change.md\" name LINT-DEMO-001"], build: none },
];

outline("C007-TS-159", ROWS, ({ cells, build }) => {
  const [profile, before, , option, code, status, message] = cells as [Profile, string, string, string, string, string, string];
  withPlan(gatePlan(profile, before.startsWith("with a complete"), "stale"), (ws) => {
    assert.equal(phaseStatus(ws), "stale");
    build(ws);
    approves(ws, { option, code, status, message });
  });
});
