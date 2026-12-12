#!/usr/bin/env node
// Writes one fixed word into a file of the scratch folder (C018-T-001, spike S-10). Every program that a fact of
// C018-NFR-002 could start is this script: `node write-word.mjs <file> <role>` appends the line `S10-WORD <role>` to
// <file>, which the runner places in its scratch folder, and does nothing else. It starts no program and ignores every
// further argument, so git may call it as a pager, an external diff, a filter or a hook. Only as a filter (`clean`,
// `smudge`) does it read its standard input, which it copies to its standard output, so the filtered file keeps its content.
import { appendFileSync, readFileSync } from "node:fs";

const [file, role] = process.argv.slice(2);
if (file) appendFileSync(file, `S10-WORD ${role ?? "?"}\n`);
if (role === "clean" || role === "smudge") process.stdout.write(readFileSync(0));
