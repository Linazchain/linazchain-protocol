const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying VNT System...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // Deploy VNT Registry
  console.log("\n📦 Deploying VerifiableNamedToken (VNT)...");
  const VNT = await hre.ethers.getContractFactory("VerifiableNamedToken");
  const vnt = await VNT.deploy();
  await vnt.waitForDeployment();
  
  const vntAddress = await vnt.getAddress();
  console.log("✅ VNT Registry deployed to:", vntAddress);

  // Create demo VNTs
  console.log("\n📦 Creating demo VNTs...");
  
  // VNT 1: EOA wallet
  const tx1 = await vnt.mintVNT(
    deployer.address,
    "My Main Wallet",
    1,
    "Ethereum Mainnet"
  );
  await tx1.wait();
  console.log("✅ VNT #1 created: My Main Wallet");

  // VNT 2: Contract (using LNC token as example)
  const LNC_ADDRESS = process.env.LNC_ADDRESS || deployer.address;
  const tx2 = await vnt.mintVNT(
    LNC_ADDRESS,
    "LNC Token Contract",
    1,
    "Ethereum Mainnet"
  );
  await tx2.wait();
  console.log("✅ VNT #2 created: LNC Token Contract");

  // VNT 3: Cross-chain address
  const tx3 = await vnt.mintVNT(
    deployer.address,
    "Polygon Wallet",
    137,
    "Polygon PoS"
  );
  await tx3.wait();
  console.log("✅ VNT #3 created: Polygon Wallet");

  const totalSupply = await vnt.totalSupply();
  console.log("\n✅ VNT System Deployment Complete!");
  console.log("\nDeployment Summary:");
  console.log("-------------------");
  console.log("VNT Registry:", vntAddress);
  console.log("Total VNTs Created:", totalSupply.toString());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
