const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying VAA System...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // For now, use deployer as entryPoint (in production, use real ERC-4337 EntryPoint)
  const entryPoint = deployer.address;

  // Deploy Factory
  console.log("\n📦 Deploying VAAFactory...");
  const VAAFactory = await hre.ethers.getContractFactory("VAAFactory");
  const factory = await VAAFactory.deploy(entryPoint);
  await factory.waitForDeployment();
  
  const factoryAddress = await factory.getAddress();
  console.log("✅ VAAFactory deployed to:", factoryAddress);

  // Create a demo VAA
  console.log("\n📦 Creating demo VAA...");
  const owners = [deployer.address];
  const guardians = [deployer.address]; // In production, use separate addresses
  
  const tx = await factory.createAccount(
    owners,
    1, // 1-of-1 multisig
    guardians,
    1, // 1 guardian needed
    hre.ethers.randomBytes(32)
  );
  
  const receipt = await tx.wait();
  const event = receipt.logs.find(log => {
    try {
      return factory.interface.parseLog(log).name === 'AccountCreated';
    } catch {
      return false;
    }
  });
  
  const vaaAddress = factory.interface.parseLog(event).args.account;
  console.log("✅ Demo VAA created at:", vaaAddress);

  console.log("\n✅ VAA System Deployment Complete!");
  console.log("\nDeployment Summary:");
  console.log("-------------------");
  console.log("VAAFactory:", factoryAddress);
  console.log("Demo VAA:", vaaAddress);
  console.log("EntryPoint:", entryPoint);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
