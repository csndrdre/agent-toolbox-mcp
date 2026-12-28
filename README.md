![Agent Toolbox Suite Cover](./docs/og-card.svg)

# Agent Toolbox MCP — 45 Deterministic x402 v2 Micro-Tools (MCP `2025-03-26` + Hosted Streamable HTTP)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-csndrdre-agent-toolbox-mcp-44ce2507/badge.svg)](https://www.tensorblock.co/mcp/servers/github-csndrdre-agent-toolbox-mcp-44ce2507)

[![Glama MCP Server](https://glama.ai/mcp/servers/csndrdre/agent-toolbox-mcp/badges/score.svg)](https://glama.ai/mcp/servers/csndrdre/agent-toolbox-mcp)
[![Add to Claude](https://img.shields.io/badge/Add_to-Claude-D97757?style=flat-square&logo=claude&logoColor=white)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Agent%20Toolbox&connectorUrl=https%3A%2F%2Fagent-toolbox-api.onrender.com%2Fmcp)
[![Add to Cursor](https://img.shields.io/badge/Add_to-Cursor-1C1917?style=flat-square&logo=cursor&logoColor=white)](cursor://anysphere.cursor-deeplink/mcp/install?name=agent-toolbox&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImdpdGh1Yjpjc25kcmRyZS9hZ2VudC10b29sYm94LW1jcCJdfQ%3D%3D)
[![Add to VS Code](https://img.shields.io/badge/Add_to-VS_Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)](vscode:mcp/install?%7B%22name%22%3A%22agent-toolbox%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Acsndrdre%2Fagent-toolbox-mcp%22%5D%7D)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

**Live Storefront, 8-Tool Browser Sandbox & Instant Checkout:** [https://csndrdre.github.io/agent-toolbox-mcp/](https://csndrdre.github.io/agent-toolbox-mcp/)

Zero-dependency **MCP `2025-03-26`** server (`stdio` + **hosted Streamable HTTP `/mcp`**) and installable [Agent Skill](./SKILL.md) giving **Claude Desktop**, **Claude Code**, **Cursor**, **Windsurf**, **VS Code**, and **autonomous x402 agents** instant access to **45 deterministic, SSRF/XXE/ReDoS-hardened micro-tools** — with full MCP tool annotations (`readOnlyHint`, `idempotentHint`, `openWorldHint`), `structuredContent`, `resources`, `prompts`, and a **12-tool free sandbox** built right in.

## Try Online via Glama MCP

Browse all 47 tool schemas, check the server quality score, or test the server online using [MCP Inspector](https://glama.ai/mcp/inspector) directly on the [Glama MCP Server listing](https://glama.ai/mcp/servers/csndrdre/agent-toolbox-mcp) before installing locally.

## Architecture

```mermaid
flowchart LR
  Client["Claude / Cursor / VS Code / x402 Agent"]
  Client -->|"stdio (47 tools, 1 process)"| Stdio["agent-toolbox-mcp (Node 18+, 0 deps)"]
  Client -->|"Streamable HTTP /mcp (zero install)"| APIs
  Stdio -->|"X-API-Key / Bearer / x402 v2"| APIs["5 Live FastAPI Docker Services"]
  APIs --> T1["Agent Toolbox (20 tools · $0.005)"]
  APIs --> T2["Agent Data Forge (20 tools · $0.005)"]
  APIs --> T3["CSV Doctor (2 tools · $0.01)"]
  APIs --> T4["Page2MD (1 tool · $0.01)"]
  APIs --> T5["LogStruct (2 tools · $0.01)"]
```

## Quick Setup — Option A: Zero-Install Hosted Streamable HTTP (`/mcp`)

Connect directly with **Claude Code**, **Cursor**, or **VS Code** — no Node.js install needed:

```bash
# Claude Code — Agent Toolbox (20 tools + free sandbox)
claude mcp add --transport http agent-toolbox https://agent-toolbox-api.onrender.com/mcp

# Or add focused single-purpose servers directly:
claude mcp add --transport http csv-doctor https://csv-doctor-api-trib.onrender.com/mcp
claude mcp add --transport http page2md https://page2md-api.onrender.com/mcp
claude mcp add --transport http data-forge https://agent-data-forge-api.onrender.com/mcp
claude mcp add --transport http logstruct https://logstruct-api.onrender.com/mcp
```

All 5 hosted `/mcp` endpoints answer `initialize`, `tools/list`, `resources/*`, `prompts/*`, and `demo_*` free sandbox calls with **zero credentials**, and accept `Authorization: Bearer <key>`, `X-API-Key`, or `PAYMENT-SIGNATURE` (x402 v2) for paid calls.

## Quick Setup — Option B: All 45 Tools in One Local `stdio` Connection

```json
{
  "mcpServers": {
    "agent-toolbox": {
      "command": "npx",
      "args": ["-y", "github:csndrdre/agent-toolbox-mcp"],
      "env": {
        "AGENT_SUITE_API_KEY": ""
      }
    }
  }
}
```
Leave `AGENT_SUITE_API_KEY` empty to test **12 flagship tools for free** via `demo_try_tool` or pay per call via x402 v2 USDC.

## All 47 MCP Tools
- **Free Built-In Tools (2):** `demo_try_tool` (12 flagship tools live with zero key), `list_payment_options`
- **Agent Toolbox (20 tools, `$0.005`/call x402):** `json_repair`, `json_diff`, `cron_schedule`, `schema_validate`, `text_diff`, `tls_inspect`, `security_headers`, `seo_audit`, `url_reachability`, `tech_detect`, `email_verify`, `domain_mail_config`, `pkg_vulns`, `jwt_inspect`, `vin_decode`, `qr_generate`, `fx_convert`, `hash_hmac`, `x402_audit`, `prompt_guard`
- **Agent Data Forge (20 tools, `$0.005`/call x402):** `yaml_toml_convert`, `xml_to_json`, `sql_format_lint`, `markdown_to_html`, `ics_calendar_parse`, `iban_bic_validate`, `vat_luhn_validate`, `invoice_calc`, `phone_parse`, `url_canonicalize`, `dns_lookup`, `cidr_subnet_calc`, `robots_sitemap_inspect`, `semver_audit`, `user_agent_parse`, `evm_wallet_balance`, `solana_wallet_balance`, `abi_calldata_decode`, `regex_test_explain`, `rag_chunker`
- **CSV Doctor (2 tools, `$0.01`/call x402):** `csv_clean`, `csv_inspect`
- **Page2MD (1 tool, `$0.01`/call x402):** `page_to_markdown`
- **LogStruct (2 tools, `$0.01`/call x402):** `log_parse`, `extract_entities`

## Pricing & Payment Modes (Zero Lock-In)
1. **Free Sandbox (Zero Credentials):** Try 12 tools inside MCP (`demo_try_tool`) or 8 tools on [the storefront](https://csndrdre.github.io/agent-toolbox-mcp/#demo).
2. **One Unified All-45-Tools Key (PayPal Instant Checkout):**
   - **Starter Pass — `$3` one-time (30 days):** All 45 tools across all 5 APIs
   - **Pro Pass — `$10` one-time (1 full year):** All 45 tools across all 5 APIs
   - **Agency Pass — `$29` one-time (1 full year · `5x` RPM):** High-volume rate limits across all 45 tools
3. **x402 v2 Per-Call Micropayments (`$0.005–$0.01` USDC/call):** Official verify-before-settle (failed `4xx`/`5xx` calls are **never charged**) on **Base Mainnet** (`eip155:8453`) & **Solana Mainnet** via PayAI facilitator.
4. **Instant Base Mainnet USDC Pass:** Send `1+ USDC` (30d Starter), `10+ USDC` (1yr Pro), or `25+ USDC` (1yr Agency `5x` RPM) to `0xAe2FA2aFd29b4d080BcA71D19e956931be45d136` and claim your unified key on the storefront.
5. **RapidAPI Hub (All 5 APIs Live — Free 100/mo Basic + `$9.99/mo` Pro):**
   - [Agent Toolbox (20 Tools)](https://rapidapi.com/csndrdre/api/agent-toolbox-20-in-1-developer-ai-agent-api)
   - [Agent Data Forge (20 Tools)](https://rapidapi.com/csndrdre/api/agent-data-forge-20-in-1-fintech-format-web3-api)
   - [CSV Doctor](https://rapidapi.com/csndrdre/api/csv-doctor-api)
   - [Page2MD](https://rapidapi.com/csndrdre/api/page2md-html-webpage-to-llm-markdown-api)
   - [LogStruct](https://rapidapi.com/csndrdre/api/logstruct-server-log-parser-entity-extractor-api)

## Run Tests
```bash
npm test
```

## License
MIT
