// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract DeFiAggregator is LinazchainUUPS {
    struct YieldOpportunity {
        address protocol;
        uint256 chainId;
        address token;
        uint256 apy;
        uint256 tvl;
    }
    
    mapping(bytes32 => YieldOpportunity) public opportunities;
    bytes32[] public opportunityIds;
    
    event OpportunityAdded(bytes32 indexed oppId, address protocol, uint256 apy);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function addOpportunity(address protocol, uint256 chainId, address token, uint256 apy, uint256 tvl) external onlyOwner returns (bytes32) {
        bytes32 oppId = keccak256(abi.encodePacked(protocol, chainId, token));
        
        opportunities[oppId] = YieldOpportunity(protocol, chainId, token, apy, tvl);
        opportunityIds.push(oppId);
        
        emit OpportunityAdded(oppId, protocol, apy);
        return oppId;
    }
    
    function getBestYield(address token) external view returns (bytes32, uint256) {
        uint256 bestAPY = 0;
        bytes32 bestOpp;
        
        for (uint256 i = 0; i < opportunityIds.length; i++) {
            YieldOpportunity memory opp = opportunities[opportunityIds[i]];
            if (opp.token == token && opp.apy > bestAPY) {
                bestAPY = opp.apy;
                bestOpp = opportunityIds[i];
            }
        }
        
        return (bestOpp, bestAPY);
    }
}
