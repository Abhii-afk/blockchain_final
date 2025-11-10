# 🚀 Complete Setup Guide - Start Here!

## Prerequisites Check ✅

Before starting, make sure you have:
- ✅ Node.js installed (v18+)
- ✅ MetaMask browser extension installed
- ✅ VS Code or any code editor (optional)

---

## Step-by-Step Commands

### 📁 Step 1: Navigate to Project Directory

Open your terminal/command prompt and go to the project folder:

```bash
cd C:\Users\ABHINAV GAUR\Downloads\parametric-insurance-dapp
```

---

### 🔧 Step 2: Install Dependencies (If Not Done)

Install backend dependencies:
```bash
npm install
```

Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

**Expected output:** "added XXX packages"

---

### ⚙️ Step 3: Compile Smart Contracts

Compile the Solidity contracts:
```bash
npx hardhat compile
```

**Expected output:** 
```
Compiled 6 Solidity files successfully
```

---

### 🧪 Step 4: Run Tests (Optional but Recommended)

Test the contracts to make sure everything works:
```bash
npx hardhat test
```

**Expected output:**
```
  14 passing (663ms)
```

---

### 🌐 Step 5: Start Hardhat Local Blockchain

**Open Terminal 1** and run:
```bash
npx hardhat node
```

**Expected output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
...
```

**⚠️ IMPORTANT:** Keep this terminal running! Don't close it.

---

### 📝 Step 6: Deploy Smart Contracts

**Open Terminal 2** (new terminal window) and run:
```bash
npx hardhat run scripts/deploy.ts --network localhost
```

**Expected output:**
```
Deploying contracts with the account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Account balance: 10000.0 ETH

Deploying PolicyTreasury...
PolicyTreasury deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3

Deploying MockOracle...
MockOracle deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512

✅ Deployment complete!
```

**📋 Copy these addresses!** You'll need them.

---

### 🎨 Step 7: Start Frontend

**In Terminal 2** (or open Terminal 3), run:
```bash
cd frontend
npm run dev
```

**Expected output:**
```
  VITE v5.4.21  ready in 241 ms
  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

**⚠️ IMPORTANT:** Keep this terminal running too!

---

### 🦊 Step 8: Configure MetaMask

#### 8.1: Add Hardhat Network

1. Open MetaMask extension
2. Click network dropdown (top)
3. Click "Add Network" → "Add a network manually"
4. Fill in:
   - **Network Name:** `Hardhat Local`
   - **New RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `31337`
   - **Currency Symbol:** `ETH`
5. Click "Save"

#### 8.2: Import Test Accounts

**Import Account #0 (Owner/Admin):**
1. MetaMask → Click account icon → "Import Account"
2. Paste private key:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
3. Click "Import"
4. Rename to "Admin Account" (optional)

**Import Account #1 (User):**
1. MetaMask → Click account icon → "Import Account"
2. Paste private key:
   ```
   0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
   ```
3. Click "Import"
4. Rename to "User Account" (optional)

---

### 🌐 Step 9: Open the DApp

Open your browser and go to:
```
http://localhost:5173
```

You should see the Parametric Insurance DApp! 🎉

---

## 🎯 Testing the Complete Flow

### Test 1: Buy a Policy (as User)

1. **Switch to Account #1** (User) in MetaMask
2. Click **"Connect Wallet"** button
3. Approve connection in MetaMask
4. Select insurance type: Click **🌾 Crop**
5. Select trigger: Click **"Extreme Heat"** (35)
6. Enter premium: Type **`0.05`**
7. Click **`1M`** button (30 days)
8. See auto-calculated payout: **~0.54 ETH**
9. Click **"🛡️ Buy Policy"** button
10. **Confirm** transaction in MetaMask
11. Wait for success toast: **"Policy purchased successfully! 🎉"**
12. See your policy in **"My Policies"** section

**✅ Success!** Policy ID: 0

---

### Test 2: Trigger Policy (as Admin)

1. **Switch to Account #0** (Admin) in MetaMask
2. **Admin Panel** should appear (purple section)
3. You'll see toast: **"Admin access granted! 👑"**
4. In Admin Panel, enter Policy ID: **`0`**
5. Click **"⚡ Trigger Policy"** button
6. **Confirm** transaction in MetaMask
7. Wait for success toast: **"Policy triggered successfully!"**

**✅ Success!** Policy is now triggered

---

### Test 3: Execute Payout (as User)

1. **Switch back to Account #1** (User) in MetaMask
2. Click **"🔄 Refresh"** button in Policy List
3. Policy status should show: **"⚡ Triggered"**
4. Click **"✅ Execute Payout"** button
5. **Confirm** transaction in MetaMask
6. Wait for success
7. Check your MetaMask balance - it increased! 💰
8. Policy status changes to: **"✅ Settled"**

**✅ Success!** You received your payout!

---

## 📊 Summary of Running Processes

You should have **3 terminals running**:

```
Terminal 1: npx hardhat node          (Blockchain)
Terminal 2: (closed after deploy)     (Deployment - one time)
Terminal 3: cd frontend && npm run dev (Frontend)
```

**Browser:** http://localhost:5173

---

## 🔄 If You Need to Restart

### Restart Everything:
```bash
# Terminal 1: Stop Hardhat (Ctrl+C), then:
npx hardhat node

# Terminal 2: Redeploy contracts
npx hardhat run scripts/deploy.ts --network localhost

# Terminal 3: Stop frontend (Ctrl+C), then:
cd frontend
npm run dev

# Browser: Hard refresh (Ctrl+Shift+R)
```

### Reset MetaMask (if transactions stuck):
1. MetaMask → Settings → Advanced
2. Click "Reset Account"
3. Confirm

---

## 🆘 Common Issues

### "Cannot connect to network"
- ✅ Check Terminal 1 is running (`npx hardhat node`)
- ✅ MetaMask is on "Hardhat Local" network
- ✅ RPC URL is `http://127.0.0.1:8545`

### "Contract not deployed"
- ✅ Run deployment: `npx hardhat run scripts/deploy.ts --network localhost`
- ✅ Check Terminal 1 for deployment logs

### "Admin Panel not showing"
- ✅ Switch to Account #0 in MetaMask
- ✅ This is the owner account

### "Transaction failed"
- ✅ Check you have enough ETH
- ✅ Check you're on correct account
- ✅ Check browser console (F12) for errors

---

## 📞 Quick Reference

### Contract Addresses (after deployment):
```
PolicyTreasury: 0x5FbDB2315678afecb367f032d93F642f64180aa3
MockOracle:     0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

### Test Accounts:
```
Account #0 (Admin): 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Account #1 (User):  0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

### URLs:
```
Frontend:  http://localhost:5173
Blockchain: http://127.0.0.1:8545
```

---

## ✅ Checklist

Before testing, make sure:
- [ ] Terminal 1 running: `npx hardhat node`
- [ ] Contracts deployed: `npx hardhat run scripts/deploy.ts --network localhost`
- [ ] Terminal 3 running: `cd frontend && npm run dev`
- [ ] MetaMask configured with Hardhat Local network
- [ ] Account #0 and #1 imported in MetaMask
- [ ] Browser open at http://localhost:5173
- [ ] Wallet connected

---

**🎉 You're all set! Start testing the DApp!**

If you encounter any issues, check the TROUBLESHOOTING.md file or the browser console (F12).
