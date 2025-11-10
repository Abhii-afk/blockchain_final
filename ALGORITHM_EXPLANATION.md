# Smart Policy Calculation Algorithm 🧮

## Overview

The new simplified form only requires users to input:
1. **Coverage Period** (1, 3, 6, or 12 months)
2. **Payout Amount** (how much they want to receive)
3. **Premium** (how much they want to pay)

Everything else is **automatically calculated** using smart algorithms!

---

## 📊 Auto-Calculation Formulas

### 1. **Threshold Calculation**

```javascript
threshold = 25 + (payout × 10)
```

**Logic:**
- Base threshold starts at 25
- Higher payout = higher threshold (more extreme conditions needed)
- For every 0.1 ETH payout, threshold increases by 1

**Examples:**
- Payout: 0.1 ETH → Threshold: 26
- Payout: 0.5 ETH → Threshold: 30
- Payout: 1.0 ETH → Threshold: 35

**Why?** Higher payouts should require more extreme conditions to trigger, making it fair for both user and insurer.

---

### 2. **Duration Calculation**

```javascript
duration = months × 30 days
```

**Logic:**
- Simple conversion from months to days
- 1 month = 30 days
- 3 months = 90 days
- 6 months = 180 days
- 12 months = 360 days

**Why?** Users think in months, but smart contracts work in days/seconds.

---

### 3. **Recommended Premium Calculation**

```javascript
recommendedPremium = (payout × 0.1) + (months × 0.001)
```

**Logic:**
- Base cost: 10% of payout amount
- Additional cost: 0.001 ETH per month of coverage
- Longer coverage = slightly higher premium

**Examples:**

| Payout | Months | Calculation | Recommended Premium |
|--------|--------|-------------|---------------------|
| 0.1 ETH | 1 | (0.1 × 0.1) + (1 × 0.001) | 0.011 ETH |
| 0.1 ETH | 3 | (0.1 × 0.1) + (3 × 0.001) | 0.013 ETH |
| 0.5 ETH | 3 | (0.5 × 0.1) + (3 × 0.001) | 0.053 ETH |
| 1.0 ETH | 6 | (1.0 × 0.1) + (6 × 0.001) | 0.106 ETH |

**Why?** Gives users a fair starting point, but they can adjust based on their risk tolerance.

---

## 💡 User Experience Flow

### Step 1: Select Coverage Period
```
User clicks: [1M] [3M] [6M] [12M]
↓
Duration auto-calculated: 30, 90, 180, or 360 days
```

### Step 2: Enter Payout Amount
```
User types: 0.5 ETH
↓
Threshold auto-calculated: 30
Recommended premium shown: 0.053 ETH
```

### Step 3: Enter Premium
```
User can:
- Use recommended: 0.053 ETH
- Enter custom amount: 0.04 ETH (cheaper, riskier)
- Enter higher amount: 0.08 ETH (more expensive, safer)
```

### Step 4: Review Auto-Calculated Values
```
📊 Auto-Calculated Values:
🌡️ Threshold: 30
⏱️ Duration: 90 days

💵 Potential Outcome:
If Triggered: +0.447 ETH profit
If Not Triggered: -0.053 ETH loss
ROI if triggered: 843%
```

---

## 🎯 Real-World Examples

### Example 1: Conservative Farmer
**Goal:** Protect against extreme drought

```
Coverage Period: 3 months (growing season)
Payout: 0.2 ETH ($400)
Premium: 0.025 ETH ($50)

Auto-Calculated:
- Threshold: 27 (moderate conditions)
- Duration: 90 days
- ROI: 700%
```

### Example 2: Aggressive Trader
**Goal:** Bet on extreme weather

```
Coverage Period: 1 month
Payout: 1.0 ETH ($2,000)
Premium: 0.15 ETH ($300)

Auto-Calculated:
- Threshold: 35 (extreme conditions)
- Duration: 30 days
- ROI: 567%
```

### Example 3: Long-Term Protection
**Goal:** Year-long coverage

```
Coverage Period: 12 months
Payout: 0.5 ETH ($1,000)
Premium: 0.062 ETH ($124)

Auto-Calculated:
- Threshold: 30 (balanced)
- Duration: 360 days
- ROI: 706%
```

---

## 🔧 Customization Options

### Users Can Adjust Premium
- **Lower Premium** = Higher risk (might not cover insurer's costs)
- **Higher Premium** = Lower risk (better for insurer, worse ROI)
- **Recommended Premium** = Balanced (fair for both parties)

### Why Allow Custom Premium?
1. **Market dynamics** - Users can compete on price
2. **Risk tolerance** - Some users want cheaper policies
3. **Flexibility** - Advanced users can optimize

---

## 📈 Benefits of This Algorithm

### For Users:
✅ **Simple** - Only 3 inputs needed
✅ **Transparent** - See all calculations
✅ **Smart** - Recommended values are fair
✅ **Flexible** - Can customize premium
✅ **Clear ROI** - Know potential profit/loss

### For Developers:
✅ **Consistent** - Predictable calculations
✅ **Scalable** - Easy to adjust formulas
✅ **Fair** - Balanced risk/reward
✅ **Automated** - No manual calculations

---

## 🎨 UI Features

### 1. Coverage Period Buttons
- Visual selection (1M, 3M, 6M, 12M)
- Active state shows selected period
- Instant feedback

### 2. Recommended Premium
- "Use Recommended" button
- One-click to fill in fair value
- Users can still customize

### 3. Auto-Calculated Display
- Shows threshold and duration
- Updates in real-time
- Clear explanation

### 4. Profit/Loss Calculator
- Shows potential outcomes
- Calculates ROI percentage
- Green gradient for positive outcomes

---

## 🔮 Future Enhancements

### Possible Improvements:
1. **Dynamic Pricing** - Adjust based on market conditions
2. **Risk Scoring** - Show risk level (Low/Medium/High)
3. **Historical Data** - Show past trigger rates
4. **Multiple Thresholds** - Support different trigger types
5. **Premium Slider** - Visual way to adjust premium

---

## 📝 Summary

**Old Way:**
- User enters: Threshold, Payout, Duration, Premium
- Confusing for new users
- Hard to know what values to use

**New Way:**
- User selects: Coverage Period (buttons)
- User enters: Payout, Premium
- System calculates: Threshold, Duration
- Shows: ROI, Profit/Loss, Recommendations

**Result:** Much simpler and more user-friendly! 🎉
