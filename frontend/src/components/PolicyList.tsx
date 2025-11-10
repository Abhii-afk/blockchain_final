import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

interface Policy {
  id: number;
  holder: string;
  premium: string;
  payout: string;
  threshold: string;
  expiry: number;
  triggered: boolean;
  settled: boolean;
}

interface PolicyListProps {
  policyTreasuryAddress: string;
  policyTreasuryABI: any[];
  account: string | null;
  refreshTrigger?: number;
}

export const PolicyList: React.FC<PolicyListProps> = ({
  policyTreasuryAddress,
  policyTreasuryABI,
  account,
  refreshTrigger
}) => {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (account) {
      fetchPolicies();
    } else {
      setPolicies([]);
    }
  }, [account, refreshTrigger]);

  const fetchPolicies = async () => {
    try {
      setIsLoading(true);

      if (!window.ethereum) return;

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const contract = new ethers.Contract(
        policyTreasuryAddress,
        policyTreasuryABI,
        provider
      );

      const policyCount = await contract.policyCount();
      const userPolicies: Policy[] = [];

      for (let i = 0; i < policyCount; i++) {
        const policy = await contract.policies(i);
        
        if (policy.holder.toLowerCase() === account?.toLowerCase()) {
          userPolicies.push({
            id: i,
            holder: policy.holder,
            premium: ethers.utils.formatEther(policy.premium),
            payout: ethers.utils.formatEther(policy.payout),
            threshold: policy.threshold.toString(),
            expiry: policy.expiry.toNumber(),
            triggered: policy.triggered,
            settled: policy.settled
          });
        }
      }

      setPolicies(userPolicies);
    } catch (error) {
      console.error('Error fetching policies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExecutePayout = async (policyId: number) => {
    try {
      if (!window.ethereum) return;

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(
        policyTreasuryAddress,
        policyTreasuryABI,
        signer
      );

      const tx = await contract.executePayout(policyId);
      await tx.wait();

      alert('Payout executed successfully!');
      fetchPolicies();
    } catch (error: any) {
      console.error('Error executing payout:', error);
      alert(`Error: ${error.message || 'Failed to execute payout'}`);
    }
  };

  const getStatus = (policy: Policy) => {
    const now = Math.floor(Date.now() / 1000);
    
    if (policy.settled) {
      return { text: '✅ Settled', color: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' };
    }
    if (policy.triggered) {
      return { text: '⚡ Triggered', color: 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white' };
    }
    if (now > policy.expiry) {
      return { text: '⏰ Expired', color: 'bg-gradient-to-r from-gray-500 to-gray-700 text-white' };
    }
    return { text: '🟢 Active', color: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' };
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  if (!account) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20">
        <p className="text-blue-200 text-center">Connect your wallet to view policies</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-purple-400 to-pink-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">My Policies</h2>
        </div>
        <button
          onClick={fetchPolicies}
          disabled={isLoading}
          className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 border border-white/20 hover:border-white/40"
        >
          {isLoading ? (
            <span className="flex items-center">
              <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading...
            </span>
          ) : '🔄 Refresh'}
        </button>
      </div>

      {isLoading && policies.length === 0 ? (
        <div className="text-center py-12">
          <svg className="animate-spin h-12 w-12 mx-auto text-blue-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-blue-200">Loading policies...</p>
        </div>
      ) : policies.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-blue-200 text-lg">No policies found</p>
          <p className="text-blue-300 text-sm mt-2">Purchase your first policy to get started!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {policies.map((policy) => {
            const status = getStatus(policy);
            return (
              <div
                key={policy.id}
                className="border-2 border-white/20 rounded-xl p-5 hover:border-white/40 transition-all duration-300 bg-white/5 backdrop-blur-sm hover:bg-white/10 transform hover:scale-102"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center">
                      <span className="bg-gradient-to-r from-blue-400 to-purple-600 text-transparent bg-clip-text">
                        Policy #{policy.id}
                      </span>
                    </h3>
                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mt-2 ${status.color} shadow-lg`}>
                      {status.text}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <span className="text-blue-300 block mb-1">💳 Premium</span>
                    <span className="text-white font-bold text-lg">{policy.premium} ETH</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <span className="text-blue-300 block mb-1">💰 Payout</span>
                    <span className="text-white font-bold text-lg">{policy.payout} ETH</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <span className="text-blue-300 block mb-1">🌡️ Threshold</span>
                    <span className="text-white font-bold text-lg">{policy.threshold}</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <span className="text-blue-300 block mb-1">📅 Expiry</span>
                    <span className="text-white font-bold text-lg">{formatDate(policy.expiry)}</span>
                  </div>
                </div>

                {policy.triggered && !policy.settled && (
                  <button
                    onClick={() => handleExecutePayout(policy.id)}
                    className="mt-2 w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 animate-pulse-glow"
                  >
                    ✅ Execute Payout
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
