// C021-TC-050 — verifies C021-TS-405 (C021-AC-404.1, C021-REQ-404): in the install notes of the Copilot target package built by the
// generator (packages-gen, as `../chg020/rows.ts` builds it), the numbered step that offers the commands as `/architect:<name>` also says
// that the command list of VS Code shows a command as `architect <name>.prompt`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { generated } from "../chg020/rows.ts";
import { flat } from "./changelog.ts";

/** The numbered steps of a Markdown text, each with its indented continuation lines, read as one line. */
function numberedSteps(text: string): string[] {
  const out: string[] = [];
  let open = false;
  for (const line of text.split(/\r?\n/)) {
    if (/^\d+\. /.test(line)) {
      out.push(line);
      open = true;
    } else if (open && /^\s+\S/.test(line)) out[out.length - 1] += " " + line.trim();
    else open = false;
  }
  return out.map(flat);
}

test("C021-TS-405: the Copilot install notes give /architect:<name> and architect <name>.prompt in the same step", () => {
  generated(join(repoRoot(), "plugins", "architect"), "copilot", ({ code, stderr, dir }) => {
    assert.equal(code, 0, stderr.join("\n"));
    const notes = readdirSync(dir).filter((n) => /^INSTALL\.md$/i.test(n));
    assert.equal(notes.length, 1, readdirSync(dir).join(", "));
    const steps = numberedSteps(readFileSync(join(dir, notes[0]!), "utf8")).filter((s) => s.includes("`/architect:<name>`"));
    assert.equal(steps.length, 1, steps.join("\n"));
    assert.match(steps[0]!, /command list of VS Code shows .*`architect <name>\.prompt`/, steps[0]);
  });
});
