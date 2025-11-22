// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Lincoin (LNC)
 * @notice Fixed supply utility token for Linazchain L3 Protocol
 * @dev Total Supply: 50,000,000 LNC (18 decimals)
 */
contract LincoinToken is ERC20, Ownable {
    uint256 public constant TOTAL_SUPPLY = 50_000_000 * 10**18;
    
    // Allocation addresses
    address public communityIncentives;
    address public daoTreasury;
    address public seedSale;
    address public coreTeam;
    address public ecosystemDev;
    address public publicLaunch;
    
    // Vesting tracking
    mapping(address => uint256) public vestingStart;
    mapping(address => uint256) public vestingCliff;
    mapping(address => uint256) public vestingDuration;
    mapping(address => uint256) public totalAllocated;
    mapping(address => uint256) public released;
    
    bool public allocationsSet;
    
    event AllocationSet(address indexed beneficiary, uint256 amount);
    event TokensReleased(address indexed beneficiary, uint256 amount);
    
    constructor() ERC20("Lincoin", "LNC") Ownable(msg.sender) {
        _mint(address(this), TOTAL_SUPPLY);
    }
    
    /**
     * @notice Set allocation addresses and initial distribution
     * @dev Can only be called once
     */
    function setAllocations(
        address _communityIncentives,
        address _daoTreasury,
        address _seedSale,
        address _coreTeam,
        address _ecosystemDev,
        address _publicLaunch
    ) external onlyOwner {
        require(!allocationsSet, "Allocations already set");
        
        communityIncentives = _communityIncentives;
        daoTreasury = _daoTreasury;
        seedSale = _seedSale;
        coreTeam = _coreTeam;
        ecosystemDev = _ecosystemDev;
        publicLaunch = _publicLaunch;
        
        uint256 blockTimestamp = block.timestamp;
        
        // Community Incentives: 30% - 4 year vesting
        _setupVesting(_communityIncentives, 15_000_000 * 10**18, 0, 4 * 365 days, blockTimestamp);
        
        // DAO Treasury: 25% - 1 year cliff
        _setupVesting(_daoTreasury, 12_500_000 * 10**18, 365 days, 365 days, blockTimestamp);
        
        // Seed Sale: 15% - 1 year cliff, 3 year linear
        _setupVesting(_seedSale, 7_500_000 * 10**18, 365 days, 3 * 365 days, blockTimestamp);
        
        // Core Team: 15% - 1 year cliff, 4 year linear
        _setupVesting(_coreTeam, 7_500_000 * 10**18, 365 days, 4 * 365 days, blockTimestamp);
        
        // Ecosystem Dev: 10% - 3 year vesting
        _setupVesting(_ecosystemDev, 5_000_000 * 10**18, 0, 3 * 365 days, blockTimestamp);
        
        // Public Launch: 5% - fully unlocked
        _transfer(address(this), _publicLaunch, 2_500_000 * 10**18);
        
        allocationsSet = true;
    }
    
    function _setupVesting(
        address beneficiary,
        uint256 amount,
        uint256 cliff,
        uint256 duration,
        uint256 startTime
    ) private {
        vestingStart[beneficiary] = startTime;
        vestingCliff[beneficiary] = cliff;
        vestingDuration[beneficiary] = duration;
        totalAllocated[beneficiary] = amount;
        
        emit AllocationSet(beneficiary, amount);
    }
    
    /**
     * @notice Release vested tokens to beneficiary
     */
    function release(address beneficiary) external {
        uint256 releasable = _releasableAmount(beneficiary);
        require(releasable > 0, "No tokens to release");
        
        released[beneficiary] += releasable;
        _transfer(address(this), beneficiary, releasable);
        
        emit TokensReleased(beneficiary, releasable);
    }
    
    function _releasableAmount(address beneficiary) private view returns (uint256) {
        if (block.timestamp < vestingStart[beneficiary] + vestingCliff[beneficiary]) {
            return 0;
        }
        
        uint256 elapsed = block.timestamp - vestingStart[beneficiary];
        uint256 duration = vestingDuration[beneficiary];
        
        if (elapsed >= duration) {
            return totalAllocated[beneficiary] - released[beneficiary];
        }
        
        uint256 vested = (totalAllocated[beneficiary] * elapsed) / duration;
        return vested - released[beneficiary];
    }
    
    /**
     * @notice Check releasable amount for beneficiary
     */
    function releasableAmount(address beneficiary) external view returns (uint256) {
        return _releasableAmount(beneficiary);
    }
}
