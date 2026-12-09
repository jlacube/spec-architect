// C004-TC for C004-TS-103 (C004-AC-102.1, C004-REQ-102): a "yes" outside the Usage table (in an HTML comment of the
// section, or as a row of the Version control table) does not switch usage reading on.
import { test } from "node:test";
import assert from "node:assert/strict";
import { below, constitution, recordExists, runLogged, usageWorkspace, USAGE_TABLE } from "./fixture.ts";

const ROWS: { place: string; text: string }[] = [
  {
    place: 'inside an HTML comment of the "## Usage" section',
    text: constitution({ usage: `<!--\n| Setting | Value |\n|---|---|\n| Read session usage | yes |\n-->\n\n${USAGE_TABLE("no")}` }),
  },
  { place: 'as a row of the "## Version control" table', text: constitution({ usage: USAGE_TABLE("no"), versionControlExtra: "| Read session usage | yes |" }) },
];

for (const row of ROWS) {
  test(`C004-TS-103 — "Read session usage | yes" ${row.place}: sdd usage 002 opens no transcript`, () => {
    const ws = usageWorkspace({ constitution: row.text });
    try {
      const r = runLogged(ws, ["usage", "002"]);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.match(r.stdout, /^Usage CHG-002 — usage reading off\n/);
      assert.deepEqual(below(r.accessed, ws.config), [], "no file below the transcript folder opened");
      assert.equal(recordExists(ws), false);
    } finally {
      ws.cleanup();
    }
  });
}
