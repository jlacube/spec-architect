// C018-TC-054 (C018-TS-154, C018-AC-103.2, C018-REQ-103, C018-CON-05): a name on the way that the walk does not find, or a link that it
// cannot resolve, refuses the path word with row 10 naming that entry, for the Claude Code hook and the command tool of the sdd MCP server
// (Windows). Per row its entry is made in {repo} and removed after the row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, rmSync, symlinkSync } from "node:fs";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { claudeShell, serverShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-154");

/** Makes the entry of a row; returns what removes it. */
function make(entry: string): () => void {
  if (entry.startsWith('the junction "link-gone"')) {
    mkdirSync(fill("{top}/gone"));
    symlinkSync(fill("{top}/gone"), fill("{repo}/link-gone"), "junction");
    rmSync(fill("{top}/gone"), { recursive: true });
    return () => rmSync(fill("{repo}/link-gone"));
  }
  if (entry.startsWith('the junction "link-loop"')) {
    symlinkSync(fill("{repo}/link-loop"), fill("{repo}/link-loop"), "junction");
    return () => rmSync(fill("{repo}/link-loop"));
  }
  if (entry.startsWith('no entry "missing"')) return () => {};
  throw new Error(`no fixture for the entry ${entry}`);
}

// Row 10 names the first entry along the walk that has no name or cannot be resolved (spec, "Refusal texts", <folder>; review of
// C018-T-013, step 7): here the junction link-gone, whose target is gone, comes before the missing name below it.
test("C018-TS-154 — row 10 names the first entry of the walk: an unresolvable junction before a missing name", { skip: !WIN && "a scenario of Windows" }, () => {
  const undo = make('the junction "link-gone" to the folder "{top}/gone", which is removed after the junction is made');
  try {
    const d = claudeShell(fill("{repo}"), "Bash", "ripwire link-gone/missing2/../../src --hotspots");
    assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    assert.match(reasonOf(d.message), rowPattern(10, { "<word>": "link-gone/missing2/../../src", "<folder>": fill("{repo}/link-gone") }));
  } finally {
    undo();
  }
});

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-154 row ${i + 1} — ${cell("entry")}: ${cell("command")}`, { skip: !WIN && "a scenario of Windows" }, async () => {
    const undo = make(cell("entry"));
    try {
      const repo = fill("{repo}");
      const pattern = rowPattern(10, { "<word>": cell("word"), "<folder>": fill(cell("folder")) });
      for (const [caller, d] of [
        ["the Claude Code hook", claudeShell(repo, "Bash", cell("command"))],
        ["the command tool of the sdd MCP server", await serverShell(repo, "Bash", cell("command"))],
      ] as const) {
        assert.equal(d.rule, "GUARD-BASH-001", `${caller}: ${d.message || "allowed"}`);
        assert.match(reasonOf(d.message), pattern, caller);
      }
    } finally {
      undo();
    }
  });
});
