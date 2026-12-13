// C018-TC-013 (C018-TS-113, C018-AC-103.2, C018-REQ-103): spellings of an agent folder and of a place outside the repository as a path
// word. A row "any system" makes the folder of its own row in a new {cased}; a Windows row runs on Windows only; the short name needs a
// volume that makes 8.3 names.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, rmSync } from "node:fs";
import { guardFixture } from "../../guards/forms.ts";
import { shortPath } from "../../guards/fixture.ts";
import { examples, spelled, WIN } from "./rows.ts";
import { claudeShell, serverShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-113");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-113 row ${i + 1} — ${cell("system")}, ${cell("caller")}, ${cell("spelling")}: ${cell("command")}`, async (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    let command = spelled(cell("command"));
    if (command.includes("{short .sdd}")) {
      const short = shortPath(fill("{repo}/.sdd")).split("/").pop()!;
      if (!short.includes("~")) {
        t.skip("C018-TS-113: the temporary volume makes no 8.3 short names");
        return;
      }
      command = command.replace("{short .sdd}", short);
    }
    command = fill(command);
    const cased = /\{cased\}\/(\S+)/.exec(spelled(cell("command")))?.[1];
    if (cased !== undefined) mkdirSync(fill(`{cased}/${cased}`), { recursive: true });
    try {
      const repo = fill("{repo}");
      const d = cell("caller") === "the command tool of the sdd MCP server" ? await serverShell(repo, "Bash", command) : claudeShell(repo, "Bash", command);
      assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    } finally {
      if (cased !== undefined) {
        rmSync(fill("{cased}"), { recursive: true, force: true });
        mkdirSync(fill("{cased}"));
      }
    }
  });
});
