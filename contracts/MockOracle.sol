// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title IPolicyTreasury
 * @notice Minimal interface for PolicyTreasury contract
 */
interface IPolicyTreasury {
    function triggerPolicy(uint _id) external;
}

/**
 * @title MockOracle
 * @notice Simulates Chainlink Oracle for triggering parametric insurance policies
 * @dev Used for demo purposes to manually trigger policies
 */
contract MockOracle is Ownable {
    
    // State variables
    address public policyContract;

    // Events
    event OracleTriggered(uint indexed policyId);

    /**
     * @notice Constructor sets the policy contract address
     * @param _policyContract Address of the PolicyTreasury contract
     */
    constructor(address _policyContract) Ownable(msg.sender) {
        require(_policyContract != address(0), "Invalid policy contract address");
        policyContract = _policyContract;
    }

    /**
     * @notice Trigger a policy by calling the PolicyTreasury contract
     * @param policyId The ID of the policy to trigger
     * @dev Only owner can call this function to simulate oracle data
     */
    function triggerPolicy(uint policyId) external onlyOwner {
        IPolicyTreasury(policyContract).triggerPolicy(policyId);
        emit OracleTriggered(policyId);
    }

    /**
     * @notice Update the policy contract address
     * @param _policyContract New PolicyTreasury contract address
     * @dev Allows owner to update the target contract if needed
     */
    function updatePolicyContract(address _policyContract) external onlyOwner {
        require(_policyContract != address(0), "Invalid policy contract address");
        policyContract = _policyContract;
    }
}
