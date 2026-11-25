// C007-TC-133, C007-TC-134 — the sweep of the eval fixtures (evals/harness/lint-fixtures.mjs; C007-ADR-005 item 6): its functions on stub
// cases and on the four known cases. No session starts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";

interface Row {
  file: string;
  id: string;
  fixture: unknown;
  prompt: string;
  error?: string;
}
interface Rec {
  file: string;
  id: string;
  fixture: string;
  build: string;
  error?: string;
  findings: { path: string; ids: string[]; named: boolean }[];
}
const script = join(repoRoot(), "evals", "harness", "lint-fixtures.mjs");
const mod = (await import(pathToFileURL(script).href)) as {
  caseFiles: (dir: string) => string[];
  caseRows: (dir: string, base?: string) => Promise<Row[]>;
  sweep: (rows: Row[]) => Rec[];
  counts: (r: Rec[]) => { refused: string[]; unnamed: string[]; gaps: string[] };
  exitCode: (c: { refused: string[]; unnamed: string[]; gaps: string[] }) => number;
  markdown: (r: Rec[]) => string;
};

const PLAN = ".sdd/001-small/20-plan/plan.md";
/** Stub case files that use the real workspace helpers; `built` counts the builds of the shared fixture. */
const STUBS: Record<string, string> = {
  "a/shared.eval.mjs": `import { sdd, edit } from ${JSON.stringify(pathToFileURL(join(repoRoot(), "evals", "harness", "workspaces.mjs")).href)};
let builds = 0;
export const builtTimes = () => builds;
const shared = function shared(root) { builds++; sdd(root, "init"); sdd(root, "change", "new", "Small", "--profile", "lite"); edit(root, ".sdd/001-small/change.md", (t) => t.replace(/^( {2}20-plan: \\{ status: )[a-z-]+/m, "$1draft")); };
export default [{ id: "named", fixture: shared, prompt: "Outputs: \`${PLAN}\` only." }, { id: "unnamed", fixture: shared, prompt: "Outputs: the hand-off only." }];
`,
  "a/refused.eval.mjs": `import { sdd } from ${JSON.stringify(pathToFileURL(join(repoRoot(), "evals", "harness", "workspaces.mjs")).href)};
export default { id: "refused", fixture: function refused(root) { sdd(root, "init"); sdd(root, "change", "new", "Small", "--profile", "lite"); sdd(root, "gate", "approve", "001", "20-plan", "--note", "Approve", "--by", "p01"); }, prompt: "" };
`,
  "b/gap.eval.mjs": `export default { id: "gap", fixture: function gap() { throw new Error("tool not found\\nsecond line"); }, prompt: "" };
`,
  "b/none.eval.mjs": `export default [{ id: "empty", fixture: null, prompt: "" }, { id: "no-fixture", prompt: "" }];
`,
  "b/broken.eval.mjs": `import "./absent.mjs";
export default { id: "never", fixture: null, prompt: "" };
`,
  "b/helper.mjs": "export default {};\n",
  "results/old.eval.mjs": "throw new Error('read');\n",
  "node_modules/x/y.eval.mjs": "throw new Error('read');\n",
};

test("C007-TC-133 — the sweep on stub cases: refusal, gap, named and unnamed finding, no workspace, shared fixture", async () => {
  const dir = mkdtempSync(join(tmpdir(), "sdd-sweep-"));
  try {
    for (const [rel, text] of Object.entries(STUBS)) {
      mkdirSync(join(dir, rel, ".."), { recursive: true });
      writeFileSync(join(dir, ...rel.split("/")), text);
    }
    assert.deepEqual(mod.caseFiles(dir).map((f) => f.slice(dir.length + 1).split("\\").join("/")), ["a/refused.eval.mjs", "a/shared.eval.mjs", "b/broken.eval.mjs", "b/gap.eval.mjs", "b/none.eval.mjs"]);
    const records = mod.sweep(await mod.caseRows(dir, dir));
    const by = Object.fromEntries(records.map((r) => [r.id, r]));
    assert.deepEqual(records.map((r) => [r.id, r.build]), [["refused", "refused approval"], ["named", "built"], ["unnamed", "built"], ["-", "failed"], ["gap", "failed"], ["empty", "no workspace"], ["no-fixture", "no workspace"]]);
    assert.match(by["refused"]!.error!, /^ERR-CLI-\d+/);
    assert.equal(by["gap"]!.error, "tool not found");
    assert.deepEqual([by["named"]!.findings, by["unnamed"]!.findings], [[{ path: PLAN, ids: [], named: true }], [{ path: PLAN, ids: [], named: false }]]);
    assert.equal(((await import(pathToFileURL(join(dir, "a", "shared.eval.mjs")).href)) as { builtTimes: () => number }).builtTimes(), 1);

    const c = mod.counts(records);
    assert.deepEqual([c.refused, c.unnamed, c.gaps.length], [["a/refused.eval.mjs refused"], ["a/shared.eval.mjs unnamed"], 2]);
    assert.ok(c.gaps.includes("b/gap.eval.mjs gap [gap]: tool not found"), c.gaps.join("\n"));
    const md = mod.markdown(records).trimEnd().split("\n");
    assert.equal(md.length, records.length + 2);
    assert.ok(md.includes(`| \`a/shared.eval.mjs\` | unnamed | shared | built | \`${PLAN}\`  (no) |`), md.join("\n"));
    const clean = mod.counts(records.filter((r) => r.id === "named" || r.build === "no workspace"));
    assert.deepEqual(clean, { refused: [], unnamed: [], gaps: [] });
    const gap = mod.counts(records.filter((r) => r.id === "gap"));
    assert.deepEqual([gap.refused, gap.unnamed, gap.gaps.length], [[], [], 1]);
    assert.deepEqual([mod.exitCode(c), mod.exitCode(clean), mod.exitCode(gap)], [1, 0, 1]);
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
});

const KNOWN: [file: string, id: string][] = [["cap06/TS-609.eval.mjs", "TS-609"], ["cap08/TS-815.eval.mjs", "TS-815"], ["chg005/C005-TS-120.eval.mjs", "C005-TS-120"], ["targets/generator/TS-132.eval.mjs", "TS-132"]];

for (const [file, id] of KNOWN)
  test(`C007-TC-134 — the known fixture of ${id} builds and its workspace gives no LINT-DEMO-001 finding`, async () => {
    const exported = ((await import(pathToFileURL(join(repoRoot(), "evals", ...file.split("/"))).href)) as { default: unknown }).default;
    const rows = (Array.isArray(exported) ? exported : [exported]).filter((r: { id: string }) => r.id === id).map((r: { id: string; fixture: unknown; prompt?: string }) => ({ file, id: r.id, fixture: r.fixture, prompt: String(r.prompt ?? "") }));
    assert.ok(rows.length > 0);
    for (const r of mod.sweep(rows)) assert.deepEqual([r.build, r.findings, r.error], ["built", [], undefined]);
  });

test("C007-TC-133 — the script starts neither the runner nor a session", () => {
  const text = readFileSync(script, "utf8");
  assert.ok(!/runSession|run\.mjs|session\.mjs|claude-agent-sdk/.test(text));
});
