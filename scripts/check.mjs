import assert from "node:assert/strict";
import worker from "../worker/index.js";
const url = "https://example.invalid";
const health = await worker.fetch(new Request(url + "/health"));
assert.equal(health.status, 200);
assert.equal((await health.json()).service, "X Context Reader");
const reply = await worker.fetch(new Request(url + "/mcp", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" })
}));
assert.equal(reply.status, 200);
const data = await reply.json();
assert.deepEqual(data.result.tools.map(t => t.name).sort(), ["get_x_conversation", "get_x_post", "get_x_quotes"]);
console.log("Health and MCP tool discovery passed.");
