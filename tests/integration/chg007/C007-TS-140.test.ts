// C007-TC-029 — verifies C007-TS-140 (C007-AC-121.1, C007-REQ-121): the checkpoint table in the lite plan template.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { findIds } from "../../../src/model/ids.ts";
import { pluginText, section, templateTable } from "./text-rule.ts";

test("C007-TS-140 — checkpoint table in the lite plan template", () => {
  const text = pluginText("templates/lite/20-plan/plan.md");
  const { comment, header, separator } = templateTable("lite");
  assert.equal(header, "| After | Steps | Expected result | Scenarios | Reason | Why |");
  assert.deepEqual(section(section(text, "Strategy"), "Checkpoints").trimEnd().split("\n"), ["### Checkpoints", comment, "", header, separator]);
  assert.deepEqual(findIds(comment, "007"), []);
  const level2 = parseBlocks(text.split("\n"), 1).headings.filter((h) => h.level === 2).map((h) => h.text);
  assert.deepEqual(level2, ["Strategy", "Tasks", "Test mapping", "Risks"]);
});
