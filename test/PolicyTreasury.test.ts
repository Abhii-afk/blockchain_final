import { expect } from "chai";
import { ethers } from "hardhat";
import { PolicyTreasury, MockOracle } from "../typechain-types";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

describe("PolicyTreasury", function () {
  let policyTreasury: PolicyTreasury;
  let mockOracle: MockOracle;
  let owner: SignerWithAddress;
  let user1: SignerWithAddress;
  let user2: SignerWithAddress;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();

    const PolicyTreasuryFactory = await ethers.getContractFactory("PolicyTreasury");
    policyTreasury = await PolicyTreasuryFactory.deploy();
    await policyTreasury.waitForDeployment();

    const MockOracleFactory = await ethers.getContractFactory("MockOracle");
    mockOracle = await MockOracleFactory.deploy(await policyTreasury.getAddress());
    await mockOracle.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await policyTreasury.owner()).to.equal(owner.address);
    });

    it("Should start with zero policies", async function () {
      expect(await policyTreasury.policyCount()).to.equal(0);
    });
  });

  describe("Buy Policy", function () {
    it("Should allow user to buy a policy", async function () {
      const threshold = 30;
      const payout = ethers.parseEther("0.1");
      const duration = 86400; // 1 day
      const premium = ethers.parseEther("0.01");

      await expect(
        policyTreasury.connect(user1).buyPolicy(threshold, payout, duration, { value: premium })
      ).to.emit(policyTreasury, "PolicyPurchased");

      expect(await policyTreasury.policyCount()).to.equal(1);

      const policy = await policyTreasury.policies(0);
      expect(policy.holder).to.equal(user1.address);
      expect(policy.premium).to.equal(premium);
      expect(policy.payout).to.equal(payout);
      expect(policy.threshold).to.equal(threshold);
      expect(policy.triggered).to.equal(false);
      expect(policy.settled).to.equal(false);
    });

    it("Should revert if premium is zero", async function () {
      await expect(
        policyTreasury.connect(user1).buyPolicy(30, ethers.parseEther("0.1"), 86400, { value: 0 })
      ).to.be.revertedWith("Premium must be greater than 0");
    });

    it("Should revert when paused", async function () {
      await policyTreasury.pause();
      
      await expect(
        policyTreasury.connect(user1).buyPolicy(30, ethers.parseEther("0.1"), 86400, { 
          value: ethers.parseEther("0.01") 
        })
      ).to.be.revertedWithCustomError(policyTreasury, "EnforcedPause");
    });
  });

  describe("Trigger Policy", function () {
    beforeEach(async function () {
      await policyTreasury.connect(user1).buyPolicy(
        30,
        ethers.parseEther("0.1"),
        86400,
        { value: ethers.parseEther("0.01") }
      );
    });

    it("Should allow owner to trigger policy", async function () {
      await expect(policyTreasury.triggerPolicy(0))
        .to.emit(policyTreasury, "PolicyTriggered")
        .withArgs(0, user1.address);

      const policy = await policyTreasury.policies(0);
      expect(policy.triggered).to.equal(true);
    });

    it("Should revert if non-owner tries to trigger", async function () {
      await expect(
        policyTreasury.connect(user1).triggerPolicy(0)
      ).to.be.revertedWithCustomError(policyTreasury, "OwnableUnauthorizedAccount");
    });

    it("Should allow MockOracle to trigger policy after ownership transfer", async function () {
      // Transfer ownership to MockOracle
      await policyTreasury.transferOwnership(await mockOracle.getAddress());
      
      await expect(mockOracle.triggerPolicy(0))
        .to.emit(mockOracle, "OracleTriggered")
        .withArgs(0);

      const policy = await policyTreasury.policies(0);
      expect(policy.triggered).to.equal(true);
    });
  });

  describe("Execute Payout", function () {
    beforeEach(async function () {
      // Fund the contract with enough ETH for payouts
      await owner.sendTransaction({
        to: await policyTreasury.getAddress(),
        value: ethers.parseEther("1.0")
      });

      await policyTreasury.connect(user1).buyPolicy(
        30,
        ethers.parseEther("0.1"),
        86400,
        { value: ethers.parseEther("0.01") }
      );
      await policyTreasury.triggerPolicy(0);
    });

    it("Should execute payout for triggered policy", async function () {
      const initialBalance = await ethers.provider.getBalance(user1.address);
      
      const tx = await policyTreasury.connect(user1).executePayout(0);
      const receipt = await tx.wait();
      const gasUsed = receipt!.gasUsed * receipt!.gasPrice;

      const finalBalance = await ethers.provider.getBalance(user1.address);
      const expectedBalance = initialBalance + ethers.parseEther("0.1") - gasUsed;

      expect(finalBalance).to.be.closeTo(expectedBalance, ethers.parseEther("0.0001"));

      const policy = await policyTreasury.policies(0);
      expect(policy.settled).to.equal(true);
    });

    it("Should revert if policy not triggered", async function () {
      await policyTreasury.connect(user2).buyPolicy(
        30,
        ethers.parseEther("0.1"),
        86400,
        { value: ethers.parseEther("0.01") }
      );

      await expect(
        policyTreasury.connect(user2).executePayout(1)
      ).to.be.revertedWith("Policy not triggered");
    });

    it("Should revert if already settled", async function () {
      await policyTreasury.connect(user1).executePayout(0);

      await expect(
        policyTreasury.connect(user1).executePayout(0)
      ).to.be.revertedWith("Policy already settled");
    });
  });

  describe("Emergency Withdraw", function () {
    it("Should allow owner to withdraw funds", async function () {
      await policyTreasury.connect(user1).buyPolicy(
        30,
        ethers.parseEther("0.1"),
        86400,
        { value: ethers.parseEther("0.01") }
      );

      const contractBalance = await ethers.provider.getBalance(await policyTreasury.getAddress());
      expect(contractBalance).to.equal(ethers.parseEther("0.01"));

      await expect(policyTreasury.emergencyWithdraw())
        .to.emit(policyTreasury, "EmergencyWithdrawal");

      const newBalance = await ethers.provider.getBalance(await policyTreasury.getAddress());
      expect(newBalance).to.equal(0);
    });

    it("Should revert if non-owner tries to withdraw", async function () {
      await expect(
        policyTreasury.connect(user1).emergencyWithdraw()
      ).to.be.revertedWithCustomError(policyTreasury, "OwnableUnauthorizedAccount");
    });
  });

  describe("Pause/Unpause", function () {
    it("Should allow owner to pause and unpause", async function () {
      await policyTreasury.pause();
      
      await expect(
        policyTreasury.connect(user1).buyPolicy(30, ethers.parseEther("0.1"), 86400, {
          value: ethers.parseEther("0.01")
        })
      ).to.be.revertedWithCustomError(policyTreasury, "EnforcedPause");

      await policyTreasury.unpause();

      await expect(
        policyTreasury.connect(user1).buyPolicy(30, ethers.parseEther("0.1"), 86400, {
          value: ethers.parseEther("0.01")
        })
      ).to.emit(policyTreasury, "PolicyPurchased");
    });
  });
});
