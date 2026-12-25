# Agent Toolbox MCP — 45 Deterministic x402 v2 Micro-Tools for Claude, Cursor & AI Agents

[![Glama MCP Server](https://glama.ai/mcp/servers/csndrdre/agent-toolbox-mcp/badges/score.svg)](https://glama.ai/mcp/servers/csndrdre/agent-toolbox-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Live Interactive Storefront & Instant Checkout:** [https://csndrdre.github.io/agent-toolbox-mcp/](https://csndrdre.github.io/agent-toolbox-mcp/)

## Try Online via Glama MCP

Browse all 46 tool schemas, check the server quality score, or test the server online using [MCP Inspector](https://glama.ai/mcp/inspector) directly on the [Glama MCP Server listing](https://glama.ai/mcp/servers/@csndrdre/agent-toolbox-mcp) before installing locally.

Zero-dependency Model Context Protocol (`stdio`) server giving **Claude Desktop**, **Cursor**, **Windsurf**, **Cline**, and **Antigravity** instant access to **45 live, deterministic, SSRF/XXE/ReDoS-hardened micro-tools** across 5 production APIs — unlocked with **one unified API key** or pay-per-call **x402 v2 USDC**:

- **Agent Toolbox (20 tools, $0.005/call x402):** `json_repair`, `json_diff`, `cron_schedule`, `schema_validate`, `text_diff`, `tls_inspect`, `security_headers`, `seo_audit`, `url_reachability`, `tech_detect`, `email_verify`, `domain_mail_config`, `pkg_vulns`, `jwt_inspect`, `vin_decode`, `qr_generate`, `fx_convert`, `hash_hmac`, `x402_audit`, `prompt_guard`
- **Agent Data Forge (20 tools, $0.005/call x402):** `yaml_toml_convert`, `xml_to_json`, `sql_format_lint`, `markdown_to_html`, `ics_calendar_parse`, `iban_bic_validate`, `vat_luhn_validate`, `invoice_calc`, `phone_parse`, `url_canonicalize`, `dns_lookup`, `cidr_subnet_calc`, `robots_sitemap_inspect`, `semver_audit`, `user_agent_parse`, `evm_wallet_balance`, `solana_wallet_balance`, `abi_calldata_decode`, `regex_test_explain`, `rag_chunker`
- **CSV Doctor (2 tools, $0.01/call x402):** `csv_clean`, `csv_inspect`
- **Page2MD (1 tool, $0.01/call x402):** `page_to_markdown`
- **LogStruct (2 tools, $0.01/call x402):** `log_parse`, `extract_entities`
- **Meta Tool (free):** `list_payment_options`

## Quick Setup (Claude Desktop / Cursor / Antigravity)

One unified key (`AGENT_SUITE_API_KEY`) works across **all 45 tools and all 5 services**:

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

Or run locally with zero `npm install` needed (Node.js 18+ stdlib only):
```bash
git clone https://github.com/csndrdre/agent-toolbox-mcp.git
node agent-toolbox-mcp/bin/agent-toolbox-mcp.mjs
```

## Pricing & Payment Modes (No Lock-In)
1. **One Unified All-45-Tools Key (PayPal Instant Checkout):**
   - **Starter Pass — $3 one-time (30 days):** All 45 tools across all 5 APIs
   - **Pro Pass — $10 one-time (1 full year):** All 45 tools across all 5 APIs
   - **Agency Pass — $29 one-time (1 full year · 5x RPM):** High-volume rate limits across all 45 tools
   - Instant checkout & live playground: [https://csndrdre.github.io/agent-toolbox-mcp/](https://csndrdre.github.io/agent-toolbox-mcp/)
2. **x402 v2 Per-Call Micropayments ($0.005–$0.01 USDC/call):** Works natively on **Base Mainnet** (`eip155:8453`) and **Solana Mainnet** via PayAI facilitator (zero signup). Pass `_x402_payment_signature` or set `X402_PAYMENT_SIGNATURE`.
3. **Instant Self-Serve Base Mainnet USDC Pass:** Send `1+ USDC` (30d Starter), `10+ USDC` (1yr Pro), or `25+ USDC` (1yr Agency 5x RPM) on Base Mainnet to `0xAe2FA2aFd29b4d080BcA71D19e956931be45d136` and claim your instant All-45-Tools key on the storefront.
4. **RapidAPI:** [CSV Doctor on RapidAPI](https://rapidapi.com/)

## Run Tests
```bash
npm test
```

## License
MIT
