// C007-TC-018 — verifies C007-TS-127 (C007-AC-114.1, C007-REQ-114): the rule for a revision in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"adds\""] },
  { cells: ["\"drops\""] },
  { cells: ["\"reorders\""] },
];

outline("C007-TS-127", ROWS, ({ cells }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const rule = quoted(`"revision", ${cells[0]}, "After", "demo-run step", "demo-run entry", "move together"`);
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
  assert.ok(states(text, ["evidence place", "ID of the new carrier task"]));
});
