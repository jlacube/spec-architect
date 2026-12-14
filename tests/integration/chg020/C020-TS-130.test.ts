// C020-TC-030 (C020-TS-130, C020-AC-109.1, C020-REQ-109): the conductor text, gate-protocol and the gate command of each package hold the
// never-an-answer rule, one test per Examples row (rows from the spec): the pinned sentence (rules.ts), which names no marker and no host.
import { test } from "node:test";
import assert from "node:assert/strict";
import { HOST_MARKERS, PREFIX } from "../../../src/hooks/schedule-marks.ts";
import { examples } from "./rows.ts";
import { holds, INJECTED, type Package, texts } from "./rules.ts";

test("C020-TS-130 — the rule names no marker and no host as its condition", () => {
  for (const m of [PREFIX, ...HOST_MARKERS]) assert.equal(INJECTED.includes(m), false, m);
  for (const host of ["Claude Code", "Copilot", "OpenCode", "VS Code", "Desktop"]) assert.equal(INJECTED.includes(host), false, host);
});

const { header, rows } = examples("C020-TS-130");
rows.forEach((row, i) => {
  const pkg = row[header.indexOf("package")] as Package;
  test(`C020-TS-130 row ${i + 1} — the ${pkg} says that an injected prompt is never P-01's answer, request, consent or decision`, () => {
    const t = texts(pkg);
    for (const [name, text] of [["conductor", t.conductor], ["gate-protocol", t.gateSkill], ["gate command", t.gateCommand]] as const)
      assert.ok(holds(text, INJECTED), `the ${name} of the ${pkg} lacks the rule`);
  });
});
