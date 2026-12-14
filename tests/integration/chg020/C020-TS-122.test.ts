// C020-TC-022 (C020-TS-122, C020-AC-107.1, C020-REQ-107): each of the four gate commands of the bundle refuses a note or reason that
// starts with the prefix or a host marker with ERR-CLI-037, one test per Examples row (rows from the spec), in the CLI fixture; a hash
// and a listing of every file of the workspace before and after, change.md and approvals.json included. The catalogue row itself is
// mirrored word for word by tests/integration/cli/frontend.test.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { runBundled } from "../cli/helpers.ts";
import { cliFixture, examples, snapshot } from "./rows.ts";

const { header, rows } = examples("C020-TS-122");
rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-122 row ${i + 1} — sdd ${at("command")} ${at("option")} '${at("text")}'`, () => {
    const ws = cliFixture();
    try {
      const before = snapshot(ws.root);
      assert.ok(Object.keys(before).some((f) => f.endsWith("004-x/change.md")) && Object.keys(before).some((f) => f.endsWith("004-x/approvals.json")));
      const r = runBundled([...at("command").split(" "), at("option"), at("text")], { cwd: ws.root });
      assert.equal(r.code, 2, r.stderr);
      assert.equal(r.stderr.split("\n").length, 2, r.stderr);
      assert.ok(r.stderr.startsWith(`ERR-CLI-037: \`${at("option")}\` starts with \`${at("marker")}\``), r.stderr);
      assert.deepEqual(snapshot(ws.root), before);
    } finally {
      ws.cleanup();
    }
  });
});
