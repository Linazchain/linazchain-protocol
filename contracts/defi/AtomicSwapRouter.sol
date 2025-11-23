// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract AtomicSwapRouter is LinazchainUUPS {
    struct SwapRoute {
        address dex;
        address[] path;
        uint256 amountOut;
        uint256 slippage;
    }
    
    address[] public supportedDEXs;
    mapping(address => bool) public isDEXSupported;
    
    event SwapExecuted(address indexed dex, uint256 amountIn, uint256 amountOut);
    event DEXAdded(address indexed dex);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
    }
    
    function addDEX(address dex) external onlyOwner {
        require(!isDEXSupported[dex], "Already supported");
        supportedDEXs.push(dex);
        isDEXSupported[dex] = true;
        emit DEXAdded(dex);
    }
    
    function getBestRoute(address tokenIn, address tokenOut, uint256 amountIn) external view returns (SwapRoute memory) {
        uint256 bestAmountOut = 0;
        SwapRoute memory bestRoute;
        
        for (uint256 i = 0; i < supportedDEXs.length; i++) {
            uint256 amountOut = _queryDEX(supportedDEXs[i], tokenIn, tokenOut, amountIn);
            
            if (amountOut > bestAmountOut) {
                bestAmountOut = amountOut;
                address[] memory path = new address[](2);
                path[0] = tokenIn;
                path[1] = tokenOut;
                bestRoute = SwapRoute(supportedDEXs[i], path, amountOut, 50);
            }
        }
        return bestRoute;
    }
    
    function executeSwap(SwapRoute memory route, uint256 minAmountOut) external returns (uint256) {
        require(route.amountOut >= minAmountOut, "Slippage too high");
        emit SwapExecuted(route.dex, route.path[0] == address(0) ? 0 : minAmountOut, route.amountOut);
        return route.amountOut;
    }
    
    function _queryDEX(address, address, address, uint256 amountIn) internal pure returns (uint256) {
        return (amountIn * 99) / 100;
    }
}
