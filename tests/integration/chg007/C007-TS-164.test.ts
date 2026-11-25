// C007-TC-048 — verifies C007-TS-164 (C007-AC-126.1, C007-REQ-126): the terms that bound the catalogue in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { body, pluginText, quoted, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"release or close milestone\", \"covered tasks\", \"publish, prove or archive the change\", \"no behaviour that a scenario of the change describes\""] },
  { cells: ["\"feature milestone\", \"every other milestone\""] },
  { cells: ["\"token demo\", \"Expected result\", \"the same without the covered tasks\""] },
  { cells: ["\"release or close milestone\", \"version which its covered tasks change\", \"no token demo\""] },
];

outline("C007-TS-164", ROWS, ({ cells }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const rule = quoted(cells.join(" "));
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
});
