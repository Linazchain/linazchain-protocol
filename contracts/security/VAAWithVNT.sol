// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./VeridiumAccount.sol";
import "./VerifiableNamedToken.sol";

/**
 * @title VAA with VNT Integration
 * @notice Enhanced VAA with VNT policy enforcement
 */
contract VAAWithVNT is VeridiumAccount {
    
    VerifiableNamedToken public vntRegistry;
    bool public vntMandateEnabled;
    uint256 public vntMandateThreshold; // Minimum value requiring VNT
    
    event VNTMandateEnabled(uint256 threshold);
    event VNTMandateDisabled();
    event TransactionBlockedNoVNT(address to, uint256 value);
    
    /**
     * @notice Set VNT registry
     */
    function setVNTRegistry(address _vntRegistry) external onlyOwner {
        vntRegistry = VerifiableNamedToken(_vntRegistry);
    }
    
    /**
     * @notice Enable High-Value VNT Mandate
     * @param threshold Minimum transaction value requiring VNT (in wei)
     */
    function enableVNTMandate(uint256 threshold) external onlyOwner {
        vntMandateEnabled = true;
        vntMandateThreshold = threshold;
        emit VNTMandateEnabled(threshold);
    }
    
    /**
     * @notice Disable VNT Mandate
     */
    function disableVNTMandate() external onlyOwner {
        vntMandateEnabled = false;
        emit VNTMandateDisabled();
    }
    
    /**
     * @notice Execute transaction with VNT verification
     * @param to Destination address OR address(0) if using VNT
     * @param value Transaction value
     * @param data Transaction data
     * @param vntTokenId VNT token ID (0 if not using VNT)
     */
    function executeWithVNT(
        address to,
        uint256 value,
        bytes calldata data,
        uint256 vntTokenId
    ) external payable onlyEntryPoint {
        address finalDestination = to;
        
        // If VNT is provided, use it as destination
        if (vntTokenId > 0) {
            require(address(vntRegistry) != address(0), "VAA: VNT registry not set");
            
            VerifiableNamedToken.VNTMetadata memory vnt = vntRegistry.getVNT(vntTokenId);
            finalDestination = vnt.targetAddress;
            
            // Verify VNT is owned by this account or its owners
            bool authorized = false;
            for (uint256 i = 0; i < owners.length; i++) {
                if (vntRegistry.ownerOf(vntTokenId) == owners[i]) {
                    authorized = true;
                    break;
                }
            }
            require(authorized, "VAA: VNT not owned by account owners");
        }
        
        // Check VNT Mandate
        if (vntMandateEnabled && value >= vntMandateThreshold) {
            require(vntTokenId > 0, "VAA: High-value tx requires VNT");
            emit TransactionBlockedNoVNT(to, value);
            return;
        }
        
        _executeTransaction(finalDestination, value, data);
    }
    
    /**
     * @notice Batch execute multiple transactions with VNTs
     */
    function batchExecuteWithVNT(
        address[] calldata destinations,
        uint256[] calldata values,
        bytes[] calldata data,
        uint256[] calldata vntTokenIds
    ) external payable onlyEntryPoint {
        require(
            destinations.length == values.length &&
            values.length == data.length &&
            data.length == vntTokenIds.length,
            "VAA: Array length mismatch"
        );
        
        for (uint256 i = 0; i < destinations.length; i++) {
            this.executeWithVNT(destinations[i], values[i], data[i], vntTokenIds[i]);
        }
    }
}
