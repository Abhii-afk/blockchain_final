
# Architecture Overview

This prototype is designed with simplicity and demonstrability in mind. It consists of three main components: two smart contracts and a React frontend.

## Components

### 1. Smart Contracts

-   **`PolicyTreasury.sol`**: This is the core contract of the system. For simplicity, it combines the logic for policy management (creating and tracking policies), premium collection, and treasury functions (holding funds and executing payouts). It is secured with OpenZeppelin's `Ownable`, `ReentrancyGuard`, and `Pausable` contracts.
    -   **Key Functions**: `buyPolicy()`, `triggerPolicy()`, `executePayout()`.

-   **`MockOracle.sol`**: This contract serves as a stand-in for a real-world data oracle like Chainlink. It has a single purpose: allow the contract `owner` (the admin) to manually call the `triggerPolicy()` function on the `PolicyTreasury` contract. This is essential for demonstrating the "trigger" event in a controlled environment without external dependencies.

### 2. React Frontend

-   The frontend is a single-page application built with **React**, **Vite**, and **TypeScript**.
-   **Ethers.js** is used to communicate with the Ethereum blockchain (reading data and sending transactions).
-   **Tailwind CSS** provides a clean, modern, and responsive user interface.
-   It provides a user-facing interface to buy policies and view their status, and a separate admin panel (visible only to the contract owner) to trigger policies using the Mock Oracle.

## Interaction Flow

The following diagram illustrates the end-to-end flow of the dApp, from purchasing a policy to receiving a payout.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant PolicyTreasury
    participant Admin
    participant MockOracle

    User->>Frontend: Connects Wallet (e.g., Account 2)
    User->>Frontend: Fills "Buy Policy" Form & Submits
    Frontend->>PolicyTreasury: buyPolicy(params, {value: premium})
    PolicyTreasury-->>Frontend: Returns success, emits PolicyPurchased event
    Frontend-->>User: Displays new policy as "Active"

    Note over Admin, Frontend: Admin (Owner) Connects
    Admin->>Frontend: Connects Wallet (e.g., Account 1)
    Frontend-->>Admin: Admin Panel is now visible

    Admin->>Frontend: Enters Policy ID, Clicks Trigger
    Frontend->>MockOracle: requestTrigger(policyId, triggerValue)
    MockOracle->>PolicyTreasury: triggerPolicy(policyId, triggerValue)
    PolicyTreasury-->>Frontend: Emits PolicyTriggered event
    Frontend-->>User: Policy status updates to "Triggered"

    Note over User, Frontend: User reconnects
    User->>Frontend: Sees policy is triggered
    User->>Frontend: Clicks "Execute Payout"
    Frontend->>PolicyTreasury: executePayout(policyId)
    PolicyTreasury-->>User: Transfers payout ETH
    PolicyTreasury-->>Frontend: Emits PayoutExecuted event
    Frontend-->>User: Shows policy status as "Settled"
```
