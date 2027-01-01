// C021-TC-041 / C021-TC-054 — verifies C021-TS-302 (C021-AC-301.1, C021-REQ-301): path forms and near misses of `--phase` are
// refused by `sdd pack` and `sdd changes` with ERR-CLI-003 naming the value; no file is written and <tmp>/outside stays empty.
// Contained fixture only (test plan §2.1); the path forms of §2.2 run on Windows and on POSIX systems.
import { test } from "node:test";
import assert from "node:assert/strict";
import { containedFixture, diff } from "./contained-fixture.ts";

const DETAIL = "--phase must be one of 00-ideation, 10-spec, 20-plan: ";

/** The eight values of the Examples table; rows 7 and 8 are built from <tmp>. */
const ROWS: readonly { row: number; value: (tmp: string) => string }[] = [
  { row: 1, value: () => "10-Spec" },
  { row: 2, value: () => "10-spec/" },
  { row: 3, value: () => "./10-spec" },
  { row: 4, value: () => "../../../../../outside/pack" },
  { row: 5, value: () => "..\\..\\..\\..\\..\\outside\\pack" },
  { row: 6, value: () => "10-spec/../../../../../../outside/pack" },
  { row: 7, value: (tmp) => `${tmp.split("\\").join("/")}/outside/pack` },
  { row: 8, value: (tmp) => `${tmp.split("/").join("\\")}\\outside\\pack` },
];

for (const { row, value } of ROWS) {
  test(`C021-TS-302 row ${row}: pack and changes refuse the phase value with ERR-CLI-003 and write no file`, () => {
    const f = containedFixture();
    try {
      const v = value(f.tmp);
      const before = f.snapshot();
      for (const command of ["pack", "changes"]) {
        const r = f.sdd([command, "004", "--phase", v, "--since", "HEAD"], { values: [v] });
        assert.equal(r.code, 2, `${command} ${JSON.stringify(v)}: exit ${r.code}\n${r.stdout}${r.stderr}`);
        assert.match(r.stderr, /^ERR-CLI-003: /, `${command} ${JSON.stringify(v)}: ${r.stderr}`);
        assert.ok(r.stderr.includes(DETAIL + v), `${command}: the message names the value ${JSON.stringify(v)}: ${r.stderr}`);
        assert.equal(r.stdout, "", command);
      }
      assert.deepEqual(diff(before, f.snapshot()), { added: [], removed: [], changed: [] }, "no file is written");
      assert.deepEqual(f.outsideFiles(), [], "<tmp>/outside is still empty");
    } finally {
      f.cleanup();
    }
  });
}
