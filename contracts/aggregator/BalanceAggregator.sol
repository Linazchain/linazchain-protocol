// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract BalanceAggregator is LinazchainUUPS {
    struct ChainBalance {
        uint256 chainId;
        address token;
        uint256 balance;
        uint256 valueUSD;
    }
    
    mapping(address => mapping(uint256 => mapping(address => uint256))) public balances;
    mapping(address => uint256) public totalValueUSD;
    
    event BalanceUpdated(address indexed user, uint256 indexed chainId, address token, uint256 balance);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function updateBalance(address user, uint256 chainId, address token, uint256 balance, uint256 valueUSD) external {
        balances[user][chainId][token] = balance;
        emit BalanceUpdated(user, chainId, token, balance);
    }
    
    function getTotalBalance(address user) external view returns (uint256) {
        return totalValueUSD[user];
    }
}
