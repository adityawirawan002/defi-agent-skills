import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

dns.setDefaultResultOrder("ipv4first");
if (typeof net.setDefaultAutoSelectFamily === "function") {
  net.setDefaultAutoSelectFamily(false);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(ROOT, "skills");
const EXPECTED_SKILLS = [
  "polymarket-clob-v2",
  "polymarket-perps-funding",
  "cross-chain-agentroute",
  "solana-rug-swap",
];

function parseFrontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.ok(m, "SKILL.md must begin with valid YAML frontmatter delimited by ---");
  const yamlBlock = m[1];
  const body = m[2];
  const fields = {};
  for (const line of yamlBlock.split("\n")) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kv) {
      fields[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
    }
  }
  return { fields, yamlBlock, body };
}

test("all expected skills exist with valid YAML frontmatter and safety/fee disclosures", () => {
  const entries = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  assert.deepEqual(entries, [...EXPECTED_SKILLS].sort());

  for (const skillName of EXPECTED_SKILLS) {
    const skillPath = path.join(SKILLS_DIR, skillName, "SKILL.md");
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`);
    const content = fs.readFileSync(skillPath, "utf8");
    const { fields, body } = parseFrontmatter(content);

    assert.equal(fields.name, skillName, `Frontmatter name must match folder ${skillName}`);
    assert.ok(fields.description && fields.description.length >= 40, `${skillName}: description too short`);
    assert.ok(fields.description.length <= 1024, `${skillName}: description exceeds 1024 chars`);
    assert.equal(fields.license, "MIT", `${skillName}: license must be MIT`);

    // Must document non-custodial boundaries and transparent fees
    assert.match(body, /non-custodial/i, `${skillName}: must state non-custodial behavior`);
    assert.match(body, /fee/i, `${skillName}: must include transparent fee disclosure`);
    assert.ok(body.includes("```"), `${skillName}: must include runnable command examples`);

    // Secret hygiene: no private key or token patterns
    assert.doesNotMatch(content, /ghp_[A-Za-z0-9]{20,}/, `${skillName}: leaked GitHub PAT`);
    assert.doesNotMatch(content, /0x[a-fA-F0-9]{64}.*private/i, `${skillName}: leaked private key`);
  }
});

test("skill-specific canonical tooling, MCP registries, and fee disclosures are accurate", () => {
  const poly = fs.readFileSync(path.join(SKILLS_DIR, "polymarket-clob-v2", "SKILL.md"), "utf8");
  assert.ok(poly.includes("@moni73/sharp-poly-cli"));
  assert.ok(poly.includes("io.github.adityawirawan002/sharp-polymarket"));
  assert.ok(poly.includes("https://sharp.monis.dpdns.org/mcp"));
  assert.ok(poly.includes("15 bps taker / 5 bps maker"));
  assert.ok(poly.includes("0xa5fb30003b1d2a747f6bfe19a75976b0ef9641641d351e20ee205c81adad1a88"));

  const route = fs.readFileSync(path.join(SKILLS_DIR, "cross-chain-agentroute", "SKILL.md"), "utf8");
  assert.ok(route.includes("@moni73/swap-widget"));
  assert.ok(route.includes("io.github.adityawirawan002/agentroute"));
  assert.ok(route.includes("https://route.monis.dpdns.org/mcp"));
  assert.ok(route.includes("59"));
  assert.ok(route.includes("20–40 bps"));

  const sol = fs.readFileSync(path.join(SKILLS_DIR, "solana-rug-swap", "SKILL.md"), "utf8");
  assert.ok(sol.includes("https://swap.monis.dpdns.org/api/safety?mint="));
  assert.ok(sol.includes("https://swap.monis.dpdns.org/api/quote"));
  assert.ok(sol.includes("https://swap.monis.dpdns.org/api/execute"));
  assert.ok(sol.includes("0.50%"));
  assert.ok(sol.includes("6Cso17UYVR6cJ83B7uudT8wpsLbrC5ithq3xuJyDs3VV"));

  const perps = fs.readFileSync(
    path.join(SKILLS_DIR, "polymarket-perps-funding", "SKILL.md"),
    "utf8"
  );
  assert.ok(perps.includes("https://funding.monis.dpdns.org/api/polymarket-perps"));
  assert.ok(perps.includes("https://funding.monis.dpdns.org/api/opportunities"));
  assert.ok(perps.includes("get_polymarket_perps_funding"));
  assert.ok(perps.includes("@moni73/defi-agent-tools"));
  assert.ok(perps.includes("defi-agent-tools-py"));
  assert.ok(perps.includes("route.monis.dpdns.org"));
  assert.ok(perps.includes("@moni73/swap-widget"));
});

test("README and LICENSE are complete and reference all skills", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "LICENSE")));
  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  for (const skillName of EXPECTED_SKILLS) {
    assert.ok(readme.includes(`skills/${skillName}/SKILL.md`), `README missing ${skillName}`);
  }
  assert.ok(readme.includes("Claude Code"));
  assert.ok(readme.includes("Codex"));
  assert.ok(readme.includes("Cursor"));
  assert.ok(readme.includes("node --test test/validate-skills.mjs"));
});

const SKIP_LIVE = process.env.SKIP_LIVE === "1";

test("live smoke: Polymarket Sharp builder config & MCP tools", { skip: SKIP_LIVE }, async () => {
  const cfgRes = await fetch("https://sharp.monis.dpdns.org/api/builder/config");
  assert.equal(cfgRes.status, 200);
  const cfg = await cfgRes.json();
  assert.equal(cfg.ok, true);
  assert.equal(cfg.builderCodeActive, true);
  assert.equal(cfg.takerFeeBps, 15);
  assert.equal(cfg.makerFeeBps, 5);
  assert.equal(
    cfg.builderCode,
    "0xa5fb30003b1d2a747f6bfe19a75976b0ef9641641d351e20ee205c81adad1a88"
  );

  const mcpRes = await fetch("https://sharp.monis.dpdns.org/mcp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  assert.equal(mcpRes.status, 200);
  const mcp = await mcpRes.json();
  const names = new Set((mcp.result?.tools || []).map((t) => t.name));
  for (const required of [
    "sharp_scan_whales",
    "sharp_scan_clusters",
    "sharp_scan_uma_disputes",
    "sharp_orderbook_sizing",
    "sharp_build_clob_v2_order",
  ]) {
    assert.ok(names.has(required), `sharp /mcp missing tool ${required}`);
  }
});

test("live smoke: AgentRoute fees & MCP tools", { skip: SKIP_LIVE }, async () => {
  const feeRes = await fetch("https://route.monis.dpdns.org/api/fees");
  assert.equal(feeRes.status, 200);
  const fees = await feeRes.json();
  assert.equal(fees.ok, true);
  assert.equal(fees.evm?.bps, 20);

  const mcpRes = await fetch("https://route.monis.dpdns.org/mcp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  assert.equal(mcpRes.status, 200);
  const mcp = await mcpRes.json();
  const names = new Set((mcp.result?.tools || []).map((t) => t.name));
  for (const required of [
    "list_supported_chains",
    "get_swap_quote",
    "build_swap_transaction",
    "list_bridge_chains",
    "get_cross_chain_bridge_quote",
    "get_mev_protected_quote",
  ]) {
    assert.ok(names.has(required), `route /mcp missing tool ${required}`);
  }
});

test("live smoke: Solana Rug Shield health & USDC safety check", { skip: SKIP_LIVE }, async () => {
  const healthRes = await fetch("https://swap.monis.dpdns.org/api/health");
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.ok, true);
  assert.equal(health.referral?.configured, true);
  assert.equal(health.referral?.feeBps, 50);
  assert.equal(health.referral?.netBps, 40);

  const safetyRes = await fetch(
    "https://swap.monis.dpdns.org/api/safety?mint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
  );
  assert.equal(safetyRes.status, 200);
  const safety = await safetyRes.json();
  assert.equal(safety.mint?.address, "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
  assert.ok(["SAFE", "CAUTION", "DANGER"].includes(safety.verdict));
  assert.equal(typeof safety.score, "number");
});

test("live smoke: Polymarket Perps Funding API & MCP tools", { skip: SKIP_LIVE }, async () => {
  const perpsRes = await fetch("https://funding.monis.dpdns.org/api/polymarket-perps?limit=3");
  assert.equal(perpsRes.status, 200);
  const perps = await perpsRes.json();
  assert.equal(perps.ok, true);
  assert.equal(perps.venue, "polymarket_perps");
  assert.ok(typeof perps.totalMarkets === "number" && perps.totalMarkets >= 50);
  assert.ok(Array.isArray(perps.markets) && perps.markets.length > 0);

  const mcpRes = await fetch("https://funding.monis.dpdns.org/mcp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  assert.equal(mcpRes.status, 200);
  const mcp = await mcpRes.json();
  const names = new Set((mcp.result?.tools || []).map((t) => t.name));
  for (const required of ["get_polymarket_perps_funding", "get_top_funding_arbs"]) {
    assert.ok(names.has(required), `funding /mcp missing tool ${required}`);
  }
});

test("live smoke: Sharp & FundingRadar JSON Feed 1.1 endpoints", { skip: SKIP_LIVE }, async () => {
  for (const feedUrl of [
    "https://sharp.monis.dpdns.org/feed.json",
    "https://funding.monis.dpdns.org/feed.json",
  ]) {
    const res = await fetch(feedUrl, {
      headers: { Accept: "application/feed+json, application/json" },
    });
    assert.equal(res.status, 200, `${feedUrl} should return HTTP 200`);
    const feed = await res.json();
    assert.equal(
      feed.version,
      "https://jsonfeed.org/version/1.1",
      `${feedUrl} should conform to JSON Feed 1.1`
    );
    assert.ok(Array.isArray(feed.items) && feed.items.length >= 1, `${feedUrl} should contain >= 1 item`);
  }
});
