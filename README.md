# Staking dApp

Production-ready frontend for a staking contract on Sepolia using React + Vite, TypeScript, and ethers.js.

## Environment

Create a `.env` (or `.env.local`) in the project root:

```
VITE_STAKING_CONTRACT_ADDRESS=0xYourStakingContract
VITE_STAKING_TOKEN_ADDRESS=0xYourErc20Token
VITE_RPC_URL=https://sepolia.infura.io/v3/yourKey
```

## Scripts

- `npm run dev`: start dev server
- `npm run build`: build

## Features

- Wallet connect/disconnect via MetaMask (EIP-1193)
- Network switch to Sepolia
- Approve → Stake gated by allowance
- Withdraw (locked-state aware), Claim, Emergency Withdraw
- Live refresh via contract event subscriptions with 15s fallback polling
- Protocol stats and APR display
- Built with ethers.js v6

## Tests

Add tests for approve+stake flows and event-driven refresh (coming soon).
