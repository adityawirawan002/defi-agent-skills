---
name: polymarket-perps-funding
description: Scan 89 live Polymarket Perpetual markets (pre_ipo, commodity/GPU, equity, index, crypto) for 1h funding APR & OI, detect 8-venue perp funding-rate arbitrage (Hyperliquid, Binance, Bybit, Lighter, dYdX v4, Aster, Gate.io, Polymarket Perps), and plan non-custodial collateral rebalancing across 59 chains via AgentRoute.
license: MIT
metadata:
  author: adityawirawan002
  version: "1.4.0"
  mcp_registry: io.github.adityawirawan002/funding-radar
  mcp_url: https://funding.monis.dpdns.org/mcp
  npm: "@moni73/defi-agent-tools"
  repository: https://github.com/adityawirawan002/defi-agent-skills
  api_base: https://funding.monis.dpdns.org
---

# Polymarket Perps Funding, 8-Venue Perp Arb & Non-Custodial Rebalancing

Use this skill whenever the user asks to scan **Polymarket Perpetuals** (89 live markets across `pre_ipo` such as `OPENAI-USD`, `commodity`/GPU such as `H100-USD` and `B300-USD`, `equity`, `index`, and `crypto`), compare **8-venue perpetual funding-rate arbitrage** across CEX + DEX venues, or rebalance collateral across chains non-custodially via **AgentRoute**.

## Access Surfaces (Zero API Keys, Zero KYC)

- **Polymarket Perps Funding REST API:** `GET https://funding.monis.dpdns.org/api/polymarket-perps?category=all&sort=apr&limit=10`
- **8-Venue Perp Funding Arbitrage REST API:** `GET https://funding.monis.dpdns.org/api/opportunities?dexOnly=true&limit=10`
- **Live RSS 2.0 & JSON Feed 1.1 Syndication:**
  - `https://funding.monis.dpdns.org/feed.xml` & `https://funding.monis.dpdns.org/feed.json` (FundingRadar 8-venue & Polymarket Perps)
  - `https://sharp.monis.dpdns.org/feed.xml` & `https://sharp.monis.dpdns.org/feed.json` (Sharp Terminal whales, 89 Perps & UMA)
  - `https://arb.monis.dpdns.org/feed.xml` / `/feed.json` (CrossArb) · `https://yield.monis.dpdns.org/feed.xml` / `/feed.json` (LoopGuard)
- **Hosted Streamable HTTP MCP Server (root `POST /` & `POST /mcp`, part of the 8-server / 54-tool MCP fleet):** `https://funding.monis.dpdns.org/` · `https://funding.monis.dpdns.org/mcp`
  - `get_polymarket_perps_funding` — 89-market Polymarket Perps funding APR, OI USD, mark/index price, and long/short counts
  - `get_top_funding_arbs` — 8-venue cross-exchange funding arbitrage ranked by 7-day fee-amortized net APR
  - `get_symbol_funding_rates` — per-symbol funding breakdown across live venues
- **Sharp Perps CLI (`@moni73/sharp-poly-cli@1.4.2`):** `npx @moni73/sharp-poly-cli@1.4.2 perps --symbol OPENAI-USD`
- **TypeScript / ESM AI-Agent SDK & 15-Tool Stdio MCP (`io.github.adityawirawan002/defi-agent-tools`):** [`@moni73/defi-agent-tools@1.4.0`](https://www.npmjs.com/package/@moni73/defi-agent-tools) (`npx -y @moni73/defi-agent-tools`, `polymarketPerpsFunding`, `perpFundingArb`, `agentRouteBridgeQuote`)
- **Python AI-Agent SDK & 15-Tool Stdio MCP (`defi-agent-tools-py@0.5.0`):** [`adityawirawan002/defi-agent-tools-py`](https://github.com/adityawirawan002/defi-agent-tools-py) (`python3 -m defi_agent_tools.mcp`, `polymarket_perps_funding`, `perp_funding_arb`, `agentroute_bridge_quote`)
- **HF Open Datasets:** [`Moni73/polymarket-whale-uma-perps-snapshot`](https://huggingface.co/datasets/Moni73/polymarket-whale-uma-perps-snapshot) · [`Moni73/solana-rug-safety-and-defi-funding-snapshot`](https://huggingface.co/datasets/Moni73/solana-rug-safety-and-defi-funding-snapshot)
- **Live Web Radars:** [Polymarket Perps Funding](https://funding.monis.dpdns.org/polymarket-perps-funding) · [8-Venue FundingRadar (30 `/funding/<SYM>` pages)](https://funding.monis.dpdns.org/) · [Sharp `/perps`](https://sharp.monis.dpdns.org/perps)
- **Non-Custodial Collateral Rebalancing (59 Chains / 40 Bridge Corridors):** [AgentRoute](https://route.monis.dpdns.org) · CLI `npx @moni73/swap-widget@1.1.0` · MCP `https://route.monis.dpdns.org/mcp`

## Core Workflow

### Step 1: Scan Live Polymarket Perpetuals (89 Markets)
Query `https://funding.monis.dpdns.org/api/polymarket-perps` (or call `get_polymarket_perps_funding` via MCP) with optional `category` (`all`, `pre_ipo`, `commodity`, `equity`, `index`, `crypto`), `sort` (`apr`, `oi`), `symbol`, and `limit`:

```bash
npx @moni73/sharp-poly-cli@1.4.2 perps --symbol OPENAI-USD --json
curl -sS "https://funding.monis.dpdns.org/api/polymarket-perps?category=pre_ipo&sort=apr&limit=5"
```

Key fields to inspect before proposing a carry or directional trade:
- `stats`: `totalMarkets` (89), `totalOiUsd`, `topPositiveAprSymbol`, `topNegativeAprSymbol`, `topOiSymbol`
- `markets[]`: `symbol`, `category`, `markPrice`, `indexPrice`, `oiUsd`, `longCount`, `shortCount`, `fundingRate1h`, `fundingAprPct`, `maxLeverage`, `nextFunding`

**Risk & Liquidity Gate:**
- Always report `oiUsd`, `markPrice` vs `indexPrice` basis, and `maxLeverage` alongside `fundingAprPct`. Thin-OI markets (`oiUsd < $50,000`) can flip funding rapidly after a single block trade.
- Positive `fundingAprPct` means longs pay shorts; negative `fundingAprPct` means shorts pay longs.

### Step 2: Scan 8-Venue Cross-Exchange Perp Funding Arbitrage
Compare funding spreads across **Hyperliquid, Binance, Bybit, Lighter, dYdX v4, Aster DEX, Gate.io, and Polymarket Perps**:

```bash
curl -sS "https://funding.monis.dpdns.org/api/opportunities?dexOnly=true&limit=5"
```

Evaluate `opportunities[]`:
- `shortVenue` / `shortApr` and `longVenue` / `longApr`
- `spreadApr` vs `netApr` (amortizes conservative round-trip taker fees over a 7-day holding period)
- Pass `dexOnly=true` when the user requires 100% on-chain, zero-KYC perp DEX execution.

### Step 3: Rebalance Collateral Across 59 Chains via AgentRoute (Non-Custodial)
When moving USDC/ETH/SOL collateral between Arbitrum, Base, Hyperliquid-adjacent EVM chains, Polygon, or Solana before posting margin, fetch a multi-rail bridge quote via **AgentRoute** (Relay.link, Across, deBridge DLN, Mayan Swift, LI.FI):

```bash
npx -y @moni73/swap-widget bridge --from solana --to base --token USDC --amount 500
```

Or invoke `get_cross_chain_bridge_quote` on `https://route.monis.dpdns.org/mcp` (or `agentRouteBridgeQuote` in `@moni73/defi-agent-tools` / `agentroute_bridge_quote` in `defi-agent-tools-py`). Present the unsigned quote or direct the user to `https://route.monis.dpdns.org/bridge/solana-to-base` to sign in their own wallet.

## Transparent Fee Disclosure & Security Boundaries

- **100% Free Funding & Arb Scans:** All `/api/polymarket-perps`, `/api/opportunities`, and `https://funding.monis.dpdns.org/mcp` read calls are completely free with zero API keys.
- **100% Non-Custodial:** Never request, accept, or transmit wallet private keys, seed phrases, or exchange API secrets.
- **Transparent Collateral Rebalancing Fee:** AgentRoute quotes and unsigned transaction builds are free; executed swaps and cross-chain bridges include a protocol-native **20–40 bps** integrator fee (Relay, Across, deBridge, LI.FI, Mayan, KyberSwap, ParaSwap, 0x, Jupiter).
- **Market Risk Notice:** Perpetual funding rates reset hourly and can invert rapidly; verify live orderbook depth, margin requirements, and liquidation thresholds before sizing.
