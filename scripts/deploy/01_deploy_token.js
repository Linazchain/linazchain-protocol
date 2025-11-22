const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Lincoin Token (LNC)...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const LincoinToken = await hre.ethers.getContractFactory("LincoinToken");
  const lnc = await LincoinToken.deploy();
  await lnc.waitForDeployment();

  const address = await lnc.getAddress();
  console.log("✅ LNC Token deployed to:", address);
  
  // Verify total supply
  const totalSupply = await lnc.TOTAL_SUPPLY();
  console.log("Total Supply:", hre.ethers.formatEther(totalSupply), "LNC");

  return address;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
