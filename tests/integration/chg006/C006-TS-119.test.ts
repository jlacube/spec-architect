// C006-TC-018 — verifies C006-TS-119 (C006-AC-102.1, C006-REQ-102): LINT-TASK-005 counts a full task file
// marked by the YAML 1.2 boolean true.
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { change002, lint } from "../chg005/lint-fixture.ts";
import { taskMd } from "../workspace-fixtures.ts";
import { assertFinding } from "./plan-lines.ts";

for (const line of ["archive_task: true", "archive_task: TRUE"]) {
  test(`C006-TS-119 — ${line} counts for LINT-TASK-005`, () => {
    const ws = change002();
    try {
      const dir = join(ws.dir, "20-plan", "50-tasks");
      for (const [seq, marker] of [[3, "archive_task: true\n"], [4, ""], [5, `${line}\n`]] as const)
        writeFileSync(join(dir, `T-00${seq}-t.md`), taskMd("002", seq, "todo").replace("---\n# ", `${marker}---\n# `));
      assertFinding(lint(ws.root, ["002"]));
    } finally {
      ws.cleanup();
    }
  });
}
