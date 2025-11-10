
import { ethers } from "hardhat";
import fs from "fs";
import path from "path";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH");

  // Deploy PolicyTreasury
  console.log("\nDeploying PolicyTreasury...");
  const PolicyTreasury = await ethers.getContractFactory("PolicyTreasury");
  const policyTreasury = await PolicyTreasury.deploy();
  await policyTreasury.waitForDeployment();
  const policyTreasuryAddress = await policyTreasury.getAddress();
  console.log("PolicyTreasury deployed to:", policyTreasuryAddress);

  // Deploy MockOracle
  console.log("\nDeploying MockOracle...");
  const MockOracle = await ethers.getContractFactory("MockOracle");
  const mockOracle = await MockOracle.deploy(policyTreasuryAddress);
  await mockOracle.waitForDeployment();
  const mockOracleAddress = await mockOracle.getAddress();
  console.log("MockOracle deployed to:", mockOracleAddress);

  // Save contract addresses and ABIs to a file for the frontend
  console.log("\nSaving contract configuration for frontend...");
  saveFrontendFiles({
    PolicyTreasury: policyTreasuryAddress,
    MockOracle: mockOracleAddress,
  });

  console.log("\n✅ Deployment complete!");
  console.log("PolicyTreasury:", policyTreasuryAddress);
  console.log("MockOracle:", mockOracleAddress);
}

// Helper function to save frontend configuration
function saveFrontendFiles(contracts: { [name: string]: string }) {
  const contractsDir = path.join(__dirname, "..", "frontend", "src", "contracts");
  const abisDir = path.join(__dirname, "..", "frontend", "src", "abis");

  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  if (!fs.existsSync(abisDir)) {
    fs.mkdirSync(abisDir, { recursive: true });
  }

  // Save contract addresses
  fs.writeFileSync(
    path.join(contractsDir, "contract-addresses.json"),
    JSON.stringify(contracts, undefined, 2)
  );
  
  // Copy ABIs
  const PolicyTreasuryArtifact = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "artifacts", "contracts", "PolicyTreasury.sol", "PolicyTreasury.json"), "utf8")
  );
  fs.writeFileSync(
    path.join(abisDir, "PolicyTreasury.json"),
    JSON.stringify(PolicyTreasuryArtifact.abi, null, 2)
  );

  const MockOracleArtifact = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "artifacts", "contracts", "MockOracle.sol", "MockOracle.json"), "utf8")
  );
  fs.writeFileSync(
    path.join(abisDir, "MockOracle.json"),
    JSON.stringify(MockOracleArtifact.abi, null, 2)
  );
  
  console.log("Contract addresses saved to 'frontend/src/contracts/contract-addresses.json'");
  console.log("Contract ABIs saved to 'frontend/src/abis/'");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
