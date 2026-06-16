import assert from "node:assert/strict";
import { buildUserLookupQuery } from "./userLookup.js";

assert.equal(
  buildUserLookupQuery("user@example.com"),
  "select id, email, role from users where email = 'user@example.com' limit 1",
);
