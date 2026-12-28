---
name: solana-rug-swap
description: Run pre-swap Solana Rug Shield safety checks (mint/freeze authority, Token-2022, liquidity, pair age, buy/sell ratio) and build non-custodial Jupiter Ultra V2 swap transactions via swap.monis.dpdns.org.
license: MIT
metadata:
  author: adityawirawan002
  version: "1.4.0"
  mcp_registry: io.github.adityawirawan002/solana-rug-swap
  npm: "@moni73/solana-rug-swap-mcp"
  repository: https://github.com/adityawirawan002/moni-swap
  api_base: https://swap.monis.dpdns.org
---

# Solana Rug Shield & Non-Custodial Jupiter Ultra V2 Swap

Use this skill whenever the user asks to check a Solana SPL/Token-2022 mint for rug-pull risks, verify liquidity and authority flags before buying, or quote/route a non-custodial Solana swap via Jupiter Ultra V2.

## Access Surfaces (Zero API Keys, Zero KYC)

- **Safety Shield API:** `GET https://swap.monis.dpdns.org/api/safety?mint=<MINT>`
- **Jupiter Ultra V2 Quote API:** `GET https://swap.monis.dpdns.org/api/quote?inputMint=<IN>&outputMint=<OUT>&amount=<ATOMIC>&taker=<PUBKEY>`
- **Signed Transaction Relay:** `POST https://swap.monis.dpdns.org/api/execute`
- **Service Health & Fee Config:** `GET https://swap.monis.dpdns.org/api/health`
- **Live Top-50 Verified Solana Token Syndication Feeds:** `https://swap.monis.dpdns.org/feed.xml` (RSS 2.0) · `https://swap.monis.dpdns.org/feed.json` (JSON Feed 1.1)
- **Web Rug-Shield + Top-50 Token Directory (Deep Link):** `https://swap.monis.dpdns.org/token/<MINT>`
- **Official MCP Server (`io.github.adityawirawan002/solana-rug-swap` `v1.0.2`, 4 live tools — part of the 8-server / 54-tool root JSON-RPC 2.0 MCP fleet):** Remote root `https://swap.monis.dpdns.org/` or `https://swap.monis.dpdns.org/mcp`, or stdio `npx -y @moni73/solana-rug-swap-mcp@1.0.2`
- **TypeScript / ESM AI-Agent SDK & 15-Tool Stdio MCP (`io.github.adityawirawan002/defi-agent-tools`):** [`@moni73/defi-agent-tools@1.4.0`](https://www.npmjs.com/package/@moni73/defi-agent-tools) (`npx -y @moni73/defi-agent-tools`, `solanaRugCheck`, `solanaSwapQuote`, `solanaSafeSwapPlan`)
- **Python AI-Agent SDK & 15-Tool Stdio MCP (`defi-agent-tools-py@0.5.0`):** [`adityawirawan002/defi-agent-tools-py`](https://github.com/adityawirawan002/defi-agent-tools-py) (`python3 -m defi_agent_tools.mcp`, `solana_rug_check`, `solana_swap_quote`, `solana_safe_swap_plan`)
- **HF Open Datasets:** [`Moni73/solana-rug-safety-and-defi-funding-snapshot`](https://huggingface.co/datasets/Moni73/solana-rug-safety-and-defi-funding-snapshot) · [`Moni73/polymarket-whale-uma-perps-snapshot`](https://huggingface.co/datasets/Moni73/polymarket-whale-uma-perps-snapshot)
- **MCP Deep-Link Helper:** `get_solana_safety_swap_link` on `https://route.monis.dpdns.org/mcp`

## Mandatory Pre-Swap Workflow

### Step 1: Run Rug Shield Safety Verification (Always First)
Before quoting or building any swap for an unfamiliar Solana mint, inspect its on-chain mint/freeze authorities, Token-2022 status, and DexScreener liquidity profile:

```bash
curl -sS "https://swap.monis.dpdns.org/api/safety?mint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
```

Evaluate the JSON response:
- `verdict`: `"SAFE"`, `"CAUTION"`, or `"DANGER"`
- `score`: `0–100` heuristic safety score
- `mint`: `decimals`, `mintAuthority`, `freezeAuthority`, `isToken2022`
- `market`: `dex`, `liquidityUsd`, `totalLiquidityUsd`, `ageHours`, `buys24h`, `sells24h`, `fdv`
- `flags`: structured warnings with `level`, `code`, `label`, `value`, `detail`

**Safety Gate Policy:**
- If `verdict === "DANGER"` (e.g., active non-issuer freeze/mint authority, near-zero liquidity, or honeypot ratio), **halt** and present the exact `flags` to the user. Never build a swap transaction unless the user explicitly overrides after seeing the warnings.
- If `verdict === "CAUTION"` (e.g., `rpc_unavailable` or thin/new liquidity), surface every caution flag clearly before proceeding.

### Step 2: Fetch a Non-Custodial Jupiter Ultra V2 Quote
Pass atomic integer `amount` (e.g., `10000000` = `0.01 SOL` with 9 decimals). Omit `taker` for a read-only quote; include `taker=<USER_SOLANA_PUBKEY>` to receive an unsigned base64 `transaction` and `requestId`:

```bash
curl -sS "https://swap.monis.dpdns.org/api/quote?inputMint=So11111111111111111111111111111111111111112&outputMint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v&amount=10000000"
```

Verify `outAmount`, `slippageBps`, `feeBps`, and `moni.referral` before presenting the quote.

### Step 3: User Wallet Signing & Execution
Never collect or transmit a Solana private key. Either:
1. Direct the user to sign in their own wallet via the pre-loaded Rug Shield terminal:
   `https://swap.monis.dpdns.org/token/<OUTPUT_MINT>` (or `https://swap.monis.dpdns.org/?in=<IN>&out=<OUT>&amount=<HUMAN_AMOUNT>`), **or**
2. After the user signs the unsigned `transaction` locally in their wallet, submit the signed base64 transaction and `requestId` to:
   ```bash
   curl -sS -X POST "https://swap.monis.dpdns.org/api/execute" \
     -H "Content-Type: application/json" \
     -d '{"signedTransaction":"<BASE64_SIGNED_TX>","requestId":"<REQUEST_ID>"}'
   ```

## Transparent Fee Disclosure & Security Boundaries

- **100% Free Safety Checks & Quotes:** `/api/safety`, `/api/health`, and read-only `/api/quote` calls are completely free.
- **100% Non-Custodial:** The router never sees private keys, never custodies funds, and never logs request bodies.
- **Transparent 0.50% Swap Fee:** Executed swaps include a protocol-native **0.50% (`50 bps` gross / `40 bps` net after Jupiter's 20% split)** fee via on-chain Jupiter Referral PDA `6Cso17UYVR6cJ83B7uudT8wpsLbrC5ithq3xuJyDs3VV`, verifiable live at `https://swap.monis.dpdns.org/api/health`.
- **Heuristic Notice:** The Rug Shield is an automated on-chain + liquidity heuristic, not a formal smart-contract audit.
