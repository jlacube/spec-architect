// C018-TC-053 (C018-TS-153, C018-AC-103.2, C018-REQ-103, D-001): a link in the repository to a folder outside it, followed by "..",
// leads the path word out of the repository in its physical reading: row 9 naming that reading. Linux rows: `windows: false`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { claudeShell, serverShell, systemOptions } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-153");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-153 row ${i + 1} — ${cell("system")}, ${cell("caller")}, ${cell("links on the way")}: ${cell("command")}`, async (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const repo = fill("{repo}");
    const d = cell("caller") === "the command tool of the sdd MCP server" ? await serverShell(repo, "Bash", cell("command")) : claudeShell(repo, "Bash", cell("command"), systemOptions(cell("system")));
    assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    assert.match(reasonOf(d.message), rowPattern(9, { "<word>": cell("word"), "<folder>": fill(cell("folder")) }));
  });
});
