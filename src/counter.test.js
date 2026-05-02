import assert from "node:assert/strict";
import { increment } from "./counter.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);

console.log("counter tests passed");

