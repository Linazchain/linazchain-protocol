const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Phase 3: Economic Systems", function () {
  let ghv, feeDist, lnc, ace, owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    
    const LNC = await ethers.getContractFactory("LincoinToken");
    lnc = await LNC.deploy();
    
    const VNT = await ethers.getContractFactory("VerifiableNamedToken");
    const vnt = await VNT.deploy();
    
    const ACE = await ethers.getContractFactory("AtomicCommitmentEngine");
    ace = await hre.upgrades.deployProxy(ACE, [owner.address, await vnt.getAddress()], { kind: 'uups' });
    
    const GHV = await ethers.getContractFactory("GasHedgingVault");
    ghv = await hre.upgrades.deployProxy(GHV, [await lnc.getAddress(), await ace.getAddress()], { kind: 'uups' });
    
    const FD = await ethers.getContractFactory("FeeDistribution");
    feeDist = await hre.upgrades.deployProxy(FD, [await lnc.getAddress()], { kind: 'uups' });
  });

  describe("Gas Hedging Vault", function () {
    it("Should accept surplus storage", async function () {
      await ghv.storeSurplus({ value: ethers.parseEther("1") });
      expect(await ghv.ethReserve()).to.equal(ethers.parseEther("1"));
    });

    it("Should inject reserves", async function () {
      await ghv.injectReserves(1000, ethers.parseEther("0.5"), 0, { value: ethers.parseEther("0.5") });
      expect(await ghv.ethReserve()).to.equal(ethers.parseEther("0.5"));
    });
  });

  describe("Fee Distribution", function () {
    it("Should distribute fees correctly", async function () {
      await feeDist.distributeFees(ethers.parseEther("100"));
      expect(await feeDist.totalBurned()).to.equal(ethers.parseEther("40"));
      expect(await feeDist.pmfBalance()).to.equal(ethers.parseEther("30"));
      expect(await feeDist.daoBalance()).to.equal(ethers.parseEther("30"));
    });

    it("Should allow PMF withdrawal", async function () {
      await feeDist.distributeFees(ethers.parseEther("100"));
      await feeDist.withdrawPMF(owner.address, ethers.parseEther("10"));
      expect(await feeDist.pmfBalance()).to.equal(ethers.parseEther("20"));
    });
  });
});
