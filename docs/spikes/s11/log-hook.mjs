#!/usr/bin/env node
// Logging hook of spike S-11 (C020-T-001): `node log-hook.mjs <log folder> <event>` reads the hook input from its standard input and
// appends it, as one JSON line, to `<log folder>/<event>.jsonl`, a file of the scratch folder outside the repository. It does nothing else:
// it prints nothing, decides nothing (exit 0 lets the call go on) and starts no program. The scratch copy of the plugin runs it for the
// `SessionStart` input (the positive control) and for every `PreToolUse` input of `CronCreate`.
import { appendFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const [folder, event] = process.argv.slice(2);
try {
  const input = readFileSync(0, "utf8");
  if (folder && event) {
    mkdirSync(folder, { recursive: true });
    appendFileSync(join(folder, `${event}.jsonl`), JSON.stringify({ logged_at: new Date().toISOString(), input: JSON.parse(input) }) + "\n");
  }
} catch {
  // A logger never blocks the call it logs.
}
process.exit(0);
