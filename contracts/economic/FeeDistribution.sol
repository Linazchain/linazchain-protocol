// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract FeeDistribution is LinazchainUUPS {
    uint256 public constant BURN_PERCENTAGE = 40;
    uint256 public constant PMF_PERCENTAGE = 30;
    uint256 public constant DAO_PERCENTAGE = 30;
    uint256 public totalFeesCollected;
    uint256 public totalBurned;
    uint256 public pmfBalance;
    uint256 public daoBalance;
    address public lncToken;
    
    event FeesDistributed(uint256 burned, uint256 pmf, uint256 dao);
    event PMFWithdrawn(address recipient, uint256 amount);
    
    function initialize(address _lncToken) public initializer {
        __LinazchainUUPS_init();
        lncToken = _lncToken;
    }
    
    function distributeFees(uint256 amount) external {
        require(amount > 0, "FD: Zero amount");
        uint256 burnAmount = (amount * BURN_PERCENTAGE) / 100;
        uint256 pmfAmount = (amount * PMF_PERCENTAGE) / 100;
        uint256 daoAmount = (amount * DAO_PERCENTAGE) / 100;
        totalFeesCollected += amount;
        totalBurned += burnAmount;
        pmfBalance += pmfAmount;
        daoBalance += daoAmount;
        emit FeesDistributed(burnAmount, pmfAmount, daoAmount);
    }
    
    function withdrawPMF(address recipient, uint256 amount) external onlyOwner {
        require(amount <= pmfBalance, "FD: Insufficient PMF");
        pmfBalance -= amount;
        emit PMFWithdrawn(recipient, amount);
    }
}
