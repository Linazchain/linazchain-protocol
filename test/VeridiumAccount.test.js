const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VeridiumAccount (VAA)", function () {
  let vaaFactory, vaa, entryPoint, owner1, owner2, guardian1, guardian2, guardian3, user;

  beforeEach(async function () {
    [entryPoint, owner1, owner2, guardian1, guardian2, guardian3, user] = await ethers.getSigners();
    
    // Deploy factory
    const VAAFactory = await ethers.getContractFactory("VAAFactory");
    vaaFactory = await VAAFactory.deploy(entryPoint.address);
    await vaaFactory.waitForDeployment();
    
    // Create account
    const tx = await vaaFactory.connect(owner1).createAccount(
      [owner1.address, owner2.address],
      1, // require 1 signature
      [guardian1.address, guardian2.address, guardian3.address],
      2, // require 2 guardians for recovery
      ethers.randomBytes(32)
    );
    
    const receipt = await tx.wait();
    const event = receipt.logs.find(log => {
      try {
        return vaaFactory.interface.parseLog(log).name === 'AccountCreated';
      } catch {
        return false;
      }
    });
    
    const accountAddress = vaaFactory.interface.parseLog(event).args.account;
    vaa = await ethers.getContractAt("VeridiumAccount", accountAddress);
  });

  describe("Initialization", function () {
    it("Should initialize with correct owners", async function () {
      expect(await vaa.isOwner(owner1.address)).to.equal(true);
      expect(await vaa.isOwner(owner2.address)).to.equal(true);
      expect(await vaa.requiredSignatures()).to.equal(1);
    });

    it("Should initialize with correct guardians", async function () {
      expect(await vaa.isGuardian(guardian1.address)).to.equal(true);
      expect(await vaa.isGuardian(guardian2.address)).to.equal(true);
      expect(await vaa.isGuardian(guardian3.address)).to.equal(true);
      expect(await vaa.guardianThreshold()).to.equal(2);
    });
  });

  describe("Policy Engine", function () {
    it("Should have default policy settings", async function () {
      expect(await vaa.dailyLimit()).to.equal(ethers.parseEther("1000"));
      expect(await vaa.largeTxThreshold()).to.equal(ethers.parseEther("10000"));
    });

    it("Should allow owner to update policy", async function () {
      await vaa.connect(owner1).updatePolicy(
        ethers.parseEther("2000"),
        ethers.parseEther("20000"),
        48 * 60 * 60 // 48 hours
      );
      
      expect(await vaa.dailyLimit()).to.equal(ethers.parseEther("2000"));
      expect(await vaa.largeTxThreshold()).to.equal(ethers.parseEther("20000"));
    });

    it("Should allow whitelisting addresses", async function () {
      await vaa.connect(owner1).whitelistAddress(user.address);
      expect(await vaa.whitelistedAddresses(user.address)).to.equal(true);
    });
  });

  describe("Social Recovery", function () {
    it("Should allow guardian to initiate recovery", async function () {
      await vaa.connect(guardian1).initiateRecovery([user.address]);
      
      const recovery = await vaa.activeRecovery();
      expect(recovery.approvalCount).to.equal(1);
    });

    it("Should require threshold guardians to execute recovery", async function () {
      // Guardian 1 initiates
      await vaa.connect(guardian1).initiateRecovery([user.address]);
      
      // Guardian 2 approves (reaches threshold of 2)
      await vaa.connect(guardian2).approveRecovery();
      
      // Check new owner
      expect(await vaa.isOwner(user.address)).to.equal(true);
      expect(await vaa.isOwner(owner1.address)).to.equal(false);
    });

    it("Should not allow non-guardian to initiate recovery", async function () {
      await expect(
        vaa.connect(user).initiateRecovery([user.address])
      ).to.be.revertedWith("VAA: Not a guardian");
    });
  });

  describe("Factory", function () {
    it("Should track accounts created", async function () {
      const accounts = await vaaFactory.getAccountsForUser(owner1.address);
      expect(accounts.length).to.equal(1);
      
      const total = await vaaFactory.totalAccounts();
      expect(total).to.equal(1);
    });
  });
});
