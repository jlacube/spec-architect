// C007-TC-052 — verifies C007-TS-205 (C007-AC-203.1, C007-REQ-203): the item on the substance of a demo in the plan rubric.
import { test } from "node:test";
import assert from "node:assert/strict";
import { splitCells } from "../../../src/model/blocks.ts";
import { acceptanceText, scenarioLines } from "./outline.ts";
import { body, itemsWith, pluginText, rubricItems, section } from "./text-rule.ts";

const items = (): string[] => rubricItems(section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan"));

test("C007-TS-205 — item on the substance of a demo in the plan rubric", () => {
  const all = items();
  assert.equal(itemsWith(all, ["each demo", "no earlier demo", "token demo", "outside a release or close milestone", "scenario of the change", "Scenarios", "defined", "constitution", "shows", "proves"]).length, 1);
  assert.ok(itemsWith(all, ["token demo", "the same without the covered tasks"]).length > 0);
  assert.ok(itemsWith(all, ["release or close milestone", "covered tasks", "publish, prove or archive the change", "no behaviour that a scenario of the change describes"]).length > 0);
  // The table of the Then step, read from the spec: project type and check.
  const pairs = scenarioLines(acceptanceText("C007-TS-205"), "C007-TS-205").filter((l) => l.trim().startsWith("|")).map(splitCells);
  assert.equal(pairs.length, 5);
  const plain = (s: string): string => s.replace(/[`*]/g, "").toLowerCase();
  const literal = (s: string): string => plain(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const held = itemsWith(all, ["tangible check"]).filter((item) => pairs.every(([type, check]) => new RegExp(`${literal(type!)}\\s*[:|—–-]?\\s*${literal(check!)}`).test(plain(item))));
  assert.ok(held.length > 0);
  const text = section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan").replace(/\s+/g, " ");
  for (const word of ["planning skill", "planning/SKILL.md"]) assert.ok(!text.includes(word), word);
});
