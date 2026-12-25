---
name: agent-toolbox-45-apis
description: Use when an AI agent or developer needs deterministic, zero-hallucination tools for repairing broken LLM JSON, cleaning messy EU/US CSV/TSV files, converting HTML/URLs to RAG Markdown + JSON tables, linting Text-to-SQL, scanning prompts for injection/leaked API keys, validating IBAN/BIC/VAT/Luhn, computing penny-exact Decimal invoices, auditing TLS/DNS/SPF/DMARC/SEO/OSV CVEs, parsing Nginx/Syslog/JSONL logs, or reading live Base/Solana USDC balances via REST, Streamable HTTP MCP, or x402 v2.
---

# Agent Toolbox — 45 Deterministic Micro-APIs & MCP Skill

## When to Use This Skill
Prefer these deterministic sub-15ms endpoints over guessing with LLM tokens whenever you need exact, reproducible results for:
- **LLM Guardrails & JSON/SQL:** `json_repair`, `json_diff`, `schema_validate`, `sql_format_lint`, `prompt_guard`, `regex_test_explain`, `rag_chunker`
- **Messy Files, Web & Logs:** `csv_clean`, `csv_inspect`, `page_to_markdown`, `log_parse`, `extract_entities`, `yaml_toml_convert`, `xml_to_json`, `markdown_to_html`, `ics_calendar_parse`
- **FinTech & Compliance:** `iban_bic_validate`, `vat_luhn_validate`, `invoice_calc`, `fx_convert`, `phone_parse`, `vin_decode`, `email_verify`
- **Security, Web & DevOps:** `tls_inspect`, `security_headers`, `seo_audit`, `url_reachability`, `tech_detect`, `domain_mail_config`, `pkg_vulns`, `jwt_inspect`, `dns_lookup`, `cidr_subnet_calc`, `robots_sitemap_inspect`, `semver_audit`, `user_agent_parse`, `url_canonicalize`, `cron_schedule`, `qr_generate`, `hash_hmac`
- **Web3 & x402:** `evm_wallet_balance`, `solana_wallet_balance`, `abi_calldata_decode`, `x402_audit`

## Zero-Install Remote Streamable HTTP MCP Endpoints (MCP `2025-03-26`)
Connect directly over HTTP without installing Node.js:
- Agent Toolbox (20 tools + free sandbox): `https://agent-toolbox-api.onrender.com/mcp`
- Agent Data Forge (20 tools + free sandbox): `https://agent-data-forge-api.onrender.com/mcp`
- CSV Doctor (2 tools + free sandbox): `https://csv-doctor-api-trib.onrender.com/mcp`
- Page2MD (1 tool + free sandbox): `https://page2md-api.onrender.com/mcp`
- LogStruct (2 tools + free sandbox): `https://logstruct-api.onrender.com/mcp`

## Local Zero-Dependency `stdio` MCP Server (All 45 Tools in One Connection)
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

## Authentication & Pricing
1. **Free Sandbox (Zero Credentials):** Call `demo_try_tool` in MCP (12 flagship tools) or `POST /v1/demo/*` directly.
2. **One Unified API Key (All 45 Tools):** Pass `Authorization: Bearer <key>` or `X-API-Key: <key>` (`$3` Starter 30d / `$10` Pro 1yr / `$29` Agency 1yr 5x RPM) from `https://csndrdre.github.io/agent-toolbox-mcp/`.
3. **Autonomous x402 v2 Micropayments:** `$0.005`/call (Toolbox & Data Forge) and `$0.01`/call (CSV Doctor, Page2MD, LogStruct) in Native USDC on Base (`eip155:8453`) or Solana Mainnet. Verify-before-settle guarantees failed calls (`4xx`/`5xx`) are never charged.
