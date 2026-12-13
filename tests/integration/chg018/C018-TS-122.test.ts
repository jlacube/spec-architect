// C018-TC-022 (C018-TS-122, C018-AC-105.2, C018-REQ-105): sdd serena-config passes with --user-data or a data folder outside the
// repository, as written and after links are resolved; inside it, row 13.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-122");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-122 row ${i + 1} — ${cell("shell")}: ${cell("command")}`, () => {
    const d = claudeShell(fill("{repo}"), cell("shell"), fill(cell("command")));
    if (cell("result") === "allowed") assert.equal(d.rule, "allow", d.message);
    else {
      assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
      assert.match(reasonOf(d.message), rowPattern(13, {}));
    }
  });
});
