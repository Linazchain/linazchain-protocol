// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract GasPriceOracle is LinazchainUUPS {
    struct GasPrice {
        uint256 chainId;
        uint256 standard;
        uint256 fast;
        uint256 instant;
        uint256 timestamp;
    }
    
    mapping(uint256 => GasPrice) public gasPrices;
    
    event GasPriceUpdated(uint256 indexed chainId, uint256 standard, uint256 fast, uint256 instant);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function updateGasPrice(uint256 chainId, uint256 standard, uint256 fast, uint256 instant) external onlyOwner {
        gasPrices[chainId] = GasPrice(chainId, standard, fast, instant, block.timestamp);
        emit GasPriceUpdated(chainId, standard, fast, instant);
    }
    
    function getGasPrice(uint256 chainId) external view returns (uint256, uint256, uint256) {
        GasPrice memory price = gasPrices[chainId];
        require(block.timestamp - price.timestamp < 5 minutes, "Price stale");
        return (price.standard, price.fast, price.instant);
    }
}
