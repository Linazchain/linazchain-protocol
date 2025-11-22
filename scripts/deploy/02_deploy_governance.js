const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying V-GOV DAO Governance System...");

  const [deployer] = await hre.ethers.getSigners();
  
  // Get LNC token address (you'll need to update this)
  const LNC_ADDRESS = process.env.LNC_ADDRESS || "REPLACE_WITH_LNC_ADDRESS";
  
  console.log("Deploying with account:", deployer.address);
  console.log("LNC Token:", LNC_ADDRESS);

  // Deploy Timelock
  console.log("\n📦 Deploying TimelockController...");
  const TimelockController = await hre.ethers.getContractFactory("@openzeppelin/contracts/governance/TimelockController.sol:TimelockController");
  const minDelay = 2 * 24 * 60 * 60; // 2 days
  const timelock = await TimelockController.deploy(
    minDelay,
    [], // proposers (will be set to governor)
    [], // executors (will be set to governor)
    deployer.address // admin
  );
  await timelock.waitForDeployment();
  const timelockAddress = await timelock.getAddress();
  console.log("✅ Timelock deployed to:", timelockAddress);

  // Deploy Governor
  console.log("\n📦 Deploying VGovDAO Governor...");
  const VGovDAO = await hre.ethers.getContractFactory("VGovDAO");
  const governor = await hre.upgrades.deployProxy(
    VGovDAO,
    [LNC_ADDRESS, timelockAddress],
    { initializer: 'initialize', kind: 'uups' }
  );
  await governor.waitForDeployment();
  const governorAddress = await governor.getAddress();
  console.log("✅ VGovDAO deployed to:", governorAddress);

  // Setup roles
  console.log("\n🔐 Setting up Timelock roles...");
  const PROPOSER_ROLE = await timelock.PROPOSER_ROLE();
  const EXECUTOR_ROLE = await timelock.EXECUTOR_ROLE();
  const CANCELLER_ROLE = await timelock.CANCELLER_ROLE();
  const DEFAULT_ADMIN_ROLE = await timelock.DEFAULT_ADMIN_ROLE();

  await timelock.grantRole(PROPOSER_ROLE, governorAddress);
  await timelock.grantRole(EXECUTOR_ROLE, governorAddress);
  await timelock.grantRole(CANCELLER_ROLE, governorAddress);
  
  // Renounce admin role (governance takes over)
  await timelock.revokeRole(DEFAULT_ADMIN_ROLE, deployer.address);
  
  console.log("✅ Governance setup complete!");
  console.log("\nDeployment Summary:");
  console.log("-------------------");
  console.log("Timelock:", timelockAddress);
  console.log("Governor:", governorAddress);
  console.log("LNC Token:", LNC_ADDRESS);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
