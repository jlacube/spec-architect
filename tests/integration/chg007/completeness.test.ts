// C007-TC-107 — every untagged scenario of the three capabilities has its test file (C007-ADR-004 item 5).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { acceptanceText } from "./outline.ts";

/** The scenario IDs of an acceptance text that carry no tag: no `@…` line directly above the Scenario line. */
function untagged(text: string): string[] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  return lines.flatMap((l, i) => {
    const id = /^\s*Scenario(?: Outline)?: (C007-TS-\d+)/.exec(l)?.[1];
    return id !== undefined && !/^\s*@/.test(lines[i - 1] ?? "") ? [id] : [];
  });
}

test("C007-TC-107 — 71 untagged scenarios, a file for each", () => {
  const ids = ["C007-TS-101", "C007-TS-201", "C007-TS-301"].flatMap((ts) => untagged(acceptanceText(ts)));
  assert.equal(ids.length, 71);
  assert.equal(new Set(ids).size, 71);
  const files = readdirSync(join(repoRoot(), "tests", "integration", "chg007")).filter((f) => /^C007-TS-\d+\.test\.ts$/.test(f));
  assert.deepEqual(files.map((f) => f.slice(0, 11)).sort(), [...ids].sort());
});
