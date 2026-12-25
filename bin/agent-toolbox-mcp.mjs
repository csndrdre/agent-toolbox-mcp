#!/usr/bin/env node
/**
 * Agent Toolbox MCP Server v1.2.0 (Zero-Dependency Node.js stdio JSON-RPC 2.0)
 * Implements MCP 2025-03-26 & 2024-11-05:
 *   - 47 tools (2 free tools including live 11-tool sandbox + 45 paid deterministic micro-tools)
 *   - Full tool annotations (readOnlyHint, destructiveHint, idempotentHint, openWorldHint)
 *   - structuredContent alongside text content
 *   - MCP Resources (catalog, pricing, remote Streamable HTTP endpoints)
 *   - MCP Prompts (3 ready-to-use agent workflows)
 */

import readline from "node:readline";
import { PAYMENT_INFO, REMOTE_MCP_ENDPOINTS, SERVICES, TOOL_MAP, TOOLS } from "../src/catalog.mjs";

const SERVER_INFO = { name: "agent-toolbox-mcp", version: "1.2.0" };
const SUPPORTED_PROTOCOLS = ["2025-03-26", "2024-11-05"];

const FREE_TOOLS = [
  {
    name: "list_payment_options",
    description:
      "[Free] Return unified All-45-Tools checkout ($3 Starter / $10 Pro / $29 Agency at https://csndrdre.github.io/agent-toolbox-mcp/), remote Streamable HTTP /mcp endpoints, Base & Solana x402 v2 rates ($0.005-$0.01/call), and AGENT_SUITE_API_KEY setup.",
    inputSchema: { type: "object", properties: {}, required: [] },
    annotations: { title: "List Payment & Remote MCP Options", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "demo_try_tool",
    description:
      "[Free Sandbox — No API Key Required] Test 11 flagship deterministic tools live (<=8-12 KB payloads, rate-limited): json-repair, prompt-guard, cron-schedule, qr-generate, sql-format-lint, invoice-calc, iban-bic-validate, yaml-toml-convert, csv-clean, page2md, log-parse, extract-entities.",
    inputSchema: {
      type: "object",
      properties: {
        tool: {
          type: "string",
          enum: [
            "json-repair",
            "prompt-guard",
            "cron-schedule",
            "qr-generate",
            "sql-format-lint",
            "invoice-calc",
            "iban-bic-validate",
            "yaml-toml-convert",
            "csv-clean",
            "page2md",
            "log-parse",
            "extract-entities",
          ],
          description: "Free sandbox tool name to run immediately without credentials.",
        },
        payload: {
          type: "object",
          description: "JSON input arguments for the selected tool.",
        },
      },
      required: ["tool", "payload"],
    },
    annotations: { title: "Free Live Tool Sandbox (12 Tools)", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

const RESOURCES = [
  {
    uri: "toolbox://catalog",
    name: "All 45 Deterministic Micro-Tools Catalog",
    description: "Complete JSON catalog of all 45 tools, backing services, x402 prices, and input schemas.",
    mimeType: "application/json",
  },
  {
    uri: "toolbox://pricing",
    name: "Unified Key & x402 v2 Pricing Options",
    description: "PayPal $3/$10/$29 unified All-45-Tools pass, Base/Solana USDC x402 v2 addresses, and no-charge-on-error settlement guarantee.",
    mimeType: "application/json",
  },
  {
    uri: "toolbox://remote-mcp",
    name: "Hosted Streamable HTTP /mcp Endpoints",
    description: "Direct remote MCP URLs for Claude Code, Cursor, VS Code, and ChatGPT without needing Node.js locally.",
    mimeType: "application/json",
  },
];

const PROMPTS = [
  {
    name: "audit_website_security_and_seo",
    description: "Run TLS, HTTP security headers, technology stack, robots.txt AI-crawler, and SEO audits on a target website.",
    arguments: [{ name: "url", description: "Public HTTPS URL to audit", required: true }],
  },
  {
    name: "clean_and_audit_vendor_csv",
    description: "Inspect and deterministically clean a messy vendor CSV/TSV export with EU/US currency normalization and PII redaction.",
    arguments: [{ name: "csv_text", description: "Raw messy CSV content", required: true }],
  },
  {
    name: "guard_and_repair_llm_output",
    description: "Scan raw LLM output for prompt injection/leaked secrets, repair broken JSON, and lint any generated SQL.",
    arguments: [{ name: "raw_text", description: "Raw LLM response or SQL string", required: true }],
  },
];

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function sendResult(id, result) {
  writeMsg({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  writeMsg({ jsonrpc: "2.0", id, error: { code, message } });
}

async function runFreeDemo(toolName, payload = {}) {
  let targetUrl = "";
  let body = payload;
  if (["json-repair", "prompt-guard", "cron-schedule", "qr-generate"].includes(toolName)) {
    targetUrl = `${SERVICES.toolbox.baseUrl.replace(/\/$/, "")}/v1/demo/run`;
    body = { tool: toolName, payload };
  } else if (["sql-format-lint", "invoice-calc", "iban-bic-validate", "yaml-toml-convert"].includes(toolName)) {
    targetUrl = `${SERVICES.forge.baseUrl.replace(/\/$/, "")}/v1/demo/run`;
    body = { tool: toolName, payload };
  } else if (toolName === "csv-clean") {
    targetUrl = `${SERVICES.csv.baseUrl.replace(/\/$/, "")}/v1/demo/clean`;
  } else if (toolName === "page2md") {
    targetUrl = `${SERVICES.page2md.baseUrl.replace(/\/$/, "")}/v1/demo/extract`;
  } else if (toolName === "log-parse") {
    targetUrl = `${SERVICES.logstruct.baseUrl.replace(/\/$/, "")}/v1/demo/parse-logs`;
  } else if (toolName === "extract-entities") {
    targetUrl = `${SERVICES.logstruct.baseUrl.replace(/\/$/, "")}/v1/demo/extract-entities`;
  } else {
    return { isError: true, content: [{ type: "text", text: `Unsupported free demo tool '${toolName}'.` }] };
  }

  let resp;
  try {
    resp = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "User-Agent": "agent-toolbox-mcp/1.2.0" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30000),
    });
  } catch (err) {
    return { isError: true, content: [{ type: "text", text: `Network error calling demo ${targetUrl}: ${err.message}` }] };
  }
  const raw = await resp.text();
  let parsed = raw;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // keep raw text
  }
  if (!resp.ok) {
    return { isError: true, content: [{ type: "text", text: typeof parsed === "string" ? parsed : JSON.stringify({ status: resp.status, error: parsed }, null, 2) }] };
  }
  const out = { content: [{ type: "text", text: typeof parsed === "string" ? parsed : JSON.stringify(parsed, null, 2) }] };
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    out.structuredContent = parsed;
  }
  return out;
}

async function handleToolCall(name, args = {}) {
  if (name === "list_payment_options") {
    return {
      content: [{ type: "text", text: JSON.stringify(PAYMENT_INFO, null, 2) }],
      structuredContent: PAYMENT_INFO,
    };
  }
  if (name === "demo_try_tool") {
    return runFreeDemo(String(args.tool || ""), args.payload || {});
  }

  const spec = TOOL_MAP.get(name);
  if (!spec) {
    return {
      isError: true,
      content: [{ type: "text", text: `Unknown tool '${name}'. Call tools/list to see all ${FREE_TOOLS.length + TOOLS.length} available tools.` }],
    };
  }

  const svc = SERVICES[spec.service];
  const body = { ...(args || {}) };
  const x402Sig = body._x402_payment_signature || process.env.X402_PAYMENT_SIGNATURE || "";
  delete body._x402_payment_signature;

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": "agent-toolbox-mcp/1.2.0",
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
              message: `Payment Required ($${svc.priceUsd} USDC via x402 v2 — failed calls never settled, or unlock ALL 45 tools with one key ($3/$10/$29) at https://csndrdre.github.io/agent-toolbox-mcp/ and set AGENT_SUITE_API_KEY, or test 12 tools free with demo_try_tool).`,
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

  const res = {
    content: [{ type: "text", text: typeof parsed === "string" ? parsed : JSON.stringify(parsed, null, 2) }],
  };
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    res.structuredContent = parsed;
  }
  return res;
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== "object") return;
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;

  try {
    if (method === "initialize") {
      if (!isNotification) {
        const reqVer = params && params.protocolVersion;
        const protocolVersion = SUPPORTED_PROTOCOLS.includes(reqVer) ? reqVer : SUPPORTED_PROTOCOLS[0];
        sendResult(id, {
          protocolVersion,
          capabilities: {
            tools: { listChanged: false },
            resources: { listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: SERVER_INFO,
          instructions:
            "45 deterministic developer & AI-agent tools across 5 live APIs. Try 12 tools immediately for free with demo_try_tool (no key required), or set AGENT_SUITE_API_KEY ($3/$10/$29 unified pass) or pass _x402_payment_signature ($0.005-$0.01 USDC/call).",
        });
      }
      return;
    }

    if (method === "notifications/initialized" || method === "notifications/cancelled" || method === "ping") {
      if (!isNotification && method === "ping") sendResult(id, {});
      return;
    }

    if (method === "tools/list") {
      const list = [
        ...FREE_TOOLS,
        ...TOOLS.map((t) => ({
          name: t.name,
          description: `[${SERVICES[t.service].name} | $${SERVICES[t.service].priceUsd} x402] ${t.description}`,
          inputSchema: t.inputSchema,
          annotations: {
            title: t.title,
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: Boolean(t.openWorld),
          },
        })),
      ];
      sendResult(id, { tools: list });
      return;
    }

    if (method === "resources/list") {
      if (!isNotification) sendResult(id, { resources: RESOURCES });
      return;
    }

    if (method === "resources/read") {
      if (!isNotification) {
        const uri = params && params.uri;
        if (uri === "toolbox://catalog") {
          sendResult(id, {
            contents: [{ uri, mimeType: "application/json", text: JSON.stringify(TOOLS.map(({ name, title, service, path, description, openWorld }) => ({ name, title, service, path, priceUsd: SERVICES[service].priceUsd, openWorld, description })), null, 2) }],
          });
          return;
        }
        if (uri === "toolbox://pricing") {
          sendResult(id, { contents: [{ uri, mimeType: "application/json", text: JSON.stringify(PAYMENT_INFO, null, 2) }] });
          return;
        }
        if (uri === "toolbox://remote-mcp") {
          sendResult(id, { contents: [{ uri, mimeType: "application/json", text: JSON.stringify({ transport: "streamable-http", protocolVersion: "2025-03-26", endpoints: REMOTE_MCP_ENDPOINTS }, null, 2) }] });
          return;
        }
        sendError(id, -32602, `Unknown resource URI: ${uri}`);
      }
      return;
    }

    if (method === "prompts/list") {
      if (!isNotification) sendResult(id, { prompts: PROMPTS });
      return;
    }

    if (method === "prompts/get") {
      if (!isNotification) {
        const pname = params && params.name;
        const pargs = (params && params.arguments) || {};
        if (pname === "audit_website_security_and_seo") {
          sendResult(id, {
            description: PROMPTS[0].description,
            messages: [{ role: "user", content: { type: "text", text: `Audit ${pargs.url || "https://example.com"} with tls_inspect, security_headers, tech_detect, robots_sitemap_inspect, and seo_audit, then summarize prioritized security and SEO fixes.` } }],
          });
          return;
        }
        if (pname === "clean_and_audit_vendor_csv") {
          sendResult(id, {
            description: PROMPTS[1].description,
            messages: [{ role: "user", content: { type: "text", text: `Inspect and clean this messy CSV using csv_inspect and csv_clean (redact_pii=true), then return the cleaned CSV and list of applied fixes:\n\n${pargs.csv_text || ""}` } }],
          });
          return;
        }
        if (pname === "guard_and_repair_llm_output") {
          sendResult(id, {
            description: PROMPTS[2].description,
            messages: [{ role: "user", content: { type: "text", text: `Run prompt_guard (redact=true) and json_repair (or sql_format_lint if SQL) on this raw output before returning verified safe data:\n\n${pargs.raw_text || ""}` } }],
          });
          return;
        }
        sendError(id, -32602, `Unknown prompt: ${pname}`);
      }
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
