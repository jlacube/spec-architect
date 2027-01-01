// C021-TC-051 — verifies C021-TS-406 (C021-AC-405.1, C021-REQ-405): for each Examples row, the 0.2.1 entry of CHANGELOG.md has at least
// one list item that holds all of its words. One case per row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changelog, entryOf, listItems } from "./changelog.ts";

const ROWS: string[][] = [
  ["sdd pack", "sdd changes", "phase"],
  ["sdd estimate", "sdd gate show", "correction"],
  ["Stop", "current phase"],
  ["revise", "stopped"],
  ["sdd archive", "overlap", "WARN-CLI-007"],
  ["sdd gate show", "overlap"],
  ["0.2.0", "Copilot"],
];

ROWS.forEach((words, i) => {
  test(`C021-TS-406 row ${i + 1}: a list item of the 0.2.1 entry holds ${words.map((w) => `"${w}"`).join(", ")}`, () => {
    const entry = entryOf(changelog(), "0.2.1");
    assert.ok(entry !== "", "CHANGELOG.md has no entry for 0.2.1");
    const items = listItems(entry);
    assert.ok(items.some((item) => words.every((w) => item.includes(w))), items.join("\n"));
  });
});
