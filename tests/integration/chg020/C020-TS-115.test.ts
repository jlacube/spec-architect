// C020-TC-015 (C020-TS-115, C020-AC-104.2, C020-REQ-104): the six cases of the clock verb in the shell corpus, found by their note
// `C020-REQ-104`, one test per Examples row (rows from the spec): the case holds the row's agent, command and expected decision, and
// the three reports of the Copilot guard hook and the sdd MCP server record that decision. The corpus test itself decides each case
// (tests/guards/bash-corpus.test.ts, unchanged). The OpenCode rules of plugins/architect/targets/opencode.json allow `sdd now` and
// `sdd now --json` through `sdd *`, with no rule added for them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { loadBashCorpus } from "../../guards/fixture.ts";
import { repoRoot } from "../../helpers.ts";
import { examples } from "./rows.ts";

const cases = loadBashCorpus().filter((c) => (c as { note?: string }).note?.startsWith("C020-REQ-104") === true);
const REPORTS = ["docs/releases/copilot/0.0.1/replay-copilot-hooks.json", "docs/releases/copilot/0.0.1/replay-sdd-mcp-server.json", "docs/releases/opencode/0.0.1/replay-sdd-mcp-server.json"];
const report = (file: string) => JSON.parse(readFileSync(join(repoRoot(), ...file.split("/")), "utf8")) as { cases: { id: string; expected: string; actual: string }[] };

const { header, rows } = examples("C020-TS-115");

test("C020-TS-115 — the corpus holds exactly one case per Examples row with the note C020-REQ-104", () => {
  assert.equal(cases.length, rows.length);
});

rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-115 row ${i + 1} — "${at("command")}" for ${at("agent")} is ${at("decision")}`, () => {
    const c = cases.find((x) => x.agent === at("agent") && x.command === at("command"));
    assert.ok(c, "no case for the row");
    assert.equal(c.tool, "Bash");
    assert.equal(c.expect, at("decision"));
    for (const file of REPORTS) {
      const id: string = c.id;
      const recorded: { actual: string } | undefined = report(file).cases.find((x) => x.id === id);
      assert.ok(recorded, `${c.id} is not in ${file}`);
      assert.equal(recorded.actual, at("decision"), `${c.id} in ${file}`);
    }
  });
});

test("C020-TS-115 — the OpenCode rules allow sdd now and sdd now --json through sdd *, with no rule for now", () => {
  const table = readFileSync(join(repoRoot(), "plugins", "architect", "targets", "opencode.json"), "utf8");
  const rules: { pattern: string; action: string }[] = [];
  JSON.parse(table, (key, value: unknown) => {
    if (key === "bash" && Array.isArray(value)) rules.push(...(value as { pattern: string; action: string }[]));
    return value;
  });
  assert.ok(rules.some((r) => r.pattern === "sdd *" && r.action === "allow"));
  assert.equal(rules.some((r) => /\bnow\b/.test(r.pattern)), false);
  // OpenCode's wildcard: `*` matches any characters; the last matching rule decides.
  const decide = (cmd: string) => rules.filter((r) => new RegExp(`^${r.pattern.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`, "s").test(cmd)).at(-1)?.action;
  for (const cmd of ["sdd now", "sdd now --json"]) assert.equal(decide(cmd), "allow", cmd);
});
