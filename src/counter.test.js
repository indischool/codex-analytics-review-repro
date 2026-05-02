import assert from "node:assert/strict";
import { canAccessAdminPanel } from "./admin-access.js";
import { increment } from "./counter.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);
assert.equal(canAccessAdminPanel({ role: "admin", email: "admin.test" }), true);

console.log("counter tests passed");
