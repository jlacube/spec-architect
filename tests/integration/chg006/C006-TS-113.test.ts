// C006-TC-013 — verifies C006-TS-113 (C006-AC-105.1, C006-REQ-105): a number carried by two archived folders and no
// active one (rule L4 of C005-IF-001). Each case runs only the command of its row: no registry rebuild.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, rmSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { liteChange } from "../chg005/lite-fixture.ts";

const COMMANDS = [
  "hash 004 10-spec",
  "gate show 004 10-spec",
  "lint 004",
  "trace 004",
  "stale check 004",
  "id next TS --change 004",
  "task set C004-T-001 --status done",
  "archive 004",
  "usage 004",
  "check 004",
  "changes 004 --since approval",
  "review-baseline 004 10-spec",
  "estimate 004 10-spec",
];

for (const command of COMMANDS) {
  test(`C006-TS-113 — two archived folders 004, none active: sdd ${command} gives ERR-CLI-002, exit 2`, () => {
    const ws = liteChange();
    try {
      for (const name of ["004-csv-export", "004-csv-import"]) cpSync(ws.dir, join(ws.root, ".sdd", "_archive", name), { recursive: true });
      rmSync(ws.dir, { recursive: true, force: true });

      const r = runBundled(command.split(" "), { cwd: ws.root });
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, /^ERR-CLI-002:/);
    } finally {
      ws.cleanup();
    }
  });
}
