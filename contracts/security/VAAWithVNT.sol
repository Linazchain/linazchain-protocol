// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./VeridiumAccount.sol";
import "./VerifiableNamedToken.sol";

contract VAAWithVNT is VeridiumAccount {

    VerifiableNamedToken public vntRegistry;
    bool public vntMandateEnabled;
    uint256 public vntMandateThreshold;

    event VNTMandateEnabled(uint256 threshold);
    event VNTMandateDisabled();
    event TransactionBlockedNoVNT(address to, uint256 value);

    function setVNTRegistry(address _vntRegistry) external onlyOwner {
        vntRegistry = VerifiableNamedToken(_vntRegistry);
    }

    function enableVNTMandate(uint256 threshold) external onlyOwner {
        vntMandateEnabled = true;
        vntMandateThreshold = threshold;
        emit VNTMandateEnabled(threshold);
    }

    function disableVNTMandate() external onlyOwner {
        vntMandateEnabled = false;
        emit VNTMandateDisabled();
    }

    function executeWithVNT(
        address to,
        uint256 value,
        bytes calldata data,
        uint256 vntTokenId
    ) external payable onlyEntryPoint {
        address finalDestination = to;

        if (vntTokenId > 0) {
            require(address(vntRegistry) != address(0), "VAA: VNT registry not set");
            
            // Verify VNT ownership
            address vntOwner = vntRegistry.ownerOf(vntTokenId);
            bool authorized = false;
            for (uint256 i = 0; i < owners.length; i++) {
                if (vntOwner == owners[i]) {
                    authorized = true;
                    break;
                }
            }
            require(authorized, "VAA: VNT not owned by account owners");
        }

        if (vntMandateEnabled && value >= vntMandateThreshold) {
            require(vntTokenId > 0, "VAA: High-value tx requires VNT");
            emit TransactionBlockedNoVNT(to, value);
            return;
        }

        _executeTransaction(finalDestination, value, data);
    }
}
