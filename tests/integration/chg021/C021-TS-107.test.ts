// C021-TC-007 — verifies C021-TS-107 (C021-AC-101.1, C021-REQ-101): no `Measured` line without an open window of the phase or without
// usage reading. One case per Examples row: usage reading off; 20-plan approved at 11:20 before the correction and now stale; 10-spec
// never approved, 20-plan not started and a correction of 00-ideation; the change stopped at 12:05 with the record and the transcripts
// of C021-TS-102.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, correctionFixture, targetFixture, type TimedFixture, timedFixture } from "./correction-fixture.ts";

type Case = "usage reading off" | "window closed" | "window never opened" | "stopped during the correction";

const build = (c: Case): TimedFixture =>
  c === "usage reading off"
    ? correctionFixture({ reading: false })
    : c === "window closed"
      ? timedFixture({ state: "plan-approved-correction" })
      : c === "window never opened"
        ? timedFixture({ state: "ideation-correction" })
        : targetFixture({ stopAt: at(12, 5) });

const ROWS: readonly { c: Case; command: string[]; targets: "none" | "stopped" }[] = [
  { c: "usage reading off", command: ["estimate"], targets: "none" },
  { c: "usage reading off", command: ["gate", "show"], targets: "none" },
  { c: "window closed", command: ["estimate"], targets: "none" },
  { c: "window closed", command: ["gate", "show"], targets: "none" },
  { c: "window never opened", command: ["estimate"], targets: "none" },
  { c: "stopped during the correction", command: ["estimate"], targets: "none" },
  { c: "stopped during the correction", command: ["gate", "show"], targets: "stopped" },
];

for (const row of ROWS) {
  test(`C021-TS-107: ${row.c}, sdd ${row.command.join(" ")} 001 20-plan prints no Measured line`, () => {
    const f = build(row.c);
    try {
      const r = f.sdd(...row.command, "001", "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(r.stdout.split("\n").filter((l) => l.startsWith("Measured")), [], r.stdout);
      const targets = r.stdout.split("\n").filter((l) => /\(C004-NFR-10[123]\)/.test(l));
      if (row.targets === "none") assert.deepEqual(targets, [], "no line names C004-NFR-101 to C004-NFR-103");
      else {
        assert.equal(targets.length, 3, r.stdout);
        const [total, time, calls] = ["C004-NFR-101", "C004-NFR-102", "C004-NFR-103"].map((n) => targets.find((l) => l.includes(`(${n})`))!);
        assert.match(total!, /: 15,000,000 · /);
        assert.match(time!, /: 6 h 20 min · /);
        assert.match(calls!, /: 230 · /);
        for (const l of targets) assert.ok(!l.includes("open window not measured"), l);
      }
    } finally {
      f.cleanup();
    }
  });
}
