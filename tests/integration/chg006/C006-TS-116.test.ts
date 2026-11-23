// C006-TC-016 — verifies C006-TS-116 (C006-AC-106.1, C006-REQ-106): the version key of a template override written
// by `sdd change profile <NNN> full`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { createdChange } from "../chg005/handoff-section.ts";
import { makeWorkspace, runBundled } from "../cli/helpers.ts";

const REL = "10-spec/10-context/problem-and-goals.md";

function put(root: string, rel: string, text: string): void {
  const p = join(root, ...rel.split("/"));
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text);
}

/** Index of the closing `---` of the frontmatter. */
const closing = (lines: string[]) => lines.indexOf("---", 1);

const ROWS: [edit: string, apply: (lines: string[]) => string[], found: (lines: string[], v: string) => boolean][] = [
  [
    "its title line replaced by # Problem and goals (sdd {{VERSION}})",
    (lines) => lines.map((l) => (l.startsWith("# ") ? "# Problem and goals (sdd {{VERSION}})" : l)),
    (lines, v) => lines.slice(closing(lines)).includes(`# Problem and goals (sdd ${v})`),
  ],
  [
    "the frontmatter line generator: sdd {{VERSION}} added before its closing ---",
    (lines) => [...lines.slice(0, closing(lines)), "generator: sdd {{VERSION}}", ...lines.slice(closing(lines))],
    (lines, v) => lines.slice(0, closing(lines)).includes(`generator: sdd ${v}`),
  ],
];

for (const [edit, apply, found] of ROWS) {
  test(`C006-TS-116 — change profile 001 full, the override with ${edit}: holds the version`, () => {
    const ws = makeWorkspace({ "README.md": "x\n" });
    try {
      assert.equal(runBundled(["init"], { cwd: ws.root }).code, 0);
      const v = runBundled(["--version"], { cwd: ws.root }).stdout.trim();
      assert.match(v, /^\d+\.\d+\.\d+/);
      const n = runBundled(["change", "new", "Export to CSV", "--profile", "lite", "--kind", "brownfield"], { cwd: ws.root });
      assert.equal(n.code, 0, n.stderr);
      const dir = createdChange(ws.root);
      const spec = join(dir, "10-spec", "spec.md");
      const specLines = readFileSync(spec, "utf8").split(/\r?\n/);
      const context = specLines.indexOf("## Context");
      assert.ok(context > 0);
      writeFileSync(spec, [...specLines.slice(0, context + 1), "", "CSV export context.", ...specLines.slice(context + 1)].join("\n"));
      const shipped = readFileSync(join(repoRoot(), "plugins", "architect", "templates", "full", ...REL.split("/")), "utf8").split(/\r?\n/);
      put(ws.root, `.sdd/_templates/full/${REL}`, apply(shipped).join("\n"));

      const r = runBundled(["change", "profile", "001", "full"], { cwd: ws.root });
      assert.equal(r.code, 0, r.stderr);

      const text = readFileSync(join(dir, ...REL.split("/")), "utf8");
      assert.ok(text.includes("CSV export context."), text);
      assert.ok(found(text.split(/\r?\n/), v), text);
      assert.ok(!text.includes("{{VERSION}}"));
    } finally {
      ws.cleanup();
    }
  });
}
