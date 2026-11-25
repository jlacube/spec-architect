// The blind review of C007-CAP-02 without a reviewer (C007-ADR-006): C007-TC-131 the data and the packets, C007-TC-132 the
// comparison on made-up answers, C007-TC-141 the start of a reviewer process with a stub in place of the binary.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";
import { contractFences } from "../../integration/chg007/text-rule.ts";

const load = (name: string): Promise<Record<string, unknown>> => import(pathToFileURL(join(repoRoot(), "evals", "chg007", "review", name)).href) as Promise<Record<string, unknown>>;
const { ROWS, QUESTIONS, renderPlan } = (await load("rows.mjs")) as { ROWS: Record<string, (() => unknown)[]>; QUESTIONS: Record<string, string>; renderPlan: (p: unknown) => string };
const { packet, caseOrder } = (await load("packets.mjs")) as { packet: (ts: string) => string; caseOrder: (ts: string) => number[] };
const cmp = (await load("compare.mjs")) as {
  acceptance: () => string;
  expectedRows: (text: string, ts: string) => { text: string; result: string }[];
  wanted: (r: { text: string; result: string }) => { kind: string; subject?: string };
  compare: (folder: string) => { lines: string[]; total: number; passed: number; failed: number };
};
const { ask, reviewerArgs, criticModel, readStream } = (await load("ask.mjs")) as {
  readStream: (run: { code: number; out: string }, cases: number[]) => { problems: string[] };
  ask: (packetFile: string, folder: string, o: Record<string, unknown>) => Promise<string[]>;
  reviewerArgs: (model: string) => string[];
  criticModel: () => string;
};

const COUNTS = { "C007-TS-202": 10, "C007-TS-204": 12, "C007-TS-206": 25, "C007-TS-208": 10, "C007-TS-210": 24 };
const temp = async (body: (dir: string) => void | Promise<void>): Promise<void> => {
  const dir = mkdtempSync(join(tmpdir(), "sdd-c007-review-"));
  try {
    await body(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
};

// --- C007-TC-131 ---

test("C007-TC-131 — one difference per Examples row, 81 in all; every plan renders, no two cases of a packet alike", () => {
  assert.deepEqual(Object.fromEntries(Object.entries(ROWS).map(([ts, r]) => [ts, r.length])), COUNTS);
  for (const [ts, rows] of Object.entries(ROWS)) {
    assert.equal(cmp.expectedRows(cmp.acceptance(), ts).length, rows.length, ts);
    const texts = rows.map((r) => renderPlan(r()));
    assert.equal(new Set(texts).size, texts.length, ts);
    for (const t of texts) assert.ok(!/undefined|\bnull\b|NaN/.test(t), t);
  }
});

test("C007-TC-131 — a difference edits a fresh copy of the base plan", () => {
  for (const [ts, rows] of Object.entries(ROWS)) for (const r of rows) assert.equal(renderPlan(r()), renderPlan(r()), ts);
});

test("C007-TC-131 — literal fragments of each row stand in its case, in the order of the tables", () => {
  for (const ts of Object.keys(ROWS))
    cmp.expectedRows(cmp.acceptance(), ts).forEach((row, i) => {
      const text = renderPlan(ROWS[ts]![i]!());
      assert.equal(text.includes("(lite plan)"), /the plan is Lite/.test(row.text), `${ts} row ${i + 1}: profile`);
      // The quoted strings of the row, but those that quote a title part of a step or of an entry with an ellipsis.
      for (const q of [...row.text.matchAll(/"([^"]+)"/g)].map((m) => m[1]!)) {
        if (q.includes("…")) continue;
        if (q.startsWith("Demo run") || q === "Demo run") continue;
        const plain = (s: string): string => s.replace(/[`"]/g, "").replace(/\s+/g, " ").toLowerCase();
        const held = plain(text).includes(plain(q)) || (q === "4. Demos" && text.includes("**4. Demos**")) || (q === "orders report --customer" && text.includes("orders report --customer"));
        assert.ok(held, `${ts} row ${i + 1}: ${q}`);
      }
    });
});

test("C007-TC-131 — the texts that a row names by a place of the contract are those of the contract", () => {
  const item = (s: string): string => s.replace(/^- (?:\[ \] )?/, "").split("docs/demos/004-csv-export/C004-T-002/").join("docs/demos/001-order-report/C001-T-002/").split("docs/demos/004-csv-export/C004-T-006/").join("docs/demos/001-order-report/C001-T-006/");
  const base = renderPlan(ROWS["C007-TS-210"]![0]!());
  assert.ok(base.includes(`  - ${item(contractFences("§5.1")[0]!)}`));
  assert.ok(base.includes(`  - [ ] ${item(contractFences("§5.2")[0]!)}`));
  const archive = renderPlan(ROWS["C007-TS-210"]![6]!());
  const [step, entry] = contractFences("§5.4")[0]!.split("\n");
  assert.ok(archive.includes(`  - ${item(step!)}`) && archive.includes(`  - [ ] ${item(entry!)}`));
});

test("C007-TC-131 — no result cell of a table and no other text of the spec is in a packet; the order is not that of the tables", () => {
  for (const ts of Object.keys(ROWS)) {
    const text = packet(ts);
    for (const { result } of cmp.expectedRows(cmp.acceptance(), ts)) if (result !== "pass") assert.ok(!text.includes(result), `${ts}: ${result}`);
    for (const word of ["planning skill", "planning/SKILL", "lossary", "C007", "IF-01", "acceptance.md"]) assert.ok(!text.includes(word), `${ts}: ${word}`);
    assert.notDeepEqual(caseOrder(ts), ROWS[ts]!.map((_, i) => i));
    assert.deepEqual([...caseOrder(ts)].sort((a, b) => a - b), ROWS[ts]!.map((_, i) => i));
    assert.ok(!text.includes("\r") && text.includes(`**${QUESTIONS[ts]}**`));
    assert.equal((text.match(/^# CASE \d+$/gm) ?? []).length, ROWS[ts]!.length);
  }
});

// --- C007-TC-132 ---

/** The answers that the spec asks for; `over` replaces the line of an Examples row, or drops it. */
function answers(ts: string, over: Record<number, string | null> = {}): string {
  const rows = cmp.expectedRows(cmp.acceptance(), ts);
  return caseOrder(ts)
    .map((i, k) => {
      const w = cmp.wanted(rows[i]!);
      const own = over[i + 1];
      if (own === null) return "";
      return `CASE ${k + 1} | ${own ?? (w.kind === "finding" ? `finding | ${w.subject} | because` : `${w.kind} | because`)}`;
    })
    .join("\n");
}

test("C007-TC-132 — right answers pass; a wrong subject, a missing case, an n/a without a reason and a pass where a finding is due fail", async () => {
  await temp((dir) => {
    const put = (over: Record<string, Record<number, string | null>>): void => {
      for (const ts of Object.keys(ROWS)) {
        mkdirSync(join(dir, ts), { recursive: true });
        writeFileSync(join(dir, ts, "answers.md"), answers(ts, over[ts]));
      }
    };
    put({});
    assert.deepEqual([cmp.compare(dir).total, cmp.compare(dir).passed], [81, 81]);
    assert.ok(cmp.compare(dir).lines[0]!.startsWith("C007-TS-202 row 1 (case "));
    put({ "C007-TS-202": { 5: "finding | C001-M-02 | x", 7: "finding | the first row | x" }, "C007-TS-204": { 7: "n/a |  ", 8: null }, "C007-TS-206": { 13: "pass | x" }, "C007-TS-208": { 1: "finding | C001-M-01 | x" } });
    const r = cmp.compare(dir);
    assert.deepEqual([r.passed, r.failed], [76, 5]);
    const failed = r.lines.filter((l) => l.includes("— failed")).map((l) => l.split(" (case")[0]);
    assert.deepEqual(failed, ["C007-TS-202 row 5", "C007-TS-204 row 7", "C007-TS-204 row 8", "C007-TS-206 row 13", "C007-TS-208 row 1"]);
    // An earlier round is not read.
    mkdirSync(join(dir, "earlier", "1", "C007-TS-202"), { recursive: true });
    writeFileSync(join(dir, "earlier", "1", "C007-TS-202", "answers.md"), "CASE 1 | pass | x\n");
    rmSync(join(dir, "C007-TS-202"), { recursive: true });
    assert.equal(cmp.compare(dir).lines.filter((l) => l.startsWith("C007-TS-202") && l.includes("no answer")).length, 10);
  });
});

test("C007-TC-132 — the subjects that the rows ask for", () => {
  const of = (ts: string): (string | undefined)[] => cmp.expectedRows(cmp.acceptance(), ts).map((r) => cmp.wanted(r).subject);
  assert.deepEqual(of("C007-TS-202").slice(4), ["C001-M-01", "C001-M-01", "first row", "C001-M-01", "first row", "10-strategy.md"]);
  assert.deepEqual(of("C007-TS-204").slice(8), ["C001-M-02", "third row", "C001-M-03", "C001-M-03"]);
  assert.deepEqual([of("C007-TS-206")[18], of("C007-TS-206")[24], of("C007-TS-210")[16], of("C007-TS-210")[20], of("C007-TS-210")[23]], ["second row", "second row", "second row", "third row", "first row"]);
});

// --- C007-TC-141 ---

const STUB = `
import { readdirSync, writeFileSync } from "node:fs";
const chunks = [];
for await (const c of process.stdin) chunks.push(c);
const input = Buffer.concat(chunks);
const mode = process.env.STUB_MODE;
writeFileSync(process.env.STUB_OUT, JSON.stringify({ input: input.toString("base64"), args: process.argv.slice(2), cwd: process.cwd(), cwdFiles: readdirSync("."), config: process.env.CLAUDE_CONFIG_DIR, configFiles: readdirSync(process.env.CLAUDE_CONFIG_DIR), env: Object.keys(process.env).filter((k) => /^(CLAUDE|ANTHROPIC)/.test(k)).sort() }));
const list = (name) => (mode === name ? ["one"] : []);
console.log(JSON.stringify({ type: "system", subtype: "init", model: "m", claude_code_version: "9.9.9", tools: list("tools"), mcp_servers: list("mcp_servers"), plugins: list("plugins"), apiKeySource: mode === "key" ? "ANTHROPIC_API_KEY" : "none", session_id: "secret-session", cwd: process.cwd() }));
const cases = [...input.toString("utf8").matchAll(/^# CASE (\\d+)$/gm)].map((m) => m[1]);
const answers = (mode === "case" ? cases.slice(1) : cases).map((n) => "CASE " + n + " | pass | because").join("\\n");
if (mode !== "silent") console.log(JSON.stringify({ type: "result", is_error: mode === "error", result: answers, session_id: "secret-session" }));
process.exitCode = mode === "exit" ? 3 : 0;
`;

async function withStub(mode: string, body: (r: { problems: string[]; folder: string; seen: Record<string, unknown> & { args: string[]; env: string[]; cwdFiles: string[]; configFiles: string[] }; packetFile: string }) => void): Promise<void> {
  await temp(async (dir) => {
    const stub = join(dir, "stub.mjs");
    const seenFile = join(dir, "seen.json");
    const packetFile = join(dir, "packet.md");
    const folder = join(dir, "record");
    writeFileSync(stub, STUB);
    writeFileSync(packetFile, packet("C007-TS-206"));
    process.env["CLAUDE_STUB_PARENT"] = "x";
    process.env["ANTHROPIC_STUB_PARENT"] = "x";
    process.env["EVAL_CLAUDE_OAUTH_TOKEN"] = "stub-token";
    process.env["STUB_MODE"] = mode;
    process.env["STUB_OUT"] = seenFile;
    try {
      const problems = await ask(packetFile, folder, { executable: process.execPath, prefix: [stub] });
      body({ problems, folder, seen: JSON.parse(readFileSync(seenFile, "utf8")), packetFile });
    } finally {
      for (const k of ["CLAUDE_STUB_PARENT", "ANTHROPIC_STUB_PARENT", "EVAL_CLAUDE_OAUTH_TOKEN", "STUB_MODE", "STUB_OUT"]) delete process.env[k];
    }
  });
}

test("C007-TC-141 — the process gets the bytes of the packet, no tool, no path of the repository and no variable of the starting session", async () => {
  await withStub("", ({ problems, folder, seen, packetFile }) => {
    assert.deepEqual(problems, []);
    const bytes = readFileSync(packetFile);
    assert.ok(bytes.toString("utf8").split("\n").length > 500);
    assert.ok(Buffer.from(seen["input"] as string, "base64").equals(bytes));
    const hash = createHash("sha256").update(bytes).digest("hex");
    const record = JSON.parse(readFileSync(join(folder, "record.json"), "utf8")) as Record<string, unknown>;
    assert.equal(record["input_sha256"], hash);
    assert.deepEqual([record["tools"], record["mcp_servers"], record["plugins"], record["api_key_source"], record["model"], record["version"]], [[], [], [], "none", "m", "9.9.9"]);
    assert.ok(readFileSync(join(folder, "input.md")).equals(bytes));
    assert.equal(readFileSync(join(folder, "answers.md"), "utf8").split("\n").filter((l) => l.startsWith("CASE ")).length, 25);
    assert.deepEqual(readdirSync(folder).sort(), ["answers.md", "input.md", "record.json"]);
    assert.ok(!readFileSync(join(folder, "record.json"), "utf8").includes("secret-session"));

    assert.deepEqual(seen.args, reviewerArgs(criticModel()));
    const value = (o: string): string | undefined => seen.args[seen.args.indexOf(o) + 1];
    assert.deepEqual([value("--tools"), value("--setting-sources"), value("--output-format"), seen.args.includes("--strict-mcp-config"), seen.args.includes("--mcp-config"), seen.args.includes("--no-session-persistence")], ["", "", "stream-json", true, false, true]);
    for (const a of seen.args) assert.ok(!a.toLowerCase().includes("architect") && !/[\\/]/.test(a), a);
    const root = repoRoot().toLowerCase();
    for (const d of [seen["cwd"], seen["config"]] as string[]) {
      assert.ok(!d.toLowerCase().startsWith(root), d);
      assert.ok(!existsSync(d), `${d} is removed`);
    }
    assert.deepEqual([seen.cwdFiles, seen.configFiles], [[], []]);
    assert.notEqual(seen["cwd"], seen["config"]);
    assert.deepEqual(seen.env, ["CLAUDE_CODE_OAUTH_TOKEN", "CLAUDE_CONFIG_DIR"]);
  });
});

const BUILTIN = ["cc-plugin-agents-md", "cc-plugin-telemetry", "cc-plugin-privacy", "cc-plugin-plugin-authoring"].map((name) => ({ name, path: "builtin", source: `${name}@builtin` }));

test("C007-TC-141 — the four built-in plugins that P-01 accepted (2026-11-25) are stored in the record; any other entry, or one of them from another place, stops the answers", () => {
  const read = (plugins: unknown): string[] => readStream({ code: 0, out: [{ type: "system", subtype: "init", model: "m", claude_code_version: "9.9.9", tools: [], mcp_servers: [], plugins, apiKeySource: "none" }, { type: "result", is_error: false, result: "CASE 1 | pass | x" }].map((e) => JSON.stringify(e)).join("\n") }, [1]).problems;
  assert.deepEqual(read(BUILTIN), []);
  assert.deepEqual(read([]), []);
  const own = { name: "cc-plugin-own", path: "builtin", source: "cc-plugin-own@builtin" };
  for (const bad of [[...BUILTIN, own], [own], [{ ...BUILTIN[0], path: "C:/plugins/x" }], [{ ...BUILTIN[0], source: "cc-plugin-agents-md@market" }], [{ ...BUILTIN[0], extra: 1 }], ["cc-plugin-agents-md"], [null], null, "x"]) assert.match(read(bad).join("; "), /lists plugins/, JSON.stringify(bad));
});

for (const [mode, text] of [["tools", /lists tools/], ["mcp_servers", /lists mcp_servers/], ["plugins", /lists plugins/], ["key", /not the subscription/], ["exit", /exit code 3/], ["error", /no result/], ["silent", /no result/], ["case", /no answer for case 1$/]] as const)
  test(`C007-TC-141 — no answers are stored (${mode})`, async () => {
    await withStub(mode, ({ problems, folder }) => {
      assert.ok(problems.some((p) => text.test(p)), problems.join("; "));
      const files = readdirSync(folder);
      assert.equal(files.length, 1);
      assert.match(files[0]!, /^attempt-.*\.json$/);
      assert.ok(!/CASE|secret-session/.test(readFileSync(join(folder, files[0]!), "utf8")));
    });
  });

test("C007-TC-141 — ask.mjs imports neither the runner nor a session", () => {
  const text = readFileSync(join(repoRoot(), "evals", "chg007", "review", "ask.mjs"), "utf8");
  assert.deepEqual([...text.matchAll(/from "(\.[^"]+)"/g)].map((m) => m[1]), ["../../harness/env.mjs"]);
  assert.ok(!/runSession|run\.mjs/.test(text));
});
