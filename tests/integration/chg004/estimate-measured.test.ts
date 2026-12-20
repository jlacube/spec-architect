// `sdd estimate` with usage reading on (C004-REQ-116, C004-T-017): the measured figures of the phase's open window, the
// words "above the top of the range" when its total passes the top, and no transcript read with reading off.
import { test } from "node:test";
import assert from "node:assert/strict";
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { changeMd } from "../workspace-fixtures.ts";
import { closing } from "./estimate-fixture.ts";
import { gateWorkspace } from "./fixtures.ts";

/** A full change 009 whose 10-spec window closed with the given total. */
function other(root: string, total: number): void {
  mkdirSync(join(root, ".sdd", "009-x"), { recursive: true });
  writeFileSync(join(root, ".sdd", "009-x", "change.md"), changeMd({ nnn: "009", profile: "full" }));
  appendFileSync(join(root, ".sdd", "usage.jsonl"), JSON.stringify(closing("CHG-009", "10-spec", "first pass", { total })) + "\n");
}

for (const [total, above] of [[1_000_000, true], [2_000_000, false]] as const) {
  test(`sdd estimate: the measured open window, ${above ? "above" : "within"} the top of the range`, () => {
    const ws = gateWorkspace();
    try {
      other(ws.root, total);
      const r = ws.sdd("estimate", "001", "10-spec");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const lines = r.stdout.trimEnd().split("\n");
      assert.match(lines[0]!, /^Range 10-spec \(full, first pass\): total .* · 1 change · few data$/);
      const since = /^Measured \(open window since (\d{4}-\d{2}-\d{2} \d{2}:\d{2})\)/.exec(lines[2]!)?.[1];
      assert.ok(since, lines[2]);
      assert.equal(lines[1], 'Compare: README, section "Architect compared with a plain session"');
      assert.equal(lines[2], `Measured (open window since ${since}): total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min${above ? " · above the top of the range" : ""}`);
      const j = JSON.parse(ws.sdd("estimate", "001", "10-spec", "--json").stdout);
      assert.equal(j.above_top, above);
      assert.equal(j.measured.total, 1_200_000);
    } finally {
      ws.cleanup();
    }
  });
}

test("sdd estimate: with usage reading off, no measured line", () => {
  const ws = gateWorkspace({ usage: "no" });
  try {
    const r = ws.sdd("estimate", "001", "10-spec");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(r.stdout, "Range 10-spec (full, first pass): no recorded change\nCompare: README, section \"Architect compared with a plain session\"\n");
  } finally {
    ws.cleanup();
  }
});

test("sdd estimate: an unknown --kind is ERR-CLI-003 naming the option and the value", () => {
  const ws = gateWorkspace({ usage: "no" });
  try {
    const r = ws.sdd("estimate", "001", "10-spec", "--kind", "fix");
    assert.equal(r.code, 2);
    assert.match(r.stderr, /^ERR-CLI-003: .*--kind.*\bfix\b/);
  } finally {
    ws.cleanup();
  }
});
