// C018-TC-009 (C018-TS-109, C018-AC-102.2, C018-REQ-102): in a session folder that lies in an agent folder, the `node` form passes
// where the workspace root that the sdd CLI finds lies in no agent folder, for both hooks and both shells; a pipe-only entry may follow.
// The two server rows start the server in {repo}/.sdd/copy and in {repo}/.sdd/001-x: the server judges its own root as the session folder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf } from "./rows.ts";
import { claudeShell, copilotShell, row5, serverShell } from "./session.ts";

const { fill } = guardFixture();
const copilot = copilotShell();
const { header, rows } = examples("C018-TS-109");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-109 row ${i + 1} — ${cell("caller")}, ${cell("shell")}, session ${cell("session")}: ${cell("command")}`, async () => {
    const session = fill(cell("session"));
    const command = fill(cell("command"));
    const caller = cell("caller");
    const d =
      caller === "the Copilot guard hook"
        ? copilot(session, cell("shell"), command)
        : caller === "the command tool of the sdd MCP server"
          ? await serverShell(session, cell("shell"), command)
          : claudeShell(session, cell("shell"), command);
    const result = cell("result");
    if (result === "allowed") assert.equal(d.rule, "allow", d.message);
    else {
      assert.equal(d.rule, /rule (GUARD-BASH-00\d)/.exec(result)![1], d.message || "allowed");
      if (result.includes("not row 5")) assert.notEqual(reasonOf(d.message), row5(session), d.message);
    }
  });
});
