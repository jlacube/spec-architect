// C007-TC-008 — verifies C007-TS-111 (C007-AC-106.1, C007-REQ-106): the means of slicing in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"thinnest end-to-end path\", \"first\""] },
  { cells: ["\"vertical slices\", \"after\""] },
  { cells: ["\"thinnest option of each layer\", \"first slice\""] },
  { cells: ["\"stand-ins\", \"not built yet\""] },
  { cells: ["\"foundations\", \"what the next slice uses\""] },
];

outline("C007-TS-111", ROWS, ({ cells }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const rule = quoted(cells.join(" "));
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
  assert.ok([...body(pluginText("skills/planning/SKILL.md"))].length <= 24_000, "Skill size of the constitution");
});
