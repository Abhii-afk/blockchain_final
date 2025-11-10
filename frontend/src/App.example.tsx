import React, { useState } from 'react';
import {
  ConnectWalletButton,
  BuyPolicyForm,
  PolicyList,
  AdminPanel,
  ToastContainer,
  useToast
} from './components';

// Import your contract ABIs
import PolicyTreasuryABI from './abis/PolicyTreasury.json';
import MockOracleABI from './abis/MockOracle.json';

// Replace with your deployed contract addresses
const POLICY_TREASURY_ADDRESS = '0x...';
const MOCK_ORACLE_ADDRESS = '0x...';

function App() {
  const [account, setAccount] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { toasts, addToast, removeToast } = useToast();

  const handleAccountChange = (newAccount: string | null) => {
    setAccount(newAccount);
    if (newAccount) {
      addToast('Wallet connected successfully!', 'success');
    }
  };

  const handlePolicyPurchaseSuccess = () => {
    addToast('Policy purchased successfully!', 'success');
    setRefreshTrigger(prev => prev + 1);
  };

  const handlePolicyPurchaseError = (error: string) => {
    addToast(`Error: ${error}`, 'error');
  };

  const handleTriggerSuccess = () => {
    addToast('Policy triggered successfully!', 'success');
    setRefreshTrigger(prev => prev + 1);
  };

  const handleTriggerError = (error: string) => {
    addToast(`Error: ${error}`, 'error');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Parametric Insurance DApp
            </h1>
            <ConnectWalletButton onAccountChange={handleAccountChange} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            <BuyPolicyForm
              policyTreasuryAddress={POLICY_TREASURY_ADDRESS}
              policyTreasuryABI={PolicyTreasuryABI}
              onSuccess={handlePolicyPurchaseSuccess}
              onError={handlePolicyPurchaseError}
            />

            <AdminPanel
              mockOracleAddress={MOCK_ORACLE_ADDRESS}
              mockOracleABI={MockOracleABI}
              account={account}
              onSuccess={handleTriggerSuccess}
              onError={handleTriggerError}
            />
          </div>

          {/* Right Column */}
          <div>
            <PolicyList
              policyTreasuryAddress={POLICY_TREASURY_ADDRESS}
              policyTreasuryABI={PolicyTreasuryABI}
              account={account}
              refreshTrigger={refreshTrigger}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            Parametric Insurance DApp - Demo on Sepolia Testnet
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
