const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Phase 2: Cryptography & Cross-Chain", function () {
  let anRegistry, bridge, lnc, ace, owner, node1, node2;

  beforeEach(async function () {
    [owner, node1, node2] = await ethers.getSigners();
    
    const LNC = await ethers.getContractFactory("LincoinToken");
    lnc = await LNC.deploy();
    
    const ACE = await ethers.getContractFactory("AtomicCommitmentEngine");
    const VNT = await ethers.getContractFactory("VerifiableNamedToken");
    const vnt = await VNT.deploy();
    ace = await hre.upgrades.deployProxy(ACE, [owner.address, await vnt.getAddress()], { initializer: 'initialize', kind: 'uups' });
    
    const AN = await ethers.getContractFactory("AttestationNodeRegistry");
    anRegistry = await hre.upgrades.deployProxy(AN, [await lnc.getAddress(), await ace.getAddress()], { initializer: 'initialize', kind: 'uups' });
    
    const Bridge = await ethers.getContractFactory("CrossChainBridge");
    bridge = await hre.upgrades.deployProxy(Bridge, [], { initializer: 'initialize', kind: 'uups' });
  });

  describe("Attestation Nodes", function () {
    it("Should register node with sufficient stake", async function () {
      await anRegistry.connect(node1).registerNode(ethers.parseEther("100000"));
      const node = await anRegistry.nodes(node1.address);
      expect(node.active).to.equal(true);
      expect(node.stakedLNC).to.equal(ethers.parseEther("100000"));
    });

    it("Should reject insufficient stake", async function () {
      await expect(
        anRegistry.connect(node1).registerNode(ethers.parseEther("50000"))
      ).to.be.revertedWith("AN: Insufficient stake");
    });
  });

  describe("Cross-Chain Bridge", function () {
    it("Should send cross-chain message", async function () {
      const tx = await bridge.sendMessage(137, node1.address, "0x1234");
      const receipt = await tx.wait();
      expect(receipt.logs.length).to.be.greaterThan(0);
    });

    it("Should reject unsupported chains", async function () {
      await expect(
        bridge.sendMessage(999, node1.address, "0x1234")
      ).to.be.revertedWith("Chain not supported");
    });
  });
});
