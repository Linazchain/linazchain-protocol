const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Core Contracts...\n");

  const LNC = await hre.ethers.deployContract("LincoinToken");
  await LNC.waitForDeployment();
  console.log("✅ LNC:", await LNC.getAddress());

  const VNT = await hre.ethers.deployContract("VerifiableNamedToken");
  await VNT.waitForDeployment();
  console.log("✅ VNT:", await VNT.getAddress());

  const VAAFactory = await hre.ethers.deployContract("VAAFactory", ["0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789"]);
  await VAAFactory.waitForDeployment();
  console.log("✅ VAAFactory:", await VAAFactory.getAddress());

  console.log("\n✨ Core deployment complete!");
}

main().catch(console.error);
