// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "../proxy/UUPSProxy.sol";
import "../security/VerifiableNamedToken.sol";

contract AtomicCommitmentEngine is LinazchainUUPS {
    
    enum CTStatus {
        Pending,
        Executing,
        Completed,
        Failed,
        RolledBack
    }
    
    struct CompositeTransaction {
        bytes32 ctId;
        address initiator;
        CTStatus status;
        uint256 stepCount;
        uint256 currentStep;
        uint256 totalFee;
        uint256 createdAt;
        uint256 deadline;
        bool requiresAttestation;
        mapping(uint256 => CTStep) steps;
    }
    
    struct CTStep {
        uint256 chainId;
        address targetContract;
        bytes callData;
        uint256 value;
        bytes32 attestationHash;
        bool completed;
        uint256 completedAt;
    }
    
    struct BindingCommandToken {
        bytes32 ctId;
        uint256 destinationChain;
        address executor;
        bytes payload;
        uint256 expiresAt;
        bool executed;
    }
    
    mapping(bytes32 => CompositeTransaction) public compositeTransactions;
    mapping(bytes32 => BindingCommandToken) public bindingTokens;
    mapping(address => bool) public isAttestationNode;
    mapping(bytes32 => mapping(address => bool)) public attestationVotes;
    mapping(bytes32 => uint256) public attestationCount;
    
    uint256 public requiredAttestations;
    uint256 public baseUtilityFee;
    uint256 public stabilityAssurancePremium;
    address public feeCollector;
    VerifiableNamedToken public vntRegistry;
    
    uint256 public constant MAX_CT_DURATION = 1 hours;
    uint256 public constant ROLLBACK_GRACE_PERIOD = 15 minutes;
    
    event CTCreated(bytes32 indexed ctId, address indexed initiator, uint256 stepCount);
    event CTStepExecuted(bytes32 indexed ctId, uint256 step, bytes32 attestationHash);
    event CTCompleted(bytes32 indexed ctId);
    event CTFailed(bytes32 indexed ctId, uint256 failedStep, string reason);
    event CTRolledBack(bytes32 indexed ctId);
    event AttestationSubmitted(bytes32 indexed ctId, uint256 step, address indexed node);
    event BindingTokenIssued(bytes32 indexed ictId, bytes32 indexed ctId);
    
    function initialize(address _feeCollector, address _vntRegistry) public initializer {
        __LinazchainUUPS_init();
        feeCollector = _feeCollector;
        vntRegistry = VerifiableNamedToken(_vntRegistry);
        baseUtilityFee = 0.005 ether;
        stabilityAssurancePremium = 10;
        requiredAttestations = 3;
    }
    
    function createCT(
        uint256[] calldata chainIds,
        address[] calldata targets,
        bytes[] calldata callDatas,
        uint256[] calldata values,
        bool requiresAttestation
    ) external returns (bytes32) {
        require(chainIds.length > 0, "ACE: Empty CT");
        require(
            chainIds.length == targets.length &&
            targets.length == callDatas.length &&
            callDatas.length == values.length,
            "ACE: Array length mismatch"
        );
        
        bytes32 ctId = keccak256(abi.encodePacked(msg.sender, block.timestamp, block.number, chainIds.length));
        
        CompositeTransaction storage ct = compositeTransactions[ctId];
        ct.ctId = ctId;
        ct.initiator = msg.sender;
        ct.status = CTStatus.Pending;
        ct.stepCount = chainIds.length;
        ct.currentStep = 0;
        ct.createdAt = block.timestamp;
        ct.deadline = block.timestamp + MAX_CT_DURATION;
        ct.requiresAttestation = requiresAttestation;
        
        uint256 totalValue = 0;
        for (uint256 i = 0; i < values.length; i++) {
            totalValue += values[i];
        }
        ct.totalFee = baseUtilityFee + (totalValue * stabilityAssurancePremium / 10000);
        
        for (uint256 i = 0; i < chainIds.length; i++) {
            ct.steps[i] = CTStep({
                chainId: chainIds[i],
                targetContract: targets[i],
                callData: callDatas[i],
                value: values[i],
                attestationHash: bytes32(0),
                completed: false,
                completedAt: 0
            });
        }
        
        emit CTCreated(ctId, msg.sender, chainIds.length);
        return ctId;
    }
    function executeStep(bytes32 ctId) external {
        CompositeTransaction storage ct = compositeTransactions[ctId];
        require(ct.status == CTStatus.Pending || ct.status == CTStatus.Executing, "ACE: Invalid status");
        require(block.timestamp <= ct.deadline, "ACE: CT expired");
        require(ct.currentStep < ct.stepCount, "ACE: All steps completed");
        
        ct.status = CTStatus.Executing;
        CTStep storage step = ct.steps[ct.currentStep];
        
        if (ct.requiresAttestation) {
            require(
                attestationCount[keccak256(abi.encodePacked(ctId, ct.currentStep))] >= requiredAttestations,
                "ACE: Insufficient attestations"
            );
        }
        
        step.completed = true;
        step.completedAt = block.timestamp;
        emit CTStepExecuted(ctId, ct.currentStep, step.attestationHash);
        
        ct.currentStep++;
        if (ct.currentStep == ct.stepCount) {
            _completeCT(ctId);
        }
    }
    
    function submitAttestation(bytes32 ctId, uint256 stepIndex, bytes32 attestationHash) external {
        require(isAttestationNode[msg.sender], "ACE: Not an attestation node");
        
        CompositeTransaction storage ct = compositeTransactions[ctId];
        require(ct.status == CTStatus.Executing, "ACE: CT not executing");
        require(stepIndex == ct.currentStep, "ACE: Wrong step");
        
        bytes32 voteKey = keccak256(abi.encodePacked(ctId, stepIndex));
        require(!attestationVotes[voteKey][msg.sender], "ACE: Already voted");
        
        attestationVotes[voteKey][msg.sender] = true;
        attestationCount[voteKey]++;
        ct.steps[stepIndex].attestationHash = attestationHash;
        
        emit AttestationSubmitted(ctId, stepIndex, msg.sender);
    }
    
    function issueBindingToken(bytes32 ctId, uint256 destinationChain, address executor, bytes calldata payload) external returns (bytes32) {
        CompositeTransaction storage ct = compositeTransactions[ctId];
        require(ct.status == CTStatus.Executing, "ACE: CT not executing");
        
        bytes32 ictId = keccak256(abi.encodePacked(ctId, destinationChain, block.timestamp));
        bindingTokens[ictId] = BindingCommandToken({
            ctId: ctId,
            destinationChain: destinationChain,
            executor: executor,
            payload: payload,
            expiresAt: block.timestamp + 30 minutes,
            executed: false
        });
        
        emit BindingTokenIssued(ictId, ctId);
        return ictId;
    }
    
    function _completeCT(bytes32 ctId) internal {
        compositeTransactions[ctId].status = CTStatus.Completed;
        emit CTCompleted(ctId);
    }
    
    function rollbackCT(bytes32 ctId, string calldata reason) external {
        CompositeTransaction storage ct = compositeTransactions[ctId];
        require(ct.status == CTStatus.Executing || ct.status == CTStatus.Failed, "ACE: Cannot rollback");
        
        ct.status = CTStatus.Failed;
        emit CTFailed(ctId, ct.currentStep, reason);
        _executeRollback(ctId);
    }
    
    function _executeRollback(bytes32 ctId) internal {
        CompositeTransaction storage ct = compositeTransactions[ctId];
        for (uint256 i = ct.currentStep; i > 0; i--) {
            ct.steps[i - 1].completed = false;
        }
        ct.status = CTStatus.RolledBack;
        emit CTRolledBack(ctId);
    }
function addAttestationNode(address node) external onlyOwner {
        isAttestationNode[node] = true;
    }
    
    function getCT(bytes32 ctId) external view returns (
        address initiator,
        CTStatus status,
        uint256 stepCount,
        uint256 currentStep,
        uint256 totalFee,
        uint256 createdAt,
        uint256 deadline
    ) {
        CompositeTransaction storage ct = compositeTransactions[ctId];
        return (ct.initiator, ct.status, ct.stepCount, ct.currentStep, ct.totalFee, ct.createdAt, ct.deadline);
    }
}
