# Troubleshooting Guide 🔧

## Common Issues & Solutions

### ❌ "Policy ID" Confusion

**Problem:** User tries to enter Policy ID when buying a policy

**Solution:** 
- **Policy ID is NOT needed when buying!**
- Policy ID is auto-generated (starts from 0)
- Only use Policy ID in Admin Panel to trigger existing policies

**Correct Flow:**
```
1. Buy Policy → No ID needed (system creates ID: 0)
2. Trigger Policy (Admin) → Enter ID: 0
3. Execute Payout → Click button on policy card
```

---

### ❌ "Please enter valid premium and duration"

**Problem:** Form validation error

**Solution:**
- Enter Premium: e.g., `0.05` (not 0 or empty)
- Enter Duration: e.g., `30` (or click 1M button)
- Both fields are required

---

### ❌ "MetaMask not installed"

**Problem:** MetaMask extension not detected

**Solution:**
1. Install MetaMask: https://metamask.io/
2. Refresh the page
3. Click "Connect Wallet"

---

### ❌ "Please connect your wallet first"

**Problem:** Wallet not connected

**Solution:**
1. Click "Connect Wallet" button in header
2. Approve connection in MetaMask popup
3. Try buying policy again

---

### ❌ "Insufficient balance"

**Problem:** Not enough ETH in wallet

**Solution:**
1. Check your balance in MetaMask
2. For Hardhat Local:
   - Import test account with private key
   - Test accounts have 10,000 ETH
3. For Sepolia:
   - Get test ETH from faucet: https://sepoliafaucet.com/

---

### ❌ "Transaction rejected by user"

**Problem:** User clicked "Reject" in MetaMask

**Solution:**
- Click "Buy Policy" again
- Click "Confirm" in MetaMask popup
- Wait for transaction to complete

---

### ❌ "Internal error. Check if contract is deployed"

**Problem:** Contract not deployed or wrong network

**Solution:**
1. Check if Hardhat node is running:
   ```bash
   npx hardhat node
   ```

2. Check if contracts are deployed:
   ```bash
   npx hardhat run scripts/deploy.ts --network localhost
   ```

3. Check MetaMask network:
   - Should be "Hardhat Local" (Chain ID: 31337)
   - RPC: http://127.0.0.1:8545

4. Check contract addresses in browser console (F12)

---

### ❌ "User denied transaction signature"

**Problem:** MetaMask popup closed or rejected

**Solution:**
- Try again
- Make sure MetaMask popup is visible
- Click "Confirm" button

---

### ❌ Policy not showing in "My Policies"

**Problem:** Policy list not refreshing

**Solution:**
1. Click "Refresh" button in Policy List
2. Check browser console (F12) for errors
3. Make sure you're on the same account that bought the policy
4. Wait a few seconds for blockchain confirmation

---

### ❌ Admin Panel not showing

**Problem:** Not the contract owner

**Solution:**
- Admin Panel only shows for contract owner
- Switch to Account #0 in MetaMask (the deployer account)
- If you deployed with a different account, use that one

---

### ❌ "Policy not triggered" when executing payout

**Problem:** Trying to execute payout before triggering

**Solution:**
1. Switch to owner account (Account #0)
2. In Admin Panel, enter Policy ID (e.g., 0)
3. Click "Trigger Policy"
4. Switch back to your account
5. Click "Refresh" in Policy List
6. Now click "Execute Payout"

---

## 🔍 How to Debug

### 1. Open Browser Console (F12)
- Look for red error messages
- Check what the error says
- Copy error message for help

### 2. Check MetaMask
- Are you connected?
- Correct network (Hardhat Local)?
- Enough ETH balance?
- Correct account?

### 3. Check Hardhat Node
- Is it running?
- Any errors in terminal?
- Contracts deployed?

### 4. Check Contract Addresses
In browser console, type:
```javascript
console.log('PolicyTreasury:', '0x5FbDB2315678afecb367f032d93F642f64180aa3');
console.log('MockOracle:', '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512');
```

---

## 📝 Step-by-Step Test

### Test 1: Buy Policy
1. ✅ Connect wallet (Account #1)
2. ✅ Select insurance type (e.g., Crop)
3. ✅ Select trigger (e.g., Extreme Heat)
4. ✅ Enter premium: `0.05`
5. ✅ Click `1M` button (30 days)
6. ✅ See auto-calculated payout
7. ✅ Click "Buy Policy"
8. ✅ Confirm in MetaMask
9. ✅ Wait for success toast
10. ✅ See policy in "My Policies"

### Test 2: Trigger Policy
1. ✅ Switch to Account #0 (owner)
2. ✅ See Admin Panel appear
3. ✅ Enter Policy ID: `0`
4. ✅ Click "Trigger Policy"
5. ✅ Confirm in MetaMask
6. ✅ Wait for success toast

### Test 3: Execute Payout
1. ✅ Switch back to Account #1
2. ✅ Click "Refresh" in Policy List
3. ✅ See policy status: "Triggered"
4. ✅ Click "Execute Payout" button
5. ✅ Confirm in MetaMask
6. ✅ Receive ETH payout
7. ✅ See policy status: "Settled"

---

## 🆘 Still Having Issues?

### Check These:

1. **Hardhat Node Running?**
   ```bash
   # Terminal 1
   npx hardhat node
   ```

2. **Contracts Deployed?**
   ```bash
   # Terminal 2
   npx hardhat run scripts/deploy.ts --network localhost
   ```

3. **Frontend Running?**
   ```bash
   # Terminal 3
   cd frontend
   npm run dev
   ```

4. **MetaMask Configured?**
   - Network: Hardhat Local
   - RPC: http://127.0.0.1:8545
   - Chain ID: 31337
   - Account imported with private key

5. **Browser Console Clean?**
   - Press F12
   - Check Console tab
   - No red errors?

---

## 💡 Quick Fixes

### Reset MetaMask Account
If transactions are stuck:
1. MetaMask → Settings → Advanced
2. Click "Reset Account"
3. Confirm
4. Try transaction again

### Clear Browser Cache
If UI is broken:
1. Ctrl+Shift+R (hard refresh)
2. Or clear cache in browser settings

### Restart Everything
If nothing works:
1. Stop Hardhat node (Ctrl+C)
2. Stop frontend (Ctrl+C)
3. Start Hardhat node again
4. Deploy contracts again
5. Start frontend again
6. Refresh browser

---

## 📞 Getting Help

When asking for help, provide:
1. **Error message** (from browser console)
2. **What you were doing** (buying policy, triggering, etc.)
3. **Account you're using** (owner or user)
4. **Network** (Hardhat Local or Sepolia)
5. **Screenshot** (if possible)

Example:
```
Error: "Transaction rejected by user"
Action: Trying to buy policy
Account: 0x70997... (Account #1)
Network: Hardhat Local
Premium: 0.05 ETH
Duration: 30 days
```

---

**Remember:** Policy ID is only for Admin Panel to trigger existing policies, NOT for buying new ones! 🎯
