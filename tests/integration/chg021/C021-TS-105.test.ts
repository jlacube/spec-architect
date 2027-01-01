// C021-TC-005 — verifies C021-TS-105 (C021-AC-101.1, C021-REQ-101): a window suspended twice counts both of its active intervals. The
// correction fixture; 10-spec approved again at 12:30 and corrected again at 13:00; a turn from 12:31 to 12:51 with 2 requests of
// 200,000 tokens in all, and one from 13:01 to 13:11 with one request of 40,000 tokens.
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, correctionFixture } from "./correction-fixture.ts";

test("C021-TS-105: sdd estimate 001 20-plan at 13:30 counts the intervals 09:00–11:30 and 12:30–13:00", () => {
  const f = correctionFixture();
  try {
    const approve = f.at(at(12, 30), ["gate", "approve", "001", "10-spec", "--note", "ok", "--by", "p01"]);
    assert.equal(approve.code, 0, approve.stdout + approve.stderr);
    f.session("s3", { time: at(12, 31), text: "/architect:plan 001" }, [{ time: at(12, 41), input: 100_000 }, { time: at(12, 51), input: 100_000 }]);
    const revise = f.at(at(13, 0), ["change", "revise", "001", "10-spec", "--kind", "correction", "--reason", "retention 60 days"]);
    assert.equal(revise.code, 0, revise.stdout + revise.stderr);
    f.session("s4", { time: at(13, 1), text: "/architect:revise 001" }, [{ time: at(13, 11), input: 40_000 }]);
    const r = f.at(at(13, 30), ["estimate", "001", "20-plan"]);
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(
      r.stdout.split("\n").filter((l) => l.startsWith("Measured")),
      ["Measured (open window since 2026-12-01 09:00): total 1,400,000 · cache reads 9,000,000 · output 80,000 · working time 2 h 30 min"],
      r.stdout,
    );
  } finally {
    f.cleanup();
  }
});
