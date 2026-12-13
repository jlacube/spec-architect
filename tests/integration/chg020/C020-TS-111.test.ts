// C020-TC-011 (C020-TS-111, C020-AC-104.1, C020-REQ-104): `sdd now` of the bundle prints the local time and UTC of SDD_TEST_NOW, cut to
// the whole second, in each time zone of the Examples (rows from the spec); TZ and SDD_TEST_NOW go in the environment of the child.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { runBundled } from "../cli/helpers.ts";
import { examples } from "./rows.ts";

const { header, rows } = examples("C020-TS-111");
const at = (row: string[], h: string) => row[header.indexOf(h)]!;

for (const row of rows)
  test(`C020-TS-111 — sdd now in the time zone ${at(row, "zone")}`, () => {
    const r = runBundled(["now"], { cwd: tmpdir(), env: { TZ: at(row, "zone"), SDD_TEST_NOW: "2026-12-12T08:15:30.900Z" } });
    assert.equal(r.code, 0, r.stderr);
    assert.equal(r.stdout, `local ${at(row, "local")}\nutc 2026-12-12T08:15:30Z\n`);
    assert.equal(r.stderr, "");
  });
