# ✅ Everything is Running!

## Current Status

✅ **Hardhat Node:** Running on http://127.0.0.1:8545
✅ **Contracts Deployed:**
   - PolicyTreasury: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
   - MockOracle: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`
✅ **Frontend:** Running on http://localhost:5173

---

## 🌐 Open the DApp

**Just open your browser and go to:**
```
http://localhost:5173
```

---

## 🦊 MetaMask Setup (If Not Done)

### 1. Add Hardhat Network

In MetaMask:
1. Click network dropdown
2. Add Network → Add manually
3. Fill in:
   - **Network Name:** `Hardhat Local`
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `31337`
   - **Symbol:** `ETH`
4. Save

### 2. Import Test Accounts

**Admin Account (for triggering policies):**
1. MetaMask → Import Account
2. Paste private key:
```
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

**User Account (for buying policies):**
1. MetaMask → Import Account
2. Paste private key:
```
0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```

---

## 🎯 How to Test

### 1. Buy Policy (User Account)
- Switch to User Account in MetaMask
- Connect wallet
- Premium: `0.05`
- Click `1M` button
- Buy Policy

### 2. Trigger Policy (Admin Account)
- Switch to Admin Account in MetaMask
- Enter Policy ID: `0`
- Trigger Policy

### 3. Execute Payout (User Account)
- Switch back to User Account
- Click Refresh
- Execute Payout

---

## 🔄 If You Need to Restart

Everything is already running! But if you close VS Code or terminals:

### In VS Code Terminal:

**Terminal 1 - Start Blockchain:**
```bash
npx hardhat node
```

**Terminal 2 - Deploy Contracts:**
```bash
npx hardhat run scripts/deploy.ts --network localhost
```

**Terminal 3 - Start Frontend:**
```bash
cd frontend
npm run dev
```

---

## 💡 Important Notes

### Path with Space Issue
Your username has a space: "ABHINAV GAUR"

Always use quotes when using `cd`:
```bash
cd "C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp"
```

### Port Already in Use
If you see "EADDRINUSE" error, it means something is already running on that port.

**Solution:** I already stopped and restarted everything for you!

---

## 📞 Quick Reference

### URLs:
```
Frontend:   http://localhost:5173
Blockchain: http://127.0.0.1:8545
```

### Accounts:
```
Admin:  0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
User:   0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

### Private Keys:
```
Admin:  0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
User:   0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```

---

## ✅ You're Ready!

Just open http://localhost:5173 in your browser and start testing! 🎉
