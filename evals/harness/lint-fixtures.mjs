// Sweep of the eval fixtures (C007-ADR-005): builds the fixture of every `*.eval.mjs` row under evals/ without a session,
// lints each workspace that holds `.sdd/` with the bundle of the working tree, without `--phase`, and lists the findings of
// the rule LINT-DEMO-001. It calls neither the runner nor a session.
//   node evals/harness/lint-fixtures.mjs
// Prints one line per row, then three counts with their rows: builds that a refused approval stopped, findings in a file
// that the row's prompt does not name, builds that failed for another reason (a gap of the machine). Exit code 1 when one of
// them is not 0. Writes build/evals/lint-fixtures.json and .md (not committed).
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { makeWorkspace, ROOT } from "./fixtures.mjs";
import { CLI } from "./workspaces.mjs";

const CODE = "LINT-DEMO-001";

/** Every `*.eval.mjs` file under `dir`, `node_modules` and `results` left out. */
export function caseFiles(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) return e.name === "node_modules" || e.name === "results" ? [] : caseFiles(p);
      return e.name.endsWith(".eval.mjs") ? [p] : [];
    })
    .sort();
}

/** The rows of every case file, whatever their host: file, row ID, fixture, prompt. A file that cannot be imported is a row. */
export async function caseRows(dir, base = ROOT) {
  const out = [];
  for (const p of caseFiles(dir)) {
    const file = relative(base, p).split("\\").join("/");
    try {
      const exported = (await import(pathToFileURL(p).href)).default;
      for (const row of Array.isArray(exported) ? exported : [exported]) out.push({ file, id: row.id, fixture: row.fixture ?? null, prompt: String(row.prompt ?? "") });
    } catch (e) {
      out.push({ file, id: "-", fixture: null, prompt: "", error: firstLine(e) });
    }
  }
  return out;
}

const firstLine = (e) => (e instanceof Error ? e.message : String(e)).split(/\r?\n/)[0];
const fixtureName = (f) => (f === null ? "none" : typeof f === "function" ? f.name || "function" : String(f));

/** Builds one fixture and lints it: `built`, `no workspace`, `refused approval` or `failed`, with its findings. */
export function sweepFixture(fixture) {
  let ws;
  try {
    ws = makeWorkspace(fixture);
  } catch (e) {
    const text = e instanceof Error ? e.message : String(e);
    const refused = /\bgate approve\b/.test(text) && /ERR-CLI-\d+/.test(`${text}${e?.stderr ?? ""}`);
    return { build: refused ? "refused approval" : "failed", error: refused ? (/ERR-CLI-\d+[^\n]*/.exec(`${e?.stderr ?? ""}${text}`)?.[0] ?? firstLine(e)) : firstLine(e), findings: [] };
  }
  try {
    if (!existsSync(join(ws.root, ".sdd"))) return { build: "no workspace", findings: [] };
    const r = spawnSync(process.execPath, [CLI, "lint", "--json"], { cwd: ws.root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    if (r.status !== 0 && r.status !== 1) return { build: "failed", error: `sdd lint: exit ${r.status}: ${firstLine(r.stderr)}`, findings: [] };
    return { build: "built", findings: JSON.parse(r.stdout).findings.filter((f) => f.code === CODE).map((f) => ({ path: f.path, ids: f.ids ?? [] })) };
  } finally {
    ws.cleanup();
  }
}

/** The sweep of `rows`: each distinct fixture is built once; a finding counts as named when the row's prompt holds its path. */
export function sweep(rows, log = () => {}) {
  const done = new Map();
  return rows.map((row) => {
    if (row.error !== undefined) return { file: row.file, id: row.id, fixture: "-", build: "failed", error: row.error, findings: [] };
    if (!done.has(row.fixture)) done.set(row.fixture, sweepFixture(row.fixture));
    const r = done.get(row.fixture);
    const out = { file: row.file, id: row.id, fixture: fixtureName(row.fixture), build: r.build, ...(r.error ? { error: r.error } : {}), findings: r.findings.map((f) => ({ ...f, named: row.prompt.includes(f.path) })) };
    log(line(out));
    return out;
  });
}

const line = (r) =>
  `${r.file} ${r.id} [${r.fixture}] ${r.build}${r.error ? `: ${r.error}` : ""}${r.findings.length > 0 ? ` · ${r.findings.map((f) => `${CODE} ${f.path} ${f.ids.join(", ")} ${f.named ? "(named as an output)" : "(not named)"}`.replace(/ {2,}/g, " ")).join("; ")}` : ""}`;

/** The three counts with their rows; the first two are the conditions of role (c) of C007-DOD-006. */
export function counts(records) {
  const of = (test) => records.filter(test).map((r) => `${r.file} ${r.id}`);
  return { refused: of((r) => r.build === "refused approval"), unnamed: of((r) => r.findings.some((f) => !f.named)), gaps: records.filter((r) => r.build === "failed").map((r) => `${r.file} ${r.id} [${r.fixture}]: ${r.error}`) };
}

/** 1 when a count is not 0: a gap of the machine alone gives 1 too, so a task reads the two conditions in the counts. */
export const exitCode = (c) => (c.refused.length + c.unnamed.length + c.gaps.length > 0 ? 1 : 0);

/** The table of docs/chg007-evidence.md. */
export const markdown = (records) =>
  ["| Case file | Row | Fixture | Build | LINT-DEMO-001 findings (named as an output of the row) |", "|---|---|---|---|---|", ...records.map((r) => `| \`${r.file}\` | ${r.id} | ${r.fixture} | ${r.build}${r.error ? `: ${r.error.replace(/\|/g, "\\|")}` : ""} | ${r.findings.map((f) => `\`${f.path}\` ${f.ids.join(", ")} (${f.named ? "yes" : "no"})`).join("; ") || "0"} |`)].join("\n") + "\n";

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  // The toy row builds its start workspace: an empty state folder holds no chain to continue.
  const state = mkdtempSync(join(tmpdir(), "sdd-sweep-toy-"));
  process.env.SDD_EVAL_TOY_STATE = state;
  try {
    const records = sweep(await caseRows(join(ROOT, "evals")), console.log);
    const c = counts(records);
    mkdirSync(join(ROOT, "build", "evals"), { recursive: true });
    writeFileSync(join(ROOT, "build", "evals", "lint-fixtures.json"), JSON.stringify(records, null, 1) + "\n");
    writeFileSync(join(ROOT, "build", "evals", "lint-fixtures.md"), markdown(records));
    console.log(`\n${records.length} rows, ${new Set(records.map((r) => r.file)).size} case files, ${records.filter((r) => r.build === "built").length} built, ${records.filter((r) => r.build === "no workspace").length} without a workspace`);
    for (const [name, list] of [["builds stopped at a refused approval", c.refused], [`${CODE} findings in a file that the planner of its case is not briefed to write`, c.unnamed], ["builds failed for another reason (gaps of the machine)", c.gaps]])
      console.log(`${name}: ${list.length}${list.map((x) => `\n  ${x}`).join("")}`);
    process.exitCode = exitCode(c);
  } finally {
    rmSync(state, { recursive: true, force: true });
  }
}
