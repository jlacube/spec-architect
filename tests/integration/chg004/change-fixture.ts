// The fixture change 001 of CHG-004 (test plan, change-001). idWorkspace(): its "ids.json" records the REQ sequence up
// to 11 (C004-TS-401 to C004-TS-404).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { changeMd } from "../workspace-fixtures.ts";
import { makeWorkspace, runBundled, type Result } from "../cli/helpers.ts";

export interface IdWorkspace {
  /** `sdd id next REQ --change 001` with further arguments. */
  next: (...args: string[]) => Result;
  ledger: () => string;
  /** The highest REQ number that the ledger records as allocated. */
  allocated: () => number;
  cleanup: () => void;
}

export function idWorkspace(tombstones: string[] = []): IdWorkspace {
  const ids = { change: "CHG-001", allocated: { REQ: 11 }, blocks: [], tombstones: tombstones.map((id) => ({ id, reason: "merged", date: "2026-12-01" })) };
  const ws = makeWorkspace({ ".sdd/SDD.md": "# SDD workspace\n", ".sdd/001-x/change.md": changeMd({ nnn: "001" }), ".sdd/001-x/ids.json": JSON.stringify(ids) });
  const ledger = () => readFileSync(join(ws.root, ".sdd", "001-x", "ids.json"), "utf8");
  return {
    next: (...args) => runBundled(["id", "next", "REQ", "--change", "001", ...args], { cwd: ws.root }),
    ledger,
    allocated: () => (JSON.parse(ledger()) as { allocated: Record<string, number> }).allocated["REQ"]!,
    cleanup: ws.cleanup,
  };
}
