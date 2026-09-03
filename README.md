# Trumore Vehicle Passport

Next.js and TypeScript frontend PoC for a premium, Turkish vehicle-history experience. The UI is intentionally independent from any production Togg system and uses deterministic mock OEM-shaped data.

## Installation

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. The backend default is `http://localhost:4000/api/v1`.

## Routes

- `/` landing page and VIN lookup
- `/lookup` free Passport preview and 10 demo vehicles
- `/passport/[vin]` locked preview, purchase flow, and full report
- `/verify/[vin]` blockchain verification presentation
- `/my-vehicles` seller/buyer garage, native USDC balance, and Circle Faucet link
- `/consent/[vin]` seller consent flow
- `/about` product explanation

## Environment

All required public fields are documented in `.env.example`. WalletConnect and Arc Testnet settings are read from environment variables. Arc native USDC uses 18 decimals and is paid as the transaction `value`; it does not use a token approval or token contract address. Testnet USDC is available from the [Circle Faucet](https://faucet.circle.com). The purchase flow is demo-only: it does not submit a real transaction, charge funds, or grant production access. No private key or Supabase service-role credential belongs in this repository.

## Integration boundaries

`lib/api.ts` keeps the REST boundary explicit. `PassportPreviewDTO` contains only free preview signals and a `premiumLocked` marker; `FullPassportDTO` is a separate entitlement-shaped response. The demo payment modal shows demo wallet connection, an Arc native USDC `value` of `5 * 10^18` base units (18 decimals), confirmation, backend verification, success, and failure states. No ERC-20 approval or payment token contract address is involved. Replace the demo wallet actions with wagmi/viem adapters when the Arc deployment is available.

## Quality

```bash
npm run typecheck
npm run lint
npm run build
```
