// C004-T-012 (C004-TC-162; C004-IF-004 §2 and §3, C004-ADR-004 items 3 and 4): changedIds(), linkedIds() and baselineAt(),
// and the review baseline file of §1.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { idHashes, recordApproval } from "../../../src/gate/hash.ts";
import { recordReviewBaseline } from "../../../src/gate/review-baseline.ts";
import { baselineAt, changedIds, changesSince, linkedIds, type RunGit } from "../../../src/gate/revise.ts";
import { buildChangeGraph } from "../../../src/model/graph.ts";

const REQ = "10-spec/requirements.md";
const FILES: Record<string, string> = {
  "change.md": "---\nid: CHG-004\n---\n",
  [REQ]: "---\nartifact: spec/requirements\n---\n\n### C004-REQ-101 — A\nNeeds C004-REQ-102 and C001-REQ-714.\n\n### C004-REQ-102 — B\nText.\n\n### C004-REQ-103 — C\nAs `C004-REQ-101`, \"C004-REQ-101\".\n",
  "10-spec/note.md": "# Note\n\nSee C004-REQ-101.\n",
  "20-plan/50-tasks/T-001.md": "---\nid: C004-T-001\nimplements: [C004-REQ-101]\n---\n\n# Task\n",
};

function withChange(f: (dir: string, put: (file: string, text: string) => void) => void): void {
  const root = mkdtempSync(join(tmpdir(), "sdd-revise-"));
  const dir = join(root, ".sdd", "004-x");
  const put = (file: string, text: string) => {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    writeFileSync(join(dir, file), text);
  };
  try {
    for (const [file, text] of Object.entries(FILES)) put(file, text);
    f(dir, put);
  } finally {
    rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
}

test("changedIds: added, modified and removed IDs of the phase, and of no other phase", () => {
  withChange((dir, put) => {
    const before = idHashes(dir, "10-spec");
    assert.deepEqual(changedIds(dir, "10-spec", before), { added: [], modified: [], removed: [] });
    put(REQ, FILES[REQ]!.replace("Text.", "Other text.").replace("### C004-REQ-103", "### C004-REQ-104"));
    put("20-plan/50-tasks/T-001.md", FILES["20-plan/50-tasks/T-001.md"]! + "more\n");
    assert.deepEqual(changedIds(dir, "10-spec", before), { added: ["C004-REQ-104"], modified: ["C004-REQ-102"], removed: ["C004-REQ-103"] });
    assert.deepEqual(changedIds(dir, "10-spec", {}).added, ["C004-REQ-101", "C004-REQ-102", "C004-REQ-104"], "an empty baseline");
  });
});

test("linkedIds: one plain-text edge away in both directions; no code span, quote, file or ID of the set", () => {
  withChange((dir) => {
    const graph = buildChangeGraph(dir);
    assert.deepEqual([...linkedIds(graph, ["C004-REQ-101"])], [["C004-REQ-101", ["C001-REQ-714", "C004-REQ-102", "C004-T-001"]]]);
    assert.deepEqual([...linkedIds(graph, ["C004-REQ-101", "C004-REQ-102"])], [["C004-REQ-101", ["C001-REQ-714", "C004-T-001"]], ["C004-REQ-102", []]]);
    assert.deepEqual([...linkedIds(graph, ["C004-REQ-103"])], [["C004-REQ-103", []]]);
    assert.deepEqual([...linkedIds(graph, [])], []);
  });
});

test("baselineAt: the hashes of the files at the commit, the first definition in the order of buildChangeGraph winning", () => {
  withChange((dir, put) => {
    const first = "### C004-REQ-105 — first\n";
    const files: Record<string, string> = { "10-spec/a-b.md": "### C004-REQ-105 — second\n", "10-spec/a/x.md": first, "10-spec/pic.png": "no text", [REQ]: FILES[REQ]! };
    const calls: string[][] = [];
    const git: RunGit = (cwd, args) => {
      assert.equal(cwd, dir);
      calls.push(args);
      if (args[0] === "rev-parse") return args.at(-1) === "v1^{commit}" ? "abc123\n" : args[1] === "--git-dir" ? ".git\n" : null;
      if (args[0] === "ls-tree") return Object.keys(files).sort().map((f) => f + "\0").join("");
      return files[args[1]!.replace("abc123:./", "")]!;
    };
    for (const [file, text] of Object.entries(files)) put(file, text);
    assert.deepEqual(baselineAt(dir, "10-spec", "v1", git), { ids: idHashes(dir, "10-spec"), ref: "abc123" });
    assert.ok(calls.every((c) => ["rev-parse", "ls-tree", "show"].includes(c[0]!)), "read-only verbs");
    assert.ok(!calls.some((c) => c.join(" ").includes("pic.png")), "Markdown files only");
    assert.deepEqual(baselineAt(dir, "10-spec", "v2", git), { missing: "v2 is not a commit of this repository" });
    calls.length = 0;
    assert.ok("missing" in baselineAt(dir, "10-spec", "--output=x", git));
    assert.ok(!calls.flat().some((a) => a.includes("--output")), "no option-shaped value reaches git");
    assert.deepEqual(baselineAt(dir, "10-spec", "v1", () => null), { missing: "not a git repository" });
    assert.deepEqual(baselineAt(dir, "10-spec", "v1", (_, a) => (a[0] === "rev-parse" ? "abc123" : "")), { ids: {}, ref: "abc123" }, "a phase folder absent at the commit");
  });
});

test("changesSince without a phase lists every phase that has the baseline; none gives ERR-CLI-023 for any phase", () => {
  withChange((dir) => {
    assert.throws(() => changesSince(dir, "approval"), /no baseline approval for any phase: the phase has no approval/);
    recordApproval(dir, "10-spec", "2026-12-01");
    assert.deepEqual(changesSince(dir, "approval").map((p) => [p.phase, p.ref]), [["10-spec", "2026-12-01"]]);
    recordApproval(dir, "20-plan", "2026-12-02");
    assert.deepEqual(changesSince(dir, "approval").map((p) => p.phase), ["10-spec", "20-plan"]);
    assert.throws(() => changesSince(dir, "approval", "00-ideation"), /no baseline approval for 00-ideation/);
  });
});

test("review-baseline.json: one record per phase in phase order, two-space indentation, final newline; another phase's record stays", () => {
  withChange((dir) => {
    const at = new Date(2026, 11, 1, 10, 12, 3, 456);
    recordReviewBaseline(dir, "20-plan", at);
    const r = recordReviewBaseline(dir, "10-spec", at);
    assert.match(r.recorded_at, /^2026-12-01T10:12:03[+-]\d{2}:\d{2}$/);
    const text = readFileSync(join(dir, "review-baseline.json"), "utf8");
    const doc = JSON.parse(text) as Record<string, { ids: Record<string, string> }>;
    assert.deepEqual(Object.keys(doc), ["10-spec", "20-plan"]);
    assert.deepEqual(doc["10-spec"]!.ids, idHashes(dir, "10-spec"));
    assert.deepEqual(doc["20-plan"]!.ids, idHashes(dir, "20-plan"));
    assert.equal(text, JSON.stringify(doc, null, 2) + "\n");
  });
});
