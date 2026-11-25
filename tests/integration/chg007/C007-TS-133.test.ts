// C007-TC-024 — verifies C007-TS-133 (C007-AC-116.1, C007-REQ-116): the evidence place in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { blocks, body, literal, pluginText, states } from "./text-rule.ts";

const ROWS: { cells: string[]; build: { words?: string[]; literal?: string } }[] = [
  { cells: ["\"evidence place\", the literal \"docs/demos/<NNN>-<slug>/<T-ID>/\", \"repository root\", \"full ID of the carrier task\""], build: { words: ["evidence place", "repository root", "full ID of the carrier task"], literal: "docs/demos/<NNN>-<slug>/<T-ID>/" } },
  { cells: ["\"evidence place\", \"demo-run step and the demo-run entry\""], build: { words: ["evidence place", "demo-run step and the demo-run entry"] } },
  { cells: ["\"transcript\", \"screenshot\", \"demo evidence\""], build: { words: ["transcript", "screenshot", "demo evidence"] } },
  { cells: ["\"another folder outside .sdd/\", \"P-01\", \"constitution\""], build: { words: ["another folder outside .sdd/", "P-01", "constitution"] } },
];

outline("C007-TS-133", ROWS, ({ build }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const plain = (s: string): string => s.replace(/[`*]/g, "");
  if (build.literal !== undefined && build.words !== undefined)
    assert.ok(blocks(text).some((b) => plain(b).includes(plain(build.literal!)) && build.words!.every((w) => plain(b).toLowerCase().includes(w.toLowerCase()))), JSON.stringify(build));
  else if (build.literal !== undefined) assert.ok(literal(text, build.literal), build.literal);
  else assert.ok(states(text, build.words!), build.words!.join(" · "));
});
