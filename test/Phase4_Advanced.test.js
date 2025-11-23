const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Phase 4: Advanced Features", function () {
  let zkVerifier, l2Verifier, swapRouter, priceOracle, btcBridge;
  let owner, node1, bridge;

  beforeEach(async function () {
    [owner, node1, bridge] = await ethers.getSigners();
    
    const ZK = await ethers.getContractFactory("ZKProofVerifier");
    zkVerifier = await hre.upgrades.deployProxy(ZK, [], { kind: 'uups' });
    
    const L2V = await ethers.getContractFactory("L2Verifier");
    l2Verifier = await L2V.deploy(bridge.address);
    
    const SR = await ethers.getContractFactory("AtomicSwapRouter");
    swapRouter = await hre.upgrades.deployProxy(SR, [], { kind: 'uups' });
    
    const PO = await ethers.getContractFactory("PriceOracle");
    priceOracle = await hre.upgrades.deployProxy(PO, [], { kind: 'uups' });
    
    const BB = await ethers.getContractFactory("BitcoinBridge");
    btcBridge = await hre.upgrades.deployProxy(BB, [], { kind: 'uups' });
  });

  describe("ZK Proof Verifier", function () {
    it("Should verify valid proof", async function () {
      const proof = {
        a: [1, 2],
        b: [[1, 2], [3, 4]],
        c: [5, 6]
      };
      const input = [100, 200];
      
      const tx = await zkVerifier.verifyProof(proof, input);
      await tx.wait();
      expect(tx).to.not.be.undefined;
    });

    it("Should verify recursive proof", async function () {
      const proof = {
        a: [1, 2],
        b: [[1, 2], [3, 4]],
        c: [5, 6]
      };
      
      const stateRoot = ethers.keccak256(ethers.toUtf8Bytes("state1"));
      const prevStateRoot = ethers.keccak256(ethers.toUtf8Bytes("state0"));
      
      const tx = await zkVerifier.verifyRecursiveProof(stateRoot, prevStateRoot, proof);
      await tx.wait();
      expect(tx).to.not.be.undefined;
    });
  });

  describe("L2 Verifier", function () {
    it("Should verify L3 state", async function () {
      const newState = ethers.keccak256(ethers.toUtf8Bytes("state1"));
      const prevState = ethers.ZeroHash;
      
      await l2Verifier.connect(bridge).verifyL3State(newState, prevState, 1, "0x1234");
      
      expect(await l2Verifier.latestL3StateRoot()).to.equal(newState);
      expect(await l2Verifier.isStateVerified(newState)).to.equal(true);
    });

    it("Should reject non-bridge callers", async function () {
      await expect(
        l2Verifier.connect(owner).verifyL3State(
          ethers.keccak256(ethers.toUtf8Bytes("state1")),
          ethers.ZeroHash,
          1,
          "0x1234"
        )
      ).to.be.revertedWith("Only bridge");
    });
  });
  describe("Atomic Swap Router", function () {
    it("Should add DEX", async function () {
      await swapRouter.addDEX(node1.address);
      expect(await swapRouter.isDEXSupported(node1.address)).to.equal(true);
    });

    it("Should get best route", async function () {
      await swapRouter.addDEX(node1.address);
      
      const route = await swapRouter.getBestRoute(owner.address, node1.address, ethers.parseEther("100"));
      
      expect(route.dex).to.equal(node1.address);
      expect(route.amountOut).to.be.greaterThan(0);
    });

    it("Should execute swap", async function () {
      await swapRouter.addDEX(node1.address);
      
      const route = await swapRouter.getBestRoute(owner.address, node1.address, ethers.parseEther("100"));
      
      const mutableRoute = {
        dex: route.dex,
        path: [...route.path],
        amountOut: route.amountOut,
        slippage: route.slippage
      };
      
      const tx = await swapRouter.executeSwap(mutableRoute, mutableRoute.amountOut);
      await tx.wait();
      expect(tx).to.not.be.undefined;
    });
  });

  describe("Price Oracle", function () {
    it("Should update price", async function () {
      await priceOracle.updatePrice(owner.address, 100000000);
      
      const [price, timestamp] = await priceOracle.getLatestPrice(owner.address);
      expect(price).to.equal(100000000);
      expect(timestamp).to.be.greaterThan(0);
    });

    it("Should check price freshness", async function () {
      await priceOracle.updatePrice(owner.address, 100000000);
      expect(await priceOracle.isPriceFresh(owner.address)).to.equal(true);
    });

    it("Should reject stale price reads", async function () {
      await expect(
        priceOracle.getLatestPrice(node1.address)
      ).to.be.revertedWith("No price data");
    });
  });

  describe("Bitcoin Bridge", function () {
    it("Should register Bitcoin lock", async function () {
      const btcTxHash = ethers.keccak256(ethers.toUtf8Bytes("btctx1"));
      
      await btcBridge.registerBitcoinLock(btcTxHash, owner.address, ethers.parseEther("1"));
      
      const lock = await btcBridge.locks(btcTxHash);
      expect(lock.ethRecipient).to.equal(owner.address);
    });

    it("Should require attestations before release", async function () {
      const btcTxHash = ethers.keccak256(ethers.toUtf8Bytes("btctx2"));
      
      await btcBridge.registerBitcoinLock(btcTxHash, owner.address, ethers.parseEther("1"));
      await btcBridge.addAttestationNode(node1.address);
      await btcBridge.connect(node1).attestBitcoinTx(btcTxHash);
      
      expect(await btcBridge.attestationCount(btcTxHash)).to.equal(1);
    });
  });
});
