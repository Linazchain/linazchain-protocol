// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract CrossChainBridge is LinazchainUUPS {
    
    struct CrossChainMessage {
        bytes32 messageId;
        uint256 sourceChain;
        uint256 destinationChain;
        address sender;
        address recipient;
        bytes payload;
        uint256 timestamp;
        bool executed;
    }
    
    mapping(bytes32 => CrossChainMessage) public messages;
    mapping(uint256 => bool) public supportedChains;
    
    event MessageSent(bytes32 indexed messageId, uint256 destinationChain);
    event MessageExecuted(bytes32 indexed messageId);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
        supportedChains[1] = true;
        supportedChains[137] = true;
        supportedChains[42161] = true;
    }
    
    function sendMessage(uint256 destChain, address recipient, bytes calldata payload) external returns (bytes32) {
        require(supportedChains[destChain], "Chain not supported");
        
        bytes32 msgId = keccak256(abi.encodePacked(block.chainid, destChain, msg.sender, recipient, payload, block.timestamp));
        
        messages[msgId] = CrossChainMessage(msgId, block.chainid, destChain, msg.sender, recipient, payload, block.timestamp, false);
        
        emit MessageSent(msgId, destChain);
        return msgId;
    }
    
    function executeMessage(bytes32 msgId) external {
        CrossChainMessage storage message = messages[msgId];
        require(!message.executed, "Already executed");
        message.executed = true;
        (bool success,) = message.recipient.call(message.payload);
        require(success, "Execution failed");
        emit MessageExecuted(msgId);
    }
}
