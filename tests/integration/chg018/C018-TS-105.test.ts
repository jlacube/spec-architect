// C018-TC-005 (C018-TS-105, C018-AC-101.3, C018-REQ-101): without an agent folder a writing subcommand passes with a `--cwd` inside the
// repository and a reading one with a `--cwd` anywhere; a `--cwd` after `--` is no `--cwd` of the CLI.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-105");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-105 row ${i + 1} — ${cell("shell")}: ${cell("command")}`, () => {
    const d = claudeShell(fill("{repo}"), cell("shell"), fill(cell("command")));
    assert.equal(d.rule, "allow", d.message);
  });
});
