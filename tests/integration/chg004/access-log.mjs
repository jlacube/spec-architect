// File-access log for the CHG-004 scenarios (C004-TS-102 to C004-TS-104): preloaded with `--import` into the bundled
// sdd CLI through NODE_OPTIONS, it wraps the path-taking functions of node:fs and appends every path given to them
// to $SDD_TEST_ACCESS_LOG, one per line, before the call. syncBuiltinESMExports() makes the CLI's named imports of
// node:fs see the wrapped functions.
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const log = process.env.SDD_TEST_ACCESS_LOG;
const original = { appendFileSync: fs.appendFileSync };

function record(p) {
  if (!log) return;
  let s;
  if (typeof p === "string") s = p;
  else if (Buffer.isBuffer(p)) s = p.toString("utf8");
  else if (p instanceof URL) s = fileURLToPath(p);
  else return;
  original.appendFileSync(log, resolve(s) + "\n");
}

const ONE = ["openSync", "open", "readFileSync", "readFile", "readdirSync", "readdir", "statSync", "stat", "lstatSync", "lstat", "existsSync", "accessSync", "access", "opendirSync", "opendir", "createReadStream", "readlinkSync", "statfsSync"];
const TWO = ["copyFileSync", "cpSync", "renameSync", "linkSync", "symlinkSync"];
for (const name of ONE) {
  const f = fs[name];
  if (typeof f !== "function") continue;
  fs[name] = function (p, ...rest) {
    record(p);
    return f.call(this, p, ...rest);
  };
}
for (const name of TWO) {
  const f = fs[name];
  if (typeof f !== "function") continue;
  fs[name] = function (a, b, ...rest) {
    record(a);
    record(b);
    return f.call(this, a, b, ...rest);
  };
}
const rp = fs.realpathSync;
const native = rp.native;
fs.realpathSync = function (p, ...rest) {
  record(p);
  return rp.call(this, p, ...rest);
};
fs.realpathSync.native = function (p, ...rest) {
  record(p);
  return native.call(this, p, ...rest);
};
syncBuiltinESMExports();
