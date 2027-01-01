// C021-TC-004 — verifies C021-TS-104 (C021-AC-101.1, C021-REQ-101): two suspended windows, each phase shows its own. The correction
// fixture, then a correction of 00-ideation ordered at 12:30 while the one of 10-spec is open, and a turn from 12:31 to 12:41 with one
// request of 50,000 tokens. One case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, correctionFixture, type TimedFixture } from "./correction-fixture.ts";

const ROWS = [
  { phase: "20-plan", line: "Measured (open window since 2026-12-01 09:00): total 1,200,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 10 min" },
  { phase: "10-spec", line: "Measured (open window since 2026-12-01 11:30): total 300,000 · cache reads 0 · output 0 · working time 30 min" },
  { phase: "00-ideation", line: "Measured (open window since 2026-12-01 12:30): total 50,000 · cache reads 0 · output 0 · working time 10 min" },
] as const;

function twoCorrections(): TimedFixture {
  const f = correctionFixture();
  const r = f.at(at(12, 30), ["change", "revise", "001", "00-ideation", "--kind", "correction", "--reason", "scope too wide"]);
  if (r.code !== 0) throw new Error(r.stdout + r.stderr);
  f.session("s3", { time: at(12, 31), text: "/architect:revise 001" }, [{ time: at(12, 41), input: 50_000 }]);
  return f;
}

for (const row of ROWS) {
  test(`C021-TS-104: two suspended windows, sdd estimate 001 ${row.phase} shows its own`, () => {
    const f = twoCorrections();
    try {
      const r = f.at(at(13, 0), ["estimate", "001", row.phase]);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.deepEqual(r.stdout.split("\n").filter((l) => l.startsWith("Measured")), [row.line], r.stdout);
    } finally {
      f.cleanup();
    }
  });
}
