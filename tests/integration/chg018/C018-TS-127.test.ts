// C018-TC-027 (C018-TS-127, C018-AC-106.2, C018-REQ-106): spellings of the names, links and the memory folder, each refused by its
// writer. A row marked Windows runs on Windows only; the short name needs a volume that makes 8.3 names (skipped with the cause
// where it does not, which the run of C018-DOD-001 counts as a failure). The paths of the "any system" rows do not exist.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { shortPath } from "../../guards/fixture.ts";
import { claudeWrite, copilotWriter, examples, serverWriter, spelled, WIN } from "./rows.ts";

const { fill } = guardFixture();
const copilotWrite = copilotWriter();
const serverWrite = serverWriter(() => fill("{repo}"));
const { header, rows } = examples("C018-TS-127");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-127 row ${i + 1} — ${cell("system")}, ${cell("writer")}, ${cell("spelling")}: ${cell("path")}`, async (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    let path = spelled(cell("path"));
    if (path.includes("{short .git}")) {
      const short = shortPath(fill("{repo}/.sdd/018-x/nested/.git")).split("/").pop()!;
      if (!short.includes("~")) {
        t.skip("C018-TS-127: the temporary volume makes no 8.3 short names");
        return;
      }
      path = path.replace("{short .git}", short);
    }
    path = fill(path);
    const repo = fill("{repo}");
    const writer = cell("writer");
    const d = writer === "the Claude Code hook" ? claudeWrite(repo, path) : writer === "the Copilot guard hook" ? copilotWrite(repo, path) : await serverWrite(path);
    assert.equal(d.rule, "GUARD-PATH-001", `${writer}: ${d.message || "allowed"}`);
  });
});
