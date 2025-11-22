const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Core Contracts Only...\n");
  const [deployer] = await hre.ethers.getSigners();
  
  // Deploy LNC (already deployed)
  console.log("LNC already at: 0xbe1Ef3859999dE56C5cd5e8a946f420c7c58D7e9");
  
  // Deploy VNT (already deployed)  
  console.log("VNT already at: 0x50c7407115dC99CB645FD551518D779174cd945F");
  
  // Deploy ACE only
  console.log("\n📦 Deploying ACE...");
  const ACE = await hre.ethers.getContractFactory("AtomicCommitmentEngine");
  const ace = await hre.upgrades.deployProxy(ACE, [deployer.address, "0x50c7407115dC99CB645FD551518D779174cd945F"], { kind: 'uups' });
  await ace.waitForDeployment();
  console.log("✅ ACE:", await ace.getAddress());
}

main().catch(console.error);
