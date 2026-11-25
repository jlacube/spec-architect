// C007-TC-011 — verifies C007-TS-115 (C007-AC-109.1, C007-REQ-109): the closed reason list in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { blocks, body, pluginText, quoted, states } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["\"foundation\", \"set-up\", \"spike\""] },
  { cells: ["\"no-visible-effect\", \"migration\", \"refactor\""] },
  { cells: ["\"external-dependency\", \"unavailable\""] },
];

outline("C007-TS-115", ROWS, ({ cells }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const rule = quoted(cells.join(" "));
  assert.ok(rule.length > 1, cells.join(" | "));
  assert.ok(states(text, rule), rule.join(" · "));
  assert.ok(states(text, ["demo exception", "Reason", "Why", "one sentence"]));
  const list = "foundation, no-visible-effect or external-dependency";
  const plain = (b: string): string => b.replace(/[`*]/g, "");
  assert.ok(states(text, ["Reason", "closed list", list]));
  assert.ok(blocks(text).some((b) => plain(b).includes("Reason") && plain(b).includes("closed list") && plain(b).includes(list)), "the list is literal");
});
