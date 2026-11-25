// C007-TC-014 — verifies C007-TS-122 (C007-AC-112.1, C007-REQ-112): the rule for After in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"After names\", \"covered task\", \"comes last in the Ordered task list\", \"archive task left out unless it is the only covered task\""] },
  { cells: ["\"After\", \"demo block\", \"checkpoint row\", \"smallest check\""] },
  { cells: ["\"After\", \"no-visible-effect\", \"external-dependency\", \"stays empty\""] },
];

outline("C007-TS-122", ROWS, ({ cells }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const rule = quoted(cells.join(" "));
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
});
