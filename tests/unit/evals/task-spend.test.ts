// The task-spend script of C004-ADR-005 item 1 (C004-T-021; C004-NFR-104, C004-DOD-010) on fixture result files and a fixture ledger:
// the rows of the task's label, a ledger-only session whose spend check failed, the sum, the start and stop decisions with their exit
// codes, and the usage error. The script reads files only; it is imported at run time by file URL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";

type Main = (argv: string[], out?: (l: string) => void, err?: (l: string) => void) => number;
const { main } = (await import(pathToFileURL(join(repoRoot(), "evals", "harness", "task-spend.mjs")).href)) as { main: Main };

const record = (run: number, cost: number, usd = 1.5) => ({ run, pass: true, failures: [], metrics: { cost_usd: cost }, auth: "subscription", caps: { turns: 30, usd } });
const doc = (scenario: string, label: string, records: unknown[]) => ({ scenario, label, auth: "subscription", records });

/** A results folder with two files of the label, one of another label, a non-result JSON, and a ledger. */
function given(): { dir: string; ledger: string; cleanup: () => void } {
  const dir = mkdtempSync(join(tmpdir(), "sdd-task-spend-"));
  writeFileSync(join(dir, "c004-t022-C004-pair-scoped-a.json"), JSON.stringify(doc("C004-pair-scoped", "c004-t022", [record(1, 1.1)])));
  writeFileSync(join(dir, "c004-t022-C004-pair-whole-b.json"), JSON.stringify(doc("C004-pair-whole", "c004-t022", [record(1, 1.2), record(2, 0.9)])));
  writeFileSync(join(dir, "c004-t030-other.json"), JSON.stringify(doc("TS-999", "c004-t030", [record(1, 0.4, 0.5)])));
  writeFileSync(join(dir, "not-a-result.json"), JSON.stringify({ hello: 1 }));
  const ledger = join(dir, "spend-chg002.json");
  writeFileSync(
    ledger,
    JSON.stringify({
      entries: [
        { task: "C004-T-022", case: "C004-pair-scoped", auth: "subscription", cost_usd: 1.6, caps_usd: 1.5, cost_source: "claude-code spend check failed" },
        { task: "C004-T-022", case: "C004-pair-whole", auth: "subscription", cost_usd: 0.7, caps_usd: 1.5, cost_source: "runner (OpenCode step cost)" },
        { task: "C004-T-030", case: "TS-999", auth: "subscription", cost_usd: 0.5, caps_usd: 0.5, cost_source: "claude-code spend check failed" },
      ],
    }),
  );
  return { dir, ledger, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

function run(argv: string[]): { code: number; out: string[]; err: string[] } {
  const out: string[] = [];
  const err: string[] = [];
  const code = main(argv, (l) => void out.push(l), (l) => void err.push(l));
  return { code, out, err };
}

test("task-spend: the rows of the label and the ledger-only session of the task, their sum, and start while sum + cap ≤ limit", () => {
  const g = given();
  try {
    const r = run(["--label", "c004-t022", "--task", "C004-T-022", "--limit", "8", "--next-cap", "1.50", "--results-dir", g.dir, "--ledger", g.ledger]);
    assert.equal(r.code, 0, r.err.join("\n"));
    const rows = r.out.filter((l) => /^\| (?!Result file|---)/.test(l));
    assert.equal(rows.length, 4, rows.join("\n"));
    assert.ok(rows.some((l) => l.includes("c004-t022-C004-pair-scoped-a.json") && l.includes("| C004-pair-scoped | 1 | C004-T-022 | subscription | 1.5000 | 1.1000 |")));
    assert.equal(rows.filter((l) => l.includes("c004-t022-C004-pair-whole-b.json")).length, 2);
    assert.ok(rows.some((l) => l.startsWith("| — (ledger only: spend check failed) | C004-pair-scoped | — | C004-T-022 | subscription | 1.5000 | 1.6000 |")));
    assert.ok(!r.out.some((l) => l.includes("TS-999")), "no row of another task");
    assert.ok(r.out.includes("sum: 4.8000 USD over 4 sessions"));
    assert.equal(r.out.at(-1), "next session: start");
  } finally {
    g.cleanup();
  }
});

test("task-spend: stop when sum + next cap > limit, exit 1; the boundary sum + cap = limit still starts", () => {
  const g = given();
  try {
    const stop = run(["--label", "c004-t022", "--task", "C004-T-022", "--limit", "6", "--next-cap", "1.50", "--results-dir", g.dir, "--ledger", g.ledger]);
    assert.equal(stop.code, 1);
    assert.equal(stop.out.at(-1), "next session: stop (4.8000 + 1.5000 > 6.0000)");
    const edge = run(["--label", "c004-t022", "--task", "C004-T-022", "--limit", "6.3", "--next-cap", "1.50", "--results-dir", g.dir, "--ledger", g.ledger]);
    assert.equal(edge.code, 0);
    assert.equal(edge.out.at(-1), "next session: start");
  } finally {
    g.cleanup();
  }
});

test("task-spend: a label with no result file gives an empty table, sum 0 and start", () => {
  const g = given();
  try {
    const r = run(["--label", "c004-t021", "--task", "C004-T-021", "--limit", "5", "--next-cap", "0.50", "--results-dir", g.dir, "--ledger", g.ledger]);
    assert.equal(r.code, 0);
    assert.equal(r.out.filter((l) => /^\| (?!Result file|---)/.test(l)).length, 0);
    assert.ok(r.out.includes("sum: 0.0000 USD over 0 sessions"));
    assert.equal(r.out.at(-1), "next session: start");
  } finally {
    g.cleanup();
  }
});

test("task-spend: usage errors exit 2 and print nothing on standard output", () => {
  for (const argv of [[], ["--label", "x", "--limit", "5"], ["--label", "x", "--limit", "five", "--next-cap", "0.5"], ["--label", "x", "--limit", "5", "--next-cap", "0.5", "--bogus", "1"], ["--label"]]) {
    const r = run(argv);
    assert.equal(r.code, 2, argv.join(" "));
    assert.deepEqual(r.out, []);
    assert.match(r.err[0]!, /^task-spend: /);
  }
});
