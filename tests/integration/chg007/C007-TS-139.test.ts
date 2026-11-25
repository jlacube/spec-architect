// C007-TC-028 — verifies C007-TS-139 (C007-AC-120.1, C007-REQ-120): the parts of a checkpoint row in the planning skill.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, pluginText, states } from "./text-rule.ts";

test("C007-TS-139 — parts of a checkpoint row in the planning skill", () => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  assert.ok(states(text, ["checkpoint row", "parts of a demo block", "parts of a demo exception"]));
});
