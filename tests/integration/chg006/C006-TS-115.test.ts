// C006-TC-015 — verifies C006-TS-115 (C006-AC-106.1, C006-REQ-106): the version key of a template override written
// by `sdd change new`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { createdChange } from "../chg005/handoff-section.ts";
import { makeWorkspace, runBundled } from "../cli/helpers.ts";

function put(root: string, rel: string, text: string): void {
  const p = join(root, ...rel.split("/"));
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text);
}

const ROWS: [profile: "full" | "lite", line: string, result: (v: string) => string][] = [
  ["full", "Scaffolded with sdd {{VERSION}}", (v) => `Scaffolded with sdd ${v}`],
  ["lite", "Scaffolded with sdd {{VERSION}}", (v) => `Scaffolded with sdd ${v}`],
  ["full", "sdd {{VERSION}}, checked with sdd {{VERSION}}", (v) => `sdd ${v}, checked with sdd ${v}`],
];

for (const [profile, line, result] of ROWS) {
  test(`C006-TS-115 — change new --profile ${profile}: ${JSON.stringify(line)} holds the version`, () => {
    const ws = makeWorkspace({ "README.md": "x\n" });
    try {
      assert.equal(runBundled(["init"], { cwd: ws.root }).code, 0);
      const v = runBundled(["--version"], { cwd: ws.root }).stdout.trim();
      assert.match(v, /^\d+\.\d+\.\d+/);
      const lines = readFileSync(join(repoRoot(), "plugins", "architect", "templates", profile, "change.md"), "utf8").split(/\r?\n/);
      const title = lines.findIndex((l) => l.startsWith("# "));
      assert.ok(title > 0);
      put(ws.root, `.sdd/_templates/${profile}/change.md`, [...lines.slice(0, title + 1), line, ...lines.slice(title + 1)].join("\n"));

      const r = runBundled(["change", "new", "Export to CSV", "--profile", profile, "--kind", "brownfield"], { cwd: ws.root });
      assert.equal(r.code, 0, r.stderr);

      const text = readFileSync(join(createdChange(ws.root), "change.md"), "utf8");
      assert.ok(text.split(/\r?\n/).includes(result(v)), text);
      assert.ok(!text.includes("{{VERSION}}"));
    } finally {
      ws.cleanup();
    }
  });
}
