const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying VAAFactory...\n");

  const VAAFactory = await hre.ethers.deployContract("VAAFactory", ["0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789"]);
  await VAAFactory.waitForDeployment();
  console.log("✅ VAAFactory:", await VAAFactory.getAddress());
  
  console.log("\n📝 All Deployed Addresses:");
  console.log("LNC: 0x97C952cd5cB05159342f5cF8e56a6D5cd3193542");
  console.log("VNT: 0xdF58A3b432FB1bD17784Bee57BD09E2510921230");
  console.log("VAAFactory:", await VAAFactory.getAddress());
}

main().catch(console.error);
