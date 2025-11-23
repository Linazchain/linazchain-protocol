// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract BitcoinBridge is LinazchainUUPS {
    struct BitcoinLock {
        bytes32 btcTxHash;
        address ethRecipient;
        uint256 amount;
        bool released;
        uint256 lockTime;
    }
    
    mapping(bytes32 => BitcoinLock) public locks;
    mapping(address => bool) public attestationNodes;
    mapping(bytes32 => uint256) public attestationCount;
    
    event BitcoinLocked(bytes32 indexed btcTxHash, address recipient, uint256 amount);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function registerBitcoinLock(bytes32 btcTxHash, address recipient, uint256 amount) external {
        require(locks[btcTxHash].lockTime == 0, "Already registered");
        locks[btcTxHash] = BitcoinLock(btcTxHash, recipient, amount, false, block.timestamp);
        emit BitcoinLocked(btcTxHash, recipient, amount);
    }
    
    function attestBitcoinTx(bytes32 btcTxHash) external {
        require(attestationNodes[msg.sender], "Not attestation node");
        attestationCount[btcTxHash]++;
    }
    
    function addAttestationNode(address node) external onlyOwner {
        attestationNodes[node] = true;
    }
}
