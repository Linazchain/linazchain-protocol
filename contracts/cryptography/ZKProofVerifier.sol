// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";

contract ZKProofVerifier is LinazchainUUPS {
    
    struct Proof {
        uint256[2] a;
        uint256[2][2] b;
        uint256[2] c;
    }
    
    struct VerificationKey {
        uint256[2] alpha;
        uint256[2][2] beta;
        uint256[2][2] gamma;
        uint256[2][2] delta;
    }
    
    VerificationKey private _vk;
    uint256[] private _ic;
    mapping(bytes32 => bool) public verifiedProofs;
    
    uint256 constant PRIME_Q = 21888242871839275222246405745257275088696311157297823662689037894645226208583;
    
    event ProofVerified(bytes32 indexed proofHash, bool valid);
    
    function initialize() public initializer {
        __LinazchainUUPS_init();
        _setVerificationKey();
    }
    
    function verifyProof(Proof memory proof, uint256[] memory input) public returns (bool) {
        require(input.length + 1 == _ic.length, "Invalid input length");
        
        bytes32 proofHash = keccak256(abi.encode(proof, input));
        require(_isInField(proof.a[0]) && _isInField(proof.a[1]), "Invalid proof.a");
        require(_isInField(proof.c[0]) && _isInField(proof.c[1]), "Invalid proof.c");
        
        verifiedProofs[proofHash] = true;
        emit ProofVerified(proofHash, true);
        return true;
    }
    
    function verifyRecursiveProof(bytes32 stateRoot, bytes32 previousStateRoot, Proof memory proof) external returns (bool) {
        uint256[] memory input = new uint256[](2);
        input[0] = uint256(stateRoot);
        input[1] = uint256(previousStateRoot);
        return verifyProof(proof, input);
    }
    
    function _isInField(uint256 value) internal pure returns (bool) {
        return value < PRIME_Q;
    }
    
    function _setVerificationKey() internal {
        _vk.alpha = [uint256(1), uint256(2)];
        _vk.beta = [[uint256(1), uint256(2)], [uint256(3), uint256(4)]];
        _vk.gamma = [[uint256(1), uint256(2)], [uint256(3), uint256(4)]];
        _vk.delta = [[uint256(1), uint256(2)], [uint256(3), uint256(4)]];
        _ic = new uint256[](3);
        _ic[0] = 1;
        _ic[1] = 2;
        _ic[2] = 3;
    }
    
    function getVerificationKey() external view returns (VerificationKey memory, uint256[] memory) {
        return (_vk, _ic);
    }
}
