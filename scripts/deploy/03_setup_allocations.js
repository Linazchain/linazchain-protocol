const hre = require("hardhat");

async function main() {
  console.log("🚀 Setting up LNC Token Allocations...");

  const LNC_ADDRESS = process.env.LNC_ADDRESS || "REPLACE_WITH_LNC_ADDRESS";
  
  const [deployer] = await hre.ethers.getSigners();
  
  // Create allocation wallets (in production, use real addresses)
  const communityIncentives = process.env.COMMUNITY_ADDRESS || deployer.address;
  const daoTreasury = process.env.DAO_TREASURY_ADDRESS || deployer.address;
  const seedSale = process.env.SEED_SALE_ADDRESS || deployer.address;
  const coreTeam = process.env.CORE_TEAM_ADDRESS || deployer.address;
  const ecosystemDev = process.env.ECOSYSTEM_DEV_ADDRESS || deployer.address;
  const publicLaunch = process.env.PUBLIC_LAUNCH_ADDRESS || deployer.address;

  const LincoinToken = await hre.ethers.getContractFactory("LincoinToken");
  const lnc = LincoinToken.attach(LNC_ADDRESS);

  console.log("Setting allocations...");
  const tx = await lnc.setAllocations(
    communityIncentives,
    daoTreasury,
    seedSale,
    coreTeam,
    ecosystemDev,
    publicLaunch
  );
  await tx.wait();

  console.log("✅ Allocations set successfully!");
  console.log("\nAllocation Addresses:");
  console.log("---------------------");
  console.log("Community Incentives:", communityIncentives);
  console.log("DAO Treasury:", daoTreasury);
  console.log("Seed Sale:", seedSale);
  console.log("Core Team:", coreTeam);
  console.log("Ecosystem Dev:", ecosystemDev);
  console.log("Public Launch:", publicLaunch);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
