// C006-TC-025 — verifies C006-TS-125 (C006-AC-109.1, C006-REQ-109): the moved text is unchanged line by line.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { contextLines, editLite, liteUpgrade, overrideLines, upgrade, written } from "./upgrade-fixture.ts";

const CONTEXT = "10-spec/10-context/problem-and-goals.md";
const HOUSE = ["---", "status: approved", "---", "# House title", "House body text."];
const MOVED = [
  "CSV export context, built with sdd {{VERSION}}.",
  "status: approved",
  "# No title of the file",
  "",
  "### Rules for C# ##",
  "  - [ ] an indented line",
  "---",
  "Last line of the context.",
];

const ROWS: [endings: "LF" | "CRLF", template: string[] | null, title: string][] = [
  ["LF", HOUSE, "# House title"],
  ["CRLF", HOUSE, "# House title"],
  ["LF", null, "# Problem and goals"],
];

for (const [endings, template, title] of ROWS) {
  test(`C006-TS-125 — spec.md with ${endings} line endings, ${template ? "the override" : "no override"}: the eight lines are moved unchanged`, () => {
    const ws = liteUpgrade();
    try {
      editLite(ws, "10-spec/spec.md", [contextLines(...MOVED)], endings === "CRLF" ? "\r\n" : "\n");
      const lite = readFileSync(join(ws.dir, "10-spec", "spec.md"), "utf8");
      assert.equal(/[^\r]\n/.test(lite), endings === "LF");
      assert.equal(lite.includes("\r\n"), endings === "CRLF");
      if (template) overrideLines(ws, CONTEXT, template);
      else assert.ok(!existsSync(join(ws.root, ".sdd", "_templates", "full")));

      const r = upgrade(ws);
      assert.equal(r.code, 0, r.stderr);
      const w = written(ws, CONTEXT);
      const lines = [...w.lines];
      while (lines.at(-1) === "") lines.pop();
      assert.deepEqual(lines.slice(-MOVED.length), MOVED, w.text);
      assert.equal(w.title, title, w.text);
    } finally {
      ws.cleanup();
    }
  });
}
