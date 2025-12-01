// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract RecurringPayments is LinazchainUUPS {
    struct Subscription {
        address subscriber;
        address recipient;
        uint256 amount;
        uint256 interval;
        uint256 lastPayment;
        bool active;
    }
    
    mapping(bytes32 => Subscription) public subscriptions;
    
    event SubscriptionCreated(bytes32 indexed subId, address subscriber, address recipient, uint256 amount);
    event PaymentExecuted(bytes32 indexed subId, uint256 amount);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function createSubscription(address recipient, uint256 amount, uint256 interval) external returns (bytes32) {
        bytes32 subId = keccak256(abi.encodePacked(msg.sender, recipient, block.timestamp));
        
        subscriptions[subId] = Subscription({
            subscriber: msg.sender,
            recipient: recipient,
            amount: amount,
            interval: interval,
            lastPayment: block.timestamp,
            active: true
        });
        
        emit SubscriptionCreated(subId, msg.sender, recipient, amount);
        return subId;
    }
    
    function executePayment(bytes32 subId) external {
        Subscription storage sub = subscriptions[subId];
        require(sub.active, "Inactive");
        require(block.timestamp >= sub.lastPayment + sub.interval, "Too early");
        
        sub.lastPayment = block.timestamp;
        emit PaymentExecuted(subId, sub.amount);
    }
}
