// C020-TC-009 (C020-TS-109, C020-AC-103.1, C020-REQ-103): the conductor of each package replaces each missing tool, one test per Examples
// row (rows from the spec): the pinned sentences of the two rules (rules.ts), the same in the three packages, and no detour of the note
// under C020-AC-111.1 in either.
import { test } from "node:test";
import assert from "node:assert/strict";
import { examples } from "./rows.ts";
import { conductorText, detours, holds, NO_CRON, NO_USAGE, PACKAGES, type Package } from "./rules.ts";

test("C020-TS-109 — neither rule holds a detour", () => {
  assert.deepEqual(detours(NO_CRON), []);
  assert.deepEqual(detours(NO_USAGE), []);
});

const { header, rows } = examples("C020-TS-109");
rows.forEach((row, i) => {
  const pkg = row[header.indexOf("package")] as Package;
  test(`C020-TS-109 row ${i + 1} — the conductor of the ${pkg} replaces each missing tool`, () => {
    assert.ok(PACKAGES.includes(pkg), pkg);
    const text = conductorText(pkg);
    for (const sentence of [NO_CRON, NO_USAGE]) assert.ok(holds(text, sentence), `the ${pkg} lacks: ${sentence}`);
  });
});
