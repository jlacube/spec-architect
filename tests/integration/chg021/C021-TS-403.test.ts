// C021-TC-048 — verifies C021-TS-403 (C021-AC-402.1, C021-REQ-402): CHANGELOG.md has an entry for each of 0.1.0, 0.1.1, 0.2.0 and
// 0.2.1, and no heading of the file holds "not yet tagged", in upper or lower case.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changelog, entryOf } from "./changelog.ts";

test("C021-TS-403: the four entries exist, and no heading says not yet tagged", () => {
  const text = changelog();
  for (const v of ["0.1.0", "0.1.1", "0.2.0", "0.2.1"]) assert.ok(entryOf(text, v) !== "", `no entry for ${v}`);
  const headings = text.split(/\r?\n/).filter((l) => /^#{1,6} /.test(l));
  assert.deepEqual(headings.filter((h) => /not yet tagged/i.test(h)), []);
});
