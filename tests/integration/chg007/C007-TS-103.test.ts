// C007-TC-002 — verifies C007-TS-103 (C007-AC-102.1, C007-REQ-102): the planning skill names the parts of a demo block.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"After\"", "\"ID of one task\""] },
  { cells: ["\"Steps\"", "\"commands, requests or user actions\", \"in the order\""] },
  { cells: ["\"Expected result\"", "\"sees, receives or opens\""] },
  { cells: ["\"Scenarios\"", "\"acceptance scenarios\", \"demo shows\""] },
  { cells: ["\"Scenarios\"", "\"DoD items\", \"demo proves\", \"DOD-G\""] },
  { cells: ["\"Scenarios\"", "\"feature milestone\", \"TS IDs\", \"DoD IDs\", \"beside them\""] },
  { cells: ["\"Scenarios\"", "\"release or close milestone\", \"TS IDs\", \"DoD IDs\", \"mix\""] },
];

outline("C007-TS-103", ROWS, ({ cells }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const rule = quoted(cells.join(" "));
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
});
