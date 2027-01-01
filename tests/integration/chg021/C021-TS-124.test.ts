// C021-TC-024 — verifies C021-TS-124 (C021-AC-104.1, C021-REQ-104): after a refused Stop the interrupted archive can still be completed.
// The archive of the fixture of `../cap09/archive-fixture.ts` (change 004 stands for change 001 of the scenario) is interrupted with the
// fault `archive-move-fail`, as row 3 of `../cap09/TC-1131-archive-resume.test.ts` does: the living files are written and `change.md` says
// `archived` while the folder still lies directly under `.sdd/`. The living files are compared with one uninterrupted run of the same day.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { archiveWorkspace, livingWith, type Req } from "../cap09/archive-fixture.ts";

const REQS: Req[] = [
  { cap: "billing", id: "C004-REQ-012", title: "Card payments", delta: "ADDED" },
  { cap: "billing", id: "C004-REQ-014", title: "Refund rules", delta: "MODIFIED (was C002-REQ-044)" },
];

const workspace = () => archiveWorkspace({ reqs: REQS, living: { "CAP-billing.md": livingWith("billing", [["C002-REQ-044", "Refunds"]]) } });

const TODAY = "2026-11-02";
const sdd = (root: string, args: string[], fault?: string) => runBundled(args, { cwd: root, env: { SDD_TEST_TODAY: TODAY, SDD_TEST_NOW: `${TODAY}T12:00:00`, SDD_TEST_FAULT: fault } });

/** Path → content of every file under `.sdd/_living/`. */
function living(root: string): Map<string, string> {
  const dir = join(root, ".sdd", "_living");
  const out = new Map<string, string>();
  const walk = (d: string) => {
    for (const n of readdirSync(d).sort()) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else out.set(relative(dir, p).split("\\").join("/"), readFileSync(p, "utf8"));
    }
  };
  if (existsSync(dir)) walk(dir);
  return out;
}

test("C021-TS-124: after a refused Stop the interrupted archive is completed, its living files those of one uninterrupted run", () => {
  const ref = workspace();
  let reference: Map<string, string>;
  try {
    const r = sdd(ref.root, ["archive", "004"]);
    assert.equal(r.code, 0, r.stdout + r.stderr);
    reference = living(ref.root);
  } finally {
    ref.cleanup();
  }
  const ws = workspace();
  try {
    const first = sdd(ws.root, ["archive", "004"], "archive-move-fail");
    assert.notEqual(first.code, 0, "the first archive run is interrupted");
    assert.match(readFileSync(join(ws.root, ".sdd", "004-x", "change.md"), "utf8"), /^status: archived$/m);
    const stop = sdd(ws.root, ["change", "stop", "004", "--reason", "superseded"]);
    assert.equal(stop.code, 2, stop.stdout + stop.stderr);
    assert.match(stop.stderr, /^ERR-CLI-014: /);
    const r = sdd(ws.root, ["archive", "004"]);
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.ok(!existsSync(join(ws.root, ".sdd", "004-x")), "no longer directly under .sdd/");
    const moved = join(ws.root, ".sdd", "_archive", "004-x", "change.md");
    assert.ok(existsSync(moved), "the folder lies under .sdd/_archive/");
    const text = readFileSync(moved, "utf8");
    assert.match(text, /^status: archived$/m);
    assert.ok(!/\| \*\*Stop\*\* \|/.test(text), "no Stop row");
    assert.deepEqual([...living(ws.root).entries()], [...reference.entries()], "every file under .sdd/_living/ is byte-identical to the uninterrupted run");
  } finally {
    ws.cleanup();
  }
});
