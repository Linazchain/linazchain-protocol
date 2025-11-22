const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AtomicCommitmentEngine (ACE)", function () {
  let ace, vnt, owner, user, an1, an2, an3;

  beforeEach(async function () {
    [owner, user, an1, an2, an3] = await ethers.getSigners();
    
    const VNT = await ethers.getContractFactory("VerifiableNamedToken");
    vnt = await VNT.deploy();
    await vnt.waitForDeployment();
    
    const ACE = await ethers.getContractFactory("AtomicCommitmentEngine");
    ace = await hre.upgrades.deployProxy(
      ACE,
      [owner.address, await vnt.getAddress()],
      { initializer: 'initialize', kind: 'uups' }
    );
    await ace.waitForDeployment();
    
    await ace.addAttestationNode(an1.address);
    await ace.addAttestationNode(an2.address);
    await ace.addAttestationNode(an3.address);
  });

  describe("Initialization", function () {
    it("Should initialize with correct parameters", async function () {
      expect(await ace.baseUtilityFee()).to.equal(ethers.parseEther("0.005"));
      expect(await ace.requiredAttestations()).to.equal(3);
    });

    it("Should register attestation nodes", async function () {
      expect(await ace.isAttestationNode(an1.address)).to.equal(true);
    });
  });

  describe("CT Creation", function () {
    it("Should create a Composite Transaction", async function () {
      const tx = await ace.createCT([1, 137], [user.address, user.address], ["0x", "0x"], [ethers.parseEther("1"), ethers.parseEther("2")], true);
      const receipt = await tx.wait();
      const event = receipt.logs.find(log => {
        try {
          return ace.interface.parseLog(log).name === 'CTCreated';
        } catch {
          return false;
        }
      });
      const ctId = ace.interface.parseLog(event).args.ctId;
      const ct = await ace.getCT(ctId);
      expect(ct.stepCount).to.equal(2);
    });

    it("Should calculate fees correctly", async function () {
      const tx = await ace.createCT([1], [user.address], ["0x"], [ethers.parseEther("100")], false);
      const receipt = await tx.wait();
      const event = receipt.logs.find(log => {
        try {
          return ace.interface.parseLog(log).name === 'CTCreated';
        } catch {
          return false;
        }
      });
      const ctId = ace.interface.parseLog(event).args.ctId;
      const ct = await ace.getCT(ctId);
      const expectedFee = ethers.parseEther("0.005") + ethers.parseEther("0.1");
      expect(ct.totalFee).to.equal(expectedFee);
    });

    it("Should reject empty CT", async function () {
      await expect(ace.createCT([], [], [], [], false)).to.be.revertedWith("ACE: Empty CT");
    });

    it("Should reject mismatched arrays", async function () {
      await expect(
        ace.createCT([1], [user.address], ["0x"], [ethers.parseEther("1"), ethers.parseEther("2")], false)
      ).to.be.revertedWith("ACE: Array length mismatch");
    });
  });

  describe("CT Execution", function () {
    it("Should execute CT without attestation requirement", async function () {
      const tx = await ace.createCT([1], [user.address], ["0x"], [ethers.parseEther("1")], false);
      const receipt = await tx.wait();
      const event = receipt.logs.find(log => {
        try {
          return ace.interface.parseLog(log).name === 'CTCreated';
        } catch {
          return false;
        }
      });
      const ctId = ace.interface.parseLog(event).args.ctId;
      await ace.executeStep(ctId);
      const ct = await ace.getCT(ctId);
      expect(ct.status).to.equal(2);
    });

    it("Should track multi-step execution", async function () {
      const tx = await ace.createCT([1, 137, 42161], [user.address, user.address, user.address], ["0x", "0x", "0x"], [ethers.parseEther("1"), ethers.parseEther("1"), ethers.parseEther("1")], false);
      const receipt = await tx.wait();
      const event = receipt.logs.find(log => {
        try {
          return ace.interface.parseLog(log).name === 'CTCreated';
        } catch {
          return false;
        }
      });
      const ctId = ace.interface.parseLog(event).args.ctId;
      
      await ace.executeStep(ctId);
      await ace.executeStep(ctId);
      await ace.executeStep(ctId);
      
      const ct = await ace.getCT(ctId);
      expect(ct.status).to.equal(2);
    });
  });
});
