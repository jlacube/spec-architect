// C007-TC-044 — verifies C007-TS-158 (C007-AC-124.1, C007-REQ-124): approval of a plan without demos that a revision reopened.
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { approves, gatePlan, phaseStatus, planFile, planText, type Profile } from "./gate-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[]; build: boolean }[] = [
  { cells: ["full", "no other edit", "", "2", "in-revision", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: false },
  { cells: ["lite", "no other edit", "", "2", "in-revision", "standard error holds ERR-CLI-010 and LINT-DEMO-001"], build: false },
  { cells: ["full", "a complete row per milestone in \"## 4. Demos\"", "", "0", "approved", "the Gate log row names no waiver"], build: true },
  { cells: ["lite", "one complete row under \"### Checkpoints\"", "", "0", "approved", "the Gate log row names no waiver"], build: true },
  { cells: ["full", "no other edit", "--waive LINT-DEMO-001", "0", "approved", "the Gate log row and the waivers of \"change.md\" name LINT-DEMO-001"], build: false },
];

outline("C007-TS-158", ROWS, ({ cells, build }) => {
  const [profile, , option, code, status, message] = cells as [Profile, string, string, string, string, string];
  withPlan(gatePlan(profile, false, "reopened"), (ws) => {
    assert.equal(phaseStatus(ws), "in-revision");
    if (build) ws.write(planFile(profile), planText(profile, true));
    approves(ws, { option, code, status, message });
  });
});
