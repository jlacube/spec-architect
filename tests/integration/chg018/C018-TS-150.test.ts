// C018-TC-050 (C018-TS-150, C018-AC-103.1, C018-REQ-103): a web address as the ripwire path word is refused with row 6, from the word
// alone, also where the word read as a path names an existing folder. Linux rows: REF-WIN with `windows: false`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { claudeShell, serverShell, systemOptions, windowsSpellings } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-150");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-150 row ${i + 1} — ${cell("system")}, ${cell("caller")}, ${cell("spelling")}`, async (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const repo = fill("{repo}");
    const at = (s: string) => fill(windowsSpellings(s, repo));
    const command = at(cell("command"));
    const d = cell("caller") === "the command tool of the sdd MCP server" ? await serverShell(repo, "Bash", command) : claudeShell(repo, "Bash", command, systemOptions(cell("system")));
    assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    assert.match(reasonOf(d.message), rowPattern(Number(cell("row")), { "<word>": at(cell("word")) }));
  });
});
