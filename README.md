# QED Verify — Cryptographic Pre-Commit Verifier, Toxic-Flow Shield & Base Mainnet x402 Signal Mesh

Zero-dependency MIT verifier and bot adapter for the **PhysMat Lab · QED Verifiable Signal & Pareto RFQ Mesh**, served globally on **`https://api.physmatlab.com/qed`** (official **x402 v1** Base Mainnet USDC via PayAI Facilitator).

[![Live x402 Manifest](https://img.shields.io/badge/x402-Base%20Mainnet%20USDC-0052FF)](https://api.physmatlab.com/.well-known/x402.json)
[![Live QED Dashboard](https://img.shields.io/badge/Dashboard-Live%20Telemetry-00E5A0)](https://api.physmatlab.com/qed/)
[![PhysMat Lab Portal](https://img.shields.io/badge/Portal-physmatlab.com-E5C185)](https://physmatlab.com/mcp.html#x402-qed)

## 10-Second Quickstart (Free Delayed Samples + x402 Discovery)

```bash
# 1. Official x402 v1 Bazaar manifest (Base Mainnet USDC, PayAI EIP-3009 gasless + direct tx_hash)
curl -sS https://api.physmatlab.com/.well-known/x402.json | jq .

# 2. Try ALL 5 live delayed sanitized samples free (HTTP 200, zero auth)
curl -sS https://api.physmatlab.com/qed/v1/sample/tomo | jq .
curl -sS https://api.physmatlab.com/qed/v1/sample/magnet | jq .
curl -sS https://api.physmatlab.com/qed/v1/sample/funding | jq .
curl -sS https://api.physmatlab.com/qed/v1/sample/sports | jq .
curl -sS https://api.physmatlab.com/qed/v1/sample/security | jq .

# 3. Free cryptographic pre-commit verification & $1M L2 slippage audit
curl -sS https://api.physmatlab.com/qed/v1/qed/verify | jq .

# 4. Run offline zero-dependency 1-bit tamper verification locally (Node.js >= 18)
node verify_qed.mjs
```

## Live Branded Production Endpoints (`https://api.physmatlab.com`)

| Endpoint | Cost | Purpose |
| :--- | :--- | :--- |
| `GET /.well-known/x402.json` | **Free** | Official x402 v1 Bazaar discovery manifest (all 5 QED feeds + Remote MCP) |
| `GET /qed/` | **Free** | Live read-only QED Dashboard (BTC+ETH anchors, L2 slippage table, 4-class tomography) |
| `GET /qed/v1/qed/verify` | **Free** | Real-time SHA-256 pre-commit integrity & 1-bit tamper audit |
| `GET /qed/v1/rfq/open` | **Free** | Live Pareto RFQ open intents for external solver/arbitrage bots |
| `POST /qed/v1/rfq/bid` | **Free** | Submit solver bids against open intents |
| `GET /qed/v1/sample/{tomo,magnet,funding,sports,security}` | **Free** | 5 delayed coarse sanitized previews (try before paying) |
| `GET /qed/v1/tomo/regime` | **$0.05 USDC** | Real-time 4-class adversarial orderflow tomography & toxic-flow regime |
| `GET /qed/v1/flow/magnet` | **$0.10 USDC** | Real-time volume-clock magnet execution routing & $1M depth slippage |
| `GET /qed/v1/funding/safe` | **$0.05 USDC** | Cross-venue funding carry radar with basis-decouple trap filtering |
| `GET /qed/v1/sports/maker` | **$0.05 USDC** | Prediction-market sports maker spread & dynamic taker-fee edge radar |
| `GET /qed/v1/security/deep` | **$0.25 USDC** | Deep-water ZK/VM/Compiler/L1-L2 public security bounty directory radar |
| `POST /mcp` | **Free / $0.05** | 13-tool Streamable HTTP MCP gateway (code-ratchet, traceback slim, GPU roofline) |

## Payment Protocol (Base Mainnet USDC · Dual-Mode Fail-Closed)

- **Standard**: `x402Version: 1` (`scheme: "exact"`, `network: "base"` / `eip155:8453`)
- **Facilitator**: `https://facilitator.payai.network` (gasless EIP-3009 `X-PAYMENT` / `PAYMENT-SIGNATURE`)
- **Direct On-Chain Fallback**: `X-PAYMENT-RECEIPT: 0x<base_tx_hash>` verified directly against Base Mainnet USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) to Treasury `0x7dF40EBE039ceE520ee17061c8d3DD4c80DC774a` with atomic anti-replay protection.

## Interactive Browser Sandbox & Full PhysMat Lab Suite

- Interactive x402 + MCP Live Sandbox: https://physmatlab.com/mcp.html#x402-qed
- Open-Source AI Coding Guardrails & GPU Probes: https://github.com/physmat-lab
- Commercial Licensing & Enterprise Inquiries: `licensing@physmatlab.com`