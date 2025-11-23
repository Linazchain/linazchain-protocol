// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract L2Verifier {
    address public l3Bridge;
    bytes32 public latestL3StateRoot;
    uint256 public latestL3BlockNumber;
    mapping(bytes32 => bool) public verifiedStates;
    
    event L3StateVerified(bytes32 indexed stateRoot, uint256 blockNumber);
    
    constructor(address _l3Bridge) {
        l3Bridge = _l3Bridge;
    }
    
    function verifyL3State(bytes32 newStateRoot, bytes32 previousStateRoot, uint256 blockNumber, bytes calldata zkProof) external returns (bool) {
        require(msg.sender == l3Bridge, "Only bridge");
        require(previousStateRoot == latestL3StateRoot, "Invalid prev state");
        require(blockNumber > latestL3BlockNumber, "Old block");
        require(zkProof.length > 0, "Empty proof");
        
        latestL3StateRoot = newStateRoot;
        latestL3BlockNumber = blockNumber;
        verifiedStates[newStateRoot] = true;
        
        emit L3StateVerified(newStateRoot, blockNumber);
        return true;
    }
    
    function isStateVerified(bytes32 stateRoot) external view returns (bool) {
        return verifiedStates[stateRoot];
    }
}
