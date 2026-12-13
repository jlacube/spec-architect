// C020-TC-013 (C020-TS-113, C020-REQ-104, C020-CON-08): `sdd now` needs no workspace and writes nothing, in the root of the CLI fixture
// and in an empty folder without .sdd/ and .git (a hash and a listing of every file before and after); "now" has no row of
// WRITING_COMMANDS, and the mirror test of the command list (tests/integration/cli/frontend.test.ts, which reads this change's spec)
// finds its row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { COMMANDS } from "../../../src/cli/commands.ts";
import { WRITING_COMMANDS } from "../../../src/cli/writing-commands.ts";
import { runBundled } from "../cli/helpers.ts";
import { cliFixture, examples, SPEC, snapshot } from "./rows.ts";

const { header, rows } = examples("C020-TS-113");
const folders: Record<string, () => { root: string; cleanup: () => void }> = {
  "the root of the CLI fixture": cliFixture,
  'an empty folder without ".sdd/" and without ".git"': () => {
    const root = mkdtempSync(join(tmpdir(), "sdd-c020-now-"));
    return { root, cleanup: () => rmSync(root, { recursive: true, force: true }) };
  },
};

for (const row of rows) {
  const folder = row[header.indexOf("folder")]!;
  test(`C020-TS-113 — sdd now in ${folder} writes nothing`, () => {
    const make = folders[folder];
    assert.ok(make, `no folder for the row "${folder}"`);
    const ws = make();
    try {
      const before = snapshot(ws.root);
      const r = runBundled(["now"], { cwd: ws.root });
      assert.equal(r.code, 0, r.stderr);
      assert.deepEqual(snapshot(ws.root), before);
    } finally {
      ws.cleanup();
    }
  });
}

test("C020-TS-113 — now has no row of WRITING_COMMANDS, a command row, and a row in the command table of this spec", () => {
  assert.equal(WRITING_COMMANDS.some((w) => w.name === "now"), false);
  const row = COMMANDS.find((c) => c.name === "now");
  assert.ok(row);
  assert.equal(row.writes, null);
  assert.equal(row.workspace, false);
  assert.ok(SPEC.split("\n").some((l) => l.startsWith("| `now` |")));
});
