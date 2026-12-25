import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, "../bin/agent-toolbox-mcp.mjs");

function startMcp(env = {}) {
  const proc = spawn(process.execPath, [BIN], {
    env: { ...process.env, ...env },
    stdio: ["pipe", "pipe", "pipe"],
  });
  let buf = "";
  const waiters = new Map();

  proc.stdout.on("data", (chunk) => {
    buf += chunk.toString("utf8");
    const lines = buf.split("\n");
    buf = lines.pop() || "";
    for (const line of lines) {
      if (!line.trim()) continue;
      const msg = JSON.parse(line);
      if (msg.id !== undefined && waiters.has(msg.id)) {
        waiters.get(msg.id)(msg);
        waiters.delete(msg.id);
      }
    }
  });

  function call(id, method, params = {}) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method}`)), 5000);
      waiters.set(id, (msg) => {
        clearTimeout(timer);
        resolve(msg);
      });
      proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    });
  }

  return { proc, call, close: () => proc.kill() };
}

test("MCP stdio server initializes, lists all 46 tools, handles 402 and API key calls", async () => {
  // Local mock server simulating 402 paywall + authenticated 200 response
  const server = http.createServer((req, res) => {
    if (req.headers["x-api-key"] === "test-key-123") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ valid: true, data: { ok: true } }));
      return;
    }
    const offer = { x402Version: 2, error: "Payment Required", accepts: [{ network: "eip155:8453", amount: "10000" }] };
    res.writeHead(402, {
      "Content-Type": "application/json",
      "PAYMENT-REQUIRED": Buffer.from(JSON.stringify(offer)).toString("base64"),
    });
    res.end(JSON.stringify(offer));
  });

  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  const mockBase = `http://127.0.0.1:${port}`;

  // Test 1: Unauthenticated -> initialize, list 46 tools, list_payment_options, and 402 pass-through
  const mcp1 = startMcp({ AGENT_TOOLBOX_BASE_URL: mockBase, AGENT_TOOLBOX_API_KEY: "", AGENT_SUITE_API_KEY: "" });
  try {
    const init = await mcp1.call(1, "initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "1.0" } });
    assert.equal(init.result.serverInfo.name, "agent-toolbox-mcp");

    const list = await mcp1.call(2, "tools/list");
    assert.equal(list.result.tools.length, 46);

    const payInfo = await mcp1.call(3, "tools/call", { name: "list_payment_options", arguments: {} });
    assert.ok(payInfo.result.content[0].text.includes("0xAe2FA2aFd29b4d080BcA71D19e956931be45d136"));

    const r402 = await mcp1.call(4, "tools/call", { name: "json_repair", arguments: { raw_text: "{a:1}" } });
    assert.equal(r402.result.isError, true);
    const body402 = JSON.parse(r402.result.content[0].text);
    assert.equal(body402.status, 402);
    assert.equal(body402.x402_offer.x402Version, 2);
  } finally {
    mcp1.close();
  }

  // Test 2: Authenticated with API key -> 200 OK
  const mcp2 = startMcp({ AGENT_TOOLBOX_BASE_URL: mockBase, AGENT_TOOLBOX_API_KEY: "test-key-123" });
  try {
    const ok = await mcp2.call(1, "tools/call", { name: "json_repair", arguments: { raw_text: "{a:1}" } });
    assert.ok(!ok.result.isError);
    assert.equal(JSON.parse(ok.result.content[0].text).valid, true);
  } finally {
    mcp2.close();
    server.close();
  }
});
