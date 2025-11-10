import React, { useState } from 'react';
import { ethers } from 'ethers';

interface BuyPolicyFormProps {
  policyTreasuryAddress: string;
  policyTreasuryABI: any[];
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

type InsuranceCategory = 'crop' | 'flight' | 'weather' | 'property' | 'event';

interface ThresholdOption {
  value: number;
  label: string;
  description: string;
}

const INSURANCE_CATEGORIES = {
  crop: {
    name: '🌾 Crop',
    icon: '🌾',
    description: 'Protect harvest from extreme weather',
    thresholds: [
      { value: 35, label: 'Extreme Heat', description: 'Temp > 35°C' },
      { value: 40, label: 'Severe Heat', description: 'Temp > 40°C' },
      { value: 15, label: 'Low Rainfall', description: 'Rain < 15mm' },
      { value: 10, label: 'Severe Drought', description: 'Rain < 10mm' },
    ]
  },
  flight: {
    name: '✈️ Flight',
    icon: '✈️',
    description: 'Compensation for flight delays',
    thresholds: [
      { value: 2, label: '2+ Hours', description: 'Delay > 2h' },
      { value: 4, label: '4+ Hours', description: 'Delay > 4h' },
      { value: 6, label: '6+ Hours', description: 'Delay > 6h' },
      { value: 24, label: 'Cancellation', description: 'Delay > 24h' },
    ]
  },
  weather: {
    name: '🌪️ Weather',
    icon: '🌪️',
    description: 'Extreme weather conditions',
    thresholds: [
      { value: 50, label: 'Strong Wind', description: 'Wind > 50 km/h' },
      { value: 80, label: 'Storm', description: 'Wind > 80 km/h' },
      { value: 100, label: 'Hurricane', description: 'Wind > 100 km/h' },
      { value: 150, label: 'Severe Hurricane', description: 'Wind > 150 km/h' },
    ]
  },
  property: {
    name: '🏠 Property',
    icon: '🏠',
    description: 'Natural disaster protection',
    thresholds: [
      { value: 3, label: 'Minor Quake', description: 'Magnitude > 3.0' },
      { value: 5, label: 'Moderate Quake', description: 'Magnitude > 5.0' },
      { value: 6, label: 'Strong Quake', description: 'Magnitude > 6.0' },
      { value: 7, label: 'Major Quake', description: 'Magnitude > 7.0' },
    ]
  },
  event: {
    name: '🎪 Event',
    icon: '🎪',
    description: 'Event cancellation coverage',
    thresholds: [
      { value: 50, label: 'Heavy Rain', description: 'Rain > 50mm' },
      { value: 100, label: 'Severe Rain', description: 'Rain > 100mm' },
      { value: 30, label: 'Snow', description: 'Snow > 30cm' },
      { value: 50, label: 'Heavy Snow', description: 'Snow > 50cm' },
    ]
  }
};

export const BuyPolicyForm: React.FC<BuyPolicyFormProps> = ({
  policyTreasuryAddress,
  policyTreasuryABI,
  onSuccess,
  onError
}) => {
  const [category, setCategory] = useState<InsuranceCategory>('crop');
  const [selectedThreshold, setSelectedThreshold] = useState<ThresholdOption>(
    INSURANCE_CATEGORIES.crop.thresholds[0]
  );
  const [premium, setPremium] = useState('');
  const [durationDays, setDurationDays] = useState('30');
  const [isLoading, setIsLoading] = useState(false);

  // Auto-calculate payout based on premium and duration
  const calculatePayout = (premiumAmount: string, days: string): string => {
    if (!premiumAmount || !days) return '0';
    const prem = parseFloat(premiumAmount);
    const dur = parseInt(days);
    const multiplier = 10 * (1 + (dur / 365));
    return (prem * multiplier).toFixed(4);
  };

  const payout = calculatePayout(premium, durationDays);

  const handleCategoryChange = (newCategory: InsuranceCategory) => {
    setCategory(newCategory);
    setSelectedThreshold(INSURANCE_CATEGORIES[newCategory].thresholds[0]);
  };

  const handleBuyPolicy = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!premium || premium === '0') {
      onError?.('Please enter a premium amount (e.g., 0.05 ETH)');
      return;
    }

    if (parseFloat(premium) <= 0) {
      onError?.('Premium must be greater than 0');
      return;
    }

    if (!durationDays || parseInt(durationDays) <= 0) {
      onError?.('Please enter a valid duration (1-365 days)');
      return;
    }

    try {
      setIsLoading(true);

      // Check MetaMask
      if (!window.ethereum) {
        throw new Error('MetaMask not installed. Please install MetaMask extension.');
      }

      // Check if connected
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length === 0) {
        throw new Error('Please connect your wallet first');
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      
      // Check balance
      const balance = await signer.getBalance();
      const premiumWei = ethers.utils.parseEther(premium);
      
      if (balance.lt(premiumWei)) {
        throw new Error(`Insufficient balance. You need ${premium} ETH but only have ${ethers.utils.formatEther(balance)} ETH`);
      }

      const contract = new ethers.Contract(policyTreasuryAddress, policyTreasuryABI, signer);
      const payoutWei = ethers.utils.parseEther(payout);
      const durationSeconds = parseInt(durationDays) * 86400;

      console.log('Buying policy with:', {
        threshold: selectedThreshold.value,
        payout: payout + ' ETH',
        duration: durationDays + ' days',
        premium: premium + ' ETH'
      });

      const tx = await contract.buyPolicy(
        selectedThreshold.value,
        payoutWei,
        durationSeconds,
        { value: premiumWei }
      );

      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      console.log('Transaction confirmed!');
      
      onSuccess?.();
      
      // Reset form
      setPremium('');
      setDurationDays('30');
      setCategory('crop');
      setSelectedThreshold(INSURANCE_CATEGORIES.crop.thresholds[0]);
    } catch (error: any) {
      console.error('Error buying policy:', error);
      
      // Better error messages
      let errorMessage = 'Failed to buy policy';
      
      if (error.code === 4001) {
        errorMessage = 'Transaction rejected by user';
      } else if (error.code === -32603) {
        errorMessage = 'Internal error. Check if contract is deployed and you have enough ETH';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const currentCategory = INSURANCE_CATEGORIES[category];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-5 border border-white/20 hover:border-white/40 transition-all duration-300">
      <div className="flex items-center space-x-2 mb-4">
        <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-2 rounded-lg">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Buy Insurance</h2>
          <p className="text-xs text-blue-200">3-step process</p>
        </div>
      </div>
      
      <form onSubmit={handleBuyPolicy} className="space-y-3">
        {/* Step 1: Category */}
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <label className="block text-xs font-bold text-blue-200 mb-2">STEP 1: Insurance Type</label>
          <div className="grid grid-cols-5 gap-1.5">
            {(Object.keys(INSURANCE_CATEGORIES) as InsuranceCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`p-2 rounded-lg transition-all ${
                  category === cat
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-105'
                    : 'bg-white/10 text-blue-200 hover:bg-white/20'
                }`}
                title={INSURANCE_CATEGORIES[cat].name}
              >
                <div className="text-xl">{INSURANCE_CATEGORIES[cat].icon}</div>
              </button>
            ))}
          </div>
          <p className="text-xs text-blue-200 mt-2">{currentCategory.icon} {currentCategory.name} - {currentCategory.description}</p>
        </div>

        {/* Step 2: Threshold */}
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <label className="block text-xs font-bold text-blue-200 mb-2">STEP 2: Trigger Condition</label>
          <div className="grid grid-cols-2 gap-1.5">
            {currentCategory.thresholds.map((threshold) => (
              <button
                key={threshold.value}
                type="button"
                onClick={() => setSelectedThreshold(threshold)}
                className={`p-2 rounded-lg transition-all text-left ${
                  selectedThreshold.value === threshold.value
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                    : 'bg-white/10 text-blue-200 hover:bg-white/20'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="text-xs font-bold">{threshold.label}</div>
                  <div className="text-sm font-bold">{threshold.value}</div>
                </div>
              </button>
            ))}
          </div>
          <p className="text-xs text-blue-200 mt-2">{selectedThreshold.label} - {selectedThreshold.description}</p>
        </div>

        {/* Step 3: Premium & Duration */}
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <label className="block text-xs font-bold text-blue-200 mb-2">STEP 3: Premium & Duration</label>
          
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div>
              <label className="block text-xs text-blue-300 mb-1">💳 Premium (ETH)</label>
              <input
                type="number"
                step="0.001"
                value={premium}
                onChange={(e) => setPremium(e.target.value)}
                placeholder="0.05"
                className="w-full px-2 py-1.5 border border-white/20 rounded-lg focus:ring-1 focus:ring-blue-400 text-white bg-white/10 placeholder-blue-300/50 text-sm"
                required
                min="0.001"
              />
            </div>

            <div>
              <label className="block text-xs text-blue-300 mb-1">📅 Days</label>
              <input
                type="number"
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                placeholder="30"
                className="w-full px-2 py-1.5 border border-white/20 rounded-lg focus:ring-1 focus:ring-blue-400 text-white bg-white/10 placeholder-blue-300/50 text-sm"
                required
                min="1"
                max="365"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {[
              { days: '7', label: '1W' },
              { days: '30', label: '1M' },
              { days: '90', label: '3M' },
              { days: '180', label: '6M' }
            ].map((option) => (
              <button
                key={option.days}
                type="button"
                onClick={() => setDurationDays(option.days)}
                className={`py-1 px-2 rounded-lg text-xs font-bold transition-all ${
                  durationDays === option.days
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/10 text-blue-200 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-lg p-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-green-200">💰 Auto-Calculated Payout:</span>
              <span className="text-sm font-bold text-white">{payout} ETH</span>
            </div>
          </div>
        </div>

        {/* Summary & Submit */}
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-lg p-3">
          <p className="text-xs font-bold text-blue-200 mb-2">📊 Summary</p>
          <div className="grid grid-cols-2 gap-2 text-xs mb-2">
            <div className="bg-white/10 p-2 rounded">
              <span className="text-blue-300">Type:</span>
              <span className="ml-1 text-white font-bold">{currentCategory.icon}</span>
            </div>
            <div className="bg-white/10 p-2 rounded">
              <span className="text-blue-300">Trigger:</span>
              <span className="ml-1 text-white font-bold">{selectedThreshold.value}</span>
            </div>
          </div>
          {premium && parseFloat(payout) > 0 && (
            <div className="bg-green-500/20 border border-green-400/30 rounded p-2 text-xs">
              <div className="flex justify-between">
                <span className="text-green-200">If Triggered:</span>
                <span className="text-white font-bold">+{(parseFloat(payout) - parseFloat(premium)).toFixed(4)} ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-200">ROI:</span>
                <span className="text-white font-bold">{((parseFloat(payout) / parseFloat(premium) - 1) * 100).toFixed(0)}%</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : '🛡️ Buy Policy'}
        </button>
      </form>
    </div>
  );
};
