import assert from "node:assert/strict";
import { buildShareToken } from "./shareToken.js";

assert.equal(buildShareToken("user-123", "2026-06-17"), "dXNlci0xMjM6MjAyNi0wNi0xNw==");
