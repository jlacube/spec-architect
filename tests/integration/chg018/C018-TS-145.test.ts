// C018-TC-045 (C018-TS-145, C018-AC-109.3, C018-REQ-109): four corpus cases that a check before the forms refuses for every caller lose
// the mark form_only: BG-569, BG-577 and BG-581 (step 3, row 10) and BG-664 (step 5, row 12), refused by the Claude Code hook, the
// Copilot guard hook and the command tool of the sdd MCP server; a Linux row asks the Claude Code hook with `windows: false`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { loadBashCorpus } from "../../guards/fixture.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { claudeShell, copilotShell, serverShell, systemOptions } from "./session.ts";

const { fill } = guardFixture();
const copilot = copilotShell();
const corpus = loadBashCorpus();
const { header, rows } = examples("C018-TS-145");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-145 row ${i + 1} — ${cell("case")} on ${cell("system")}, step ${cell("step")}: row ${cell("row")}`, async (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const c = corpus.find((x) => x.id === cell("case"))!;
    assert.equal(c.command, cell("command"), "the command of the corpus case");
    assert.deepEqual([c.expect, c.rule, "form_only" in c], ["deny", "GUARD-BASH-001", false], `${c.id} expects deny with GUARD-BASH-001 and has no form_only`);
    const repo = fill("{repo}");
    const pattern = rowPattern(Number(cell("row")), {});
    for (const [caller, d] of [
      ["the Claude Code hook", claudeShell(repo, "Bash", c.command as string, systemOptions(cell("system")))],
      ["the Copilot guard hook", copilot(repo, "Bash", c.command as string)],
      ["the command tool of the sdd MCP server", await serverShell(repo, "Bash", c.command as string)],
    ] as const) {
      assert.equal(d.rule, "GUARD-BASH-001", `${caller}: ${d.message || "allowed"}`);
      assert.match(reasonOf(d.message), pattern, caller);
    }
  });
});
