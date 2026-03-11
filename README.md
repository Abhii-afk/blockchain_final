
# Parametric Insurance DApp

A decentralized parametric insurance platform built on Ethereum. Users can purchase insurance policies that automatically trigger payouts based on predefined conditions, simulated via a mock oracle for demo purposes.

## Overview

This DApp demonstrates the complete parametric insurance flow:
- Users purchase policies by paying a premium
- Admin simulates oracle data to trigger policies when conditions are met
- Users execute payouts for triggered policies
- All transactions are transparent and verifiable on-chain

**Tech Stack:**
- Smart Contracts: Solidity ^0.8.20, OpenZeppelin
- Backend: Hardhat, Ethers.js, TypeScript
- Frontend: React, Vite, Tailwind CSS
- Network: Sepolia Testnet

## Smart Contracts

### PolicyTreasury.sol
Main contract managing insurance policies with:
- Policy purchase with customizable threshold, payout, and duration
- Policy triggering (owner-only)
- Automated payout execution
- Emergency withdrawal and pause controls

### MockOracle.sol
Simulates Chainlink oracle for demo purposes:
- Triggers policies based on simulated data
- Owner-only access for demo control

---

## Quick Start

### Prerequisites
- Node.js v18+
- MetaMask browser extension
- Sepolia testnet ETH ([get from faucet](https://sepoliafaucet.com/))

### 1. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Compile Contracts

```bash
npx hardhat compile
```

### 3. Run Tests

```bash
npx hardhat test
```

### 4. Deploy to Sepolia

Create `.env` file in root:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key (optional)
```

Deploy contracts:
```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

Save the deployed contract addresses from the output.

### 5. Configure Frontend

Update `frontend/src/App.tsx` (or use `App.example.tsx` as template):
```typescript
const POLICY_TREASURY_ADDRESS = '0x...'; // Your deployed address
const MOCK_ORACLE_ADDRESS = '0x...';     // Your deployed address
```

Add contract ABIs to `frontend/src/abis/`:
- Copy `artifacts/contracts/PolicyTreasury.sol/PolicyTreasury.json` 
- Copy `artifacts/contracts/MockOracle.sol/MockOracle.json`

### 6. Run Frontend

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

## Run locally (development)

For local development (recommended): start a Hardhat node, deploy contracts to it, then run the frontend.

1. Start a local Hardhat node (keep this terminal open):

```bash
npx hardhat node
```

2. Deploy contracts to the running local node (saves addresses and ABIs to `frontend/src`):

```bash
npx hardhat run --network localhost scripts/deploy.ts
```

3. Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

4. Connect MetaMask to Localhost 8545 (`http://127.0.0.1:8545`) and use one of the Hardhat accounts shown in the node output.

Notes:
- If you restart the Hardhat node, re-run the deploy step so `frontend/src/contracts/contract-addresses.json` matches the running chain.
- If you see RPC errors in the browser (rate limits or missing revert data), ensure MetaMask is pointed to the local node and refresh the app.

Recent changes in this repo:
- Fixed a duplicate-toast id generation collision in `frontend/src/components/Toast.tsx`.
- Deployed contracts to local Hardhat node and saved ABIs/addresses under `frontend/src`.


---

## Demo Instructions

### Step 1: Connect Wallet
1. Click "Connect Wallet" button
2. Approve MetaMask connection
3. Ensure you're on Sepolia testnet

### Step 2: Buy Policy
1. Fill in the form:
   - **Threshold**: Trigger value (e.g., 30 for temperature)
   - **Payout**: Amount to receive if triggered (e.g., 0.1 ETH)
   - **Duration**: Policy validity in days (e.g., 30)
   - **Premium**: Amount to pay now (e.g., 0.01 ETH)
2. Click "Buy Policy"
3. Confirm transaction in MetaMask
4. Wait for confirmation (toast notification appears)
5. Policy appears in "My Policies" list with "Active" status

### Step 3: Trigger Policy (Admin Only)
1. Switch to contract owner account in MetaMask
2. Admin Panel appears (purple section)
3. Enter Policy ID (starts from 0)
4. Click "Trigger Policy"
5. Confirm transaction in MetaMask
6. Policy status changes to "Triggered"

### Step 4: Execute Payout
1. Switch back to policy holder account
2. Click "Refresh" in Policy List
3. Policy shows "Triggered" status
4. Click "Execute Payout" (if implemented) or call `executePayout(policyId)` directly
5. Confirm transaction in MetaMask
6. Receive payout to your wallet
7. Policy status changes to "Settled"

---

## Project Structure

```
├── contracts/
│   ├── PolicyTreasury.sol    # Main insurance contract
│   └── MockOracle.sol         # Oracle simulator
├── frontend/
│   └── src/
│       ├── components/        # React components
│       ├── abis/             # Contract ABIs
│       └── App.tsx           # Main app
├── scripts/
│   └── deploy.ts             # Deployment script
├── test/                     # Contract tests
└── hardhat.config.ts         # Hardhat configuration
```

## Key Features

- **Secure**: Uses OpenZeppelin's battle-tested contracts (Ownable, ReentrancyGuard, Pausable)
- **Transparent**: All policies and payouts are on-chain and verifiable
- **User-Friendly**: Clean React UI with toast notifications
- **Demo-Ready**: Mock oracle for easy demonstration
- **Responsive**: Mobile-friendly Tailwind CSS design

## Verify Contracts (Optional)

```bash
npx hardhat verify --network sepolia <POLICY_TREASURY_ADDRESS>
npx hardhat verify --network sepolia <MOCK_ORACLE_ADDRESS> <POLICY_TREASURY_ADDRESS>
```

---

## License

MIT
