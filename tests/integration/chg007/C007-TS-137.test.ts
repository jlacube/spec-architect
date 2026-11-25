// C007-TC-027 — verifies C007-TS-137 (C007-AC-119.1, C007-REQ-119): the lite plan in the planning skill.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, pluginText, section, states } from "./text-rule.ts";

test("C007-TS-137 — lite plan in the planning skill", () => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const lite = section(text, "Lite plan");
  assert.ok(states(lite, ["Strategy", "Tasks", "Test mapping", "Risks"]));
  assert.ok(states(lite, ["### Checkpoints", "Strategy", "checkpoint table", "one or more rows"]));
  assert.ok(states(lite, ["one sub-section per task", "carrying the task fields", "TS → TC table"]));
});
