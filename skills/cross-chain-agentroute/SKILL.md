---
name: cross-chain-agentroute
description: Quote, compare, and build non-custodial unsigned swap and bridge transactions across 59 chains (EVM DEX aggregators, Solana Jupiter Ultra V2, cross-chain bridges, and MEV-protected CoW Swap intents) via @moni73/swap-widget (agentroute-cli) or MCP.
license: MIT
metadata:
  author: adityawirawan002
  version: "1.4.0"
  mcp_registry: io.github.adityawirawan002/agentroute
  npm: "@moni73/swap-widget"
  repository: https://github.com/adityawirawan002/cross-chain-swap-widget
---

# 59-Chain Cross-Chain Swap & Bridge Routing (AgentRoute)

Use this skill whenever the user needs live multi-chain swap quotes, cross-chain bridge comparisons across 59 networks, MEV-protected CoW Swap batch-auction quotes, unsigned EVM calldata / Solana versioned transactions, or a drop-in swap widget for a web app.

## Access Surfaces (Zero API Keys, Zero KYC)

1. **CLI (`@moni73/swap-widget@1.1.0` / `agentroute-cli`, zero dependencies, Node 18+):**
   - Run directly via `npx @moni73/swap-widget@1.1.0 <command>`.
2. **Official MCP Server (`io.github.adityawirawan002/agentroute` `v2.3.1`, 8 live tools — part of the 8-server / 54-tool root JSON-RPC 2.0 MCP fleet):**
   - **Remote Streamable HTTP (root `POST /` or `POST /mcp`):** `https://route.monis.dpdns.org/` · `https://route.monis.dpdns.org/mcp`
3. **Live Syndication Feeds (40 Bridge Corridors):**
   - `https://route.monis.dpdns.org/feed.xml` (RSS 2.0) · `https://route.monis.dpdns.org/feed.json` (JSON Feed 1.1)
4. **AI-Agent SDKs & 15-Tool Stdio MCP Servers:** [`@moni73/defi-agent-tools@1.4.0`](https://www.npmjs.com/package/@moni73/defi-agent-tools) (TS/ESM, 1-command `npx -y @moni73/defi-agent-tools`, Official MCP Registry `io.github.adityawirawan002/defi-agent-tools`) · [`defi-agent-tools-py@0.5.0`](https://github.com/adityawirawan002/defi-agent-tools-py) (Python, `python3 -m defi_agent_tools.mcp`)
   - **HF Open Datasets:** [`Moni73/polymarket-whale-uma-perps-snapshot`](https://huggingface.co/datasets/Moni73/polymarket-whale-uma-perps-snapshot) · [`Moni73/solana-rug-safety-and-defi-funding-snapshot`](https://huggingface.co/datasets/Moni73/solana-rug-safety-and-defi-funding-snapshot)
5. **REST API, 40 Bridge Corridors & Web UI:** `https://route.monis.dpdns.org` (e.g. [`/bridge/base-to-polygon`](https://route.monis.dpdns.org/bridge/base-to-polygon), [`/bridge/solana-to-base`](https://route.monis.dpdns.org/bridge/solana-to-base))
6. **Drop-In Web Component Demo:** `https://adityawirawan002.github.io/cross-chain-swap-widget/`

## Core Workflows

### 1. Discover Supported Chains & Tokens
List the 7 core single-chain DEX networks (Base, Arbitrum, Ethereum, Optimism, Polygon, BSC, Solana) or all 59 bridge networks:

```bash
npx @moni73/swap-widget chains
npx @moni73/swap-widget chains --bridge
```

MCP equivalents: `list_supported_chains`, `list_bridge_chains`.

### 2. Single-Chain Swap Quotes & Aggregator Comparison
Fetch the best live quote (`provider=auto`) or compare KyberSwap, ParaSwap/Velora v6.2, and 0x Swap API v2 side-by-side:

```bash
npx @moni73/swap-widget quote --chain base --in ETH --out USDC --amount 0.01
npx @moni73/swap-widget quote --chain base --in ETH --out USDC --amount 0.01 --compare
npx @moni73/swap-widget quote --chain solana --in SOL --out USDC --amount 0.1
```

MCP equivalent: `get_swap_quote`.

### 3. 59-Chain Cross-Chain Bridge Quotes
Compare Relay.link, Across Protocol, deBridge DLN, LI.FI, and Mayan Finance Swift v2 in parallel:

```bash
npx @moni73/swap-widget bridge --from base --to arbitrum --token USDC --amount 10
```

MCP equivalents: `get_cross_chain_bridge_quote`, `compare_bridge_quotes`.

### 4. MEV-Protected Intents (CoW Swap)
Request a CoW Swap batch-auction quote with EIP-712 intent parameters on Ethereum, Base, Arbitrum, or Gnosis:

```bash
npx @moni73/swap-widget mev --chain base --in WETH --out USDC --amount 0.01
```

MCP equivalent: `get_mev_protected_quote`.

### 5. Build Unsigned Calldata / Transaction
Generate unsigned EVM transaction calldata (`to`, `data`, `value`, `chainId`) or an unsigned Solana base64 versioned transaction for the user's own wallet to sign:

```bash
npx @moni73/swap-widget build \
  --chain base \
  --in ETH \
  --out USDC \
  --amount 0.01 \
  --sender 0xYourWalletAddress \
  --json
```

MCP equivalent: `build_swap_transaction`.

### 6. 1-Line Frontend Embed (`<moni-swap-widget>`)
When building a dApp or docs site that needs embedded swaps/bridges:

```html
<script type="module" src="https://unpkg.com/@moni73/swap-widget@1.1.0/src/widget.js"></script>
<moni-swap-widget theme="dark" default-chain="base" default-in="ETH" default-out="USDC" default-amount="0.01"></moni-swap-widget>
```

## Transparent Fee Disclosure & Security Boundaries

- **100% Free Reads:** Quotes, multi-rail comparisons, unsigned transaction builds, chain registries, and MCP calls cost `$0`.
- **100% Non-Custodial:** AgentRoute never requests private keys, never custodies funds, and never broadcasts transactions on a user's behalf.
- **Protocol-Native Integrator Fee (20–40 bps net on executed trades only):**
  - KyberSwap (EVM): `20 bps` (`0.20%`)
  - ParaSwap / Velora v6.2 & 0x Swap API v2 (EVM): `25 bps` (`0.25%`)
  - Cross-chain bridges (Relay, Across, deBridge, LI.FI, Mayan): `25 bps` (`0.25%`)
  - CoW Swap MEV intents: `25 bps` (`0.25%`)
  - Jupiter Ultra V2 (Solana): `50 bps` gross / `40 bps` net (`80/20` Jupiter referral split)
- **Live Fee Verification:**
  ```bash
  npx @moni73/swap-widget fees
  curl -sS https://route.monis.dpdns.org/api/fees
  ```
- **Agent Safety Rules:** Always confirm chain, input/output token contract addresses, human-readable amount, slippage bps, and sender address before returning unsigned calldata for wallet signing.
