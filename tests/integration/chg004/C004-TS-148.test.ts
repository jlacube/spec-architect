// C004-TC-067 (C004-TS-148, C004-AC-122.1, C004-REQ-122): the helpers that read a CHANGELOG entry and its parts, and their guard test
// (C004-T-049). The test of the entry itself moved to `../chg021/C021-TS-401.test.ts` (C021-REQ-401, which modifies C004-REQ-122): it
// reads the entry of 0.2.0 by its number, not the entry of the version in plugin.json.
import { test } from "node:test";
import assert from "node:assert/strict";

/** The entry of `version`: from its `## <version>` heading to the next level-2 heading. */
export function entryOf(changelog: string, version: string): string {
  const lines = changelog.split(/\r?\n/);
  const at = lines.findIndex((l) => l === `## ${version}` || l.startsWith(`## ${version} `));
  if (at < 0) return "";
  const end = lines.findIndex((l, i) => i > at && /^## /.test(l));
  return lines.slice(at, end < 0 ? lines.length : end).join("\n");
}

/** The level-3 headings of an entry, its parts. */
export const partsOf = (entry: string): string[] => entry.split(/\r?\n/).filter((l) => /^### /.test(l));

test("C004-TS-148 guard — an entry that names a change only in its text, or another version's entry, has no part for it", () => {
  const log = "# Changelog\n\n## 9.9.9 — x\n\nWith CHG-006.\n\n### CHG-004 — a\n\n- y\n\n## 9.9.8\n\n### CHG-007 — b\n";
  const parts = partsOf(entryOf(log, "9.9.9"));
  assert.ok(parts.some((h) => h.includes("CHG-004")));
  assert.ok(!parts.some((h) => h.includes("CHG-006")));
  assert.ok(!parts.some((h) => h.includes("CHG-007")));
  assert.equal(entryOf(log, "9.9"), "");
});
