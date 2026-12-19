// The eval spend of one plan task (C004-ADR-005 item 1; C004-NFR-104, C004-IF-007 §2 rule 2, C004-DOD-010): read only, Node built-ins
// only, no network. It reads the result documents of evals/results/ whose `label` is the task's label (loadResults() of report.mjs), one
// row per record, and adds the ledger entries of the task whose spend check failed (cost_source "claude-code spend check failed"),
// which have no result record. It prints the rows of the C004-DOD-010 table, the sum, and whether the next session may start: it may
// while sum + next cap ≤ limit.
//
// Usage: node evals/harness/task-spend.mjs --label <label> --limit <usd> --next-cap <usd> [--task <task ID>]
//          [--results-dir <dir>] [--ledger <file>]
// Exit code 0: next session start; 1: stop; 2: usage error.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { loadResults } from "./report.mjs";

const ROOT = join(import.meta.dirname, "..", "..");
const RESULTS = join(ROOT, "evals", "results");
const LEDGER = join(RESULTS, "spend-chg002.json");
// Sums are compared at 1e-9 USD, as the session caps are (caps.mjs).
const EPS = 1e-9;

const usd = (x) => (typeof x === "number" && Number.isFinite(x) ? x.toFixed(4) : "—");
const cell = (x) => (x === null || x === undefined || x === "" ? "—" : String(x));

/** The result documents of `dir` whose label is `label`, each with its file name (the order of loadResults()). */
export function labelledResults(dir, label) {
  let files = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
  // loadResults() reads the same files in the same order and keeps the result documents; the file name of each is taken alongside.
  const docs = loadResults(dir);
  const named = files.filter((f) => {
    try {
      return Array.isArray(JSON.parse(readFileSync(join(dir, f), "utf8")).records);
    } catch {
      return false;
    }
  });
  if (named.length !== docs.length) throw new Error(`result files changed while reading ${dir}`);
  return docs.map((doc, i) => ({ file: named[i], doc })).filter((x) => x.doc.label === label);
}

/** The rows of the C004-DOD-010 table for `label` (and `task`): one per result record, one per ledger-only session. */
export function taskRows({ label, task = null, resultsDir = RESULTS, ledger = LEDGER }) {
  const rows = [];
  const shown = (file) => relative(ROOT, join(resultsDir, file)).split("\\").join("/");
  for (const { file, doc } of labelledResults(resultsDir, label))
    for (const r of doc.records)
      rows.push({ result: shown(file), scenario: doc.scenario, run: r.run ?? null, task: task ?? label, auth: r.auth ?? doc.auth ?? null, caps: r.caps?.usd ?? null, cost: r.metrics?.cost_usd ?? null });
  if (existsSync(ledger)) {
    const entries = JSON.parse(readFileSync(ledger, "utf8")).entries ?? [];
    for (const e of entries)
      if ((e.task === label || (task !== null && e.task === task)) && e.cost_source === "claude-code spend check failed")
        rows.push({ result: "— (ledger only: spend check failed)", scenario: e.case ?? null, run: null, task: task ?? e.task, auth: e.auth ?? null, caps: e.caps_usd ?? null, cost: e.cost_usd ?? null });
  }
  return rows;
}

/** The decision for the next session: start while sum + nextCap ≤ limit. */
export function decide(rows, limit, nextCap) {
  const sum = Math.round(rows.reduce((n, r) => n + (typeof r.cost === "number" ? r.cost : 0), 0) * 1e9) / 1e9;
  const start = sum + nextCap <= limit + EPS;
  return { sum, start, line: start ? "next session: start" : `next session: stop (${usd(sum)} + ${usd(nextCap)} > ${usd(limit)})` };
}

/** The printed table, sum and decision. */
export function render(rows, d, label) {
  return [
    `Eval sessions of ${label}`,
    "",
    "| Result file | Scenario | Run | Plan task | Auth | caps.usd | cost_usd |",
    "|---|---|---|---|---|---|---|",
    ...rows.map((r) => `| ${r.result} | ${cell(r.scenario)} | ${cell(r.run)} | ${cell(r.task)} | ${cell(r.auth)} | ${r.caps === null ? "—" : usd(r.caps)} | ${usd(r.cost)} |`),
    "",
    `sum: ${usd(d.sum)} USD over ${rows.length} session${rows.length === 1 ? "" : "s"}`,
    d.line,
  ];
}

const OPTIONS = ["label", "limit", "next-cap", "task", "results-dir", "ledger"];

/** Parses the arguments; returns the options or an error text. */
export function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--") || !OPTIONS.includes(a.slice(2))) return { error: `unknown argument: ${a}` };
    const v = argv[++i];
    if (v === undefined || v.startsWith("--")) return { error: `${a} needs a value` };
    o[a.slice(2)] = v;
  }
  for (const k of ["label", "limit", "next-cap"]) if (o[k] === undefined) return { error: `--${k} is required` };
  for (const k of ["limit", "next-cap"]) if (!/^\d+(\.\d+)?$/.test(o[k]) || !(Number(o[k]) > 0)) return { error: `--${k} must be a positive number of USD: ${o[k]}` };
  return { label: o.label, task: o.task ?? null, limit: Number(o.limit), nextCap: Number(o["next-cap"]), resultsDir: o["results-dir"] ?? RESULTS, ledger: o.ledger ?? LEDGER };
}

/** Runs the script; returns the exit code. */
export function main(argv, out = (l) => console.log(l), err = (l) => console.error(l)) {
  const o = parseArgs(argv);
  if (o.error) {
    err(`task-spend: ${o.error}`);
    err("usage: node evals/harness/task-spend.mjs --label <label> --limit <usd> --next-cap <usd> [--task <task ID>] [--results-dir <dir>] [--ledger <file>]");
    return 2;
  }
  const rows = taskRows(o);
  const d = decide(rows, o.limit, o.nextCap);
  for (const l of render(rows, d, o.label)) out(l);
  return d.start ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
