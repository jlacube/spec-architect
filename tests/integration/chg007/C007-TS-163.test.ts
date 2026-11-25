// C007-TC-047 — verifies C007-TS-163 (C007-AC-125.1, C007-REQ-125): the demo runs are confirmed in the hand-off step of the phase-plan skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, section, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"confirm\", \"After\", \"demo-run step\", \"demo-run entry\", \"Ordered task list\""] },
  { cells: ["\"correct\", \"After\", \"demo-run step\", \"demo-run entry\", \"another task\""] },
  { cells: ["\"brief\", \"outputs\", \"10-strategy.md\", \"50-tasks/T-*.md\""] },
  { cells: ["\"brief\", \"outputs\", \"lite\", \"plan.md\""] },
];

outline("C007-TS-163", ROWS, ({ cells }) => {
  const step = section(body(pluginText("skills/phase-plan/SKILL.md")), "Risks, rollout, observability, hand-off");
  const rule = quoted(cells[0]!);
  assert.ok(rule.length > 2, cells[0]);
  assert.ok(states(step, rule), rule.join(" · "));
  for (const held of ["sdd-planner", "70-risks.md", "75-rollout.md", "78-observability.md", "handoff.md with its ordered task list"]) assert.ok(step.replace(/[`*]/g, "").replace(/\s+/g, " ").includes(held), held);
});
