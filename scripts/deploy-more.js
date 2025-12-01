const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Additional Contracts...\n");

  // Already deployed
  const LNC_ADDRESS = "0x97C952cd5cB05159342f5cF8e56a6D5cd3193542";
  const VNT_ADDRESS = "0xdF58A3b432FB1bD17784Bee57BD09E2510921230";

  // 1. FeeDistribution
  console.log("📦 Deploying FeeDistribution...");
  const FeeDistribution = await hre.ethers.deployContract("FeeDistribution");
  await FeeDistribution.waitForDeployment();
  const feeDistAddr = await FeeDistribution.getAddress();
  console.log("✅ FeeDistribution:", feeDistAddr);
  await FeeDistribution.initialize(LNC_ADDRESS);
  console.log("   Initialized with LNC token");

  // 2. AtomicCommitmentEngine (ACE)
  console.log("\n⚛️ Deploying ACE...");
  const ACE = await hre.ethers.deployContract("AtomicCommitmentEngine");
  await ACE.waitForDeployment();
  const aceAddr = await ACE.getAddress();
  console.log("✅ ACE:", aceAddr);
  await ACE.initialize(feeDistAddr, VNT_ADDRESS);
  console.log("   Initialized with FeeDistribution and VNT");

  // 3. GasHedgingVault
  console.log("\n💰 Deploying GasHedgingVault...");
  const GHV = await hre.ethers.deployContract("GasHedgingVault");
  await GHV.waitForDeployment();
  const ghvAddr = await GHV.getAddress();
  console.log("✅ GHV:", ghvAddr);
  await GHV.initialize(LNC_ADDRESS, aceAddr);
  console.log("   Initialized with LNC and ACE");

  // 4. PriceOracle
  console.log("\n📊 Deploying PriceOracle...");
  const PriceOracle = await hre.ethers.deployContract("PriceOracle");
  await PriceOracle.waitForDeployment();
  const oracleAddr = await PriceOracle.getAddress();
  console.log("✅ PriceOracle:", oracleAddr);
  await PriceOracle.initialize();
  console.log("   Initialized");

  // 5. CrossChainBridge
  console.log("\n🌉 Deploying CrossChainBridge...");
  const Bridge = await hre.ethers.deployContract("CrossChainBridge");
  await Bridge.waitForDeployment();
  const bridgeAddr = await Bridge.getAddress();
  console.log("✅ Bridge:", bridgeAddr);
  await Bridge.initialize();
  console.log("   Initialized");

  // 6. AtomicSwapRouter
  console.log("\n🔄 Deploying AtomicSwapRouter...");
  const SwapRouter = await hre.ethers.deployContract("AtomicSwapRouter");
  await SwapRouter.waitForDeployment();
  const swapAddr = await SwapRouter.getAddress();
  console.log("✅ SwapRouter:", swapAddr);
  await SwapRouter.initialize();
  console.log("   Initialized");

  console.log("\n✨ All Contracts Deployed!\n");
  console.log("📝 Summary:");
  console.log("LNC:", LNC_ADDRESS);
  console.log("VNT:", VNT_ADDRESS);
  console.log("VAAFactory: 0xE3Fe7ba437924608E7EB94Fc7a5f9948e24eFeAa");
  console.log("FeeDistribution:", feeDistAddr);
  console.log("ACE:", aceAddr);
  console.log("GasHedgingVault:", ghvAddr);
  console.log("PriceOracle:", oracleAddr);
  console.log("CrossChainBridge:", bridgeAddr);
  console.log("AtomicSwapRouter:", swapAddr);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
