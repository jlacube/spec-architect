// C018-TC-007 (C018-TS-107, C018-AC-102.1, C018-REQ-102): in a session folder that lies in a change folder, in .sdd or in a memory
// folder, git, ripwire, ast-grep, the bare "sdd" and the version probes are refused with row 5, for both hooks and both shells.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf } from "./rows.ts";
import { claudeShell, copilotShell, row5 } from "./session.ts";

const { fill } = guardFixture();
const copilot = copilotShell();
const { header, rows } = examples("C018-TS-107");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-107 row ${i + 1} — ${cell("caller")}, ${cell("shell")}, session ${cell("session")}: ${cell("command")}`, () => {
    const session = fill(cell("session"));
    const command = fill(cell("command"));
    const d = cell("caller") === "the Copilot guard hook" ? copilot(session, cell("shell"), command) : claudeShell(session, cell("shell"), command);
    assert.equal(d.rule, cell("rule"), d.message || "allowed");
    assert.equal(reasonOf(d.message), row5(session), d.message);
  });
});
