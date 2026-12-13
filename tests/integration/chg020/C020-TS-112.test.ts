// C020-TC-012 (C020-TS-112, C020-REQ-104): without SDD_TEST_NOW, `sdd now --json` names the moment of the call: one JSON object with
// exactly "local" and "utc", to the second, the same moment, between the wall clock read before and after the call (cut to the second).
import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { runBundled } from "../cli/helpers.ts";

test("C020-TS-112 — sdd now --json in Asia/Kolkata without a test time names the moment of the call", () => {
  const before = Math.floor(Date.now() / 1000) * 1000;
  const r = runBundled(["now", "--json"], { cwd: tmpdir(), env: { TZ: "Asia/Kolkata", SDD_TEST_NOW: undefined } });
  const after = Date.now();
  assert.equal(r.code, 0, r.stderr);
  const doc = JSON.parse(r.stdout) as Record<string, unknown>;
  assert.deepEqual(Object.keys(doc).sort(), ["local", "utc"]);
  const local = String(doc["local"]);
  const utc = String(doc["utc"]);
  assert.match(local, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/);
  assert.match(utc, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  assert.equal(Date.parse(local), Date.parse(utc));
  assert.ok(Date.parse(utc) >= before && Date.parse(utc) <= after, `${utc} not within the call`);
});
