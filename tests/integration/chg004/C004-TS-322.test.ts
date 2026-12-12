// C004-TC for C004-TS-322 (C004-AC-312.1, C004-REQ-312): the approval fields and the Usage cell, by usage reading and
// `--usage`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { isoDate } from "../../../src/workspace/change.ts";
import { gateLog } from "./change-fixture.ts";
import { FIXTURE_CELL, gateWorkspace } from "./fixtures.ts";

const ROWS: { reading: string | null; option: string[]; cell: string }[] = [
  { reading: "yes", option: [], cell: FIXTURE_CELL },
  { reading: "yes", option: ["--usage", "about 1 M"], cell: FIXTURE_CELL },
  { reading: "no", option: ["--usage", "about 1 M"], cell: "about 1 M" },
  { reading: "no", option: [], cell: "unavailable" },
  { reading: null, option: [], cell: "unavailable" },
];

for (const { reading, option, cell } of ROWS) {
  test(`C004-TS-322 — approval fields and Usage cell: reading ${reading ?? "absent"}${option.length > 0 ? ", --usage" : ""}`, () => {
    const ws = gateWorkspace({ usage: reading });
    try {
      const rows = gateLog(ws).length;
      const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "ok", ...option);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const today = isoDate();
      const user = spawnSync("git", ["config", "user.name"], { cwd: ws.root, encoding: "utf8" }).stdout.trim() || "unknown";
      const phase = /^ {2}10-spec: \{ (.*) \}$/m.exec(ws.read("change.md"))![1]!;
      assert.match(phase, /^status: approved, approved_hash: "?sha256:[0-9a-f]{64}"?, /);
      assert.match(phase, new RegExp(`approved_at: ${today}, `));
      assert.ok(phase.includes(`approved_by: ${JSON.stringify(user)}`) || phase.includes(`approved_by: ${user}`), phase);
      const log = gateLog(ws);
      assert.equal(log.length, rows + 1);
      assert.deepEqual(log.at(-1), [today, "G2 (spec)", "**Approved**", '"ok"', "none", cell]);
    } finally {
      ws.cleanup();
    }
  });
}
