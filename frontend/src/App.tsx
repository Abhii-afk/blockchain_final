import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import {
  ConnectWalletButton,
  BuyPolicyForm,
  PolicyList,
  AdminPanel,
  ToastContainer,
  useToast
} from './components';

// Import contract addresses and ABIs
import contractAddresses from './contracts/contract-addresses.json';
import PolicyTreasuryABI from './abis/PolicyTreasury.json';
import MockOracleABI from './abis/MockOracle.json';

const POLICY_TREASURY_ADDRESS = (contractAddresses as any).PolicyTreasury;
const MOCK_ORACLE_ADDRESS = (contractAddresses as any).MockOracle;

function App() {
  const [account, setAccount] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isOwner, setIsOwner] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  const handleAccountChange = (newAccount: string | null) => {
    setAccount(newAccount);
    if (newAccount) {
      addToast('Wallet connected successfully! 🎉', 'success');
      checkIfOwner(newAccount);
    } else {
      setIsOwner(false);
    }
  };

  const checkIfOwner = async (userAccount: string) => {
    try {
      if (!window.ethereum) return;
      
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const contract = new ethers.Contract(
        POLICY_TREASURY_ADDRESS,
        PolicyTreasuryABI,
        provider
      );
      
      const owner = await contract.owner();
      const ownerStatus = owner.toLowerCase() === userAccount.toLowerCase();
      setIsOwner(ownerStatus);
      
      if (ownerStatus) {
        addToast('Admin access granted! 👑', 'info');
      }
    } catch (error) {
      console.error('Error checking owner:', error);
      setIsOwner(false);
    }
  };

  useEffect(() => {
    if (account) {
      checkIfOwner(account);
    }
  }, [account]);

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
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-blue-400 to-purple-600 p-3 rounded-xl shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Parametric Insurance
                </h1>
                <p className="text-sm text-blue-200 mt-1">
                  🚀 Decentralized • Automated • Trustless
                </p>
              </div>
            </div>
            <ConnectWalletButton onAccountChange={handleAccountChange} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!account ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-12 text-center border border-white/20 animate-fade-in">
            <div className="mb-6">
              <div className="inline-block bg-gradient-to-br from-blue-400 to-purple-600 p-4 rounded-full shadow-lg mb-4">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Welcome to the Future of Insurance
            </h2>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Connect your wallet to purchase parametric insurance policies with automated, trustless payouts
            </p>
            <div className="flex justify-center">
              <ConnectWalletButton onAccountChange={handleAccountChange} />
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="text-white font-semibold mb-2">Instant Payouts</h3>
                <p className="text-blue-200 text-sm">Automated execution when conditions are met</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">🔒</div>
                <h3 className="text-white font-semibold mb-2">Secure & Trustless</h3>
                <p className="text-blue-200 text-sm">Smart contracts ensure transparency</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <div className="text-3xl mb-2">🌐</div>
                <h3 className="text-white font-semibold mb-2">Decentralized</h3>
                <p className="text-blue-200 text-sm">No intermediaries, full control</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
            {/* Left Column */}
            <div className="space-y-8">
              <BuyPolicyForm
                policyTreasuryAddress={POLICY_TREASURY_ADDRESS}
                policyTreasuryABI={PolicyTreasuryABI}
                onSuccess={handlePolicyPurchaseSuccess}
                onError={handlePolicyPurchaseError}
              />

              {isOwner && (
                <div className="animate-slide-in">
                  <AdminPanel
                    policyTreasuryAddress={POLICY_TREASURY_ADDRESS}
                    policyTreasuryABI={PolicyTreasuryABI}
                    mockOracleAddress={MOCK_ORACLE_ADDRESS}
                    mockOracleABI={MockOracleABI}
                    account={account}
                    onSuccess={handleTriggerSuccess}
                    onError={handleTriggerError}
                  />
                </div>
              )}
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
        )}
      </main>

      {/* Footer */}
      <footer className="relative bg-white/5 backdrop-blur-md mt-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-blue-200">
            Parametric Insurance DApp • Powered by Ethereum
          </p>
          <p className="text-center text-xs text-blue-300 mt-2 font-mono">
            PolicyTreasury: {POLICY_TREASURY_ADDRESS.slice(0, 6)}...{POLICY_TREASURY_ADDRESS.slice(-4)}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
