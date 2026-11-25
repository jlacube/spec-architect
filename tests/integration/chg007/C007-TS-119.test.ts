// C007-TC-013 — verifies C007-TS-119 (C007-AC-111.1, C007-REQ-111): the catalogue entry per project type.
import assert from "node:assert/strict";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { tables } from "../../../src/lint/spec.ts";
import { outline } from "./outline.ts";
import { body, pluginText } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["UI", "a screen or a user step", "none beyond the implementer's session"] },
  { cells: ["API or backend", "a request and its shown response", "none beyond the implementer's session"] },
  { cells: ["CLI", "a command and its printed output", "none beyond the implementer's session"] },
  { cells: ["library", "a small example program and its output", "none beyond the implementer's session"] },
  { cells: ["agent prompts", "one scripted run on a fixture at the dev tier, with its recorded transcript", "one paid model run"] },
];

const HEADER = ["Project type", "Tangible check", "Expected cost of one run"];
const plain = (c: string): string => c.replace(/[`*]/g, "").toLowerCase();

outline("C007-TS-119", ROWS, ({ cells }) => {
  const lines = body(pluginText("skills/planning/SKILL.md")).split("\n");
  const own = tables({ lines, blocks: parseBlocks(lines, 1) }, "").filter((t) => HEADER.every((h, i) => t.header[i] === h.toLowerCase()) && t.header.length === HEADER.length);
  assert.equal(own.length, 1, "one such table");
  const found = own[0]!.rows.map((r) => r.raw.map(plain));
  assert.deepEqual(found.filter((r) => r[0] === plain(cells[0]!)), [cells.map(plain)]);
  assert.deepEqual([...found].sort(), ROWS.map((r) => r.cells.map(plain)).sort());
});
