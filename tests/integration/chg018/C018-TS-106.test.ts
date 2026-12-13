// C018-TC-006 (C018-TS-106, C018-AC-101.3, C018-REQ-101): the refusals of today keep their number and reason (row 3 outside the
// repository, row 4 without a word), a `--cwd` in an agent folder before a pipe keeps GUARD-BASH-001 (step 5), and row 4 holds for a
// reading subcommand on Windows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-106");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-106 row ${i + 1} — ${cell("shell")}: ${cell("command")}: row ${cell("row")}`, () => {
    const d = claudeShell(fill("{repo}"), cell("shell"), fill(cell("command")));
    assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    assert.match(reasonOf(d.message), rowPattern(Number(cell("row")), { "<NNN>": "<NNN>" }));
  });
});
