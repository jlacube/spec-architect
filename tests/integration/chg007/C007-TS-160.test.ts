// C007-TC-046 — verifies C007-TS-160 (C007-AC-124.1, C007-REQ-124): the gate summary counts the finding before P-01 decides.
import assert from "node:assert/strict";
import { M1, withPlan } from "./full-plan.ts";
import { gatePlan, ok, phaseStatus, type Profile, setPlanStatus } from "./gate-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full", "stale", "1"] },
  { cells: ["full", "in-review", "1"] },
  { cells: ["full", "approved", "0"] },
  { cells: ["lite", "stale", "1"] },
  { cells: ["lite", "in-review", "1"] },
  { cells: ["lite", "approved", "0"] },
];

outline("C007-TS-160", ROWS, ({ cells }) => {
  const [profile, status, errors] = cells as [Profile, string, string];
  withPlan(gatePlan(profile, false, status === "stale" ? "stale" : "approved", [M1]), (ws) => {
    if (status === "in-review") setPlanStatus(ws, status);
    assert.equal(phaseStatus(ws), status);
    const r = ok(ws, "gate", "show", "002", "20-plan");
    assert.match(r.stdout, new RegExp(`^Lint: ${errors} error · \\d+ warn · \\d+ info$`, "m"));
    assert.equal(ws.lint().findings.filter((f) => f.severity === "error" && f.code !== "LINT-DEMO-001").length, 0);
  });
});
