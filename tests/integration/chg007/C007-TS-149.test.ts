// C007-TC-041 — verifies C007-TS-149 (C007-AC-124.1, C007-REQ-124): the demo-presence check only while the plan is open.
import assert from "node:assert/strict";
import { FOLDER, fullPlan, M1, withPlan } from "./full-plan.ts";
import { litePlan } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full", "in \".sdd/\"", "active", "not-started", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/\"", "active", "draft", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "1"] },
  { cells: ["full", "in \".sdd/\"", "active", "in-review", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "1"] },
  { cells: ["full", "in \".sdd/\"", "active", "in-revision", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "1"] },
  { cells: ["full", "in \".sdd/\"", "active", "stale", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "1"] },
  { cells: ["full", "in \".sdd/\"", "active", "approved", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/\"", "stopped", "draft", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/\"", "stopped", "stale", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/\"", "archived", "draft", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/_archive/\"", "archived", "approved", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/_archive/\"", "archived", "draft", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["full", "in \".sdd/_archive/\"", "archived", "stale", "\"20-plan/10-strategy.md\" holds one milestone with neither part", "0"] },
  { cells: ["lite", "in \".sdd/\"", "active", "not-started", "\"20-plan/plan.md\" holds no checkpoint table", "0"] },
  { cells: ["lite", "in \".sdd/\"", "active", "draft", "\"20-plan/plan.md\" holds no checkpoint table", "1"] },
  { cells: ["lite", "in \".sdd/\"", "active", "in-review", "\"20-plan/plan.md\" holds no checkpoint table", "1"] },
  { cells: ["lite", "in \".sdd/\"", "active", "in-revision", "\"20-plan/plan.md\" holds no checkpoint table", "1"] },
  { cells: ["lite", "in \".sdd/\"", "active", "stale", "\"20-plan/plan.md\" holds no checkpoint table", "1"] },
  { cells: ["lite", "in \".sdd/\"", "active", "approved", "\"20-plan/plan.md\" holds no checkpoint table", "0"] },
  { cells: ["lite", "in \".sdd/\"", "stopped", "in-review", "\"20-plan/plan.md\" holds no checkpoint table", "0"] },
  { cells: ["lite", "in \".sdd/_archive/\"", "archived", "approved", "\"20-plan/plan.md\" holds no checkpoint table", "0"] },
];

outline("C007-TS-149", ROWS, ({ cells }) => {
  const [profile, place, status, planStatus, , count] = cells as [string, string, string, string, string, string];
  const folder = place.includes("_archive") ? `_archive/${FOLDER}` : FOLDER;
  const ws = profile === "full" ? fullPlan({ milestones: [M1], status, planStatus, folder }) : litePlan({ nnn: "002", status, planStatus, folder });
  withPlan(ws, () => {
    const md = ws.read("change.md");
    assert.ok(md.includes(`profile: ${profile}\n`) && md.includes(`status: ${status}\n`) && md.includes(`20-plan: { status: ${planStatus} }`), md);
    const found = ws.demoFindings();
    assert.equal(found.length, Number(count), JSON.stringify(found));
  });
});
