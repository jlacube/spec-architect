// C004-TC-089 (C004-TS-221, C004-AC-212.1, C004-REQ-212): no phase skill, phase command or conductor agent file tells to dispatch
// `sdd-auditor`, in the source plugin and each generated package; each package still holds the auditor (C004-CON-06), and the
// conductor's Agent allowlist still names the nine specialists, the auditor among them (C001-REQ-217).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { conductorTexts, PACKAGES, PHASE_COMMANDS, PHASE_SKILLS } from "./conductor-texts.ts";

const NINE = ["researcher", "cartographer", "options-analyst", "spec-writer", "test-designer", "architect", "planner", "critic", "auditor"].map((n) => `architect:sdd-${n}`);

for (const pkg of PACKAGES)
  test(`C004-TS-221 — ${pkg}: no phase skill, phase command or conductor file dispatches the auditor; the auditor is still there`, () => {
    const t = conductorTexts(pkg);
    for (const name of [...Object.keys(PHASE_SKILLS), ...PHASE_COMMANDS, "sdd-conductor"] as (keyof typeof t)[]) {
      const body = name === "sdd-conductor" ? t[name].replace(/^---[\s\S]*?\n---\n/, "") : t[name];
      assert.ok(!/sdd-auditor/.test(body), `${name} names sdd-auditor`);
      assert.ok(!/\bauditor\b/i.test(body), `${name} names the auditor`);
    }
    assert.match(t["sdd-auditor"], /auditor/, "the package holds the auditor agent");
  });

test("C004-TS-221 — the conductor's Agent allowlist names the nine specialists", () => {
  const head = readFileSync(join(repoRoot(), "plugins", "architect", "agents", "sdd-conductor.md"), "utf8").split("\n").find((l) => l.startsWith("tools: "))!;
  const agents = /Agent\(([^)]*)\)/.exec(head)![1]!.split(",").map((s) => s.trim());
  assert.deepEqual([...agents].sort(), [...NINE].sort());
});
