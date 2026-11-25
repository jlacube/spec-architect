// C007-TC-050 — verifies C007-TS-201 (C007-AC-201.1, C007-REQ-201): the item on the first milestone in the plan rubric.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, itemsWith, pluginText, rubricItems, section } from "./text-rule.ts";

const items = (): string[] => rubricItems(section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan"));

test("C007-TS-201 — item on the first milestone in the plan rubric", () => {
  const own = itemsWith(items(), ["first milestone", "first checkpoint row", "thinnest end-to-end path", "demo exception"]);
  assert.equal(own.length, 1);
  assert.equal(itemsWith(own, ["stand-ins included", "without a milestone", "a finding"]).length, 1);
});
