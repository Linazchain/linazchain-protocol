const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Linazchain to Polygon Amoy...\n");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);
  console.log("Balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "MATIC\n");

  const addresses = {};

  // 1. LNC Token
  console.log("📦 Deploying LNC Token...");
  const LNC = await hre.ethers.getContractFactory("LincoinToken");
  const lnc = await LNC.deploy();
  await lnc.waitForDeployment();
  addresses.lnc = await lnc.getAddress();
  console.log("✅ LNC:", addresses.lnc);

  // 2. VNT Registry
  console.log("\n📦 Deploying VNT Registry...");
  const VNT = await hre.ethers.getContractFactory("VerifiableNamedToken");
  const vnt = await VNT.deploy();
  await vnt.waitForDeployment();
  addresses.vnt = await vnt.getAddress();
  console.log("✅ VNT:", addresses.vnt);

  // 3. VAA Factory
  console.log("\n📦 Deploying VAA Factory...");
  const VAAFactory = await hre.ethers.getContractFactory("VAAFactory");
  const vaaFactory = await VAAFactory.deploy(deployer.address);
  await vaaFactory.waitForDeployment();
  addresses.vaaFactory = await vaaFactory.getAddress();
  console.log("✅ VAA Factory:", addresses.vaaFactory);

  // 4. ACE
  console.log("\n📦 Deploying ACE...");
  const ACE = await hre.ethers.getContractFactory("AtomicCommitmentEngine");
  const ace = await hre.upgrades.deployProxy(ACE, [deployer.address, addresses.vnt], { kind: 'uups' });
  await ace.waitForDeployment();
  addresses.ace = await ace.getAddress();
  console.log("✅ ACE:", addresses.ace);

  // 5. Attestation Registry
  console.log("\n📦 Deploying Attestation Registry...");
  const AN = await hre.ethers.getContractFactory("AttestationNodeRegistry");
  const an = await hre.upgrades.deployProxy(AN, [addresses.lnc, addresses.ace], { kind: 'uups' });
  await an.waitForDeployment();
  addresses.attestationRegistry = await an.getAddress();
  console.log("✅ Attestation Registry:", addresses.attestationRegistry);

  // 6. Cross-Chain Bridge
  console.log("\n📦 Deploying Cross-Chain Bridge...");
  const Bridge = await hre.ethers.getContractFactory("CrossChainBridge");
  const bridge = await hre.upgrades.deployProxy(Bridge, [], { kind: 'uups' });
  await bridge.waitForDeployment();
  addresses.bridge = await bridge.getAddress();
  console.log("✅ Bridge:", addresses.bridge);

  console.log("\n" + "=".repeat(60));
  console.log("🎉 DEPLOYMENT COMPLETE");
  console.log("=".repeat(60));
  console.log(JSON.stringify(addresses, null, 2));
  console.log("\nSave these addresses for verification and frontend integration.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
