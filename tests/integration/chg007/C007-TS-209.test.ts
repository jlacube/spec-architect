// C007-TC-054 — verifies C007-TS-209 (C007-AC-205.1, C007-REQ-205): the item on the demo run in the plan rubric.
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, itemsWith, pluginText, rubricItems, section } from "./text-rule.ts";

const items = (): string[] => rubricItems(section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan"));

test("C007-TS-209 — item on the demo run in the plan rubric", () => {
  const all = items();
  assert.equal(itemsWith(all, ["demo run", "last covered task", "Ordered task list", "handoff.md", "order of the milestones or checkpoint rows", "depends_on", "archive demo", "archive task", "only covered task"]).length, 1);
  assert.ok(itemsWith(all, ["covered tasks", "not dropped", "Tasks cell", "lite", "whose results the Steps"]).length > 0);
  assert.ok(itemsWith(all, ["last covered task", "archive task left out unless it is the only covered task"]).length > 0);
  assert.ok(itemsWith(all, ["demo run", "smallest check", "list item of Verification", "checkbox item of Done when", "starts with Demo run"]).length > 0);
  assert.ok(itemsWith(all, ["archive demo", "Expected result shows the archive itself", "archive task", "runs sdd archive"]).length > 0);
});
