#!/usr/bin/env node
/**
 * Drop-in zero-dependency trading bot / solver adapter (Hummingbot / CCXT / custom arb bots):
 * 1. Polls open Pareto RFQ rebalance intents from /v1/rfq/open
 * 2. Evaluates deterministic spread vs min_edge_bps
 * 3. Submits competitive bids to /v1/rfq/bid (or previews in --dry-run)
 * 4. Demonstrates Base Mainnet x402 USDC payment-header unlock for /v1/tomo/regime
 */
const BASE_URL = process.env.QED_BASE_URL || "https://45-77-147-156.sslip.io";
const BOT_ID = process.env.QED_BOT_ID || "oss_arb_adapter_v1";
const DRY_RUN = process.argv.includes("--dry-run") || !process.argv.includes("--submit");
const BASE_TX_RECEIPT = process.env.X402_BASE_TX_HASH || "";

async function pollRfqAndBid() {
  const res = await fetch(`${BASE_URL}/v1/rfq/open`);
  if (!res.ok) throw new Error(`/v1/rfq/open HTTP ${res.status}`);
  const data = await res.json();
  const intents = data.intents || [];
  console.log(`[bot-adapter] Loaded ${intents.length} open Pareto RFQ intents from ${BASE_URL}`);

  for (const intent of intents) {
    const minEdge = Number(intent.min_edge_bps ?? 0.85);
    const quoteEdge = Number((minEdge + 0.15).toFixed(3));
    const sizeUsd = Math.min(Number(intent.notional_usd || 10000), 25000);
    if (DRY_RUN) {
      console.log(`[DRY-RUN] Would bid on ${intent.intent_id} (${intent.symbol} ${intent.side}) edge=${quoteEdge}bp size=$${sizeUsd}`);
      continue;
    }
    const qs = new URLSearchParams({
      intent_id: intent.intent_id,
      bot_id: BOT_ID,
      price_bps: String(quoteEdge),
      size_usd: String(sizeUsd),
    });
    const bidRes = await fetch(`${BASE_URL}/v1/rfq/bid?${qs.toString()}`);
    const bidJson = await bidRes.json();
    console.log(`[BID] ${intent.intent_id} -> HTTP ${bidRes.status} status=${bidJson.status} bid_id=${bidJson.bid_id || "none"}`);
  }
}

async function fetchToxicRegimeWithX402() {
  const headers = { Accept: "application/json" };
  if (BASE_TX_RECEIPT) headers["X-PAYMENT-RECEIPT"] = BASE_TX_RECEIPT;
  const res = await fetch(`${BASE_URL}/v1/tomo/regime`, { headers });
  const data = await res.json();
  if (res.status === 402) {
    console.log(`[x402] Payment required: send ${data.price_usdc} USDC on Base (${data.usdc_contract}) to ${data.pay_to}, then set X402_BASE_TX_HASH=0x...`);
    return null;
  }
  console.log("[x402] Unlocked live 4-class bot tomography:", JSON.stringify(data).slice(0, 240));
  return data;
}

async function main() {
  await pollRfqAndBid();
  await fetchToxicRegimeWithX402();
}

main().catch((err) => {
  console.error("[bot-adapter] Error:", err.message);
  process.exit(1);
});
