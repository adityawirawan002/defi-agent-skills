# DeFi Agent Skills (`defi-agent-skills`)

Standard, zero-dependency [`SKILL.md`](https://agentskills.io) instruction packs for AI coding & trading agents (**Claude Code**, **Cursor**, **Windsurf**, **OpenClaw**, **OpenAI Codex**, and MCP clients) backed by **8 Root JSON-RPC 2.0 MCP Servers (54 live tools)** and **6 live RSS 2.0 & JSON Feed 1.1 syndication feeds**.

Every skill routes through **100% non-custodial, zero-KYC, zero-API-key** DeFi rails with transparent on-chain protocol fees and dry-run/safety-first defaults.

## 1-Line Install

**Claude Code (`~/.claude/skills/`):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p ~/.claude/skills && cp -r /tmp/defi-agent-skills/skills/* ~/.claude/skills/
```

**Cursor (`.cursor/skills/` in your workspace):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p .cursor/skills && cp -r /tmp/defi-agent-skills/skills/* .cursor/skills/
```

**Windsurf (`.windsurf/skills/` in your workspace):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p .windsurf/skills && cp -r /tmp/defi-agent-skills/skills/* .windsurf/skills/
```

**OpenClaw (`~/.openclaw/skills/`):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p ~/.openclaw/skills && cp -r /tmp/defi-agent-skills/skills/* ~/.openclaw/skills/
```

**OpenAI Codex (`~/.agents/skills/`):**
```bash
git clone --depth 1 https://github.com/adityawirawan002/defi-agent-skills.git /tmp/defi-agent-skills && mkdir -p ~/.agents/skills && cp -r /tmp/defi-agent-skills/skills/* ~/.agents/skills/
```

**Single-Skill `SKILL.md` Drop-In (any agent, zero clone):**
```bash
mkdir -p .claude/skills/polymarket-clob-v2 && curl -fsSL https://raw.githubusercontent.com/adityawirawan002/defi-agent-skills/main/skills/polymarket-clob-v2/SKILL.md -o .claude/skills/polymarket-clob-v2/SKILL.md
```

## MCP Client Configuration (Claude Desktop / Cursor / Windsurf / VS Code)

All-in-one **15-tool zero-dependency stdio MCP server** (`io.github.adityawirawan002/defi-agent-tools` in the Official MCP Registry):

```json
{
  "mcpServers": {
    "defi-agent-tools": {
      "command": "npx",
      "args": ["-y", "@moni73/defi-agent-tools"]
    },
    "defi-agent-tools-py": {
      "command": "python3",
      "args": ["-m", "defi_agent_tools.mcp"]
    }
  }
}
```

Or connect individually to our per-rail CLI & hosted Streamable HTTP MCP servers:

```json
{
  "mcpServers": {
    "sharp-polymarket": {
      "command": "npx",
      "args": ["-y", "@moni73/sharp-poly-cli@1.4.2", "mcp"]
    },
    "funding-radar": {
      "url": "https://funding.monis.dpdns.org/mcp"
    },
    "crossarb": {
      "url": "https://arb.monis.dpdns.org/mcp"
    },
    "loopguard": {
      "url": "https://yield.monis.dpdns.org/mcp"
    },
    "solana-rug-swap": {
      "command": "npx",
      "args": ["-y", "@moni73/solana-rug-swap-mcp@1.0.2"]
    },
    "agentroute": {
      "url": "https://route.monis.dpdns.org/mcp"
    }
  }
}
```

### 8 Root JSON-RPC 2.0 MCP Servers (54 Live Tools)
Every server below accepts keyless Streamable HTTP JSON-RPC 2.0 on **both `POST /` (root)** and **`POST /mcp`** (`HEAD /mcp` returns `200 OK`):

| Server | Registry / Surface | Root `POST /` & `/mcp` Endpoint | Live Tools |
|---|---|---|---|
| **Sharp Terminal v2.4.0** | `io.github.adityawirawan002/sharp-polymarket` (`v1.4.2`) | `https://sharp.monis.dpdns.org/` (`.../mcp`) | **11 tools** (Whales, Copy Whales, 89 Perps, UMA, CLOB V2) |
| **MoniSwap Top-50** | `io.github.adityawirawan002/solana-rug-swap` (`v1.0.2`) | `https://swap.monis.dpdns.org/` (`.../mcp`) | **4 tools** (SPL/Token-2022 Rug-Shield + Jupiter Ultra V2) |
| **AgentRoute** | `io.github.adityawirawan002/agentroute` (`v2.3.1`) | `https://route.monis.dpdns.org/` (`.../mcp`) | **8 tools** (59-chain swaps, 40 bridge corridors, CoW MEV) |
| **FundingRadar** | `io.github.adityawirawan002/funding-radar` | `https://funding.monis.dpdns.org/` (`.../mcp`) | **4 tools** (8-venue funding arb + 89 Polymarket Perps) |
| **CrossArb** | `io.github.adityawirawan002/crossarb` | `https://arb.monis.dpdns.org/` (`.../mcp`) | **3 tools** (Polymarket vs Kalshi + Limitless Base spreads) |
| **LoopGuard** | `io.github.adityawirawan002/loopguard` | `https://yield.monis.dpdns.org/` (`.../mcp`) | **3 tools** (Pendle v2 PT × Morpho Blue leveraged loops) |
| **SolQuant 402** | Solana Quant & x402 API | `https://x402.monis.dpdns.org/` (`.../mcp`) | **12 tools** (Solana alpha, token metrics & x402 rails) |
| **MCP Monitor** | Live MCP Health & Registry Watcher | `https://monitor.monis.dpdns.org/` (`.../mcp`) | **9 tools** (Live MCP server availability & latency telemetry) |

### 6 Live RSS 2.0 (`/feed.xml`) & JSON Feed 1.1 (`/feed.json`) Agent Syndication Feeds
Poll structured real-time DeFi & prediction-market updates directly in cron jobs, n8n/Zapier flows, RSS readers, or autonomous agents without managing WebSockets:
- **Sharp Polymarket Terminal (Whales, Perps & UMA):** [`https://sharp.monis.dpdns.org/feed.xml`](https://sharp.monis.dpdns.org/feed.xml) · [`https://sharp.monis.dpdns.org/feed.json`](https://sharp.monis.dpdns.org/feed.json)
- **FundingRadar (8-Venue & 89 Polymarket Perps Funding):** [`https://funding.monis.dpdns.org/feed.xml`](https://funding.monis.dpdns.org/feed.xml) · [`https://funding.monis.dpdns.org/feed.json`](https://funding.monis.dpdns.org/feed.json)
- **CrossArb (Polymarket vs Kalshi Spreads):** [`https://arb.monis.dpdns.org/feed.xml`](https://arb.monis.dpdns.org/feed.xml) · [`https://arb.monis.dpdns.org/feed.json`](https://arb.monis.dpdns.org/feed.json)
- **LoopGuard (Pendle × Morpho Yield Loops):** [`https://yield.monis.dpdns.org/feed.xml`](https://yield.monis.dpdns.org/feed.xml) · [`https://yield.monis.dpdns.org/feed.json`](https://yield.monis.dpdns.org/feed.json)
- **MoniSwap (Top-50 Verified Solana Rug-Shield Tokens):** [`https://swap.monis.dpdns.org/feed.xml`](https://swap.monis.dpdns.org/feed.xml) · [`https://swap.monis.dpdns.org/feed.json`](https://swap.monis.dpdns.org/feed.json)
- **AgentRoute (40 Live Cross-Chain Bridge Corridors):** [`https://route.monis.dpdns.org/feed.xml`](https://route.monis.dpdns.org/feed.xml) · [`https://route.monis.dpdns.org/feed.json`](https://route.monis.dpdns.org/feed.json)

**SDKs, CLIs, Starter Kits, Bots, 7 Hugging Face Spaces & 2 Open Datasets:**
- [`@moni73/defi-agent-tools@1.4.0`](https://www.npmjs.com/package/@moni73/defi-agent-tools) ([GitHub](https://github.com/adityawirawan002/defi-agent-tools)) — zero-dependency ESM/TypeScript toolpack & **1-command 15-tool stdio MCP server** (`npx -y @moni73/defi-agent-tools`, Official MCP Registry `io.github.adityawirawan002/defi-agent-tools`) with 1-click non-custodial execution deep links & Sharp `/api/perps` symbol parity + [interactive GitHub Pages playground](https://adityawirawan002.github.io/defi-agent-tools/).
- [`defi-agent-tools-py@0.5.0`](https://github.com/adityawirawan002/defi-agent-tools-py) — zero-dependency Python toolpack & **built-in 15-tool stdio MCP server** (`python3 -m defi_agent_tools.mcp` / `defi-agent-tools-mcp`, 15 live tools with 1-click execution deep links for OpenAI Agents SDK, LangChain, CrewAI, AutoGen, Anthropic Claude).
- [`@moni73/sharp-poly-cli@1.4.2`](https://www.npmjs.com/package/@moni73/sharp-poly-cli) ([GitHub](https://github.com/adityawirawan002/sharp-poly-cli)) — Polymarket CLOB V2 & 89-market Perps CLI/MCP (`npx @moni73/sharp-poly-cli@1.4.2 perps --symbol OPENAI-USD`).
- [`@moni73/solana-rug-swap-mcp@1.0.2`](https://www.npmjs.com/package/@moni73/solana-rug-swap-mcp) ([GitHub](https://github.com/adityawirawan002/solana-rug-swap-mcp)) — Solana SPL/Token-2022 Rug-Shield & Jupiter Ultra V2 MCP server + [interactive GitHub Pages playground](https://adityawirawan002.github.io/solana-rug-swap-mcp/).
- [`@moni73/swap-widget@1.1.0`](https://www.npmjs.com/package/@moni73/swap-widget) ([GitHub](https://github.com/adityawirawan002/cross-chain-swap-widget)) — 59-chain AgentRoute CLI (`agentroute-cli`) & zero-dependency `<moni-swap-widget>` web component.
- [`polymarket-clob-v2-starter`](https://github.com/adityawirawan002/polymarket-clob-v2-starter) — zero-dependency ESM/TypeScript non-custodial Polymarket CLOB V2 EIP-712 starter kit + [live GitHub Pages playground](https://adityawirawan002.github.io/polymarket-clob-v2-starter/).
- [`polymarket-copy-trading-bot`](https://github.com/adityawirawan002/polymarket-copy-trading-bot) — non-custodial Python Polymarket whale copy-trading bot (dry-run by default).
- [`polymarket-whale-alert-bot`](https://github.com/adityawirawan002/polymarket-whale-alert-bot) — zero-server GitHub Actions Discord & Telegram Polymarket whale/cluster/UMA alert bot.
- [`solana-token-rug-monitor`](https://github.com/adityawirawan002/solana-token-rug-monitor) — zero-server GitHub Actions Discord & Telegram Solana SPL rug-shield watchlist alert bot.
- **7 Hugging Face Static Spaces ([`Moni73`](https://huggingface.co/Moni73)):** [`polymarket-whale-radar`](https://huggingface.co/spaces/Moni73/polymarket-whale-radar) · [`polymarket-clob-v2-playground`](https://huggingface.co/spaces/Moni73/polymarket-clob-v2-playground) · [`defi-agent-tools-playground`](https://huggingface.co/spaces/Moni73/defi-agent-tools-playground) · [`solana-rug-shield-swap`](https://huggingface.co/spaces/Moni73/solana-rug-shield-swap) · [`agentroute-crosschain-swap`](https://huggingface.co/spaces/Moni73/agentroute-crosschain-swap) · [`polymarket-kalshi-arb-scanner`](https://huggingface.co/spaces/Moni73/polymarket-kalshi-arb-scanner) · [`defi-funding-yield-radar`](https://huggingface.co/spaces/Moni73/defi-funding-yield-radar)
- **Open Datasets (2):** [`Moni73/polymarket-whale-uma-perps-snapshot`](https://huggingface.co/datasets/Moni73/polymarket-whale-uma-perps-snapshot) (Polymarket whales, UMA disputes, 89 Perps & Kalshi spreads) · [`Moni73/solana-rug-safety-and-defi-funding-snapshot`](https://huggingface.co/datasets/Moni73/solana-rug-safety-and-defi-funding-snapshot) (Solana SPL Rug-Shield safety scores, 8-venue perp funding arbs & LoopGuard yields)

## Included Skills & Live Tool Matrix

| Skill | Path | Primary CLI / API / MCP | Capabilities | Transparent Fee (Executed Trades Only) |
|---|---|---|---|---|
| **Polymarket CLOB V2** | [`skills/polymarket-clob-v2/SKILL.md`](./skills/polymarket-clob-v2/SKILL.md) | [`Sharp v2.4.0`](https://sharp.monis.dpdns.org/) (`/perps`, `/copy-whales`, `/uma-disputes`, `/feed.xml`, `/feed.json`) · [`@moni73/sharp-poly-cli@1.4.2`](https://github.com/adityawirawan002/sharp-poly-cli) · [`polymarket-clob-v2-starter`](https://github.com/adityawirawan002/polymarket-clob-v2-starter) · MCP `io.github.adityawirawan002/sharp-polymarket` `v1.4.2` (11 tools, root `POST /` & `/mcp`) | Live whale scanner, `top-whales` leaderboard, `mirror` wallet copy-trading, 89 Polymarket Perps (`perps --symbol OPENAI-USD`), multi-wallet convergence clusters, UMA OracleWatch disputes, CLOB V2 VWAP & Quarter-Kelly sizing, local EIP-712 CLOB V2 order signing | **15 bps taker / 5 bps maker** CLOB V2 builder code (`0xa5fb3000...ad1a88`) |
| **Polymarket Perps Funding & 8-Venue Arb** | [`skills/polymarket-perps-funding/SKILL.md`](./skills/polymarket-perps-funding/SKILL.md) | [`Sharp /perps`](https://sharp.monis.dpdns.org/perps) · [`@moni73/sharp-poly-cli@1.4.2`](https://github.com/adityawirawan002/sharp-poly-cli) · [`@moni73/defi-agent-tools@1.4.0`](https://www.npmjs.com/package/@moni73/defi-agent-tools) (`npx -y @moni73/defi-agent-tools`, MCP Registry `io.github.adityawirawan002/defi-agent-tools`) · [`defi-agent-tools-py@0.5.0`](https://github.com/adityawirawan002/defi-agent-tools-py) (`python3 -m defi_agent_tools.mcp`) · MCP `io.github.adityawirawan002/funding-radar` (root `POST /` & `/mcp`) · `/feed.xml` & `/feed.json` | 89-market Polymarket Perps 1h funding APR & OI (`pre_ipo`, `commodity`/GPU, `equity`, `index`, `crypto`), 8-venue perp funding-rate arb (`dexOnly`), 30 `/funding/<SYM>` pages, non-custodial 59-chain collateral rebalancing via AgentRoute | **100% free** scans, feeds & MCP; **20–40 bps** only on executed AgentRoute swaps/bridges |
| **59-Chain AgentRoute** | [`skills/cross-chain-agentroute/SKILL.md`](./skills/cross-chain-agentroute/SKILL.md) | [`@moni73/swap-widget@1.1.0`](https://github.com/adityawirawan002/cross-chain-swap-widget) (`agentroute-cli`) · MCP `io.github.adityawirawan002/agentroute` `v2.3.1` (8 tools, root `POST /` & `/mcp`) · `/feed.xml` & `/feed.json` | 59-chain bridge comparisons across **40 live `/bridge/<from>-to-<to>` corridors** (incl. `/bridge/base-to-polygon`; Relay, Across, deBridge, LI.FI, Mayan), 7-chain DEX aggregation (KyberSwap, ParaSwap v6.2, 0x v2, Jupiter Ultra V2), MEV-protected CoW Swap quotes, unsigned calldata | **20–40 bps net** protocol-native integrator fee (quotes, feeds & builds free) |
| **Solana Rug Shield + Swap** | [`skills/solana-rug-swap/SKILL.md`](./skills/solana-rug-swap/SKILL.md) | [`@moni73/solana-rug-swap-mcp@1.0.2`](https://github.com/adityawirawan002/solana-rug-swap-mcp) · MCP `io.github.adityawirawan002/solana-rug-swap` `v1.0.2` (4 tools, root `POST /` & `/mcp`) · [`solana-token-rug-monitor`](https://github.com/adityawirawan002/solana-token-rug-monitor) · [`moni-swap`](https://github.com/adityawirawan002/moni-swap) (Top-50 verified tokens, `/feed.xml` & `/feed.json`) | Pre-swap SPL/Token-2022 mint & freeze authority checks, Top-50 verified Solana token safety directory, DexScreener liquidity/age/ratio rubric, GitHub Actions Discord/Telegram watchlist alerts, atomic safe swap plans, non-custodial Jupiter Ultra V2 quote & execute | **0.50% gross / 0.40% net** Jupiter Referral PDA (safety, feeds & quotes free) |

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
