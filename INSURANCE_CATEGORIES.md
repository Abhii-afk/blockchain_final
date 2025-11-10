# Insurance Categories & Thresholds 🎯

## Overview

The DApp now supports **5 different insurance categories**, each with **4 specific threshold options**. Users can toggle between categories and select the exact trigger condition they want.

---

## 📋 Available Categories

### 1. 🌾 **Crop Insurance**
**Purpose:** Protect agricultural harvests from extreme weather conditions

**Thresholds:**
| Value | Label | Description | Use Case |
|-------|-------|-------------|----------|
| 35 | Extreme Heat | Temperature > 35°C | Protect crops from heat damage |
| 40 | Severe Heat | Temperature > 40°C | Extreme heat protection |
| 15 | Low Rainfall | Rainfall < 15mm | Drought protection |
| 10 | Severe Drought | Rainfall < 10mm | Severe drought coverage |

**Example:**
```
Farmer selects: Severe Drought (10mm)
If rainfall < 10mm during coverage period → Payout triggered
```

---

### 2. ✈️ **Flight Delay Insurance**
**Purpose:** Get compensated for flight delays and cancellations

**Thresholds:**
| Value | Label | Description | Use Case |
|-------|-------|-------------|----------|
| 2 | 2+ Hours Delay | Delay > 2 hours | Short delay coverage |
| 4 | 4+ Hours Delay | Delay > 4 hours | Medium delay coverage |
| 6 | 6+ Hours Delay | Delay > 6 hours | Long delay coverage |
| 24 | Cancellation | Delay > 24 hours | Full cancellation coverage |

**Example:**
```
Traveler selects: 4+ Hours Delay
If flight delayed > 4 hours → Payout triggered
```

---

### 3. 🌪️ **Weather Events Insurance**
**Purpose:** Coverage for extreme weather conditions and storms

**Thresholds:**
| Value | Label | Description | Use Case |
|-------|-------|-------------|----------|
| 50 | Strong Wind | Wind speed > 50 km/h | Basic wind protection |
| 80 | Storm | Wind speed > 80 km/h | Storm coverage |
| 100 | Hurricane | Wind speed > 100 km/h | Hurricane protection |
| 150 | Severe Hurricane | Wind speed > 150 km/h | Extreme hurricane coverage |

**Example:**
```
Homeowner selects: Hurricane (100 km/h)
If wind speed > 100 km/h → Payout triggered
```

---

### 4. 🏠 **Property Protection**
**Purpose:** Protect property from natural disasters (earthquakes)

**Thresholds:**
| Value | Label | Description | Use Case |
|-------|-------|-------------|----------|
| 3 | Minor Earthquake | Magnitude > 3.0 | Basic earthquake coverage |
| 5 | Moderate Earthquake | Magnitude > 5.0 | Moderate protection |
| 6 | Strong Earthquake | Magnitude > 6.0 | Strong earthquake coverage |
| 7 | Major Earthquake | Magnitude > 7.0 | Major disaster coverage |

**Example:**
```
Property owner selects: Strong Earthquake (6.0)
If earthquake magnitude > 6.0 → Payout triggered
```

---

### 5. 🎪 **Event Cancellation**
**Purpose:** Coverage for outdoor events affected by weather

**Thresholds:**
| Value | Label | Description | Use Case |
|-------|-------|-------------|----------|
| 50 | Heavy Rain | Rainfall > 50mm | Rain protection |
| 100 | Severe Rain | Rainfall > 100mm | Severe rain coverage |
| 30 | Snow | Snowfall > 30cm | Snow protection |
| 50 | Heavy Snow | Snowfall > 50cm | Heavy snow coverage |

**Example:**
```
Event organizer selects: Heavy Rain (50mm)
If rainfall > 50mm on event day → Payout triggered
```

---

## 🎨 User Interface Flow

### Step 1: Select Insurance Type
```
┌─────────────────────────────────────┐
│  📋 Insurance Type                  │
├─────────────┬───────────────────────┤
│ 🌾 Crop     │ ✈️ Flight            │
│ (Selected)  │                       │
├─────────────┼───────────────────────┤
│ 🌪️ Weather  │ 🏠 Property          │
│             │                       │
├─────────────┴───────────────────────┤
│ 🎪 Event                            │
└─────────────────────────────────────┘

Description: Protect your harvest from extreme weather
```

### Step 2: Select Trigger Condition
```
┌─────────────────────────────────────┐
│  🌡️ Trigger Condition               │
├─────────────────────────────────────┤
│ ✓ Extreme Heat                  35  │
│   Temperature > 35°C                │
├─────────────────────────────────────┤
│   Severe Heat                   40  │
│   Temperature > 40°C                │
├─────────────────────────────────────┤
│   Low Rainfall                  15  │
│   Rainfall < 15mm                   │
├─────────────────────────────────────┤
│   Severe Drought                10  │
│   Rainfall < 10mm                   │
└─────────────────────────────────────┘
```

### Step 3: Set Coverage & Payment
```
Coverage Period: [1M] [3M] [6M] [12M]
Payout Amount: 0.5 ETH
Premium: 0.053 ETH (Use Recommended)
```

### Step 4: Review Summary
```
📊 Policy Summary:
┌──────────────┬──────────────┐
│ Category     │ Trigger      │
│ 🌾 Crop      │ Extreme Heat │
├──────────────┼──────────────┤
│ Threshold    │ Duration     │
│ 35           │ 90 days      │
└──────────────┴──────────────┘

💵 Potential Outcome:
If Triggered: +0.447 ETH profit
ROI: 843%
```

---

## 🎯 Real-World Use Cases

### Use Case 1: Farmer Protection
```
Category: 🌾 Crop Insurance
Threshold: Severe Drought (10mm)
Coverage: 6 months (growing season)
Payout: 1.0 ETH ($2,000)
Premium: 0.106 ETH ($212)

Scenario: If rainfall < 10mm during 6 months
Result: Farmer receives 1.0 ETH to cover crop losses
```

### Use Case 2: Business Traveler
```
Category: ✈️ Flight Delay
Threshold: 4+ Hours Delay
Coverage: 1 month (business trip)
Payout: 0.2 ETH ($400)
Premium: 0.021 ETH ($42)

Scenario: If flight delayed > 4 hours
Result: Traveler receives 0.2 ETH for expenses
```

### Use Case 3: Coastal Homeowner
```
Category: 🌪️ Weather Events
Threshold: Hurricane (100 km/h)
Coverage: 3 months (hurricane season)
Payout: 2.0 ETH ($4,000)
Premium: 0.203 ETH ($406)

Scenario: If wind speed > 100 km/h
Result: Homeowner receives 2.0 ETH for repairs
```

### Use Case 4: Event Organizer
```
Category: 🎪 Event Cancellation
Threshold: Heavy Rain (50mm)
Coverage: 1 month (event date)
Payout: 0.5 ETH ($1,000)
Premium: 0.051 ETH ($102)

Scenario: If rainfall > 50mm on event day
Result: Organizer receives 0.5 ETH for losses
```

---

## 🔧 Technical Implementation

### Category Structure
```typescript
interface ThresholdOption {
  value: number;        // Numeric threshold
  label: string;        // Display name
  description: string;  // Detailed description
}

interface Category {
  name: string;              // Category name
  icon: string;              // Emoji icon
  description: string;       // Category description
  thresholds: ThresholdOption[];  // Available thresholds
}
```

### State Management
```typescript
const [category, setCategory] = useState<InsuranceCategory>('crop');
const [selectedThreshold, setSelectedThreshold] = useState<ThresholdOption>(
  INSURANCE_CATEGORIES.crop.thresholds[0]
);
```

### Smart Contract Call
```typescript
await contract.buyPolicy(
  selectedThreshold.value,  // Threshold from selected option
  payoutWei,               // Payout amount
  durationSeconds,         // Duration in seconds
  { value: premiumWei }    // Premium payment
);
```

---

## 🎨 Visual Design

### Category Buttons
- **Inactive:** Semi-transparent with border
- **Active:** Blue-purple gradient with glow
- **Hover:** Slight brightness increase
- **Icon:** Large emoji for visual recognition

### Threshold Buttons
- **Inactive:** Semi-transparent with border
- **Active:** Green-emerald gradient with glow
- **Layout:** Full-width cards with description
- **Value:** Large number on the right

### Summary Card
- **Background:** Gradient blue-purple
- **Layout:** 2x2 grid
- **Info:** Category, Trigger, Threshold, Duration
- **Style:** Glassmorphism with borders

---

## 📊 Benefits

### For Users:
✅ **Clear Categories** - Easy to understand insurance types
✅ **Specific Thresholds** - Choose exact trigger conditions
✅ **Visual Selection** - Icons and colors for quick recognition
✅ **Flexible Options** - 20 total threshold combinations (5 categories × 4 thresholds)
✅ **Real-World Relevance** - Practical use cases

### For Developers:
✅ **Scalable** - Easy to add new categories
✅ **Maintainable** - Centralized configuration
✅ **Type-Safe** - TypeScript interfaces
✅ **Extensible** - Can add more thresholds per category

---

## 🚀 Future Enhancements

### Possible Additions:
1. **More Categories:**
   - 🚗 Vehicle Insurance (accident coverage)
   - 🏥 Health Insurance (pandemic coverage)
   - 📈 Market Insurance (price volatility)
   - ⚽ Sports Insurance (match cancellation)

2. **Custom Thresholds:**
   - Allow users to input custom values
   - Advanced mode for power users

3. **Multi-Threshold Policies:**
   - Combine multiple conditions
   - AND/OR logic for triggers

4. **Historical Data:**
   - Show past trigger rates
   - Risk assessment per threshold

5. **Dynamic Pricing:**
   - Adjust premiums based on risk
   - Real-time market data

---

## 📝 Summary

**Old System:**
- Generic threshold input
- No context or guidance
- Confusing for users

**New System:**
- 5 specific insurance categories
- 4 threshold options per category
- Clear descriptions and use cases
- Visual selection with icons
- Real-world relevance

**Result:** Much more user-friendly and practical! 🎉
