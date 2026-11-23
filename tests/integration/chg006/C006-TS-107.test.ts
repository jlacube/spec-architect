// C006-TC-007 — verifies C006-TS-107 (C006-AC-102.1, C006-REQ-102): LINT-TASK-005 does not count a full task
// file with another value.
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { change002, lint } from "../chg005/lint-fixture.ts";
import { taskMd } from "../workspace-fixtures.ts";
import { assertNoFinding } from "./plan-lines.ts";

const LINES = ["archive_task: false", 'archive_task: "true"', "archive_task: 'true'", "archive_task: yes", "archive_task: tRUE", "archive_task: 1", "archive_task:"];

for (const line of LINES) {
  test(`C006-TS-107 — ${line} does not count for LINT-TASK-005`, () => {
    const ws = change002();
    try {
      const dir = join(ws.dir, "20-plan", "50-tasks");
      for (const [seq, marker] of [[3, "archive_task: true\n"], [4, ""], [5, `${line}\n`]] as const)
        writeFileSync(join(dir, `T-00${seq}-t.md`), taskMd("002", seq, "todo").replace("---\n# ", `${marker}---\n# `));
      assertNoFinding(lint(ws.root, ["002"]));
    } finally {
      ws.cleanup();
    }
  });
}
