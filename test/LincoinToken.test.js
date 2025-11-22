const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("LincoinToken", function () {
  let lnc, owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const LincoinToken = await ethers.getContractFactory("LincoinToken");
    lnc = await LincoinToken.deploy();
    await lnc.waitForDeployment();
  });

  it("Should have correct total supply", async function () {
    const totalSupply = await lnc.TOTAL_SUPPLY();
    expect(totalSupply).to.equal(ethers.parseEther("50000000"));
  });

  it("Should set allocations correctly", async function () {
    await lnc.setAllocations(addr1, addr1, addr1, addr1, addr1, addr1);
    expect(await lnc.allocationsSet()).to.equal(true);
  });

  it("Should not allow setting allocations twice", async function () {
    await lnc.setAllocations(addr1, addr1, addr1, addr1, addr1, addr1);
    await expect(
      lnc.setAllocations(addr2, addr2, addr2, addr2, addr2, addr2)
    ).to.be.revertedWith("Allocations already set");
  });
});
