// C021-TC-046 — verifies C021-TS-401 (C021-AC-401.1, C021-REQ-401): the 0.2.0 entry of CHANGELOG.md has a level-3 part for each of
// CHG-004, CHG-006 and CHG-007. It reads the entry of 0.2.0 by its number, whatever the version of plugin.json, and replaces the first
// test of `../chg004/C004-TS-148.test.ts`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changelog, entryOf, partsOf } from "./changelog.ts";

test("C021-TS-401: the 0.2.0 entry has a part for CHG-004, CHG-006 and CHG-007", () => {
  const entry = entryOf(changelog(), "0.2.0");
  assert.ok(entry !== "", "CHANGELOG.md has no entry for 0.2.0");
  const parts = partsOf(entry);
  for (const id of ["CHG-004", "CHG-006", "CHG-007"]) assert.ok(parts.some((h) => h.includes(id)), `the 0.2.0 entry has no part for ${id}`);
});
