import assert from "node:assert/strict";
import { add, increment } from "./counter.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);
assert.equal(add(10, 5), 15);
assert.equal(add(-2, 3), 1);

console.log("counter tests passed");
