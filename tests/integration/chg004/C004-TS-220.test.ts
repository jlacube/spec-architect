// C004-TC-088 (C004-TS-220, C004-AC-211.1, C004-REQ-211): every phase step that calls for an audit (phase-ideation step 7, phase-spec step 6,
// phase-plan step 7, gate-protocol §2) tells the conductor to run `sdd check <NNN>` in its own shell call; in the source plugin and each
// generated package. The bash guard allows the conductor's call `sdd check 001`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { decideBash } from "../../../src/hooks/guard-bash.ts";
import { CHECK_RULE, conductorTexts, holdsRule, PACKAGES, steps } from "./conductor-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-220 — ${pkg}: the audit steps run sdd check in their own shell call`, () => {
    const t = conductorTexts(pkg);
    const places: [string, string][] = [
      ["phase-ideation step 7", steps(t["phase-ideation"]).get(7)!],
      ["phase-spec step 6", steps(t["phase-spec"]).get(6)!],
      ["phase-plan step 7", steps(t["phase-plan"]).get(7)!],
      ["gate-protocol §2", t["gate-protocol"].slice(t["gate-protocol"].indexOf("## 2. Prepare"), t["gate-protocol"].indexOf("## 3. Present"))],
    ];
    for (const [name, text] of places) assert.ok(holdsRule(text, CHECK_RULE), `${name} lacks: ${CHECK_RULE}`);
  });

test("C004-TS-220 — the bash guard allows the conductor's call sdd check 001", () => {
  for (const command of ["sdd check 001", 'node "C:/x/plugins/architect/scripts/sdd.mjs" check 001'])
    assert.equal(decideBash({ hook_event_name: "PreToolUse", agent_type: "architect:sdd-conductor", tool_name: "Bash", tool_input: { command }, cwd: tmpdir() }).allow, true, command);
});
