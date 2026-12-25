/**
 * Complete 45-tool catalog spanning all 5 live x402 v2 micro-API suites:
 *  - agent-toolbox-api (20 tools, $0.005 USDC/call)
 *  - agent-data-forge-api (20 tools, $0.005 USDC/call)
 *  - csv-doctor-api (2 tools, $0.01 USDC/call)
 *  - page2md-api (1 tool, $0.01 USDC/call)
 *  - logstruct-api (2 tools, $0.01 USDC/call)
 *  One unified X-API-Key (AGENT_SUITE_API_KEY) unlocks all 45 tools across all 5 services.
 */

export const SERVICES = {
  toolbox: {
    name: "agent-toolbox-api",
    baseUrl: process.env.AGENT_TOOLBOX_BASE_URL || "https://agent-toolbox-api.onrender.com",
    envKey: "AGENT_TOOLBOX_API_KEY",
    priceUsd: "0.005",
  },
  forge: {
    name: "agent-data-forge-api",
    baseUrl: process.env.AGENT_DATA_FORGE_BASE_URL || "https://agent-data-forge-api.onrender.com",
    envKey: "AGENT_DATA_FORGE_API_KEY",
    priceUsd: "0.005",
  },
  csv: {
    name: "csv-doctor-api",
    baseUrl: process.env.CSV_DOCTOR_BASE_URL || "https://csv-doctor-api-trib.onrender.com",
    envKey: "CSV_DOCTOR_API_KEY",
    priceUsd: "0.01",
  },
  page2md: {
    name: "page2md-api",
    baseUrl: process.env.PAGE2MD_BASE_URL || "https://page2md-api.onrender.com",
    envKey: "PAGE2MD_API_KEY",
    priceUsd: "0.01",
  },
  logstruct: {
    name: "logstruct-api",
    baseUrl: process.env.LOGSTRUCT_BASE_URL || "https://logstruct-api.onrender.com",
    envKey: "LOGSTRUCT_API_KEY",
    priceUsd: "0.01",
  },
};

export const PAYMENT_INFO = {
  storefront_url: "https://csndrdre.github.io/agent-toolbox-mcp/",
  unified_key_env: "AGENT_SUITE_API_KEY",
  unified_scope: "One X-API-Key unlocks all 45 tools across all 5 services",
  protocols: [
    "x402 v2 ($0.005-$0.01/call Base + Solana USDC)",
    "PayPal Instant All-45-Tools Pass ($3 Starter 30d / $10 Pro 1yr / $29 Agency 1yr 5x RPM)",
    "Base Mainnet USDC Instant Pass ($1 Starter / $10 Pro / $25 Agency)",
    "RapidAPI",
  ],
  base_mainnet_usdc_pay_to: "0xAe2FA2aFd29b4d080BcA71D19e956931be45d136",
  base_usdc_contract: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  solana_mainnet_usdc_pay_to: "Bdtmoydvkpxjf3Prn87YAr9eCWc7b36DpnWWUrSPf2bp",
  solana_usdc_mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  facilitator: "https://facilitator.payai.network",
  services: Object.fromEntries(Object.entries(SERVICES).map(([k, v]) => [k, { url: v.baseUrl, x402_price_usd: v.priceUsd, env_key: v.envKey, usdc_claim: `${v.baseUrl}/v1/billing/usdc/claim` }])),
};

function tool(name, service, path, description, properties, required = []) {
  return {
    name,
    service,
    path,
    description,
    inputSchema: {
      type: "object",
      properties: {
        ...properties,
        _x402_payment_signature: {
          type: "string",
          description: "Optional base64 x402 v2 PAYMENT-SIGNATURE header for autonomous per-call USDC settlement.",
        },
      },
      required,
    },
  };
}

export const TOOLS = [
  // --- Suite 1: Agent Toolbox (20 Tools) ---
  tool("json_repair", "toolbox", "/v1/tools/json-repair", "Repair broken LLM JSON (fences, trailing commas, single quotes, unquoted keys, truncated braces).", { raw_text: { type: "string" } }, ["raw_text"]),
  tool("json_diff", "toolbox", "/v1/tools/json-diff", "Compute deep JSON diff, RFC-6902 patch, and breaking-change flags.", { before: {}, after: {} }, ["before", "after"]),
  tool("cron_schedule", "toolbox", "/v1/tools/cron-schedule", "Parse 5-field cron expression and compute next N exact UTC run timestamps.", { expression: { type: "string" }, count: { type: "integer" }, start_iso: { type: "string" } }, ["expression"]),
  tool("schema_validate", "toolbox", "/v1/tools/schema-validate", "Validate JSON object against declarative field rules (types, required, enums, min/max, regex).", { data: { type: "object" }, rules: { type: "object" } }, ["data", "rules"]),
  tool("text_diff", "toolbox", "/v1/tools/text-diff", "Generate unified diff, similarity ratio, and line addition/removal counts.", { before: { type: "string" }, after: { type: "string" }, context_lines: { type: "integer" } }, ["before", "after"]),
  tool("tls_inspect", "toolbox", "/v1/tools/tls-inspect", "Inspect live SSL/TLS certificate issuer, SANs, expiry days, and cipher.", { hostname: { type: "string" }, port: { type: "integer" } }, ["hostname"]),
  tool("security_headers", "toolbox", "/v1/tools/security-headers", "Audit HTTP security headers (HSTS, CSP, X-Frame-Options, etc.) with A-F grade.", { url: { type: "string" } }, ["url"]),
  tool("seo_audit", "toolbox", "/v1/tools/seo-audit", "Audit webpage or raw HTML SEO score (0-100), title/meta/H1/OG/alt coverage.", { url: { type: "string" }, html: { type: "string" } }),
  tool("url_reachability", "toolbox", "/v1/tools/url-reachability", "Check live HTTP status, redirect chain, and latency ms for a public URL.", { url: { type: "string" } }, ["url"]),
  tool("tech_detect", "toolbox", "/v1/tools/tech-detect", "Detect CDN, hosting, web server, framework, CMS, and payment SDKs.", { url: { type: "string" }, html: { type: "string" } }),
  tool("email_verify", "toolbox", "/v1/tools/email-verify", "Verify email syntax, disposable/role flags, typo fix, and live MX via DoH.", { email: { type: "string" }, check_mx: { type: "boolean" } }, ["email"]),
  tool("domain_mail_config", "toolbox", "/v1/tools/domain-mail-config", "Audit a domain's MX, SPF, and DMARC deliverability score (0-100).", { domain: { type: "string" } }, ["domain"]),
  tool("pkg_vulns", "toolbox", "/v1/tools/pkg-vulns", "Query Google OSV.dev for known CVE vulnerabilities (PyPI/npm/Go/crates/Maven).", { package: { type: "string" }, ecosystem: { type: "string" }, version: { type: "string" } }, ["package"]),
  tool("jwt_inspect", "toolbox", "/v1/tools/jwt-inspect", "Decode JWT header/claims, audit exp/alg warnings, and optionally verify HS256.", { token: { type: "string" }, hs256_secret: { type: "string" } }, ["token"]),
  tool("vin_decode", "toolbox", "/v1/tools/vin-decode", "Validate ISO 3779 VIN check digit and decode WMI region and model year.", { vin: { type: "string" } }, ["vin"]),
  tool("qr_generate", "toolbox", "/v1/tools/qr-generate", "Generate scannable pure-SVG QR code and base64 data URI.", { content: { type: "string" }, scale: { type: "integer" }, error_level: { type: "string" } }, ["content"]),
  tool("fx_convert", "toolbox", "/v1/tools/fx-convert", "Convert currency amounts using live ECB reference rates via Frankfurter.", { amount: { type: "number" }, from_currency: { type: "string" }, to_currency: { type: "string" } }, ["amount", "from_currency", "to_currency"]),
  tool("hash_hmac", "toolbox", "/v1/tools/hash-hmac", "Compute SHA-256/512, BLAKE2b, MD5, HMAC-SHA256, Base64/58, and UUIDv4.", { text: { type: "string" }, hmac_key: { type: "string" } }, ["text"]),
  tool("x402_audit", "toolbox", "/v1/tools/x402-audit", "Probe any public API URL for x402 v2 conformance and Bazaar discovery.", { url: { type: "string" }, method: { type: "string" } }, ["url"]),
  tool("prompt_guard", "toolbox", "/v1/tools/prompt-guard", "Detect LLM prompt injection, leaked API keys/secrets, PII, and token count.", { text: { type: "string" }, redact: { type: "boolean" } }, ["text"]),

  // --- Suite 2: Agent Data Forge (20 Tools) ---
  tool("yaml_toml_convert", "forge", "/v1/tools/yaml-toml-convert", "Convert and lint configs bidirectionally between JSON, YAML, TOML, .env, and INI.", { content: { type: "string" }, source_format: { type: "string" }, target_format: { type: "string" } }, ["content", "source_format", "target_format"]),
  tool("xml_to_json", "forge", "/v1/tools/xml-to-json", "Parse XML, RSS 2.0, Atom, or SOAP into structured JSON with XXE protection.", { xml_text: { type: "string" }, url: { type: "string" } }),
  tool("sql_format_lint", "forge", "/v1/tools/sql-format-lint", "Format SQL, extract tables/ops, and lint unsafe AI-generated SQL queries.", { sql: { type: "string" } }, ["sql"]),
  tool("markdown_to_html", "forge", "/v1/tools/markdown-to-html", "Convert GFM Markdown to XSS-sanitized HTML with anchor TOC and reading time.", { markdown: { type: "string" } }, ["markdown"]),
  tool("ics_calendar_parse", "forge", "/v1/tools/ics-calendar-parse", "Parse RFC-5545 .ics calendar feeds into JSON or generate .ics invites.", { ics_text: { type: "string" }, events_to_generate: { type: "array" } }),
  tool("iban_bic_validate", "forge", "/v1/tools/iban-bic-validate", "Validate ISO 13616 IBAN Mod-97 checksums, SEPA flag, and BIC/SWIFT codes.", { iban: { type: "string" }, bic: { type: "string" } }),
  tool("vat_luhn_validate", "forge", "/v1/tools/vat-luhn-validate", "Validate EU/UK/CH/NO VAT formats and ISO 7812 Luhn checksums (masked output).", { vat_number: { type: "string" }, luhn_number: { type: "string" } }),
  tool("invoice_calc", "forge", "/v1/tools/invoice-calc", "Penny-exact Decimal invoice, VAT/tax breakdown, discount, and shipping calculator.", { items: { type: "array" }, currency: { type: "string" }, tax_inclusive: { type: "boolean" }, invoice_discount_pct: { type: "number" }, shipping: { type: "number" } }, ["items"]),
  tool("phone_parse", "forge", "/v1/tools/phone-parse", "Parse and normalize international phone numbers to E.164 and RFC-3966 tel URI.", { phone: { type: "string" }, default_country: { type: "string" } }, ["phone"]),
  tool("url_canonicalize", "forge", "/v1/tools/url-canonicalize", "Canonicalize URLs, strip 35+ tracking params, decode IDN, and flag phishing signals.", { url: { type: "string" } }, ["url"]),
  tool("dns_lookup", "forge", "/v1/tools/dns-lookup", "Resolve live DNS records (A, AAAA, CNAME, MX, TXT, NS, SOA, CAA) via DoH.", { domain: { type: "string" }, record_types: { type: "array" } }, ["domain"]),
  tool("cidr_subnet_calc", "forge", "/v1/tools/cidr-subnet-calc", "Calculate IPv4/IPv6 CIDR ranges, usable hosts, IP membership, and subnet splits.", { cidr: { type: "string" }, check_ip: { type: "string" }, split_prefix: { type: "integer" } }, ["cidr"]),
  tool("robots_sitemap_inspect", "forge", "/v1/tools/robots-sitemap-inspect", "Parse live robots.txt and sitemap.xml plus audit AI-crawler policies (GPTBot, ClaudeBot).", { domain_or_url: { type: "string" }, fetch_sitemap: { type: "boolean" } }, ["domain_or_url"]),
  tool("semver_audit", "forge", "/v1/tools/semver-audit", "Compare SemVer 2.0 versions, classify upgrade risk, and evaluate ^/~/>= constraints.", { current: { type: "string" }, target: { type: "string" }, constraint: { type: "string" }, candidates: { type: "array" } }, ["current"]),
  tool("user_agent_parse", "forge", "/v1/tools/user-agent-parse", "Parse HTTP User-Agent strings into browser, OS, device class, and AI-crawler flags.", { user_agent: { type: "string" } }, ["user_agent"]),
  tool("evm_wallet_balance", "forge", "/v1/tools/evm-wallet-balance", "Fetch live native ETH + canonical Native USDC balance on Base/Ethereum/Arbitrum/Optimism.", { address: { type: "string" }, chain: { type: "string" } }, ["address"]),
  tool("solana_wallet_balance", "forge", "/v1/tools/solana-wallet-balance", "Fetch live Solana Mainnet native SOL + canonical SPL USDC balance.", { address: { type: "string" } }, ["address"]),
  tool("abi_calldata_decode", "forge", "/v1/tools/abi-calldata-decode", "Decode EVM hex calldata for ERC-20/ERC-721/EIP-3009/WETH selectors.", { calldata: { type: "string" } }, ["calldata"]),
  tool("regex_test_explain", "forge", "/v1/tools/regex-test-explain", "ReDoS-hardened regex tester, named-group extractor, and replacement preview.", { pattern: { type: "string" }, text: { type: "string" }, flags: { type: "string" }, replace_with: { type: "string" } }, ["pattern", "text"]),
  tool("rag_chunker", "forge", "/v1/tools/rag-chunker", "Heading-aware, token-bounded overlapping document chunker for RAG pipelines.", { text: { type: "string" }, chunk_tokens: { type: "integer" }, overlap_tokens: { type: "integer" } }, ["text"]),

  // --- Suite 3: CSV Doctor (2 Tools) ---
  tool("csv_clean", "csv", "/v1/clean", "Repair & normalize messy CSV/TSV files (encoding, delimiters, EU/US currencies, dates, PII).", { csv_text: { type: "string" }, date_order: { type: "string" }, header_style: { type: "string" }, redact_pii: { type: "boolean" } }, ["csv_text"]),
  tool("csv_inspect", "csv", "/v1/inspect", "Inspect CSV/TSV schema, inferred column types, delimiter, and data-quality anomalies.", { csv_text: { type: "string" } }, ["csv_text"]),

  // --- Suite 4: Page2MD (1 Tool) ---
  tool("page_to_markdown", "page2md", "/v1/extract", "Convert HTML or public URLs into clean LLM-ready Markdown, JSON tables, links, and token count.", { url: { type: "string" }, html: { type: "string" } }),

  // --- Suite 5: LogStruct (2 Tools) ---
  tool("log_parse", "logstruct", "/v1/parse-logs", "Parse Nginx/Apache/Syslog/JSONL/key=value server logs with error rates & p95 latency.", { log_text: { type: "string" } }, ["log_text"]),
  tool("extract_entities", "logstruct", "/v1/extract-entities", "Extract money amounts, invoice IDs, emails, URLs, IPs, and dates from unstructured text.", { text: { type: "string" } }, ["text"]),
];

export const TOOL_MAP = new Map(TOOLS.map((t) => [t.name, t]));
