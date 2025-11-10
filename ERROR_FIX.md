# Error Fix: OwnableUnauthorizedAccount 🔧

## Problem

Error when triggering policy:
```
VM Exception while processing transaction: reverted with an unrecognized custom error
(return data: 0x118cdaa7...)
```

This is the `OwnableUnauthorizedAccount` error from OpenZeppelin's Ownable contract.

## Root Cause

The MockOracle contract was trying to call `triggerPolicy()` on PolicyTreasury, but only the **owner** can call this function.

**Contract ownership:**
- PolicyTreasury owner: Account #0 (deployer)
- MockOracle: Separate contract (not the owner)
- Result: MockOracle can't trigger policies ❌

## Solution Applied

Changed AdminPanel to call **PolicyTreasury directly** instead of going through MockOracle.

**Before:**
```
Admin → MockOracle → PolicyTreasury (fails, not owner)
```

**After:**
```
Admin (owner account) → PolicyTreasury directly ✅
```

## How to Use Now

### Step 1: Buy Policy (Any Account)
1. Connect with any account (e.g., Account #1)
2. Fill in premium and duration
3. Click "Buy Policy"
4. Policy ID: 0 (first policy)

### Step 2: Trigger Policy (Owner Only)
1. **Switch to Account #0** in MetaMask (the deployer)
2. Admin Panel will appear
3. Enter Policy ID: `0`
4. Click "Trigger Policy"
5. Confirm in MetaMask
6. ✅ Success!

### Step 3: Execute Payout (Policy Holder)
1. Switch back to Account #1 (policy holder)
2. Click "Refresh" in Policy List
3. See policy status: "Triggered"
4. Click "Execute Payout"
5. Receive your payout!

## Important Notes

### ⚠️ Admin Panel Only Shows for Owner
- Admin Panel only appears when connected with **Account #0**
- This is the account that deployed the contracts
- If you don't see Admin Panel, you're not the owner

### 🔑 Finding Your Owner Account
The owner is the first account from Hardhat node:
```
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

Import this into MetaMask to use Admin Panel.

## Testing the Fix

### Test 1: Buy Policy
```
Account: #1 (any account)
Premium: 0.05 ETH
Duration: 30 days
Result: Policy created with ID: 0
```

### Test 2: Trigger Policy
```
Account: #0 (OWNER - must switch!)
Policy ID: 0
Result: Policy triggered ✅
```

### Test 3: Execute Payout
```
Account: #1 (policy holder)
Action: Click "Execute Payout"
Result: Receive payout ✅
```

## Error Messages

### "Only contract owner can trigger policies"
- **Cause:** Not using owner account
- **Fix:** Switch to Account #0 in MetaMask

### "Policy does not exist"
- **Cause:** Wrong Policy ID
- **Fix:** Check "My Policies" for correct ID (starts from 0)

### "Policy already triggered"
- **Cause:** Policy was already triggered
- **Fix:** Can only trigger once per policy

### "Policy expired"
- **Cause:** Policy duration has passed
- **Fix:** Buy a new policy

## Why This Works

The `triggerPolicy()` function in PolicyTreasury has the `onlyOwner` modifier:

```solidity
function triggerPolicy(uint _id) external onlyOwner {
    // Only the contract owner can call this
}
```

By calling PolicyTreasury directly from the owner account, we bypass the need for MockOracle to be the owner.

## Alternative Solution (Not Implemented)

If you wanted to use MockOracle, you would need to:
1. Transfer ownership of PolicyTreasury to MockOracle
2. Or add a whitelist of addresses that can trigger
3. Or remove the `onlyOwner` modifier (not recommended)

But the current solution is simpler and works perfectly for demo purposes!

## Summary

✅ **Fixed:** Admin Panel now calls PolicyTreasury directly
✅ **Requirement:** Must use owner account (Account #0) to trigger
✅ **Benefit:** Simpler, more direct, no ownership issues
✅ **Status:** Working perfectly!

---

**Remember:** Switch to Account #0 in MetaMask to see and use the Admin Panel! 👑
