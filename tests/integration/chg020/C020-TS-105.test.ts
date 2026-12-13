// C020-TC-005 (C020-TS-105, C020-AC-102.1, C020-REQ-102): each package grants none of the four tools: the generator ends with exit code 0
// and no ERR-GEN-001, the table maps the tool to an empty list, no agent or prompt file of the package grants it, and the install notes of
// the target hold exactly one row for it in "## Tools that this host lacks", with the text of C020-IF-002. One test per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { examples, generated, grants, SPEC } from "./rows.ts";

const SOURCE = join(repoRoot(), "plugins", "architect");
const { header, rows } = examples("C020-TS-105");

/** The gap rows of C020-IF-002: tool → "What the conductor does instead". */
function gapRows(): Map<string, string> {
  const at = SPEC.indexOf("### C020-IF-002");
  const end = SPEC.indexOf("### C020-IF-003", at);
  const section = SPEC.slice(at, end);
  const table = section.slice(section.indexOf("| Tool | What the conductor does instead |"));
  const out = new Map<string, string>();
  for (const line of table.split("\n").slice(2)) {
    if (!line.startsWith("|")) break;
    const cells = line.split("|").map((c) => c.trim());
    out.set(cells[1]!.replace(/`/g, ""), cells[2]!);
  }
  return out;
}

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-105 row ${i + 1} — the ${cell("target")} package grants no ${cell("tool")}`, () => {
    const target = cell("target") === "Copilot" ? "copilot" : "opencode";
    const tool = cell("tool");
    const table = JSON.parse(readFileSync(join(SOURCE, "targets", cell("table")), "utf8")) as { tools: Record<string, unknown> };
    assert.deepEqual(table.tools[tool], [], `${cell("table")} maps ${tool} to []`);
    generated(SOURCE, target, ({ code, stderr, dir }) => {
      assert.equal(code, 0, stderr.join("\n"));
      assert.ok(!stderr.some((l) => l.includes("ERR-GEN-001")), stderr.join("\n"));
      for (const [file, list] of Object.entries(grants(dir, target))) assert.ok(!list.some((g) => g.includes(tool)), `${file} grants ${tool}`);
    });
    const notes = readFileSync(join(SOURCE, "targets", ...cell("notes").split("/")), "utf8").replace(/\r\n/g, "\n");
    const at = notes.indexOf("\n## Tools that this host lacks\n");
    assert.ok(at >= 0, `${cell("notes")} has the section "## Tools that this host lacks"`);
    const next = notes.indexOf("\n## ", at + 1);
    const section = notes.slice(at, next < 0 ? undefined : next);
    const lines = section.split("\n").filter((l) => l.startsWith(`| \`${tool}\` |`));
    assert.equal(lines.length, 1, `one row for ${tool}`);
    assert.equal(lines[0]!.split("|")[2]!.trim(), gapRows().get(tool));
  });
});
