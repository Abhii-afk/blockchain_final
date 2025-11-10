import React, { useState } from 'react';
import { ethers } from 'ethers';

interface AdminPanelProps {
  policyTreasuryAddress: string;
  policyTreasuryABI: any[];
  mockOracleAddress: string;
  mockOracleABI: any[];
  account: string | null;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  policyTreasuryAddress,
  policyTreasuryABI,
  mockOracleAddress,
  mockOracleABI,
  account,
  onSuccess,
  onError
}) => {
  const [policyId, setPolicyId] = useState('');
  const [fundAmount, setFundAmount] = useState('1.0');
  const [isLoading, setIsLoading] = useState(false);
  const [isFunding, setIsFunding] = useState(false);

  const handleFundContract = async () => {
    try {
      setIsFunding(true);

      if (!window.ethereum) {
        throw new Error('MetaMask not installed');
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      const amountWei = ethers.utils.parseEther(fundAmount);

      console.log('Funding contract with:', fundAmount, 'ETH');
      const tx = await signer.sendTransaction({
        to: policyTreasuryAddress,
        value: amountWei
      });

      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      console.log('Contract funded successfully!');

      onSuccess?.();
    } catch (error: any) {
      console.error('Error funding contract:', error);
      onError?.(error.message || 'Failed to fund contract');
    } finally {
      setIsFunding(false);
    }
  };

  const handleTriggerPolicy = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!policyId) {
      onError?.('Please enter a policy ID');
      return;
    }

    try {
      setIsLoading(true);

      if (!window.ethereum) {
        throw new Error('MetaMask not installed');
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      
      // Call PolicyTreasury directly (owner can trigger)
      const contract = new ethers.Contract(
        policyTreasuryAddress,
        policyTreasuryABI,
        signer
      );

      console.log('Triggering policy:', policyId);
      const tx = await contract.triggerPolicy(parseInt(policyId));
      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      console.log('Policy triggered successfully!');

      onSuccess?.();
      setPolicyId('');
    } catch (error: any) {
      console.error('Error triggering policy:', error);
      
      let errorMessage = 'Failed to trigger policy';
      if (error.code === 4001) {
        errorMessage = 'Transaction rejected by user';
      } else if (error.message.includes('OwnableUnauthorizedAccount')) {
        errorMessage = 'Only contract owner can trigger policies. Switch to owner account.';
      } else if (error.message.includes('Policy does not exist')) {
        errorMessage = 'Policy does not exist. Check the Policy ID.';
      } else if (error.message.includes('Policy already triggered')) {
        errorMessage = 'Policy already triggered';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (!account) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-md rounded-2xl shadow-2xl p-6 border-2 border-purple-400/50 hover:border-purple-400/70 transition-all duration-300 animate-pulse-glow">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-gradient-to-br from-purple-400 to-pink-600 p-2.5 rounded-xl shadow-lg">
          <svg 
            className="w-7 h-7 text-white" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
            />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            👑 Admin Panel
          </h2>
          <p className="text-xs text-purple-200">Owner Access Only</p>
        </div>
      </div>
      
      <div className="bg-purple-500/20 border border-purple-400/30 rounded-lg p-3 mb-4">
        <p className="text-sm text-purple-100">
          🎯 Simulate oracle trigger for demo purposes
        </p>
      </div>

      <form onSubmit={handleTriggerPolicy} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            🔢 Policy ID
          </label>
          <input
            type="number"
            value={policyId}
            onChange={(e) => setPolicyId(e.target.value)}
            placeholder="Enter policy ID to trigger"
            className="w-full px-4 py-3 border-2 border-purple-400/30 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-purple-400 text-white bg-white/10 backdrop-blur-sm placeholder-purple-300/50 transition-all duration-200 hover:border-purple-400/50"
            required
            min="0"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Triggering...
            </span>
          ) : '⚡ Trigger Policy'}
        </button>
      </form>

      <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-400/40 rounded-lg backdrop-blur-sm">
        <p className="text-xs text-yellow-200 flex items-center">
          <span className="mr-2">⚠️</span>
          Admin only: This simulates oracle data for demonstration purposes
        </p>
      </div>

      {/* Fund Contract Section */}
      <div className="mt-4 p-4 bg-green-500/20 border border-green-400/40 rounded-lg backdrop-blur-sm">
        <p className="text-sm font-bold text-green-200 mb-2">💰 Fund Contract</p>
        <p className="text-xs text-green-200 mb-3">
          Contract needs funds to pay out policies. Send ETH to cover payouts.
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            step="0.1"
            value={fundAmount}
            onChange={(e) => setFundAmount(e.target.value)}
            placeholder="1.0"
            className="flex-1 px-3 py-2 border border-green-400/30 rounded-lg focus:ring-2 focus:ring-green-400 text-white bg-white/10 placeholder-green-300/50 text-sm"
            min="0.1"
          />
          <button
            type="button"
            onClick={handleFundContract}
            disabled={isFunding}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 text-sm"
          >
            {isFunding ? 'Funding...' : '💸 Fund'}
          </button>
        </div>
        <p className="text-xs text-green-300 mt-2">
          Recommended: Fund with at least the total payout amount of all policies
        </p>
      </div>
    </div>
  );
};
