// C007-TC-053 — verifies C007-TS-207 (C007-AC-204.1, C007-REQ-204): the item on demo exceptions in the plan rubric.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, itemsWith, pluginText, rubricItems, section } from "./text-rule.ts";

const items = (): string[] => rubricItems(section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan"));

test("C007-TS-207 — item on demo exceptions in the plan rubric", () => {
  const all = items();
  assert.equal(itemsWith(all, ["each demo exception", "justified", "foundation", "smallest check"]).length, 1);
  assert.ok(itemsWith(all, ["foundation (set-up or spike)", "no-visible-effect (migration or refactor)", "external-dependency (something that the demo needs is unavailable)", "cost is no reason"]).length > 0);
  assert.ok(itemsWith(all, ["smallest check that runs", "After, Steps and Expected result"]).length > 0);
});
