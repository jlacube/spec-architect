// C007-TC-003 — verifies C007-TS-153 (C007-AC-102.1, C007-REQ-102): the form of the demo table in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { blocks, body, literal, pluginText, states, templateTable } from "./text-rule.ts";

const ROWS: { cells: string[]; build: { words?: string[]; literal?: string } }[] = [
  { cells: ["\"## 4. Demos\", \"10-strategy.md\", \"one row per milestone\""], build: { words: ["## 4. Demos", "10-strategy.md", "one row per milestone"] } },
  { cells: ["the literal header line of C007-TS-105"], build: { literal: templateTable("full").header } },
  { cells: ["\"### Checkpoints\", \"Strategy\", \"plan.md\""], build: { words: ["### Checkpoints", "Strategy", "plan.md"] } },
  { cells: ["the literal header line of C007-TS-140"], build: { literal: templateTable("lite").header } },
  { cells: ["\"Milestone\", \"never the first column\""], build: { words: ["Milestone", "never the first column"] } },
  { cells: ["\"Reason\", \"Why\", \"blank or —\""], build: { words: ["Reason", "Why", "blank or —"] } },
  { cells: ["\"steps\", \"numbered\", the literal \"<br>\""], build: { words: ["steps", "numbered"], literal: "<br>" } },
  { cells: ["\"pipe\", \"backslash\""], build: { words: ["pipe", "backslash"] } },
  { cells: ["\"commands\", \"literal output\", \"in backticks\", \"IDs\", \"plain text\""], build: { words: ["commands", "literal output", "in backticks", "IDs", "plain text"] } },
];

outline("C007-TS-153", ROWS, ({ build }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const plain = (s: string): string => s.replace(/[`*]/g, "");
  if (build.literal !== undefined && build.words !== undefined)
    assert.ok(blocks(text).some((b) => plain(b).includes(plain(build.literal!)) && build.words!.every((w) => plain(b).toLowerCase().includes(w.toLowerCase()))), JSON.stringify(build));
  else if (build.literal !== undefined) assert.ok(literal(text, build.literal), build.literal);
  else assert.ok(states(text, build.words!), build.words!.join(" · "));
});
