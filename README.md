# Agent Toolbox MCP — 45 Deterministic x402 v2 Micro-Tools for Claude, Cursor & AI Agents

Zero-dependency Model Context Protocol (`stdio`) server giving **Claude Desktop**, **Cursor**, **Windsurf**, **Cline**, and **Antigravity** instant access to **45 live, deterministic, SSRF/XXE/ReDoS-hardened micro-tools** across 5 production APIs:

- **Agent Toolbox (20 tools, $0.01/call):** `json_repair`, `json_diff`, `cron_schedule`, `schema_validate`, `text_diff`, `tls_inspect`, `security_headers`, `seo_audit`, `url_reachability`, `tech_detect`, `email_verify`, `domain_mail_config`, `pkg_vulns`, `jwt_inspect`, `vin_decode`, `qr_generate`, `fx_convert`, `hash_hmac`, `x402_audit`, `prompt_guard`
- **Agent Data Forge (20 tools, $0.01/call):** `yaml_toml_convert`, `xml_to_json`, `sql_format_lint`, `markdown_to_html`, `ics_calendar_parse`, `iban_bic_validate`, `vat_luhn_validate`, `invoice_calc`, `phone_parse`, `url_canonicalize`, `dns_lookup`, `cidr_subnet_calc`, `robots_sitemap_inspect`, `semver_audit`, `user_agent_parse`, `evm_wallet_balance`, `solana_wallet_balance`, `abi_calldata_decode`, `regex_test_explain`, `rag_chunker`
- **CSV Doctor (2 tools, $0.02/call):** `csv_clean`, `csv_inspect`
- **Page2MD (1 tool, $0.02/call):** `page_to_markdown`
- **LogStruct (2 tools, $0.02/call):** `log_parse`, `extract_entities`
- **Meta Tool (free):** `list_payment_options`

## Quick Setup (Claude Desktop / Cursor / Antigravity)

```json
{
  "mcpServers": {
    "agent-toolbox": {
      "command": "npx",
      "args": ["-y", "github:csndrdre/agent-toolbox-mcp"],
      "env": {
        "AGENT_TOOLBOX_API_KEY": "",
        "AGENT_DATA_FORGE_API_KEY": ""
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

## Payment Modes (No Lock-In)
1. **x402 v2 Per-Call Micropayments ($0.01–$0.02 USDC/call):** Works natively on **Base Mainnet** (`eip155:8453`) and **Solana Mainnet** via PayAI facilitator. When no API key is configured, any tool call returns the full x402 v2 `PAYMENT-REQUIRED` offer; pass `_x402_payment_signature` (or set `X402_PAYMENT_SIGNATURE`) to settle automatically.
2. **Instant Self-Serve Base Mainnet USDC Pass:** Send `1+ USDC` (30d Starter) or `10+ USDC` (1yr Pro) on Base Mainnet to `0xAe2FA2aFd29b4d080BcA71D19e956931be45d136` and claim your instant `X-API-Key` directly on any service homepage:
   - `https://agent-toolbox-api.onrender.com`
   - `https://agent-data-forge-api.onrender.com`
   - `https://csv-doctor-api-trib.onrender.com`
   - `https://page2md-api.onrender.com`
   - `https://logstruct-api.onrender.com`
3. **PayPal / RapidAPI:** Supported natively across all 5 suites.

## Run Tests
```bash
npm test
```

## License
MIT
