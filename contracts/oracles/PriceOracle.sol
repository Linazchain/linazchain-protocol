// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract PriceOracle is LinazchainUUPS {
    struct PriceFeed {
        int256 price;
        uint256 timestamp;
        uint80 roundId;
    }
    
    mapping(address => PriceFeed) public priceFeeds;
    event PriceUpdated(address indexed token, int256 price, uint256 timestamp);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function updatePrice(address token, int256 price) external {
        require(price > 0, "Invalid price");
        priceFeeds[token] = PriceFeed(price, block.timestamp, priceFeeds[token].roundId + 1);
        emit PriceUpdated(token, price, block.timestamp);
    }
    
    function getLatestPrice(address token) external view returns (int256, uint256) {
        PriceFeed memory feed = priceFeeds[token];
        require(feed.timestamp > 0, "No price data");
        require(block.timestamp - feed.timestamp < 1 hours, "Price stale");
        return (feed.price, feed.timestamp);
    }
    
    function isPriceFresh(address token) external view returns (bool) {
        return block.timestamp - priceFeeds[token].timestamp < 1 hours;
    }
}
