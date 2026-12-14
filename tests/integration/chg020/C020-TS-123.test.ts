// C020-TC-023 (C020-TS-123, C020-AC-107.2, C020-REQ-107): invisible leading characters do not hide the mark, one test per Examples row
// (rows from the spec): `sdd gate approve 004 10-spec --note` of the bundle in the CLI fixture with the lead built from escapes here and
// the text passed as one argument with no shell; the SDD_DEBUG=1 trace shows that the child received it unchanged; ERR-CLI-037 and no file
// added, changed or removed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { runBundled } from "../cli/helpers.ts";
import { cliFixture, examples, snapshot } from "./rows.ts";

/** The leads of the Examples, as escapes ("Characters that do not show"). */
const LEADS: Record<string, string> = {
  "three spaces": "   ",
  "a tab": "\t",
  "a line end (LF)": "\n",
  "a byte order mark (U+FEFF)": "﻿",
  "a zero-width space (U+200B)": "​",
  "a no-break space (U+00A0) and a CR": " \r",
};

const { header, rows } = examples("C020-TS-123");
rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-123 row ${i + 1} — ${at("lead")} before ${at("rest")}`, () => {
    const lead = LEADS[at("lead")];
    assert.ok(lead !== undefined, `no escape for the lead "${at("lead")}"`);
    const ws = cliFixture();
    try {
      const before = snapshot(ws.root);
      const args = ["gate", "approve", "004", "10-spec", "--note", lead + at("rest")];
      // The child received its argument unchanged ("How the rows are tested", "Skipped rows"): the start line of the SDD_DEBUG=1 trace.
      const traced = runBundled(args, { cwd: ws.root, env: { SDD_DEBUG: "1" } });
      const start = traced.stderr.split("\n").find((l) => / start argv=/.test(l));
      assert.equal(start?.slice(start.indexOf(" start argv=") + " start argv=".length), JSON.stringify(args.join(" ")), "the argument changed on its way to the child");
      const r = runBundled(args, { cwd: ws.root });
      assert.equal(r.code, 2, r.stderr);
      assert.ok(r.stderr.startsWith(`ERR-CLI-037: \`--note\` starts with \`${at("marker")}\``), r.stderr);
      assert.deepEqual(snapshot(ws.root), before);
    } finally {
      ws.cleanup();
    }
  });
});
