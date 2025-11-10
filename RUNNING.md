# Parametric Insurance DApp - Running Successfully! 🎉

## Current Status

✅ **Smart Contracts Compiled**
- PolicyTreasury.sol
- MockOracle.sol

✅ **Tests Passing**
- 14/14 tests passing

✅ **Local Hardhat Node Running**
- Network: http://127.0.0.1:8545
- Chain ID: 31337

✅ **Contracts Deployed**
- PolicyTreasury: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- MockOracle: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

✅ **Frontend Running**
- URL: http://localhost:5173/
- React + Vite + Tailwind CSS

---

## How to Use the DApp

### 1. Configure MetaMask

Add the local Hardhat network to MetaMask:
- **Network Name:** Hardhat Local
- **RPC URL:** http://127.0.0.1:8545
- **Chain ID:** 31337
- **Currency Symbol:** ETH

### 2. Import Test Accounts

Import these accounts into MetaMask using their private keys:

**Account #0 (Owner/Admin):**
- Address: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- Private Key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

**Account #1 (User):**
- Address: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
- Private Key: `0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d`

### 3. Demo Flow

#### Step 1: Connect Wallet
1. Open http://localhost:5173/ in your browser
2. Click "Connect Wallet"
3. Approve the connection in MetaMask

#### Step 2: Buy a Policy (as User)
1. Switch to Account #1 in MetaMask
2. Fill in the form:
   - **Threshold:** 30 (e.g., temperature threshold)
   - **Payout:** 0.1 (ETH to receive if triggered)
   - **Duration:** 30 (days)
   - **Premium:** 0.01 (ETH to pay now)
3. Click "Buy Policy"
4. Confirm transaction in MetaMask
5. Wait for success notification
6. Policy appears in "My Policies" with "Active" status

#### Step 3: Trigger Policy (as Admin)
1. Switch to Account #0 (Owner) in MetaMask
2. Admin Panel appears (purple section)
3. Enter Policy ID: `0`
4. Click "Trigger Policy"
5. Confirm transaction in MetaMask
6. Success notification appears

#### Step 4: Execute Payout (as User)
1. Switch back to Account #1 in MetaMask
2. Click "Refresh" in Policy List
3. Policy status shows "Triggered"
4. Call `executePayout(0)` function directly or add a button in the UI
5. Receive 0.1 ETH payout
6. Policy status changes to "Settled"

---

## Running Processes

### Terminal 1: Hardhat Node
```bash
npx hardhat node
```
Status: ✅ Running

### Terminal 2: Frontend Dev Server
```bash
cd frontend
npm run dev
```
Status: ✅ Running on http://localhost:5173/

---

## Quick Commands

### Compile Contracts
```bash
npx hardhat compile
```

### Run Tests
```bash
npx hardhat test
```

### Deploy to Local Network
```bash
npx hardhat run scripts/deploy.ts --network localhost
```

### Deploy to Sepolia
```bash
# First, set up .env file with SEPOLIA_RPC_URL and PRIVATE_KEY
npx hardhat run scripts/deploy.ts --network sepolia
```

---

## Project Structure

```
parametric-insurance-dapp/
├── contracts/
│   ├── PolicyTreasury.sol      # Main insurance contract
│   └── MockOracle.sol           # Oracle simulator
├── frontend/
│   └── src/
│       ├── components/          # React components
│       │   ├── ConnectWalletButton.tsx
│       │   ├── BuyPolicyForm.tsx
│       │   ├── PolicyList.tsx
│       │   ├── AdminPanel.tsx
│       │   └── Toast.tsx
│       ├── abis/                # Contract ABIs
│       ├── contracts/           # Contract addresses
│       └── App.tsx              # Main app
├── scripts/
│   └── deploy.ts                # Deployment script
├── test/
│   └── PolicyTreasury.test.ts   # Contract tests
└── README.md                    # Full documentation
```

---

## Features Implemented

### Smart Contracts
- ✅ PolicyTreasury with Ownable, ReentrancyGuard, Pausable
- ✅ Policy struct with all required fields
- ✅ buyPolicy() function
- ✅ triggerPolicy() function (owner-only)
- ✅ executePayout() function with reentrancy protection
- ✅ emergencyWithdraw() function
- ✅ pause/unpause controls
- ✅ All events (PolicyPurchased, PolicyTriggered, PayoutExecuted)
- ✅ MockOracle for demo purposes

### Frontend
- ✅ Wallet connection with MetaMask
- ✅ Buy policy form with validation
- ✅ Policy list with status display
- ✅ Admin panel for triggering policies
- ✅ Toast notifications for success/error
- ✅ Responsive Tailwind CSS design
- ✅ Real-time policy updates

---

## Next Steps

To deploy to Sepolia testnet:

1. Get Sepolia ETH from a faucet: https://sepoliafaucet.com/
2. Create `.env` file with your credentials
3. Run: `npx hardhat run scripts/deploy.ts --network sepolia`
4. Update frontend with new contract addresses
5. Switch MetaMask to Sepolia network

---

## Troubleshooting

### MetaMask Issues
- Make sure you're on the correct network (Hardhat Local or Sepolia)
- Reset account in MetaMask if transactions are stuck
- Clear browser cache if connection issues persist

### Contract Issues
- Ensure Hardhat node is running
- Check contract addresses match in frontend
- Verify you have enough ETH for gas fees

### Frontend Issues
- Clear browser cache and reload
- Check browser console for errors
- Ensure contract ABIs are in `frontend/src/abis/`

---

**Status:** All systems operational! 🚀
