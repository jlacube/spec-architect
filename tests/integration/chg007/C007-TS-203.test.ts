// C007-TC-051 — verifies C007-TS-203 (C007-AC-202.1, C007-REQ-202): the item on the later milestones in the plan rubric.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, itemsWith, pluginText, rubricItems, section } from "./text-rule.ts";

const items = (): string[] => rubricItems(section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan"));

test("C007-TS-203 — item on the later milestones in the plan rubric", () => {
  const own = itemsWith(items(), ["each milestone", "checkpoint row", "after the first", "see, call or run", "no earlier one shows", "vertical slice", "release or close", "demo exception"]);
  assert.equal(own.length, 1);
  assert.equal(itemsWith(own, ["work on one layer", "a finding", "release or close milestone", "command output"]).length, 1);
});
