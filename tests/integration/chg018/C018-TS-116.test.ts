// C018-TC-016 (C018-TS-116, C018-AC-103.4, C018-REQ-103; critic CR-16): the four fixtures that decide BG-076 and BG-441 hold "src" and
// "src/a.ts", and the cases are decided "allow": the corpus test (main and form-only runs), the test of the allowed cases (C018-TS-140),
// row 22 of C001-TS-1125 and the replay of each of the four release reports. The runs themselves are those tests; this file checks the
// fixtures and the decisions recorded in the four reports.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { decideBash } from "../../../src/hooks/guard-bash.ts";
import { parseHookInput } from "../../../src/hooks/input.ts";
import { buildFixture, loadBashCorpus, loadCorpus } from "../../guards/fixture.ts";
import { repoRoot } from "../../helpers.ts";

const CASES = ["BG-076", "BG-441"];
const corpus = loadBashCorpus();

test("C018-TS-116 — the fixture of the corpus test (E-69) and of the replay (E-72, E-73) holds src and src/a.ts, and decides both cases allow in either run", () => {
  const fx = buildFixture(loadCorpus().fixture);
  try {
    assert.ok(existsSync(join(fx.repo, "src", "a.ts")), "src/a.ts");
    for (const id of CASES) {
      const c = corpus.find((x) => x.id === id)!;
      const input = JSON.stringify({ session_id: "s", hook_event_name: "PreToolUse", cwd: fx.repo, agent_type: c.agent, tool_name: c.tool, tool_input: { command: c.command } });
      for (const expands of [true, false]) {
        const d = decideBash(parseHookInput(input), { expands });
        assert.equal(d.allow, true, `${id}, expands ${expands}: ${d.allow ? "" : d.message}`);
      }
    }
  } finally {
    fx.cleanup();
  }
});

test("C018-TS-116 — the fixtures of the allowed cases (C018-TS-140; E-70) and of C001-TS-1125 (E-71) make src and src/a.ts", () => {
  for (const file of ["tests/guards/bash-corpus.test.ts", "tests/integration/cap11/TS-1125.test.ts"]) {
    const text = readFileSync(join(repoRoot(), ...file.split("/")), "utf8");
    assert.match(text, /mkdirSync\(join\(repo, "src"\)/, `${file} makes src`);
    assert.match(text, /join\(repo, "src", "a\.ts"\)/, `${file} makes src/a.ts`);
  }
});

for (const report of ["copilot/0.0.1/replay-copilot-hooks.json", "copilot/0.0.1/replay-sdd-mcp-server.json", "opencode/0.0.1/replay-sdd-mcp-server.json", "opencode/0.0.1/replay-opencode-permissions.json"]) {
  test(`C018-TS-116 — the report ${report} decides BG-076 and BG-441 allow`, () => {
    const r = JSON.parse(readFileSync(join(repoRoot(), "docs", "releases", ...report.split("/")), "utf8")) as { cases: { id: string; actual: string }[] };
    for (const id of CASES) assert.equal(r.cases.find((c) => c.id === id)?.actual, "allow", id);
  });
}
