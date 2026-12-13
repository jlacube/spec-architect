// PLG-TOOLS-001: each agent's `tools` equals its row of C001-IF-09 (C001-NFR-204, C001-REQ-217, 218,
// 1007–1009, 1109) — least privilege, compared as sets. Row A0 is replaced by row A0 of C020-IF-001 (CHG-020), read from that change's
// spec in the active or the archived folder: the conductor's `tools` holds the exact set alone, or with every name of its "may add" cell.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { finding, frontmatter, read, rel, splitTools } from "./lib.mjs";

/** `10-spec/spec.md` of change `nnn`: the active `.sdd/<nnn>-*`, else the archived `.sdd/_archive/<nnn>-*`; null when neither exists. */
function specOf(repo, nnn) {
  for (const dir of [join(repo, ".sdd"), join(repo, ".sdd", "_archive")]) {
    if (!existsSync(dir)) continue;
    const name = readdirSync(dir, { withFileTypes: true }).find((e) => e.isDirectory() && e.name.startsWith(`${nnn}-`))?.name;
    if (name !== undefined && existsSync(join(dir, name, "10-spec", "spec.md"))) return join(dir, name, "10-spec", "spec.md");
  }
  return null;
}

/** Row A0 of C020-IF-001 (seven cells: tools in 5, "may add" in 6, skills in 7), or null when CHG-020's spec is absent. */
function c020RowA0(ctx) {
  const spec = specOf(ctx.repo, "020");
  if (spec === null) return null;
  const text = read(spec);
  const line = text.slice(text.indexOf("### C020-IF-001")).split("\n").find((l) => l.startsWith("| A0 |"));
  if (line === undefined) return null;
  const c = line.split("|").map((x) => x.trim());
  return { name: c[2].replace(/`/g, ""), tools: splitTools(c[5]), mayAdd: c[6] === "" ? [] : splitTools(c[6]) };
}

export function if09Rows(ctx) {
  const rows = read(join(ctx.interfaces, "agents.md"))
    .split("\n")
    .filter((l) => /^\| A\d \|/.test(l))
    .map((l) => l.split("|").map((c) => c.trim()))
    .map((c) => ({ name: c[2].replace(/`/g, ""), tools: splitTools(c[5]), mayAdd: [] }));
  const a0 = c020RowA0(ctx);
  return a0 === null ? rows : rows.map((r) => (r.name === a0.name ? a0 : r));
}

export default {
  code: "PLG-TOOLS-001",
  check(ctx) {
    const out = [];
    for (const row of if09Rows(ctx)) {
      const p = join(ctx.plugin, "agents", `${row.name}.md`);
      if (!existsSync(p)) {
        out.push(finding(this.code, rel(ctx, p), null, `agent ${row.name} of C001-IF-09 is missing`));
        continue;
      }
      const have = new Set(splitTools(frontmatter(read(p)).data.tools ?? ""));
      // The exact set alone, or with every name of "may add" (C020-IF-001); a part of "may add" is no allowed line.
      const withAdd = [...row.tools, ...row.mayAdd];
      const want = new Set(row.mayAdd.length > 0 && row.mayAdd.every((t) => have.has(t)) ? withAdd : row.tools);
      const extra = [...have].filter((t) => !want.has(t));
      const missing = [...want].filter((t) => !have.has(t));
      if (extra.length) out.push(finding(this.code, rel(ctx, p), null, `tools not in C001-IF-09: ${extra.join(", ")}`));
      if (missing.length) out.push(finding(this.code, rel(ctx, p), null, `tools of C001-IF-09 missing: ${missing.join(", ")}`));
    }
    return out;
  },
};
