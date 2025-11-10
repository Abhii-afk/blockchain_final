# Parametric Insurance DApp - Frontend Components

## Components Overview

### 1. ConnectWalletButton
Handles MetaMask wallet connection and disconnection.

**Props:**
- `onAccountChange?: (account: string | null) => void` - Callback when account changes

**Features:**
- Auto-detects existing wallet connection
- Displays formatted wallet address
- Handles account and chain changes
- Disconnect functionality

### 2. BuyPolicyForm
Form for purchasing insurance policies.

**Props:**
- `policyTreasuryAddress: string` - PolicyTreasury contract address
- `policyTreasuryABI: any[]` - Contract ABI
- `onSuccess?: () => void` - Success callback
- `onError?: (error: string) => void` - Error callback

**Fields:**
- Threshold (trigger parameter)
- Payout Amount (ETH)
- Duration (days)
- Premium (ETH)

### 3. PolicyList
Displays user's policies with status and details.

**Props:**
- `policyTreasuryAddress: string` - PolicyTreasury contract address
- `policyTreasuryABI: any[]` - Contract ABI
- `account: string | null` - Connected wallet address
- `refreshTrigger?: number` - Trigger to refresh the list

**Features:**
- Fetches all user policies
- Shows status (Active, Triggered, Settled, Expired)
- Displays premium, payout, threshold, and expiry
- Manual refresh button

### 4. AdminPanel
Admin interface for triggering policies (demo purposes).

**Props:**
- `mockOracleAddress: string` - MockOracle contract address
- `mockOracleABI: any[]` - Contract ABI
- `account: string | null` - Connected wallet address
- `onSuccess?: () => void` - Success callback
- `onError?: (error: string) => void` - Error callback

**Features:**
- Input policy ID
- Trigger policy via MockOracle
- Admin-only styling

### 5. Toast & ToastContainer
Toast notification system for success/error messages.

**useToast Hook:**
```typescript
const { toasts, addToast, removeToast } = useToast();

// Usage
addToast('Success message', 'success');
addToast('Error message', 'error');
addToast('Info message', 'info');
```

## Setup Instructions

1. **Install Dependencies:**
```bash
cd frontend
npm install
```

2. **Update Contract Addresses:**
Edit `App.example.tsx` and replace:
```typescript
const POLICY_TREASURY_ADDRESS = '0x...'; // Your deployed address
const MOCK_ORACLE_ADDRESS = '0x...';     // Your deployed address
```

3. **Add Contract ABIs:**
Create `frontend/src/abis/` folder and add:
- `PolicyTreasury.json`
- `MockOracle.json`

4. **Run Development Server:**
```bash
npm run dev
```

## Usage Example

See `App.example.tsx` for a complete implementation showing:
- Wallet connection
- Policy purchase flow
- Policy list display
- Admin panel for triggering
- Toast notifications

## Styling

All components use Tailwind CSS for styling. The design is:
- Responsive (mobile-friendly)
- Clean and modern
- Demo-friendly with clear visual feedback
- Accessible color schemes

## Notes

- Ensure MetaMask is installed
- Connect to Sepolia testnet
- Have test ETH for transactions
- Admin panel requires contract owner account
