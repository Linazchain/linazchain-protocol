// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract GasHedgingVault is LinazchainUUPS {
    uint256 public lncReserve;
    uint256 public ethReserve;
    uint256 public maticReserve;
    uint256 public totalDeficitsCovered;
    uint256 public totalSurplusesStored;
    address public lncToken;
    address public aceContract;
    
    event GasDeficitCovered(uint256 amount, uint256 gasPrice);
    event SurplusStored(uint256 amount);
    
    modifier onlyACE() {
        require(msg.sender == aceContract, "GHV: Only ACE");
        _;
    }
    
    function initialize(address _lncToken, address _aceContract) public initializer {
        __LinazchainUUPS_init();
        lncToken = _lncToken;
        aceContract = _aceContract;
    }
    
    function coverDeficit(uint256 requiredGas) external onlyACE returns (bool) {
        if (ethReserve < requiredGas) return false;
        ethReserve -= requiredGas;
        totalDeficitsCovered += requiredGas;
        emit GasDeficitCovered(requiredGas, tx.gasprice);
        return true;
    }
    
    function storeSurplus() external payable {
        ethReserve += msg.value;
        totalSurplusesStored += msg.value;
        emit SurplusStored(msg.value);
    }
    
    function injectReserves(uint256 lnc, uint256 eth, uint256 matic) external payable onlyOwner {
        lncReserve += lnc;
        ethReserve += eth;
        maticReserve += matic;
    }
    
    function isSolvent() external view returns (bool) {
        return ethReserve > 0.1 ether && lncReserve > 10000 ether;
    }
    
    receive() external payable {
        ethReserve += msg.value;
    }
}
