// C018-TC-034 (C018-TS-134, C018-AC-108.1, C018-REQ-108): `sdd archive` of a lite change whose `capability` holds "/", "\" or ":" fails
// with ERR-CLI-009 and row 21, also with --dry-run, and writes or creates nothing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { runBundled } from "../cli/helpers.ts";
import { l019, listing } from "./fixtures.ts";
import { examples, refusalRow } from "./rows.ts";

const { header, rows } = examples("C018-TS-134");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-134 row ${i + 1} — capability ${cell("value")}: ${cell("command")}`, () => {
    const fx = l019({ capability: cell("value") });
    try {
      const before = listing(fx.root);
      const r = runBundled(cell("command").split(" ").slice(1), { cwd: fx.root });
      const { code, reason } = refusalRow(21);
      assert.equal(code, "ERR-CLI-009");
      assert.notEqual(r.code, 0, r.stdout);
      const m = /^ERR-CLI-009: Cannot archive `019`: `(.*)`\. Fix: /s.exec(r.stderr);
      assert.ok(m, r.stderr);
      // The entry itself holds "; ", the separator of the list, so the list is searched for the whole entry.
      assert.ok(m[1]!.includes(reason.replace("<value>", JSON.stringify(cell("value")))), r.stderr);
      assert.deepEqual(listing(fx.root), before, "no file changed or created");
    } finally {
      fx.cleanup();
    }
  });
});
