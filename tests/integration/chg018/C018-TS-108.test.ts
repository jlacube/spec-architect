// C018-TC-008 (C018-TS-108, C018-AC-102.1, C018-REQ-102): spellings of an agent folder as the session folder: letter case, a link,
// the 8.3 short name, a default-ignorable character and a letter outside ASCII. A row "any system" makes its folder in a new {cased}
// and removes it after the row; a Windows row runs on Windows only. The short name needs a volume that makes 8.3 names.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, rmSync } from "node:fs";
import { guardFixture } from "../../guards/forms.ts";
import { shortPath } from "../../guards/fixture.ts";
import { examples, spelled, WIN } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-108");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-108 row ${i + 1} — ${cell("system")}, ${cell("spelling")}: ${cell("session")}`, (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    let session = spelled(cell("session"));
    if (session.includes("{short .sdd}")) {
      const short = shortPath(fill("{repo}/.sdd")).split("/").pop()!;
      if (!short.includes("~")) {
        t.skip("C018-TS-108: the temporary volume makes no 8.3 short names");
        return;
      }
      session = session.replace("{short .sdd}", short);
    }
    session = fill(session);
    const cased = session.startsWith(fill("{cased}/"));
    if (cased) mkdirSync(session, { recursive: true });
    try {
      const d = claudeShell(session, "Bash", "git status");
      assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    } finally {
      // A new, empty {cased} for the next row.
      if (cased) {
        rmSync(fill("{cased}"), { recursive: true, force: true });
        mkdirSync(fill("{cased}"));
      }
    }
  });
});
