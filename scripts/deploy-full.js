const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Linazchain Protocol...\n");

  // 1. Core Contracts
  console.log("📦 Deploying Core...");
  const LNC = await hre.ethers.deployContract("LincoinToken");
  await LNC.waitForDeployment();
  console.log("✅ LNC:", await LNC.getAddress());

  const FeeDistribution = await hre.ethers.deployContract("FeeDistribution");
  await FeeDistribution.waitForDeployment();
  await FeeDistribution.initialize(await LNC.getAddress());
  console.log("✅ FeeDistribution:", await FeeDistribution.getAddress());

  // 2. Security
  console.log("\n🔐 Deploying Security...");
  const VNT = await hre.ethers.deployContract("VerifiableNamedToken");
  await VNT.waitForDeployment();
  console.log("✅ VNT:", await VNT.getAddress());

  const VAAFactory = await hre.ethers.deployContract("VAAFactory", ["0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789"]);
  await VAAFactory.waitForDeployment();
  console.log("✅ VAAFactory:", await VAAFactory.getAddress());

  // 3. Economic
  console.log("\n💰 Deploying Economic...");
  const GHV = await hre.ethers.deployContract("GasHedgingVault");
  await GHV.waitForDeployment();
  await GHV.initialize(await LNC.getAddress(), ethers.ZeroAddress);
  console.log("✅ GHV:", await GHV.getAddress());

  const PriceOracle = await hre.ethers.deployContract("PriceOracle");
  await PriceOracle.waitForDeployment();
  await PriceOracle.initialize();
  console.log("✅ PriceOracle:", await PriceOracle.getAddress());

  // 4. Core Engine
  console.log("\n⚛️ Deploying ACE...");
  const ACE = await hre.ethers.deployContract("AtomicCommitmentEngine");
  await ACE.waitForDeployment();
  await ACE.initialize(await FeeDistribution.getAddress(), await VNT.getAddress());
  console.log("✅ ACE:", await ACE.getAddress());

  // 5. Cross-Chain
  console.log("\n🌉 Deploying Cross-Chain...");
  const Bridge = await hre.ethers.deployContract("CrossChainBridge");
  await Bridge.waitForDeployment();
  await Bridge.initialize();
  console.log("✅ Bridge:", await Bridge.getAddress());

  // 6. DeFi
  console.log("\n🔄 Deploying DeFi...");
  const SwapRouter = await hre.ethers.deployContract("AtomicSwapRouter");
  await SwapRouter.waitForDeployment();
  await SwapRouter.initialize();
  console.log("✅ SwapRouter:", await SwapRouter.getAddress());

  console.log("\n✨ Deployment Complete!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
