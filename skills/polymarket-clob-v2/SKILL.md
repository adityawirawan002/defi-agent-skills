---
name: polymarket-clob-v2
description: Scan live Polymarket whale prints, top-whales leaderboard, wallet mirror copy-trading, multi-wallet convergence clusters, and UMA Optimistic Oracle disputes, compute CLOB V2 orderbook VWAP/Quarter-Kelly sizing, and build or locally sign non-custodial EIP-712 CLOB V2 orders via @moni73/sharp-poly-cli, Python SDK, or MCP.
license: MIT
metadata:
  author: adityawirawan002
  version: "1.4.2"
  mcp_registry: io.github.adityawirawan002/sharp-polymarket
  npm: "@moni73/sharp-poly-cli"
  repository: https://github.com/adityawirawan002/sharp-poly-cli
---

# Polymarket CLOB V2 Trading & Whale Intelligence

Use this skill whenever the user asks to research Polymarket orderflow, monitor whale trades or multi-wallet clusters, inspect UMA Optimistic Oracle disputes, evaluate CLOB V2 orderbook liquidity/slippage/Kelly sizing, or build/execute non-custodial Polymarket CLOB V2 orders.

## Access Surfaces (Zero API Keys, Zero KYC)

1. **CLI (`@moni73/sharp-poly-cli@1.4.2`, zero dependencies, Node 20+):**
   - Run directly via `npx @moni73/sharp-poly-cli@1.4.2 <command>` (incl. `perps --symbol OPENAI-USD`).
2. **Official MCP Server (`io.github.adityawirawan002/sharp-polymarket` `v1.4.2`, 11 live tools — part of the 8-server / 54-tool root JSON-RPC 2.0 MCP fleet):**
   - **Remote Streamable HTTP (root `POST /` or `POST /mcp`):** `https://sharp.monis.dpdns.org/` · `https://sharp.monis.dpdns.org/mcp`
   - **Local stdio bridge:** `npx -y @moni73/sharp-poly-cli@1.4.2 mcp`
3. **Live Syndication Feeds (RSS 2.0 & JSON Feed 1.1):**
   - `https://sharp.monis.dpdns.org/feed.xml` (RSS 2.0) · `https://sharp.monis.dpdns.org/feed.json` (JSON Feed 1.1) — lightweight polling alternative for whales, 89 Perps, and UMA disputes.
4. **TypeScript & Python Automation / Agent Toolpacks:**
   - **TypeScript / ESM SDK & 15-Tool Stdio MCP (`io.github.adityawirawan002/defi-agent-tools`):** [`@moni73/defi-agent-tools@1.4.0`](https://www.npmjs.com/package/@moni73/defi-agent-tools) (`npx -y @moni73/defi-agent-tools`, 15 live tools with 1-click execution deep links)
   - **Python SDK & 15-Tool Stdio MCP (`v0.5.0`):** [`adityawirawan002/defi-agent-tools-py`](https://github.com/adityawirawan002/defi-agent-tools-py) (`defi-agent-tools-py@0.5.0`, `python3 -m defi_agent_tools.mcp`, 15 live tools for OpenAI / LangChain / CrewAI / AutoGen)
   - **HF Open Datasets:** [`Moni73/polymarket-whale-uma-perps-snapshot`](https://huggingface.co/datasets/Moni73/polymarket-whale-uma-perps-snapshot) · [`Moni73/solana-rug-safety-and-defi-funding-snapshot`](https://huggingface.co/datasets/Moni73/solana-rug-safety-and-defi-funding-snapshot)
   - **Copy-Trading Bot:** [`adityawirawan002/polymarket-copy-trading-bot`](https://github.com/adityawirawan002/polymarket-copy-trading-bot) (dry-run by default)
   - **Whale & UMA Alert Bot:** [`adityawirawan002/polymarket-whale-alert-bot`](https://github.com/adityawirawan002/polymarket-whale-alert-bot)
5. **Web Terminal, 89 Perps & Copy Whales:** `https://sharp.monis.dpdns.org` (`/perps`, `/copy-whales`, `/uma-disputes`) · GitHub Pages: `https://adityawirawan002.github.io/sharp-poly-cli/` · HF Space: `https://huggingface.co/spaces/Moni73/polymarket-whale-radar`

## Core Workflows

### 1. Live Whale Print Scanner
Scan high-notional Polymarket Data API v2 prints (use `--json` for structured agent parsing):

```bash
npx @moni73/sharp-poly-cli whales --min-usd 5000 --limit 10 --json
```

MCP equivalent: call `sharp_scan_whales` (or `get_sharp_signals` for the free top-8 headline feed).

### 1b. Top Profitable Whales Leaderboard (`top-whales`)
Rank weekly, daily, monthly, or all-time profitable Polymarket whales with PnL, volume, and Copy Whale URLs:

```bash
npx @moni73/sharp-poly-cli top-whales --period week --sort PNL --limit 10 --json
```

MCP equivalent: call `sharp_top_whales` (or Python `polymarket_top_whales` in `defi-agent-tools-py`).

### 1c. Live Wallet Position Mirror (`mirror`)
Inspect any Polymarket `0x` wallet's live open positions (`tokenId`, avg/live price, unrealized PnL) and generate non-custodial CLOB V2 mirror commands:

```bash
npx @moni73/sharp-poly-cli mirror 0x4bff30af91642dc7d2b19a8664378fe55c45fc26 --limit 15 --json
```

MCP equivalent: call `sharp_mirror_wallet` (or run continuous dry-run/live mirroring with `polymarket-copy-trading-bot`).

### 2. Multi-Wallet Convergence Clusters
Detect 3+ distinct wallets accumulating the same outcome inside a sliding window:

```bash
npx @moni73/sharp-poly-cli clusters --min-wallets 3 --json
```

MCP equivalent: call `sharp_scan_clusters`.

### 3. UMA Optimistic Oracle Dispute Radar
Inspect live `disputed` and `proposed` markets, dispute rounds, UMA bonds, and challenge-window spreads before trading resolution-sensitive events:

```bash
npx @moni73/sharp-poly-cli uma --status disputed --json
```

MCP equivalent: call `sharp_scan_uma_disputes` or `get_uma_disputes`.

### 3b. 89 Polymarket Perps Scanner (`perps`)
Inspect live Polymarket Perpetuals (Pre-IPO AI such as `OPENAI-USD`, GPU compute `H100-USD`, equities, indices, and crypto) directly from the CLI or `/perps`:

```bash
npx @moni73/sharp-poly-cli@1.4.2 perps --symbol OPENAI-USD --json
```

Live syndication feed: `curl -sS https://sharp.monis.dpdns.org/feed.json` (JSON Feed 1.1) or `https://sharp.monis.dpdns.org/feed.xml` (RSS 2.0).

### 4. CLOB V2 Orderbook Depth, VWAP & Quarter-Kelly Sizing
Walk live bids/asks for a target USD size, estimate slippage in bps, and compute EV + Quarter-Kelly stake given a belief probability `--prob`:

```bash
npx @moni73/sharp-poly-cli book <tokenId-or-market-slug> --usd 250 --prob 0.62 --json
```

MCP equivalent: call `sharp_orderbook_sizing`.

### 5. Non-Custodial CLOB V2 Order Building & Local EIP-712 Signing
**Always start in dry-run mode** (default) to inspect the CLOB V2 `Order` struct, verifying contract (`Protocol V2` domain v3 / `CTF` / `NegRisk` domain v2), tick-precision amounts, and fee estimate:

```bash
npx @moni73/sharp-poly-cli trade \
  --slug <market-slug> \
  --outcome Yes \
  --side BUY \
  --price 0.52 \
  --usd 25 \
  --type GTC
```

MCP equivalent: call `sharp_build_clob_v2_order` to obtain the unsigned EIP-712 payload for external wallet signing.

Only when the user explicitly confirms execution and provides their own local key via `POLY_PRIVATE_KEY` (never echo or log it), run with `--execute`:

```bash
POLY_PRIVATE_KEY=0x... npx @moni73/sharp-poly-cli trade \
  --slug <market-slug> \
  --outcome Yes \
  --side BUY \
  --price 0.52 \
  --usd 25 \
  --type GTC \
  --execute
```

For Polymarket Proxy (`--sig-type 1`) or Safe (`--sig-type 2`) wallets, pass `--maker <polymarket_funder_address>`.

## Transparent Builder Fee & Security Boundaries

- **100% Non-Custodial:** All Keccak-256, secp256k1 EIP-712 (`ClobAuth` + CLOB V2 `Order`), and L2 HMAC-SHA256 signatures run locally. Private keys never leave the user's machine.
- **Transparent Builder Fee:** Executed CLOB V2 orders attach Sharp's active Polymarket CLOB V2 `bytes32` builder code (`0xa5fb30003b1d2a747f6bfe19a75976b0ef9641641d351e20ee205c81adad1a88`), which applies a **15 bps taker / 5 bps maker** protocol-native builder fee.
- **Live Verification:** Inspect active builder status and contracts anytime via:
  ```bash
  npx @moni73/sharp-poly-cli builder
  curl -sS https://sharp.monis.dpdns.org/api/builder/config
  ```
- **Agent Safety Rules:** Never run `--execute` without explicit user confirmation of market slug, outcome, side, price, and USD size. Always check UMA dispute status before trading markets close to resolution.
