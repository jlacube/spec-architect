// C018-TC-056 (C018-TS-156, C018-AC-101.1, C018-REQ-101): on Linux (REF-WIN with `windows: false`) a `--cwd` word that lies in an
// agent folder only from the session folder after links is refused with row 1. Per row the junction of the row and the junction
// "in-id" in its target are made and removed after the row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell, link } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-156");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-156 row ${i + 1} — {repo}/${cell("link")} to ${cell("target")}: ${cell("command")}`, () => {
    const session = fill(`{repo}/${cell("link")}`);
    const undo = [link(fill(cell("target")), session), link(fill("{repo}/app/[id]"), `${fill(cell("target"))}/in-id`)];
    try {
      const d = claudeShell(session, "Bash", cell("command"), { windows: false });
      assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
      assert.match(reasonOf(d.message), rowPattern(1, { "<folder>": fill(cell("folder")), "<NNN>": "<NNN>" }));
    } finally {
      for (const u of undo.reverse()) u();
    }
  });
});
