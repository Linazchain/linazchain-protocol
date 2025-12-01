// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract TransactionHistory is LinazchainUUPS {
    struct Transaction {
        bytes32 txHash;
        address from;
        address to;
        uint256 value;
        uint256 chainId;
        uint256 timestamp;
        string txType; // "send", "swap", "stake", etc
    }
    
    mapping(address => Transaction[]) public userTransactions;
    
    event TransactionRecorded(address indexed user, bytes32 txHash, string txType);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function recordTransaction(
        address user,
        bytes32 txHash,
        address to,
        uint256 value,
        uint256 chainId,
        string calldata txType
    ) external {
        userTransactions[user].push(Transaction({
            txHash: txHash,
            from: user,
            to: to,
            value: value,
            chainId: chainId,
            timestamp: block.timestamp,
            txType: txType
        }));
        
        emit TransactionRecorded(user, txHash, txType);
    }
    
    function getUserTransactions(address user, uint256 limit) external view returns (Transaction[] memory) {
        uint256 total = userTransactions[user].length;
        uint256 count = limit > total ? total : limit;
        
        Transaction[] memory recent = new Transaction[](count);
        for (uint256 i = 0; i < count; i++) {
            recent[i] = userTransactions[user][total - count + i];
        }
        
        return recent;
    }
}
