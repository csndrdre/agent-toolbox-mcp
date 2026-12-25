# Security Policy

## Architecture & Hardening
- **Zero third-party npm dependencies:** `agent-toolbox-mcp` runs exclusively on Node.js 18+ built-in modules (`node:readline`, `fetch`, `AbortSignal`), eliminating npm supply-chain risk.
- **No local secret persistence:** API keys (`AGENT_SUITE_API_KEY` or per-service keys) and optional `X402_PAYMENT_SIGNATURE` values are read from process environment variables in memory only and never logged or written to disk.
- **Upstream backend hardening:** All 5 backing REST APIs enforce SSRF private-IP blocking (DNS resolution checks + redirect re-validation), XXE-safe XML parsing, ReDoS regex guards, payload size caps, constant-time HMAC signature checks, and sliding-window rate limits.

## Reporting a Vulnerability
If you discover a security issue in `agent-toolbox-mcp` or any of the 5 backing micro-API repositories, please open a private security advisory via GitHub Security Advisories on the relevant repository under `https://github.com/csndrdre`.
