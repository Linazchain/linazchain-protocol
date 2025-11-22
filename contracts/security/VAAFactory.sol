// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/proxy/ERC1967/ERC1967Proxy.sol";
import "./VeridiumAccount.sol";

/**
 * @title VAA Factory
 * @notice Factory for deploying Veridium Autonomous Accounts
 */
contract VAAFactory {
    address public immutable accountImplementation;
    address public immutable entryPoint;
    
    mapping(address => address[]) public userAccounts;
    address[] public allAccounts;
    
    event AccountCreated(address indexed account, address indexed owner);
    
    constructor(address _entryPoint) {
        entryPoint = _entryPoint;
        accountImplementation = address(new VeridiumAccount());
    }
    
    /**
     * @notice Create a new VAA
     */
    function createAccount(
        address[] memory owners,
        uint256 requiredSignatures,
        address[] memory guardians,
        uint256 guardianThreshold,
        bytes32 salt
    ) external returns (address) {
        bytes32 fullSalt = keccak256(abi.encode(msg.sender, salt));
        
        bytes memory initData = abi.encodeWithSelector(
            VeridiumAccount.initialize.selector,
            entryPoint,
            owners,
            requiredSignatures,
            guardians,
            guardianThreshold
        );
        
        ERC1967Proxy proxy = new ERC1967Proxy{salt: fullSalt}(
            accountImplementation,
            initData
        );
        
        address account = address(proxy);
        userAccounts[msg.sender].push(account);
        allAccounts.push(account);
        
        emit AccountCreated(account, msg.sender);
        return account;
    }
    
    /**
     * @notice Get accounts for a user
     */
    function getAccountsForUser(address user) external view returns (address[] memory) {
        return userAccounts[user];
    }
    
    /**
     * @notice Get total accounts created
     */
    function totalAccounts() external view returns (uint256) {
        return allAccounts.length;
    }
}
