// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";

/**
 * @title Veridium Autonomous Account (VAA)
 * @notice ERC-4337 compliant smart contract wallet with social recovery
 * @dev Eliminates seed phrase risk through multi-key control and guardian recovery
 */
contract VeridiumAccount is Initializable, UUPSUpgradeable {
    using ECDSA for bytes32;

    // Account state
    address public entryPoint;
    address[] public owners;
    mapping(address => bool) public isOwner;
    uint256 public requiredSignatures;
    
    // Guardian system for social recovery
    address[] public guardians;
    mapping(address => bool) public isGuardian;
    uint256 public guardianThreshold;
    
    // Recovery state
    struct RecoveryRequest {
        address[] newOwners;
        uint256 approvalCount;
        mapping(address => bool) hasApproved;
        uint256 timestamp;
        bool executed;
    }
    RecoveryRequest public activeRecovery;
    uint256 public constant RECOVERY_PERIOD = 3 days;
    
    // Policy engine
    uint256 public dailyLimit;
    uint256 public spentToday;
    uint256 public lastResetDay;
    mapping(address => bool) public whitelistedAddresses;
    
    // Time-lock for large transactions
    struct PendingTransaction {
        address to;
        uint256 value;
        bytes data;
        uint256 unlockTime;
        bool executed;
    }
    mapping(bytes32 => PendingTransaction) public pendingTransactions;
    uint256 public timeLockDelay = 24 hours;
    uint256 public largeTxThreshold;
    
    // Events
    event AccountInitialized(address[] owners, address[] guardians);
    event TransactionExecuted(address indexed to, uint256 value, bytes data);
    event RecoveryInitiated(address[] newOwners, uint256 timestamp);
    event RecoveryApproved(address indexed guardian);
    event RecoveryExecuted(address[] newOwners);
    event PolicyUpdated(uint256 dailyLimit, uint256 largeTxThreshold);
    event AddressWhitelisted(address indexed addr);
    
    modifier onlyOwner() {
        require(isOwner[msg.sender], "VAA: Not an owner");
        _;
    }
    
    modifier onlyGuardian() {
        require(isGuardian[msg.sender], "VAA: Not a guardian");
        _;
    }
    
    modifier onlyEntryPoint() {
        require(msg.sender == entryPoint, "VAA: Only EntryPoint");
        _;
    }

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    /**
     * @notice Initialize the VAA with owners and guardians
     * @param _entryPoint The ERC-4337 EntryPoint contract
     * @param _owners Initial owner addresses
     * @param _requiredSignatures Number of signatures required (n-of-m)
     * @param _guardians Guardian addresses for recovery
     * @param _guardianThreshold Number of guardians required for recovery
     */
    function initialize(
        address _entryPoint,
        address[] memory _owners,
        uint256 _requiredSignatures,
        address[] memory _guardians,
        uint256 _guardianThreshold
    ) public initializer {
        require(_owners.length > 0, "VAA: No owners");
        require(_requiredSignatures > 0 && _requiredSignatures <= _owners.length, "VAA: Invalid threshold");
        require(_guardians.length >= _guardianThreshold, "VAA: Not enough guardians");
        
        entryPoint = _entryPoint;
        requiredSignatures = _requiredSignatures;
        guardianThreshold = _guardianThreshold;
        
        for (uint256 i = 0; i < _owners.length; i++) {
            require(_owners[i] != address(0), "VAA: Invalid owner");
            require(!isOwner[_owners[i]], "VAA: Duplicate owner");
            owners.push(_owners[i]);
            isOwner[_owners[i]] = true;
        }
        
        for (uint256 i = 0; i < _guardians.length; i++) {
            require(_guardians[i] != address(0), "VAA: Invalid guardian");
            require(!isGuardian[_guardians[i]], "VAA: Duplicate guardian");
            guardians.push(_guardians[i]);
            isGuardian[_guardians[i]] = true;
        }
        
        // Default policy settings
        dailyLimit = 1000 ether; // 1000 LNC default
        largeTxThreshold = 10000 ether; // 10k LNC requires time-lock
        
        emit AccountInitialized(_owners, _guardians);
    }
/**
     * @notice Execute a transaction (called by EntryPoint or owner)
     */
    function execute(
        address to,
        uint256 value,
        bytes calldata data
    ) external payable onlyEntryPoint {
        _executeTransaction(to, value, data);
    }

    /**
     * @notice Execute transaction with policy checks
     */
    function _executeTransaction(
        address to,
        uint256 value,
        bytes memory data
    ) internal {
        // Reset daily limit if new day
        if (block.timestamp / 1 days > lastResetDay) {
            spentToday = 0;
            lastResetDay = block.timestamp / 1 days;
        }
        
        // Check daily limit
        require(spentToday + value <= dailyLimit, "VAA: Daily limit exceeded");
        
        // Check if large transaction requires time-lock
        if (value > largeTxThreshold && !whitelistedAddresses[to]) {
            bytes32 txHash = keccak256(abi.encode(to, value, data, block.timestamp));
            require(pendingTransactions[txHash].unlockTime > 0, "VAA: Large tx needs time-lock");
            require(block.timestamp >= pendingTransactions[txHash].unlockTime, "VAA: Time-lock active");
            require(!pendingTransactions[txHash].executed, "VAA: Already executed");
            pendingTransactions[txHash].executed = true;
        }
        
        spentToday += value;
        
        (bool success, ) = to.call{value: value}(data);
        require(success, "VAA: Transaction failed");
        
        emit TransactionExecuted(to, value, data);
    }

    /**
     * @notice Schedule a large transaction with time-lock
     */
    function scheduleLargeTransaction(
        address to,
        uint256 value,
        bytes calldata data
    ) external onlyOwner {
        require(value > largeTxThreshold, "VAA: Not a large transaction");
        
        bytes32 txHash = keccak256(abi.encode(to, value, data, block.timestamp));
        pendingTransactions[txHash] = PendingTransaction({
            to: to,
            value: value,
            data: data,
            unlockTime: block.timestamp + timeLockDelay,
            executed: false
        });
    }

    /**
     * @notice Initiate recovery process (Guardian only)
     */
    function initiateRecovery(address[] calldata newOwners) external onlyGuardian {
        require(!activeRecovery.executed, "VAA: Recovery in progress");
        require(newOwners.length > 0, "VAA: No new owners");
        
        delete activeRecovery;
        activeRecovery.newOwners = newOwners;
        activeRecovery.timestamp = block.timestamp;
        activeRecovery.approvalCount = 1;
        activeRecovery.hasApproved[msg.sender] = true;
        
        emit RecoveryInitiated(newOwners, block.timestamp);
    }

    /**
     * @notice Approve recovery (Guardian only)
     */
    function approveRecovery() external onlyGuardian {
        require(activeRecovery.timestamp > 0, "VAA: No active recovery");
        require(!activeRecovery.hasApproved[msg.sender], "VAA: Already approved");
        require(block.timestamp < activeRecovery.timestamp + RECOVERY_PERIOD, "VAA: Recovery expired");
        
        activeRecovery.hasApproved[msg.sender] = true;
        activeRecovery.approvalCount++;
        
        emit RecoveryApproved(msg.sender);
        
        // Execute if threshold reached
        if (activeRecovery.approvalCount >= guardianThreshold) {
            _executeRecovery();
        }
    }
/**
     * @notice Execute recovery after threshold reached
     */
    function _executeRecovery() internal {
        // Clear old owners
        for (uint256 i = 0; i < owners.length; i++) {
            isOwner[owners[i]] = false;
        }
        delete owners;
        
        // Set new owners
        for (uint256 i = 0; i < activeRecovery.newOwners.length; i++) {
            owners.push(activeRecovery.newOwners[i]);
            isOwner[activeRecovery.newOwners[i]] = true;
        }
        
        activeRecovery.executed = true;
        emit RecoveryExecuted(activeRecovery.newOwners);
    }

    /**
     * @notice Update policy settings
     */
    function updatePolicy(
        uint256 _dailyLimit,
        uint256 _largeTxThreshold,
        uint256 _timeLockDelay
    ) external onlyOwner {
        dailyLimit = _dailyLimit;
        largeTxThreshold = _largeTxThreshold;
        timeLockDelay = _timeLockDelay;
        
        emit PolicyUpdated(_dailyLimit, _largeTxThreshold);
    }

    /**
     * @notice Whitelist an address (bypass time-lock)
     */
    function whitelistAddress(address addr) external onlyOwner {
        whitelistedAddresses[addr] = true;
        emit AddressWhitelisted(addr);
    }

    /**
     * @notice Receive ETH/LNC
     */
    receive() external payable {}

    /**
     * @notice UUPS upgrade authorization
     */
    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}
}
