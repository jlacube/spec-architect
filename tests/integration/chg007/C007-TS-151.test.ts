// C007-TC-043 — verifies C007-TS-151 (C007-AC-124.1, C007-REQ-124): the archived plan of CHG-001 raises no finding.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { changeFolder } from "../../helpers/spec-file.ts";
import { workedExample } from "../cap06/plan-fixture.ts";

test("C007-TS-151 — archived plan of CHG-001 raises no demo-presence finding", () => {
  // The copy keeps the phases of change.md and takes the archived status off, so only the phase keeps the plan closed.
  const md = readFileSync(join(changeFolder("001"), "change.md"), "utf8");
  assert.match(md, /^ {2}20-plan: \{ status: "?approved"?/m);
  assert.deepEqual(workedExample("LINT-DEMO-001"), []);
});
