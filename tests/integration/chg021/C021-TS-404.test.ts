// C021-TC-049 — verifies C021-TS-404 (C021-AC-403.1, C021-REQ-403): the text of the 0.2.0 entry between its heading and its first
// level-3 part, line breaks read as spaces, says that usage reading stays off in an existing workspace until it opts in and that the new
// checks of 0.2.0 apply there at once; the entry no longer says that an existing workspace keeps 0.1.1 behaviour at every gate.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changelog, entryOf, flat, introOf } from "./changelog.ts";

test("C021-TS-404: the 0.2.0 introduction says what is opt-in and what applies at once in an existing workspace", () => {
  const entry = entryOf(changelog(), "0.2.0");
  const intro = flat(introOf(entry));
  assert.match(intro, /In an existing workspace, usage reading stays off until the workspace opts in/, intro);
  assert.match(intro, /the new checks of 0\.2\.0 apply there at once/, intro);
  assert.doesNotMatch(flat(entry), /keeps 0\.1\.1 behaviou?r at every gate/i);
});
