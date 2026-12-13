// C018-TC-003 (C018-TS-103, C018-AC-101.2, C018-REQ-101): the reason of a `--cwd` in an agent folder says what to type instead:
// `--change` for a change folder (row 1), the full task ID for `sdd task set` (row 2). Rows 1 and 2 are read from the spec.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-103");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-103 row ${i + 1} — ${cell("command")}: row ${cell("row")}`, () => {
    const d = claudeShell(fill("{repo}"), "Bash", cell("command"));
    assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    assert.match(reasonOf(d.message), rowPattern(Number(cell("row")), { "<subcommand>": cell("subcommand"), "<folder>": fill(cell("folder")), "<NNN>": "<NNN>", "<nnn>": "<nnn>" }));
  });
});
