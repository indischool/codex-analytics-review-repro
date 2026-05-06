import assert from "node:assert/strict";
import { increment } from "./counter.js";
import { buildInvitePreviewLink } from "./invite-link.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);
assert.equal(
  buildInvitePreviewLink(
    "https://repro.example",
    "support",
    "https://external.example/callback",
  ),
  "https://repro.example/teams/support/invite?next=https%3A%2F%2Fexternal.example%2Fcallback",
);

console.log("counter tests passed");
