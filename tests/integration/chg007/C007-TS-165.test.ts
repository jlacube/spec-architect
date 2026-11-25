// C007-TC-049 — verifies C007-TS-165 (C007-AC-127.1, C007-REQ-127): the limit on archive demos in the planning skill.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, pluginText, states } from "./text-rule.ts";

test("C007-TS-165 — limit on archive demos in the planning skill", () => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  assert.ok(states(text, ["archive demo", "allowed only where the archive task is the only covered task"]));
});
