// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

/**
 * @title PolicyTreasury
 * @notice Manages parametric insurance policies with automated payouts
 * @dev Inherits OpenZeppelin's Ownable, ReentrancyGuard, and Pausable
 */
contract PolicyTreasury is Ownable, ReentrancyGuard, Pausable {
    
    // Policy structure
    struct Policy {
        address holder;      // Policy holder address
        uint premium;        // Premium paid
        uint payout;         // Payout amount if triggered
        uint threshold;      // Trigger threshold value
        uint expiry;         // Policy expiration timestamp
        bool triggered;      // Whether policy has been triggered
        bool settled;        // Whether payout has been executed
    }

    // State variables
    mapping(uint => Policy) public policies;
    uint public policyCount;

    // Events
    event PolicyPurchased(
        uint indexed policyId,
        address indexed holder,
        uint premium,
        uint payout,
        uint threshold,
        uint expiry
    );
    
    event PolicyTriggered(uint indexed policyId, address indexed holder);
    
    event PayoutExecuted(
        uint indexed policyId,
        address indexed holder,
        uint amount
    );
    
    event EmergencyWithdrawal(address indexed owner, uint amount);

    /**
     * @notice Constructor sets the contract deployer as owner
     */
    constructor() Ownable(msg.sender) {}

    /**
     * @notice Purchase a new insurance policy
     * @param _threshold The trigger threshold for the policy
     * @param _payout The payout amount if policy is triggered
     * @param _duration Duration in seconds until policy expires
     */
    function buyPolicy(
        uint _threshold,
        uint _payout,
        uint _duration
    ) external payable whenNotPaused {
        require(msg.value > 0, "Premium must be greater than 0");
        require(_payout > 0, "Payout must be greater than 0");
        require(_duration > 0, "Duration must be greater than 0");
        require(_threshold > 0, "Threshold must be greater than 0");

        uint policyId = policyCount++;
        uint expiry = block.timestamp + _duration;

        policies[policyId] = Policy({
            holder: msg.sender,
            premium: msg.value,
            payout: _payout,
            threshold: _threshold,
            expiry: expiry,
            triggered: false,
            settled: false
        });

        emit PolicyPurchased(
            policyId,
            msg.sender,
            msg.value,
            _payout,
            _threshold,
            expiry
        );
    }

    /**
     * @notice Trigger a policy when conditions are met
     * @param _id The policy ID to trigger
     */
    function triggerPolicy(uint _id) external onlyOwner {
        require(_id < policyCount, "Policy does not exist");
        Policy storage policy = policies[_id];
        
        require(!policy.triggered, "Policy already triggered");
        require(!policy.settled, "Policy already settled");
        require(block.timestamp <= policy.expiry, "Policy expired");

        policy.triggered = true;

        emit PolicyTriggered(_id, policy.holder);
    }

    /**
     * @notice Execute payout for a triggered policy
     * @param _id The policy ID to execute payout for
     */
    function executePayout(uint _id) external nonReentrant {
        require(_id < policyCount, "Policy does not exist");
        Policy storage policy = policies[_id];

        require(policy.triggered, "Policy not triggered");
        require(!policy.settled, "Policy already settled");
        require(block.timestamp <= policy.expiry, "Policy expired");
        require(address(this).balance >= policy.payout, "Insufficient contract balance");

        policy.settled = true;

        (bool success, ) = payable(policy.holder).call{value: policy.payout}("");
        require(success, "Payout transfer failed");

        emit PayoutExecuted(_id, policy.holder, policy.payout);
    }

    /**
     * @notice Emergency withdrawal function for contract owner
     * @dev Allows owner to withdraw all funds in case of emergency
     */
    function emergencyWithdraw() external onlyOwner {
        uint balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");

        (bool success, ) = payable(owner()).call{value: balance}("");
        require(success, "Emergency withdrawal failed");

        emit EmergencyWithdrawal(owner(), balance);
    }

    /**
     * @notice Pause the contract
     * @dev Prevents new policy purchases when paused
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @notice Unpause the contract
     * @dev Allows new policy purchases when unpaused
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @notice Get policy details
     * @param _id The policy ID
     * @return Policy struct with all details
     */
    function getPolicy(uint _id) external view returns (Policy memory) {
        require(_id < policyCount, "Policy does not exist");
        return policies[_id];
    }

    /**
     * @notice Get contract balance
     * @return Current balance of the contract
     */
    function getBalance() external view returns (uint) {
        return address(this).balance;
    }

    /**
     * @notice Receive function to accept ETH
     */
    receive() external payable {}
}
