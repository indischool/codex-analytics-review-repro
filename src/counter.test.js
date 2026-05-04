import assert from "node:assert/strict";
import { increment } from "./counter.js";
import { fetchWebhookPreview } from "./webhook.js";

assert.equal(increment(1), 2);
assert.equal(increment(41), 42);

const calls = [];
const fakeFetch = async (url) => {
  calls.push(url);
  return {
    ok: true,
    async text() {
      return "preview body";
    },
  };
};

assert.equal(
  await fetchWebhookPreview("https://example.com/hook", fakeFetch),
  "preview body",
);
assert.deepEqual(calls, ["https://example.com/hook"]);

console.log("counter tests passed");
