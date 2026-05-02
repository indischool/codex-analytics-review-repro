import assert from "node:assert/strict";
import { archiveWorkspace } from "./archive-command.js";
import { increment } from "./counter.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);
assert.equal(typeof archiveWorkspace, "function");

console.log("counter tests passed");
