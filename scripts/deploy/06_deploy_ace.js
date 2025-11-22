const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Atomic Commitment Engine (ACE)...");

  const [deployer, an1, an2, an3] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // Get VNT address (update if needed)
  const VNT_ADDRESS = process.env.VNT_ADDRESS || deployer.address;

  // Deploy ACE
  console.log("\n📦 Deploying ACE...");
  const ACE = await hre.ethers.getContractFactory("AtomicCommitmentEngine");
  const ace = await hre.upgrades.deployProxy(
    ACE,
    [deployer.address, VNT_ADDRESS],
    { initializer: 'initialize', kind: 'uups' }
  );
  await ace.waitForDeployment();
  
  const aceAddress = await ace.getAddress();
  console.log("✅ ACE deployed to:", aceAddress);

  // Add attestation nodes (demo)
  console.log("\n📦 Registering Attestation Nodes...");
  await ace.addAttestationNode(an1.address);
  await ace.addAttestationNode(an2.address);
  await ace.addAttestationNode(an3.address);
  console.log("✅ Registered 3 attestation nodes");

  console.log("\n✅ ACE System Deployment Complete!");
  console.log("\nDeployment Summary:");
  console.log("-------------------");
  console.log("ACE:", aceAddress);
  console.log("VNT Registry:", VNT_ADDRESS);
  console.log("Fee Collector:", deployer.address);
  console.log("Base Utility Fee:", ethers.formatEther(await ace.baseUtilityFee()), "LNC");
  console.log("Required Attestations:", (await ace.requiredAttestations()).toString());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
