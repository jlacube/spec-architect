// C004-T-012 (C004-ADR-004 items 1 to 3): the text entry point of the workspace model, the line range that each node's
// content hash covers, one case per definition form, and the order of the files of a commit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { buildChangeGraph, type GraphNode, inListOrder, parseText } from "../../../src/model/graph.ts";
import { changeFolder } from "../../helpers/spec-file.ts";

const parse = (text: string, rel: string): GraphNode[] => {
  const nodes: GraphNode[] = [];
  parseText(text, rel, "004", nodes, []);
  return nodes;
};
const hash = (text: string) => "sha256:" + createHash("sha256").update(text, "utf8").digest("hex");
const cut = (text: string, n: GraphNode) => text.replace(/\r\n/g, "\n").split("\n").slice(n.startLine - 1, n.endLine).map((l) => l.replace(/[ \t]+$/, "")).join("\n");

const HEAD = "---\nid: C004-CAP-01\n---\n\n";
const FORMS: { form: string; rel: string; text: string; id: string; block: string }[] = [
  { form: "heading", rel: "10-spec/a.md", text: `${HEAD}## G\n\n### C004-REQ-101 — A\n- one  \n\n#### Note\ntext\n\n### C004-REQ-102 — B\n`, id: "C004-REQ-101", block: "### C004-REQ-101 — A\n- one\n\n#### Note\ntext\n" },
  { form: "scenario", rel: "10-spec/a.md", text: `${HEAD}#### C004-AC-101.1 — x\n\n\`\`\`gherkin\n@tag\nScenario: C004-TS-101 — s\n  Given a\n\`\`\`\nafter\n`, id: "C004-TS-101", block: "```gherkin\n@tag\nScenario: C004-TS-101 — s\n  Given a\n```" },
  { form: "table-row", rel: "10-spec/70-dod.md", text: `${HEAD}| ID | S |\n|---|---|\n| C004-DOD-001 | one |\n| C004-DOD-002 | two |\n`, id: "C004-DOD-001", block: "| C004-DOD-001 | one |" },
  { form: "bullet", rel: "10-spec/d.md", text: `${HEAD}- C004-NG-01: not this\n- C004-NG-02: nor this\n`, id: "C004-NG-01", block: "- C004-NG-01: not this" },
  { form: "frontmatter", rel: "20-plan/50-tasks/T-001.md", text: '---\nid: C004-T-001\ntitle: "T"\n---\n\n# Task\n\nbody\n', id: "C004-T-001", block: "\n# Task\n\nbody\n" },
];

for (const { form, rel, text, id, block } of FORMS)
  for (const [eol, t] of [["LF", text], ["CRLF", text.replace(/\n/g, "\r\n")]] as const)
    test(`the block of a ${form} definition runs from startLine to endLine and is what contentHash covers (${eol})`, () => {
      const n = parse(t, rel).find((x) => x.id === id)!;
      assert.equal(n.form, form);
      assert.equal(cut(t, n), block);
      assert.equal(n.contentHash, hash(block));
    });

test("parseText gives the nodes of buildChangeGraph, and their ranges their hashes, for every file of CHG-001", () => {
  const dir = changeFolder("001");
  const graph = buildChangeGraph(dir);
  for (const file of new Set(graph.nodes.map((n) => n.file))) {
    const text = readFileSync(join(dir, file), "utf8");
    const nodes: GraphNode[] = [];
    parseText(text, file, graph.change, nodes, []);
    assert.deepEqual(nodes, graph.nodes.filter((n) => n.file === file), file);
    for (const n of nodes) assert.equal(hash(cut(text, n)), n.contentHash, `${n.id} in ${file}`);
  }
});

test("inListOrder gives the files of a commit in the order of buildChangeGraph, not in that of git ls-tree", () => {
  const dir = join(mkdtempSync(join(tmpdir(), "sdd-list-order-")), "004-x");
  try {
    const byteOrder = ["10-spec/a-b.md", "10-spec/a.md", "10-spec/a/b/c.md", "10-spec/a/x.md", "10-spec/a0.md", "change.md"];
    for (const f of byteOrder) {
      mkdirSync(dirname(join(dir, f)), { recursive: true });
      writeFileSync(join(dir, f), "# x\n");
    }
    const walked = buildChangeGraph(dir).files.map((f) => f.path);
    assert.deepEqual(inListOrder(byteOrder), walked);
    assert.notDeepEqual(byteOrder, walked);
  } finally {
    rmSync(dirname(dir), { recursive: true, force: true });
  }
});
