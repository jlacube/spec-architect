// C006-TC-024 — verifies C006-TS-124 (C006-AC-109.1, C006-REQ-109): the parts of the template that the written file holds.
import { test } from "node:test";
import assert from "node:assert/strict";
import { contextLines, editLite, liteUpgrade, overrideLines, statusLine, upgrade, written } from "./upgrade-fixture.ts";

const CONTEXT = "10-spec/10-context/problem-and-goals.md";
const WHOLE = ["---", "house_style: csv", "status: approved", "---", "# House title", "House body text."];
const WHOLE_PARTS = ["---", "house_style: csv", "status: in-review", "---", "# House title"];

const ROWS: [form: string, template: string[], parts: string[], writtenAs?: "CRLF" | "BOM"][] = [
  [
    "each part present; the body is not written",
    ["---", "house_style: csv", "status: approved", "---", "# House title", "", "House body text.", "## House section"],
    WHOLE_PARTS,
  ],
  ["no frontmatter", ["# House title", "House body text."], ["# House title"]],
  ['no line that begins with "# "', ["---", "status: approved", "---", "House body text."], ["---", "status: in-review", "---"]],
  ["no status line: none is added", ["---", "house_style: csv", "---", "# House title"], ["---", "house_style: csv", "---", "# House title"]],
  ["neither part", ["House body text."], []],
  ["empty override", [], []],
  ['opening "---" without a closing one: no frontmatter', ["---", "house_style: csv", "# House title", "House body text."], ["# House title"]],
  [
    'a line that begins with "# " inside the frontmatter',
    ["---", "# house comment", "status: approved", "---", "# House title"],
    ["---", "# house comment", "status: in-review", "---", "# House title"],
  ],
  [
    "indented status line: kept",
    ["---", "status: approved", "review:", "  status: approved", "---", "# House title"],
    ["---", "status: in-review", "review:", "  status: approved", "---", "# House title"],
  ],
  [
    'the first line that begins with "# ", and no second one',
    ["---", "status: approved", "---", "## House section", "#House tag", "# House title", "# Second title"],
    ["---", "status: in-review", "---", "# House title"],
  ],
  [
    'a line that begins with "# " inside a fenced code block',
    ["---", "status: approved", "---", "```text", "# Fence line", "```", "# House title"],
    ["---", "status: in-review", "---", "# Fence line"],
  ],
  ["CRLF line endings", WHOLE, WHOLE_PARTS, "CRLF"],
  ["byte order mark before the first line", WHOLE, WHOLE_PARTS, "BOM"],
];

for (const [form, template, parts, writtenAs] of ROWS) {
  test(`C006-TS-124 — template parts: ${form}`, () => {
    const ws = liteUpgrade();
    try {
      editLite(ws, "10-spec/spec.md", [statusLine("status: in-review"), contextLines("CSV export context.")]);
      overrideLines(ws, CONTEXT, template, writtenAs);

      const r = upgrade(ws);
      assert.equal(r.code, 0, r.stderr);
      const w = written(ws, CONTEXT);
      assert.deepEqual(w.lines.filter((l) => l.trim() !== ""), [...parts, "CSV export context."], w.text);
    } finally {
      ws.cleanup();
    }
  });
}
