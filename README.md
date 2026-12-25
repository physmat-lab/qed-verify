# QED Verify — Cryptographic Pre-Commitment, Toxic-Flow Shield & Base x402 RFQ Client

[![Live QED Dashboard](https://img.shields.io/badge/Live%20QED%20Dashboard-HTTPS-00d4aa)](https://45-77-147-156.sslip.io/)
[![x402 Protocol](https://img.shields.io/badge/Payment-x402%20Base%20USDC-0052ff)](https://45-77-147-156.sslip.io/openapi.json)
[![MCP Ready](https://img.shields.io/badge/AI%20Agents-MCP%20%2B%20llms.txt-7c3aed)](https://45-77-147-156.sslip.io/.well-known/mcp.json)

Zero-dependency open-source verification CLI, AI-agent MCP configuration, and trading-bot adapter for the live **QED Sovereign Alpha** cryptographic telemetry, toxic-flow tomography, and Pareto RFQ gateway.

> **Disclaimer**: Pure open-source verification software and machine-readable market microstructure telemetry. Not investment advice; no custody, no token issuance, no guaranteed returns.

---

## Live Public Endpoints (HTTPS, Zero API-Key Friction)

| Endpoint | Cost | Purpose |
|---|---|---|
| `GET https://45-77-147-156.sslip.io/` | **Free** | Live read-only QED Dashboard (BTC+ETH block anchors, L2 slippage table, 4-class bot tomography) |
| `GET https://45-77-147-156.sslip.io/v1/qed/verify` | **Free** | Cryptographic `code_hash`, BTC+ETH dual-chain anchors, L2 `$10k/$100k/$1M` slippage & 1-bit tamper audit |
| `GET https://45-77-147-156.sslip.io/v1/rfq/open` | **Free** | Active Pareto-band rebalance RFQ intents on deep pools (`BTC`, `ETH`, `SOL`, `XRP`) |
| `POST / GET https://45-77-147-156.sslip.io/v1/rfq/bid` | **Free** | Deterministic bot bid submission for external arbitrageurs & solvers |
| `GET https://45-77-147-156.sslip.io/llms.txt` | **Free** | Machine-readable index for autonomous AI agents |
| `GET https://45-77-147-156.sslip.io/openapi.json` | **Free** | OpenAPI 3.1.0 schema |
| `GET https://45-77-147-156.sslip.io/.well-known/mcp.json` | **Free** | MCP tool discovery manifest |
| `GET https://45-77-147-156.sslip.io/v1/tomo/regime` | `0.05 USDC` (Base) | Real-time 4-class wallet tomography (`A_Arb / B_Copy / C_Toxic / D_Maker`) & toxic-flow shield state |
| `GET https://45-77-147-156.sslip.io/v1/flow/magnet` | `0.10 USDC` (Base) | Calibrated Pareto Maker magnet state & volume-clock liquidity telemetry |

**Base Mainnet x402 Payment Spec (`x402-usdc-base-v1`)**:
- Network: Base Mainnet (`chain_id: 8453`)
- Asset: USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- Recipient: `0x7dF40EBE039ceE520ee17061c8d3DD4c80DC774a`
- Verification: Fail-closed live Base RPC `eth_getTransactionReceipt` + ERC-20 `Transfer` log check + anti-replay spent-tx ledger.

---

## Quick Start (Zero Dependencies, Node.js 18+)

```bash
node verify_qed.mjs
node adapters/bot_shield_rfq_client.mjs --dry-run
```

## Empirical Microstructure & Multi-Core Benchmarks

1. **Why naive Maker quoting bleeds**: Across a 47,997-event Hyperliquid mainnet stream, bare Post-Only quoting suffered `-0.742 bp/trade` due to `4.4%–10.5%` informed toxic flow (`c_adv_5s = 1.98 bp`).
2. **Real-time 4-class wallet tomography + Toxic Shield**: Online 8-dimensional behavioral wallet clustering (`74.88%` OOS direction accuracy on 1h stream, `71.07%` on live mainnet capture) cuts 5s adverse selection by `51.2%–54.5%` and flips Maker net edge positive (`+0.093 bp` to `+1.511 bp` on calibrated Pareto arb-magnet fills).
3. **Zero-lookahead orthogonal multi-core benchmark (`max|dw| = 0.000000`)**: Under 5x future-data perturbation verification, the 6-core orthogonal ensemble (max pairwise daily correlation `+0.23`) achieves **`Sh = 3.79 / CAGR = 48.1% / MaxDD = 3.88%`** at conservative `0.75 bp` 1-way fees (`50C 2Y`), rising to **`Sh = 4.01 / CAGR = 51.6%`** with empirically measured Pareto Post-Only execution (and **`Sh = 3.05–3.27`** even under strict zero-net-exposure dollar neutrality; `4/4` positive calendar years on `20C 4Y` with `Sh = 2.06 / MaxDD = 9.21%`).
4. **Zero-hindsight cryptographic audit**: Every rolling cycle anchors dual-chain BTC + ETH block hashes alongside real `$10k / $100k / $1M` L2 VWAP slippage bounds.

## License
MIT