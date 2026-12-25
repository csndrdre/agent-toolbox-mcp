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

test("MCP 2025-03-26 stdio server exposes 47 annotated tools, resources, prompts, free demo, 402 & unified key", async () => {
  const server = http.createServer((req, res) => {
    if (req.url === "/v1/demo/run") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ valid: true, demo: true }));
      return;
    }
    if (req.headers["x-api-key"] === "test-key-123") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ valid: true, data: { ok: true } }));
      return;
    }
    const offer = { x402Version: 2, error: "Payment Required", accepts: [{ network: "eip155:8453", amount: "5000" }] };
    res.writeHead(402, {
      "Content-Type": "application/json",
      "PAYMENT-REQUIRED": Buffer.from(JSON.stringify(offer)).toString("base64"),
    });
    res.end(JSON.stringify(offer));
  });

  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  const mockBase = `http://127.0.0.1:${port}`;

  const mcp1 = startMcp({ AGENT_TOOLBOX_BASE_URL: mockBase, AGENT_TOOLBOX_API_KEY: "", AGENT_SUITE_API_KEY: "" });
  try {
    const init = await mcp1.call(1, "initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "test", version: "1.0" } });
    assert.equal(init.result.serverInfo.name, "agent-toolbox-mcp");
    assert.equal(init.result.protocolVersion, "2025-03-26");
    assert.ok(init.result.capabilities.resources);
    assert.ok(init.result.capabilities.prompts);

    const list = await mcp1.call(2, "tools/list");
    assert.equal(list.result.tools.length, 47);
    assert.ok(list.result.tools.every((t) => t.annotations && t.annotations.readOnlyHint === true && t.annotations.destructiveHint === false));

    const resList = await mcp1.call(3, "resources/list");
    assert.equal(resList.result.resources.length, 3);
    const resRead = await mcp1.call(4, "resources/read", { uri: "toolbox://remote-mcp" });
    assert.ok(resRead.result.contents[0].text.includes("/mcp"));

    const prList = await mcp1.call(5, "prompts/list");
    assert.equal(prList.result.prompts.length, 3);
    const prGet = await mcp1.call(6, "prompts/get", { name: "guard_and_repair_llm_output", arguments: { raw_text: "{a:1,}" } });
    assert.ok(prGet.result.messages[0].content.text.includes("json_repair"));

    const demo = await mcp1.call(7, "tools/call", { name: "demo_try_tool", arguments: { tool: "json-repair", payload: { raw_text: "{a:1,}" } } });
    assert.ok(!demo.result.isError);
    assert.equal(demo.result.structuredContent.demo, true);

    const payInfo = await mcp1.call(8, "tools/call", { name: "list_payment_options", arguments: {} });
    assert.ok(payInfo.result.content[0].text.includes("0xAe2FA2aFd29b4d080BcA71D19e956931be45d136"));

    const r402 = await mcp1.call(9, "tools/call", { name: "json_repair", arguments: { raw_text: "{a:1}" } });
    assert.equal(r402.result.isError, true);
    const body402 = JSON.parse(r402.result.content[0].text);
    assert.equal(body402.status, 402);
    assert.equal(body402.x402_offer.x402Version, 2);
  } finally {
    mcp1.close();
  }

  const mcp2 = startMcp({ AGENT_TOOLBOX_BASE_URL: mockBase, AGENT_SUITE_API_KEY: "test-key-123" });
  try {
    const ok = await mcp2.call(1, "tools/call", { name: "json_repair", arguments: { raw_text: "{a:1}" } });
    assert.ok(!ok.result.isError);
    assert.equal(ok.result.structuredContent.valid, true);
  } finally {
    mcp2.close();
    server.close();
  }
});
