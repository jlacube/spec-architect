// C018-TC-012 (C018-TS-112, C018-AC-103.1, C018-REQ-103): a ripwire path word in an agent folder (row 8), outside the repository
// (row 9), naming nothing (row 10) or one that the guard cannot resolve (row 7), refused by the Claude Code hook and the command tool
// of the sdd MCP server, the server started in {repo}.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell, serverShell, windowsSpellings } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-112");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-112 row ${i + 1} — ${cell("command")}: row ${cell("row")}`, async () => {
    const repo = fill("{repo}");
    const at = (s: string) => fill(windowsSpellings(s, repo));
    const pattern = rowPattern(Number(cell("row")), { "<word>": at(cell("word")), "<program>": "ripwire" });
    for (const [caller, d] of [
      ["the Claude Code hook", claudeShell(repo, "Bash", at(cell("command")))],
      ["the command tool of the sdd MCP server", await serverShell(repo, "Bash", at(cell("command")))],
    ] as const) {
      assert.equal(d.rule, cell("rule"), `${caller}: ${d.message || "allowed"}`);
      assert.match(reasonOf(d.message), pattern, caller);
    }
  });
});
