// C007-TC-012 — verifies C007-TS-117 (C007-AC-110.1, C007-REQ-110): the smallest check in the planning skill.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, pluginText, states } from "./text-rule.ts";

test("C007-TS-117 — smallest check in the planning skill", () => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  assert.ok(states(text, ["with foundation only", "After, Steps and Expected result", "smallest check that runs", "no Scenarios"]));
});
