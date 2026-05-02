import assert from "node:assert/strict";
import { increment } from "./counter.js";
import { readUserUpload } from "./user-file.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);
assert.equal(typeof readUserUpload, "function");

console.log("counter tests passed");
