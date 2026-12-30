# GIWA PUMP

A GIWA Sepolia memecoin launchpad interface powered by the Ammora TypeScript SDK.

## Stack

- React + TypeScript + Vite
- `@ammora-protocol/sdk@0.4.4`
- GIWA Sepolia, chain ID `91342`

## Local setup

```bash
npm install
npm run dev
```

Create and trade only on GIWA Sepolia while testing. The app keeps trade requests in preview until the operator explicitly continues.

## Builder Program

Builder information and launchpad requirements are available at [ammora.org/builders](https://ammora.org/builders#launchpad-builder).

The project is configured as **GIWA PUMP** with a preferred owner fee of **1.5%**.

## Safety

This is testnet software. Never put private keys in source code or environment variables shipped to the browser. Review every wallet request before signing.
