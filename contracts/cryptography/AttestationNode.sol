// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract AttestationNodeRegistry is LinazchainUUPS {
    
    struct AttestationNode {
        address nodeAddress;
        uint256 stakedLNC;
        uint256 totalProofs;
        uint256 correctProofs;
        uint256 slashedAmount;
        uint256 rewardsEarned;
        uint256 registeredAt;
        bool active;
    }
    
    uint256 public constant MIN_STAKE = 100_000 ether;
    uint256 public constant SLASH_PENALTY = 10_000 ether;
    uint256 public rewardPool;
    
    mapping(address => AttestationNode) public nodes;
    address[] public nodeList;
    
    address public lncToken;
    address public aceContract;
    
    event NodeRegistered(address indexed node, uint256 stake);
    event NodeSlashed(address indexed node, uint256 amount, string reason);
    event RewardDistributed(address indexed node, uint256 amount);
    
    modifier onlyACE() {
        require(msg.sender == aceContract, "AN: Only ACE");
        _;
    }
    
    function initialize(address _lncToken, address _aceContract) public initializer {
        __LinazchainUUPS_init();
        lncToken = _lncToken;
        aceContract = _aceContract;
    }
    
    function registerNode(uint256 stakeAmount) external {
        require(stakeAmount >= MIN_STAKE, "AN: Insufficient stake");
        require(!nodes[msg.sender].active, "AN: Already registered");
        
        nodes[msg.sender] = AttestationNode({
            nodeAddress: msg.sender,
            stakedLNC: stakeAmount,
            totalProofs: 0,
            correctProofs: 0,
            slashedAmount: 0,
            rewardsEarned: 0,
            registeredAt: block.timestamp,
            active: true
        });
        
        nodeList.push(msg.sender);
        emit NodeRegistered(msg.sender, stakeAmount);
    }
    
    function recordProof(address node, bool correct) external onlyACE {
        require(nodes[node].active, "AN: Node inactive");
        nodes[node].totalProofs++;
        
        if (correct) {
            nodes[node].correctProofs++;
            uint256 reward = 0.01 ether;
            if (rewardPool >= reward) {
                nodes[node].rewardsEarned += reward;
                rewardPool -= reward;
                emit RewardDistributed(node, reward);
            }
        } else {
            uint256 slash = SLASH_PENALTY;
            if (nodes[node].stakedLNC < slash) slash = nodes[node].stakedLNC;
            nodes[node].stakedLNC -= slash;
            nodes[node].slashedAmount += slash;
            rewardPool += slash;
            emit NodeSlashed(node, slash, "Incorrect proof");
        }
    }
    
    function getActiveNodes() external view returns (address[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < nodeList.length; i++) {
            if (nodes[nodeList[i]].active) count++;
        }
        
        address[] memory active = new address[](count);
        uint256 idx = 0;
        for (uint256 i = 0; i < nodeList.length; i++) {
            if (nodes[nodeList[i]].active) {
                active[idx++] = nodeList[i];
            }
        }
        return active;
    }
}
