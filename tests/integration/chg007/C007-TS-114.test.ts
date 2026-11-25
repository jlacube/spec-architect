// C007-TC-010 — verifies C007-TS-114 (C007-AC-108.1, C007-REQ-108): the ordering rule in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, section, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"Ordered task list\", \"covered tasks of each milestone or checkpoint row\", \"before\", \"tasks that only later milestones or rows cover\""] },
  { cells: ["\"Ordered task list\", \"except where depends_on requires another order\""] },
  { cells: ["\"Ordered task list\", \"every non-dropped task exactly once\", \"in a topological order of depends_on\""] },
];

outline("C007-TS-114", ROWS, ({ cells }) => {
  const text = section(body(pluginText("skills/planning/SKILL.md")), "Hand-off");
  const rule = quoted(cells.join(" "));
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
});
