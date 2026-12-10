#!/usr/bin/env node
// Prints the words it gets as one line of JSON (C013-T-001, spike S-09). It does nothing else: it reads no
// file, writes no file and starts no program. Every character outside ASCII and every control character is
// printed as \uXXXX, so that no code page can change the result.
const escape = (c) => "\\u" + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0");
process.stdout.write(JSON.stringify(process.argv.slice(2)).replace(/[\u007F-\uFFFF]/g, escape) + "\n");
