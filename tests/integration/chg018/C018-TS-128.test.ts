// C018-TC-028 (C018-TS-128, C018-AC-106.3, C018-REQ-106): a folder "head" and names that only hold the names stay allowed, and the
// refusals of today keep their reason for a path outside the allowed folders.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { claudeWrite, examples, reasonOf } from "./rows.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-128");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-128 row ${i + 1} — ${cell("path")}: ${cell("result")}`, () => {
    const d = claudeWrite(fill("{repo}"), fill(cell("path")));
    if (cell("result") === "allowed") assert.equal(d.rule, "allow", d.message);
    else {
      assert.equal(d.rule, "GUARD-PATH-001");
      assert.equal(reasonOf(d.message), "the path is outside .sdd/", d.message);
    }
  });
});
