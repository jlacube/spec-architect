// C004-TC for C004-TS-130 (C004-AC-112.1, C004-REQ-112): two windows of one phase and kind count as their sum.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changeMd } from "../workspace-fixtures.ts";
import { closing, estimateWorkspace } from "./estimate-fixture.ts";

test("C004-TS-130 — two windows of one phase and kind count as their sum", () => {
  // Change 008 with 10-spec in revision by a Revise of kind revision: the estimate takes that kind.
  const change008 =
    changeMd({ nnn: "008", profile: "full", phase: "10-spec", phases: { "00-ideation": { status: "approved" }, "10-spec": { status: "in-revision" }, "20-plan": { status: "stale" } } }) +
    '\n## Gate log\n| Date | Gate | Decision | Words of approver | Waivers | Usage |\n|---|---|---|---|---|---|\n| 2026-11-20 | G2 (spec) | **Revise** (revision) | "D-001" | none | unavailable |\n';
  const ws = estimateWorkspace({
    entries: [closing("CHG-007", "10-spec", "revision", { total: 941_174 }), closing("CHG-010", "10-spec", "revision", { total: 400_000 }), closing("CHG-010", "10-spec", "revision", { total: 600_000 })],
    profiles: { "CHG-007": "full", "CHG-010": "full" },
    change008,
  });
  try {
    const r = ws.estimate("008", "10-spec");
    assert.equal(r.code, 0, r.stderr);
    assert.match(r.stdout, /^Range 10-spec \(full, revision\): total 941,174 – 1,000,000 · .* · 2 changes · few data\nCompare: README, section "Architect compared with a plain session"\n$/);
  } finally {
    ws.cleanup();
  }
});
