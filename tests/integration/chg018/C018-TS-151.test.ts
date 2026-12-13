// C018-TC-051 (C018-TS-151, C018-AC-103.4, C018-REQ-103): a drive letter followed by "://" is no web address, so an existing folder
// of the repository passes on the command tool of the sdd MCP server (Windows).
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { WIN } from "./rows.ts";
import { serverShell, windowsSpellings } from "./session.ts";

const { fill } = guardFixture();

test("C018-TS-151 — ripwire {repo//}/src --hotspots is allowed on the sdd MCP server", { skip: !WIN && "a scenario of Windows" }, async () => {
  const repo = fill("{repo}");
  const d = await serverShell(repo, "Bash", fill(windowsSpellings("ripwire {repo//}/src --hotspots", repo)));
  assert.equal(d.rule, "allow", d.message);
});
