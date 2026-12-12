// C004-TC for C004-TS-328 (C004-AC-313.1, C004-REQ-313): an empty window and an empty record. For the empty record the
// opening of the 10-spec window is timed by the gate commit of the G1 approval (C004-IF-003 §9), so the workspace is a
// git repository with that commit at the opening.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { isoTime } from "../../../src/usage/entry.ts";
import { fullBaselines } from "./estimate-fixture.ts";
import { gateWorkspace } from "./fixtures.ts";

function commitG1(root: string, at: number): void {
  const date = isoTime(at);
  const env = { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: join(root, ".no-git-config") };
  for (const args of [["init", "-q"], ["add", "-A"], ["commit", "-q", "-m", "CHG-001: G1 (ideation) approved by p01"]]) {
    const r = spawnSync("git", ["-c", "user.name=p01", "-c", "user.email=p01@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", ...args], { cwd: root, env, encoding: "utf8", windowsHide: true });
    if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
  }
}

test("C004-TS-328 — empty window: no request since the approval of 00-ideation, baseline entries of full changes", () => {
  const ws = gateWorkspace({ requests: () => [] });
  try {
    fullBaselines(ws.root);
    const r = ws.sdd("gate", "show", "001", "10-spec");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^Measured \(open window since .*\): total 0 · cache reads 0 · output 0 · working time 0 s$/m);
    const estimate = ws.sdd("estimate", "001", "10-spec").stdout;
    assert.ok(r.stdout.includes(estimate), `${estimate} in ${r.stdout}`);
  } finally {
    ws.cleanup();
  }
});

test("C004-TS-328 — the transcript fixture and an empty usage record", () => {
  const ws = gateWorkspace();
  try {
    writeFileSync(join(ws.root, ".sdd", "usage.jsonl"), "");
    commitG1(ws.root, ws.opened);
    const r = ws.sdd("gate", "show", "001", "10-spec");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^Range 10-spec \(full, first pass\): no recorded change$/m);
    assert.match(r.stdout, /^Measured \(open window since .*\): total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min$/m);
    const estimate = ws.sdd("estimate", "001", "10-spec").stdout;
    assert.ok(r.stdout.includes(estimate), `${estimate} in ${r.stdout}`);
  } finally {
    ws.cleanup();
  }
});
