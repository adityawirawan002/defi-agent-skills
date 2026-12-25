# DeFi Agent Skills (`defi-agent-skills`)

Standard, zero-dependency [`SKILL.md`](https://agentskills.io) instruction packs for AI coding & trading agents (**Claude Code**, **OpenAI Codex**, **Cursor**, **OpenClaw**, and MCP clients).

Every skill routes through **100% non-custodial, zero-KYC, zero-API-key** DeFi rails with transparent on-chain protocol fees and dry-run/safety-first defaults.

## 1-Line Install

**Claude Code (`~/.claude/skills/`):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p ~/.claude/skills && cp -r /tmp/defi-agent-skills/skills/* ~/.claude/skills/
```

**OpenAI Codex (`~/.agents/skills/`):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p ~/.agents/skills && cp -r /tmp/defi-agent-skills/skills/* ~/.agents/skills/
```

**Cursor (`.cursor/skills/` in your workspace):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p .cursor/skills && cp -r /tmp/defi-agent-skills/skills/* .cursor/skills/
```

**OpenClaw (`~/.openclaw/skills/`):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p ~/.openclaw/skills && cp -r /tmp/defi-agent-skills/skills/* ~/.openclaw/skills/
```

## MCP Client Configuration (Claude Desktop / Cursor / Windsurf / VS Code)

```json
{
  "mcpServers": {
    "sharp-polymarket": {
      "command": "npx",
      "args": ["-y", "@moni73/sharp-poly-cli", "mcp"]
    },
    "funding-radar": {
      "url": "https://funding.monis.dpdns.org/mcp"
    },
    "solana-rug-swap": {
      "command": "npx",
      "args": ["-y", "@moni73/solana-rug-swap-mcp"]
    },
    "agentroute": {
      "url": "https://route.monis.dpdns.org/mcp"
    }
  }
}
```

Remote Streamable HTTP MCP endpoints are also available at `https://sharp.monis.dpdns.org/mcp`, `https://funding.monis.dpdns.org/mcp`, `https://arb.monis.dpdns.org/mcp`, `https://swap.monis.dpdns.org/mcp`, and `https://route.monis.dpdns.org/mcp`.

**TypeScript & Python AI-Agent SDKs (13 Live Tools — Vercel AI SDK, OpenAI, Anthropic, LangChain, CrewAI):**
- [`@moni73/defi-agent-tools`](https://www.npmjs.com/package/@moni73/defi-agent-tools) ([GitHub](https://github.com/adityawirawan002/defi-agent-tools)) — zero-dependency ESM/TypeScript toolpack + [interactive GitHub Pages playground](https://adityawirawan002.github.io/defi-agent-tools/).
- [`defi-agent-tools-py`](https://github.com/adityawirawan002/defi-agent-tools-py) — zero-dependency Python toolpack wrapping all 5 live DeFi MCP & REST rails.
- [`polymarket-copy-trading-bot`](https://github.com/adityawirawan002/polymarket-copy-trading-bot) — non-custodial Python Polymarket whale copy-trading bot (dry-run by default).

## Included Skills & Live Tool Matrix

| Skill | Path | Primary CLI / API / MCP | Capabilities | Transparent Fee (Executed Trades Only) |
|---|---|---|---|---|
| **Polymarket CLOB V2** | [`skills/polymarket-clob-v2/SKILL.md`](./skills/polymarket-clob-v2/SKILL.md) | [`@moni73/sharp-poly-cli`](https://github.com/adityawirawan002/sharp-poly-cli) · MCP `io.github.adityawirawan002/sharp-polymarket` · [`polymarket-copy-trading-bot`](https://github.com/adityawirawan002/polymarket-copy-trading-bot) · [`defi-agent-tools-py`](https://github.com/adityawirawan002/defi-agent-tools-py) | Live whale scanner, `top-whales` leaderboard, `mirror` wallet copy-trading, multi-wallet convergence clusters, UMA OracleWatch disputes, CLOB V2 VWAP & Quarter-Kelly sizing, local EIP-712 CLOB V2 order signing | **15 bps taker / 5 bps maker** CLOB V2 builder code (`0xa5fb3000...ad1a88`) |
| **Polymarket Perps Funding & 8-Venue Arb** | [`skills/polymarket-perps-funding/SKILL.md`](./skills/polymarket-perps-funding/SKILL.md) | [`@moni73/defi-agent-tools`](https://www.npmjs.com/package/@moni73/defi-agent-tools) · [`defi-agent-tools-py`](https://github.com/adityawirawan002/defi-agent-tools-py) · MCP `https://funding.monis.dpdns.org/mcp` · `npx @moni73/swap-widget` | 89-market Polymarket Perps 1h funding APR & OI (`pre_ipo`, `commodity`/GPU, `equity`, `index`, `crypto`), 8-venue perp funding-rate arb (`dexOnly`), non-custodial 59-chain collateral rebalancing via AgentRoute | **100% free** scans & MCP; **20–40 bps** only on executed AgentRoute swaps/bridges |
| **59-Chain AgentRoute** | [`skills/cross-chain-agentroute/SKILL.md`](./skills/cross-chain-agentroute/SKILL.md) | [`@moni73/swap-widget`](https://github.com/adityawirawan002/cross-chain-swap-widget) (`agentroute-cli`) · MCP `io.github.adityawirawan002/agentroute` | 59-chain bridge comparisons (Relay, Across, deBridge, LI.FI, Mayan), 7-chain DEX aggregation (KyberSwap, ParaSwap v6.2, 0x v2, Jupiter Ultra V2), MEV-protected CoW Swap quotes, unsigned calldata | **20–40 bps net** protocol-native integrator fee (quotes & builds free) |
| **Solana Rug Shield + Swap** | [`skills/solana-rug-swap/SKILL.md`](./skills/solana-rug-swap/SKILL.md) | [`@moni73/solana-rug-swap-mcp`](https://github.com/adityawirawan002/solana-rug-swap-mcp) · MCP `io.github.adityawirawan002/solana-rug-swap` · [`moni-swap`](https://github.com/adityawirawan002/moni-swap) | Pre-swap SPL/Token-2022 mint & freeze authority checks, DexScreener liquidity/age/ratio rubric, atomic safe swap plans, non-custodial Jupiter Ultra V2 quote & execute | **0.50% gross / 0.40% net** Jupiter Referral PDA (safety & quotes free) |

## Security & Verification

- **Zero Custody:** No skill or backing endpoint ever receives, stores, or transmits user private keys.
- **Dry-Run & Safety Gates:** Polymarket trades default to dry-run; Solana swaps mandate Rug Shield verification before quoting; AgentRoute returns unsigned calldata/transactions only.
- **Verify locally (frontmatter + live endpoint smoke checks):**

```bash
node --test test/validate-skills.mjs
```

To run offline structural validation only:

```bash
SKIP_LIVE=1 node --test test/validate-skills.mjs
```

## License

MIT — see [LICENSE](./LICENSE).
