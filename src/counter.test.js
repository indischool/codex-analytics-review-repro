import assert from "node:assert/strict";
import { increment } from "./counter.js";
import { buildProfileQuery } from "./profile-query.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);
assert.equal(
  buildProfileQuery(42),
  "SELECT id, display_name FROM users WHERE id = 42",
);

console.log("counter tests passed");
