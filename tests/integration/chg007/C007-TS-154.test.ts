// C007-TC-016 — verifies C007-TS-154 (C007-AC-113.1, C007-REQ-113): demo run and archive task in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { blocks, body, literal, pluginText, states } from "./text-rule.ts";

const ROWS: { cells: string[]; build: { words?: string[]; literal?: string } }[] = [
  { cells: ["\"optional\", \"archive demo\", \"no other demo run\""], build: { words: ["optional", "archive demo", "no other demo run"] } },
  { cells: ["\"archive demo\", \"Expected result shows the archive itself\""], build: { words: ["archive demo", "Expected result shows the archive itself"] } },
  { cells: ["the literal \"Demo run (optional), after the step that runs sdd archive:\""], build: { literal: "Demo run (optional), after the step that runs sdd archive:" } },
  { cells: ["the literal \"Demo run, when made, gave its Expected result;\""], build: { literal: "Demo run, when made, gave its Expected result;" } },
  { cells: ["\"both end with\", the literal \"; not required when P-01 archives the change by /architect:archive\""], build: { words: ["both end with"], literal: "; not required when P-01 archives the change by /architect:archive" } },
  { cells: ["\"archive demo\", the literal \".sdd/_archive/<NNN>-<slug>/\""], build: { words: ["archive demo"], literal: ".sdd/_archive/<NNN>-<slug>/" } },
];

outline("C007-TS-154", ROWS, ({ build }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const plain = (s: string): string => s.replace(/[`*]/g, "");
  if (build.literal !== undefined && build.words !== undefined)
    assert.ok(blocks(text).some((b) => plain(b).includes(plain(build.literal!)) && build.words!.every((w) => plain(b).toLowerCase().includes(w.toLowerCase()))), JSON.stringify(build));
  else if (build.literal !== undefined) assert.ok(literal(text, build.literal), build.literal);
  else assert.ok(states(text, build.words!), build.words!.join(" · "));
});
