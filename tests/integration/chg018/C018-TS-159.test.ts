// C018-TC-059 (C018-TS-159, C018-AC-102.2, C018-REQ-102, C013-REQ-109): on Linux (REF-WIN with `windows: false`) the script word of the
// `node` form must lie in no agent folder from the session folder as given and after links. Per row the junction of the row and the
// junction "in-id" in its target are made and removed after the row; the guard fixture's own link-lib stays.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples } from "./rows.ts";
import { claudeShell, link } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-159");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-159 row ${i + 1} — {repo}/${cell("link")} to ${cell("target")}: ${cell("command")}`, () => {
    const session = fill(`{repo}/${cell("link")}`);
    const undo = [link(fill(cell("target")), session), link(fill("{repo}/app/[id]"), `${fill(cell("target"))}/in-id`)];
    try {
      const d = claudeShell(session, "Bash", cell("command"), { windows: false });
      const result = cell("result");
      if (result === "allowed") assert.equal(d.rule, "allow", d.message);
      else assert.equal(d.rule, /rule (GUARD-BASH-00\d)/.exec(result)![1], d.message || "allowed");
    } finally {
      for (const u of undo.reverse()) u();
    }
  });
});
