const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Remaining Contracts...\n");

  // 1. PriceOracle
  console.log("📊 Deploying PriceOracle...");
  const PriceOracle = await hre.ethers.deployContract("PriceOracle");
  await PriceOracle.waitForDeployment();
  const oracleAddr = await PriceOracle.getAddress();
  console.log("✅ PriceOracle:", oracleAddr);
  await PriceOracle.initialize();
  console.log("   Initialized");

  // 2. CrossChainBridge
  console.log("\n🌉 Deploying CrossChainBridge...");
  const Bridge = await hre.ethers.deployContract("CrossChainBridge");
  await Bridge.waitForDeployment();
  const bridgeAddr = await Bridge.getAddress();
  console.log("✅ Bridge:", bridgeAddr);
  await Bridge.initialize();
  console.log("   Initialized");

  // 3. AtomicSwapRouter
  console.log("\n🔄 Deploying AtomicSwapRouter...");
  const SwapRouter = await hre.ethers.deployContract("AtomicSwapRouter");
  await SwapRouter.waitForDeployment();
  const swapAddr = await SwapRouter.getAddress();
  console.log("✅ SwapRouter:", swapAddr);
  await SwapRouter.initialize();
  console.log("   Initialized");

  console.log("\n✨ Deployment Complete!\n");
  console.log("PriceOracle:", oracleAddr);
  console.log("CrossChainBridge:", bridgeAddr);
  console.log("AtomicSwapRouter:", swapAddr);
}

main().catch(console.error);
