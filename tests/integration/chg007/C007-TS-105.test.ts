// C007-TC-004 — verifies C007-TS-105 (C007-AC-103.1, C007-REQ-103): the place of the demos in the strategy template.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { findIds } from "../../../src/model/ids.ts";
import { pluginText, section, templateTable } from "./text-rule.ts";

test("C007-TS-105 — place in the strategy template", () => {
  const text = pluginText("templates/full/20-plan/10-strategy.md");
  const lines = text.split("\n");
  const level2 = parseBlocks(lines, 1).headings.filter((h) => h.level === 2).map((h) => h.text);
  const at = level2.indexOf("3. Milestones");
  assert.ok(at >= 0);
  assert.equal(level2[at + 1], "4. Demos");

  const { comment, header, separator } = templateTable("full");
  assert.equal(header, "| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |");
  assert.deepEqual(section(text, "4. Demos").trimEnd().split("\n"), ["## 4. Demos", comment, "", header, separator]);
  assert.deepEqual(findIds(comment, "007"), []);
  assert.ok(section(text, "3. Milestones").split("\n").includes("| ID | Name | Goal | Exit criterion | Tasks |"));
});
