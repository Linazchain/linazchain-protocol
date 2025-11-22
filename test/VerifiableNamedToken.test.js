const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VerifiableNamedToken (VNT)", function () {
  let vnt, owner, addr1, addr2, mockContract;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const VNT = await ethers.getContractFactory("VerifiableNamedToken");
    vnt = await VNT.deploy();
    await vnt.waitForDeployment();
    
    // Deploy a mock contract for testing
    const MockContract = await ethers.getContractFactory("LincoinToken");
    mockContract = await MockContract.deploy();
    await mockContract.waitForDeployment();
  });

  describe("Minting", function () {
    it("Should mint VNT with correct metadata", async function () {
      const tx = await vnt.mintVNT(
        addr1.address,
        "Alice's Wallet",
        1, // Ethereum
        "Ethereum Mainnet"
      );
      
      await tx.wait();
      
      const vntData = await vnt.getVNT(1);
      expect(vntData.targetAddress).to.equal(addr1.address);
      expect(vntData.humanTag).to.equal("Alice's Wallet");
      expect(vntData.chainId).to.equal(1);
      expect(vntData.creator).to.equal(owner.address);
    });

    it("Should detect contract addresses", async function () {
      const contractAddr = await mockContract.getAddress();
      await vnt.mintVNT(
        contractAddr,
        "LNC Token Contract",
        1,
        "Ethereum Mainnet"
      );
      
      const vntData = await vnt.getVNT(1);
      expect(vntData.isContract).to.equal(true);
    });

    it("Should detect EOA addresses", async function () {
      await vnt.mintVNT(
        addr1.address,
        "EOA Wallet",
        1,
        "Ethereum Mainnet"
      );
      
      const vntData = await vnt.getVNT(1);
      expect(vntData.isContract).to.equal(false);
    });

    it("Should prevent duplicate tags for same user", async function () {
      await vnt.mintVNT(addr1.address, "Test Tag", 1, "Ethereum");
      
      await expect(
        vnt.mintVNT(addr2.address, "Test Tag", 1, "Ethereum")
      ).to.be.revertedWith("VNT: Tag already used");
    });

    it("Should reject invalid addresses", async function () {
      await expect(
        vnt.mintVNT(ethers.ZeroAddress, "Invalid", 1, "Ethereum")
      ).to.be.revertedWith("VNT: Invalid address");
    });
  });

  describe("Verification", function () {
    it("Should verify VNT correctly", async function () {
      await vnt.mintVNT(addr1.address, "Test", 1, "Ethereum");
      
      const isValid = await vnt.verifyVNT(1, addr1.address, 1);
      expect(isValid).to.equal(true);
    });

    it("Should reject incorrect address", async function () {
      await vnt.mintVNT(addr1.address, "Test", 1, "Ethereum");
      
      const isValid = await vnt.verifyVNT(1, addr2.address, 1);
      expect(isValid).to.equal(false);
    });

    it("Should reject incorrect chain", async function () {
      await vnt.mintVNT(addr1.address, "Test", 1, "Ethereum");
      
      const isValid = await vnt.verifyVNT(1, addr1.address, 137);
      expect(isValid).to.equal(false);
    });
  });

  describe("Lookups", function () {
    it("Should return VNTs for specific address", async function () {
      await vnt.mintVNT(addr1.address, "VNT 1", 1, "Ethereum");
      await vnt.mintVNT(addr1.address, "VNT 2", 1, "Ethereum");
      
      const vnts = await vnt.getVNTsForAddress(addr1.address, 1);
      expect(vnts.length).to.equal(2);
    });

    it("Should return owned VNTs", async function () {
      await vnt.mintVNT(addr1.address, "VNT 1", 1, "Ethereum");
      await vnt.mintVNT(addr2.address, "VNT 2", 1, "Ethereum");
      
      const owned = await vnt.getOwnedVNTs(owner.address);
      expect(owned.length).to.equal(2);
    });

    it("Should track total supply", async function () {
      await vnt.mintVNT(addr1.address, "VNT 1", 1, "Ethereum");
      await vnt.mintVNT(addr2.address, "VNT 2", 1, "Ethereum");
      
      const total = await vnt.totalSupply();
      expect(total).to.equal(2);
    });
  });

  describe("Immutability", function () {
    it("Should maintain immutable address after transfer", async function () {
      await vnt.mintVNT(addr1.address, "Test", 1, "Ethereum");
      
      // Transfer VNT to addr1
      await vnt.transferFrom(owner.address, addr1.address, 1);
      
      // Address should still be the same
      const vntData = await vnt.getVNT(1);
      expect(vntData.targetAddress).to.equal(addr1.address);
    });
  });
});
