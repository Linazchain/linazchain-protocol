// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract ChainRegistry is LinazchainUUPS {
    struct ChainInfo {
        uint256 chainId;
        string name;
        string rpcUrl;
        string explorer;
        address bridgeAddress;
        bool supported;
    }
    
    mapping(uint256 => ChainInfo) public chains;
    uint256[] public supportedChainIds;
    
    event ChainAdded(uint256 indexed chainId, string name);
    event ChainUpdated(uint256 indexed chainId);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
        
        // Add initial chains
        _addChain(1, "Ethereum", "https://eth.llamarpc.com", "https://etherscan.io", address(0));
        _addChain(137, "Polygon", "https://polygon-rpc.com", "https://polygonscan.com", address(0));
        _addChain(42161, "Arbitrum", "https://arb1.arbitrum.io/rpc", "https://arbiscan.io", address(0));
        _addChain(10, "Optimism", "https://mainnet.optimism.io", "https://optimistic.etherscan.io", address(0));
        _addChain(8453, "Base", "https://mainnet.base.org", "https://basescan.org", address(0));
    }
    
    function _addChain(uint256 chainId, string memory name, string memory rpcUrl, string memory explorer, address bridge) internal {
        chains[chainId] = ChainInfo(chainId, name, rpcUrl, explorer, bridge, true);
        supportedChainIds.push(chainId);
        emit ChainAdded(chainId, name);
    }
    
    function addChain(uint256 chainId, string calldata name, string calldata rpcUrl, string calldata explorer, address bridge) external onlyOwner {
        _addChain(chainId, name, rpcUrl, explorer, bridge);
    }
    
    function getSupportedChains() external view returns (uint256[] memory) {
        return supportedChainIds;
    }
}
