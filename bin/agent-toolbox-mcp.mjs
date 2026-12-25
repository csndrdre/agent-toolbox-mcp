#!/usr/bin/env node
/**
 * Agent Toolbox MCP Server (Zero-Dependency Node.js stdio JSON-RPC 2.0)
 * Exposes all 45 live deterministic x402 v2 micro-tools + payment discovery to Claude Desktop,
 * Cursor, Windsurf, Cline, and Antigravity.
 */

import readline from "node:readline";
import { PAYMENT_INFO, SERVICES, TOOL_MAP, TOOLS } from "../src/catalog.mjs";

const SERVER_INFO = { name: "agent-toolbox-mcp", version: "1.1.0" };
const SUPPORTED_PROTOCOL = "2024-11-05";

const META_TOOL = {
  name: "list_payment_options",
  description:
    "Return unified All-45-Tools checkout ($3 Starter / $10 Pro / $29 Agency at https://csndrdre.github.io/agent-toolbox-mcp/), Base & Solana USDC x402 v2 per-call pricing ($0.005-$0.01/call), and AGENT_SUITE_API_KEY setup.",
  inputSchema: { type: "object", properties: {}, required: [] },
};

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function sendResult(id, result) {
  writeMsg({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  writeMsg({ jsonrpc: "2.0", id, error: { code, message } });
}

async function handleToolCall(name, args = {}) {
  if (name === "list_payment_options") {
    return {
      content: [{ type: "text", text: JSON.stringify(PAYMENT_INFO, null, 2) }],
    };
  }

  const spec = TOOL_MAP.get(name);
  if (!spec) {
    return {
      isError: true,
      content: [{ type: "text", text: `Unknown tool '${name}'. Call tools/list to see all 46 available tools.` }],
    };
  }

  const svc = SERVICES[spec.service];
  const body = { ...(args || {}) };
  const x402Sig = body._x402_payment_signature || process.env.X402_PAYMENT_SIGNATURE || "";
  delete body._x402_payment_signature;

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": "agent-toolbox-mcp/1.0.0",
  };
  const apiKey =
    process.env[svc.envKey] ||
    process.env.AGENT_SUITE_API_KEY ||
    process.env.AGENT_TOOLBOX_API_KEY ||
    process.env.AGENT_DATA_FORGE_API_KEY ||
    process.env.CSV_DOCTOR_API_KEY ||
    process.env.PAGE2MD_API_KEY ||
    process.env.LOGSTRUCT_API_KEY ||
    "";
  if (apiKey) {
    headers["X-API-Key"] = apiKey;
  }
  if (x402Sig) {
    headers["PAYMENT-SIGNATURE"] = x402Sig;
  }

  const targetUrl = `${svc.baseUrl.replace(/\/$/, "")}${spec.path}`;
  let resp;
  try {
    resp = await fetch(targetUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30000),
    });
  } catch (err) {
    return {
      isError: true,
      content: [{ type: "text", text: `Network error calling ${targetUrl}: ${err.message}` }],
    };
  }

  const rawText = await resp.text();
  let parsed = rawText;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    // keep raw text
  }

  if (resp.status === 402) {
    const payHeader = resp.headers.get("payment-required") || "";
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              status: 402,
              message: `Payment Required ($${svc.priceUsd} USDC via x402 v2, or unlock ALL 45 tools with one key ($3/$10/$29) at https://csndrdre.github.io/agent-toolbox-mcp/ and set AGENT_SUITE_API_KEY).`,
              endpoint: targetUrl,
              payment_required_header: payHeader,
              x402_offer: parsed,
              self_serve_pass_url: "https://csndrdre.github.io/agent-toolbox-mcp/",
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (!resp.ok) {
    return {
      isError: true,
      content: [{ type: "text", text: typeof parsed === "string" ? parsed : JSON.stringify({ status: resp.status, error: parsed }, null, 2) }],
    };
  }

  return {
    content: [{ type: "text", text: typeof parsed === "string" ? parsed : JSON.stringify(parsed, null, 2) }],
  };
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== "object") return;
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;

  try {
    if (method === "initialize") {
      if (!isNotification) {
        sendResult(id, {
          protocolVersion: (params && params.protocolVersion) || SUPPORTED_PROTOCOL,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
        });
      }
      return;
    }

    if (method === "notifications/initialized" || method === "ping") {
      if (!isNotification && method === "ping") sendResult(id, {});
      return;
    }

    if (method === "tools/list") {
      const list = [
        META_TOOL,
        ...TOOLS.map((t) => ({
          name: t.name,
          description: `[${SERVICES[t.service].name} | $${SERVICES[t.service].priceUsd} x402] ${t.description}`,
          inputSchema: t.inputSchema,
        })),
      ];
      sendResult(id, { tools: list });
      return;
    }

    if (method === "tools/call") {
      const toolName = params && params.name;
      const toolArgs = (params && params.arguments) || {};
      const result = await handleToolCall(toolName, toolArgs);
      sendResult(id, result);
      return;
    }

    if (!isNotification) {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    if (!isNotification) {
      sendError(id, -32603, err.message || "Internal server error");
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const msg = JSON.parse(trimmed);
    void handleRequest(msg);
  } catch {
    sendError(null, -32700, "Parse error");
  }
});
