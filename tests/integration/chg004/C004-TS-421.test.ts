// C004-TC for C004-TS-421 (C004-AC-406.1, C004-REQ-406): a pack copies definitions but adds no lint finding and no trace node.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mustRun, pack, reword, specFixture } from "./change-fixture.ts";

interface Finding {
  code: string;
  path?: string;
  message: string;
}

test("C004-TS-421 — a pack adds no lint finding and no trace node", () => {
  const f = specFixture();
  try {
    mustRun(f, "review-baseline", "001", "10-spec");
    reword(f, "C001-REQ-101");
    const lintBefore = f.sdd("lint", "001", "--json");
    const p = pack(f, "review");
    assert.ok(p.entries(1).get("C001-REQ-101")?.text?.startsWith("### C001-REQ-101"), "the pack holds the definition of C001-REQ-101");
    assert.ok(p.entries(3).size > 0, "the pack holds linked IDs");

    const lint = f.sdd("lint", "001", "--json");
    assert.equal(lint.code, lintBefore.code, lint.stdout);
    const findings = (JSON.parse(lint.stdout) as { findings: Finding[] }).findings;
    assert.deepEqual(findings.filter((x) => x.code === "TR-13"), []);
    assert.deepEqual(findings.filter((x) => JSON.stringify(x).includes("packs")), []);
    assert.deepEqual(findings, (JSON.parse(lintBefore.stdout) as { findings: Finding[] }).findings);

    mustRun(f, "trace", "001", "--write");
    const trace = JSON.parse(f.read("trace.json")) as { nodes: { file: string }[]; edges: { file?: string; from: string; to: string }[] };
    assert.ok(trace.nodes.length > 0);
    assert.deepEqual(trace.nodes.filter((n) => n.file.includes("packs")), []);
    assert.deepEqual(trace.edges.filter((e) => JSON.stringify(e).includes("packs")), []);
  } finally {
    f.cleanup();
  }
});
