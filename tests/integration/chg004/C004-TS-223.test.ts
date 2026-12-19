// C004-TC-091 (C004-TS-223, C004-AC-213.1, C004-REQ-213): the auditor agent tells to run `sdd check <NNN>` and names none of the four
// commands that the check command replaces (`sdd lint`, `sdd trace`, `sdd stale check`, `sdd status`); its description keeps its
// routing words; in the source plugin and each generated package. A package inlines the auditor's skills after its body, each under a
// heading `## Skill: <name>`; the check reads the auditor's own body, as the scenario's Given is the agent file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, PACKAGES } from "./conductor-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-223 — ${pkg}: the auditor runs sdd check and none of the four commands it replaces`, () => {
    const text = conductorTexts(pkg)["sdd-auditor"];
    const own = text.replace(/^---[\s\S]*?\n---\n/, "");
    const body = own.slice(0, own.search(/^## Skill: /m) >= 0 ? own.search(/^## Skill: /m) : own.length);
    assert.match(body, /`sdd check <NNN>`/);
    for (const cmd of ["sdd lint", "sdd trace", "sdd stale check", "sdd status"]) assert.ok(!body.includes(cmd), `the auditor names ${cmd}`);
    const description = /^description: (.*)$/m.exec(text)?.[1] ?? "";
    for (const word of [/lint/i, /trace/i, /stale/i, /status/i, /audit/i]) assert.match(description, word, "the description keeps its routing words");
  });
