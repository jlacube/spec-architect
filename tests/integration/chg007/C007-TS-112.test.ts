// C007-TC-009 — verifies C007-TS-112 (C007-AC-107.1, C007-REQ-107): the order of demos and tasks in the phase-plan skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { blocks, body, pluginText, quoted, section, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"Steps\", \"Expected result\", \"Scenarios\", \"each milestone or checkpoint row\", \"before\", \"covered tasks\""] },
  { cells: ["\"demo exception\", \"other than After\", \"each milestone or checkpoint row\", \"before\", \"covered tasks\""] },
];

outline("C007-TS-112", ROWS, ({ cells }) => {
  const step = section(body(pluginText("skills/phase-plan/SKILL.md")), "Work breakdown and tasks");
  const rule = quoted(cells[0]!);
  assert.ok(rule.length > 2, cells[0]);
  assert.ok(states(step, rule), rule.join(" · "));
  const bounded = blocks(step).map((b) => b.toLowerCase()).filter((b) => b.includes("before") && b.includes("covered tasks"));
  assert.ok(bounded.length > 0);
  for (const b of bounded) assert.ok(!b.split("other than after").join("").includes("after"), b);
  for (const held of ["sdd-planner", "10-strategy.md", "40-work-breakdown.md", "50-tasks/T-*.md".replace("*", ""), "plan.md"]) assert.ok(step.replace(/[`*]/g, "").replace(/\s+/g, " ").includes(held), held);
});
