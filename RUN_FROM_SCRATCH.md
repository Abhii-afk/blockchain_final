# 🚀 Run From Scratch - Fresh Start

## Complete Commands to Run the Project

Follow these commands in order. Each command is explained.

---

## 📂 Step 1: Open Project Folder

Open Command Prompt or PowerShell and navigate to your project:

```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp
```

---

## 📦 Step 2: Install All Dependencies

### Install Backend Dependencies:
```bash
npm install
```
**Wait for:** "added XXX packages"

### Install Frontend Dependencies:
```bash
cd frontend
npm install
cd ..
```
**Wait for:** "added XXX packages"

---

## 🔨 Step 3: Compile Smart Contracts

```bash
npx hardhat compile
```

**Expected Output:**
```
Compiled 6 Solidity files successfully (evm target: paris).
```

---

## 🧪 Step 4: Run Tests (Optional)

```bash
npx hardhat test
```

**Expected Output:**
```
  14 passing (663ms)
```

---

## 🌐 Step 5: Start Hardhat Blockchain

**Open NEW Terminal/Command Prompt (Terminal 1):**

```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp
npx hardhat node
```

**Expected Output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```

**⚠️ LEAVE THIS RUNNING! Don't close this terminal.**

---

## 📝 Step 6: Deploy Contracts

**Open ANOTHER NEW Terminal/Command Prompt (Terminal 2):**

```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp
npx hardhat run scripts/deploy.ts --network localhost
```

**Expected Output:**
```
Deploying contracts with the account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Account balance: 10000.0 ETH

Deploying PolicyTreasury...
PolicyTreasury deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3

Deploying MockOracle...
MockOracle deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512

✅ Deployment complete!
PolicyTreasury: 0x5FbDB2315678afecb367f032d93F642f64180aa3
MockOracle: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

**✅ You can close Terminal 2 now (deployment is done)**

---

## 🎨 Step 7: Start Frontend

**In Terminal 2 (or open Terminal 3):**

```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp\frontend
npm run dev
```

**Expected Output:**
```
  VITE v5.4.21  ready in 241 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**⚠️ LEAVE THIS RUNNING! Don't close this terminal.**

---

## 🦊 Step 8: Configure MetaMask (One-Time Setup)

### 8.1: Add Hardhat Network

1. Open MetaMask extension in browser
2. Click network dropdown at top
3. Click "Add Network"
4. Click "Add a network manually"
5. Fill in these details:

```
Network Name: Hardhat Local
New RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency Symbol: ETH
```

6. Click "Save"
7. Switch to "Hardhat Local" network

### 8.2: Import Test Accounts

**Import Admin Account (Account #0):**
1. Click MetaMask account icon (top right)
2. Click "Import Account"
3. Select "Private Key"
4. Paste this:
```
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```
5. Click "Import"
6. (Optional) Rename to "Admin" by clicking ⋮ → Account details → Edit

**Import User Account (Account #1):**
1. Click MetaMask account icon
2. Click "Import Account"
3. Select "Private Key"
4. Paste this:
```
0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```
5. Click "Import"
6. (Optional) Rename to "User"

---

## 🌐 Step 9: Open the DApp

Open your browser and go to:
```
http://localhost:5173
```

You should see the Parametric Insurance DApp! 🎉

---

## 🎯 Step 10: Test the DApp

### Test 1: Buy Policy (as User)

1. In MetaMask, **switch to Account #1** (User)
2. Click **"Connect Wallet"** on the website
3. Click **"Approve"** in MetaMask popup
4. You should see: "Wallet connected successfully! 🎉"

5. **Fill the form:**
   - Click **🌾** (Crop insurance)
   - Click **"Extreme Heat"** (35)
   - Type Premium: **0.05**
   - Click **1M** button (30 days)
   - See Payout: ~0.54 ETH

6. Click **"🛡️ Buy Policy"** button
7. Click **"Confirm"** in MetaMask
8. Wait for success message
9. See your policy in "My Policies" section

**✅ Policy Created! ID: 0**

---

### Test 2: Trigger Policy (as Admin)

1. In MetaMask, **switch to Account #0** (Admin)
2. You should see: "Admin access granted! 👑"
3. **Admin Panel** appears (purple section)

4. **Trigger the policy:**
   - Enter Policy ID: **0**
   - Click **"⚡ Trigger Policy"**
   - Click **"Confirm"** in MetaMask
   - Wait for success message

**✅ Policy Triggered!**

---

### Test 3: Execute Payout (as User)

1. In MetaMask, **switch back to Account #1** (User)
2. Click **"🔄 Refresh"** button in Policy List
3. Policy status shows: **"⚡ Triggered"**
4. Click **"✅ Execute Payout"** button
5. Click **"Confirm"** in MetaMask
6. Wait for success
7. Check MetaMask - your balance increased! 💰
8. Policy status: **"✅ Settled"**

**✅ Payout Received!**

---

## 📊 Summary - What Should Be Running

After setup, you should have:

### Terminal 1 (Keep Running):
```bash
npx hardhat node
```
**Status:** Shows blockchain activity

### Terminal 2/3 (Keep Running):
```bash
cd frontend
npm run dev
```
**Status:** Shows "Local: http://localhost:5173/"

### Browser:
```
http://localhost:5173
```
**Status:** DApp is open and working

---

## 🔄 If You Need to Restart Later

### Stop Everything:
1. Terminal 1: Press **Ctrl+C** (stops Hardhat)
2. Terminal 2/3: Press **Ctrl+C** (stops frontend)
3. Close browser

### Start Again:

**Terminal 1:**
```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp
npx hardhat node
```

**Terminal 2:**
```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp
npx hardhat run scripts/deploy.ts --network localhost
```

**Terminal 3:**
```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp\frontend
npm run dev
```

**Browser:**
```
http://localhost:5173
```

**MetaMask:**
- Reset accounts if needed: Settings → Advanced → Reset Account

---

## 🆘 Troubleshooting

### "Port 8545 already in use"
```bash
# Kill the process using port 8545
netstat -ano | findstr :8545
taskkill /PID <PID_NUMBER> /F

# Then start Hardhat again
npx hardhat node
```

### "Port 5173 already in use"
```bash
# Kill the process using port 5173
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F

# Then start frontend again
cd frontend
npm run dev
```

### "Cannot connect to MetaMask"
1. Make sure MetaMask is installed
2. Make sure you're on "Hardhat Local" network
3. Refresh the page (Ctrl+R)

### "Transaction failed"
1. Check you're on the correct account
2. Check you have enough ETH
3. Reset MetaMask account: Settings → Advanced → Reset Account
4. Try again

---

## ✅ Quick Checklist

Before testing, verify:
- [ ] Terminal 1 running: `npx hardhat node`
- [ ] Contracts deployed (ran deploy command)
- [ ] Terminal 2/3 running: `npm run dev` in frontend folder
- [ ] MetaMask has "Hardhat Local" network
- [ ] Account #0 and #1 imported in MetaMask
- [ ] Browser open at http://localhost:5173
- [ ] Wallet connected

---

## 📞 Quick Reference

### Commands:
```bash
# Start blockchain
npx hardhat node

# Deploy contracts
npx hardhat run scripts/deploy.ts --network localhost

# Start frontend
cd frontend && npm run dev

# Run tests
npx hardhat test

# Compile contracts
npx hardhat compile
```

### URLs:
```
Frontend: http://localhost:5173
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

**🎉 That's it! You're ready to run the complete DApp!**

Follow the steps in order, and you'll have everything running smoothly.
