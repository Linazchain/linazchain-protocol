// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract TransactionBundler is LinazchainUUPS {
    struct Bundle {
        bytes32 bundleId;
        address[] targets;
        uint256[] values;
        bytes[] calldatas;
        uint256[] chainIds;
        bool executed;
    }
    
    mapping(bytes32 => Bundle) public bundles;
    
    event BundleCreated(bytes32 indexed bundleId, uint256 txCount);
    event BundleExecuted(bytes32 indexed bundleId);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function createBundle(
        address[] calldata targets,
        uint256[] calldata values,
        bytes[] calldata calldatas,
        uint256[] calldata chainIds
    ) external returns (bytes32) {
        bytes32 bundleId = keccak256(abi.encodePacked(msg.sender, block.timestamp, targets));
        
        bundles[bundleId].bundleId = bundleId;
        bundles[bundleId].targets = targets;
        bundles[bundleId].values = values;
        bundles[bundleId].calldatas = calldatas;
        bundles[bundleId].chainIds = chainIds;
        
        emit BundleCreated(bundleId, targets.length);
        return bundleId;
    }
    
    function executeBundle(bytes32 bundleId) external {
        Bundle storage bundle = bundles[bundleId];
        require(!bundle.executed, "Already executed");
        bundle.executed = true;
        emit BundleExecuted(bundleId);
    }
}
