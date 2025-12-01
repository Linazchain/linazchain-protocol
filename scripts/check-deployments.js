const hre = require("hardhat");

async function main() {
  console.log("🔍 Checking Deployed Contracts on Polygon Amoy...\n");

  const addresses = {
    "LincoinToken": "0x97C952cd5cB05159342f5cF8e56a6D5cd3193542",
    "VerifiableNamedToken": "0xdF58A3b432FB1bD17784Bee57BD09E2510921230",
    "VAAFactory": "0xE3Fe7ba437924608E7EB94Fc7a5f9948e24eFeAa"
  };

  for (const [name, address] of Object.entries(addresses)) {
    try {
      const code = await hre.ethers.provider.getCode(address);
      const isDeployed = code !== "0x";
      
      console.log(`${isDeployed ? "✅" : "❌"} ${name}`);
      console.log(`   Address: ${address}`);
      console.log(`   Status: ${isDeployed ? "DEPLOYED" : "NOT FOUND"}`);
      
      if (isDeployed) {
        console.log(`   Explorer: https://amoy.polygonscan.com/address/${address}`);
      }
      console.log();
    } catch (error) {
      console.log(`❌ ${name}: Error checking - ${error.message}\n`);
    }
  }

  // Check balance for more deployments
  const [deployer] = await hre.ethers.getSigners();
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Current Balance:", hre.ethers.formatEther(balance), "MATIC");
  console.log("📍 Deployer Address:", deployer.address);
}

main().catch(console.error);
