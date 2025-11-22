// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Verifiable Named Token (VNT)
 * @notice Immutable address wrapper to prevent human error in transactions
 * @dev ERC-721 NFT with permanently locked target address
 */
contract VerifiableNamedToken is ERC721, Ownable {
    
    struct VNTMetadata {
        address targetAddress;      // Immutable destination address
        string humanTag;            // User-friendly name
        uint256 chainId;            // Network identifier
        string chainName;           // Human-readable chain name
        bool isContract;            // True if target is a contract
        uint256 createdAt;          // Creation timestamp
        address creator;            // VNT creator
    }
    
    // Token ID counter
    uint256 private _nextTokenId;
    
    // VNT metadata storage
    mapping(uint256 => VNTMetadata) public vntData;
    
    // Reverse lookup: address + chainId => token IDs
    mapping(bytes32 => uint256[]) public addressToVNTs;
    
    // Human tag registry (prevents duplicates per user)
    mapping(address => mapping(string => bool)) public usedTags;
    
    // Events
    event VNTMinted(
        uint256 indexed tokenId,
        address indexed targetAddress,
        string humanTag,
        uint256 chainId,
        address indexed creator
    );
    
    constructor() ERC721("Verifiable Named Token", "VNT") Ownable(msg.sender) {
        _nextTokenId = 1; // Start from 1
    }
    
    /**
     * @notice Mint a new VNT with immutable address binding
     * @param targetAddress The destination address (CANNOT be changed after minting)
     * @param humanTag Human-readable name (e.g., "Mom's Wallet", "Aave USDC Pool")
     * @param chainId Network identifier (1 = Ethereum, 137 = Polygon, etc.)
     * @param chainName Human-readable chain name
     */
    function mintVNT(
        address targetAddress,
        string memory humanTag,
        uint256 chainId,
        string memory chainName
    ) external returns (uint256) {
        require(targetAddress != address(0), "VNT: Invalid address");
        require(bytes(humanTag).length > 0, "VNT: Empty tag");
        require(bytes(humanTag).length <= 64, "VNT: Tag too long");
        require(!usedTags[msg.sender][humanTag], "VNT: Tag already used");
        
        uint256 tokenId = _nextTokenId++;
        
        // Check if target is a contract
        bool isContract = _isContract(targetAddress);
        
        // Store immutable metadata
        vntData[tokenId] = VNTMetadata({
            targetAddress: targetAddress,
            humanTag: humanTag,
            chainId: chainId,
            chainName: chainName,
            isContract: isContract,
            createdAt: block.timestamp,
            creator: msg.sender
        });
        
        // Register reverse lookup
        bytes32 key = keccak256(abi.encodePacked(targetAddress, chainId));
        addressToVNTs[key].push(tokenId);
        
        // Mark tag as used
        usedTags[msg.sender][humanTag] = true;
        
        // Mint NFT to creator
        _safeMint(msg.sender, tokenId);
        
        emit VNTMinted(tokenId, targetAddress, humanTag, chainId, msg.sender);
        
        return tokenId;
    }
    
    /**
     * @notice Get VNT metadata
     */
    function getVNT(uint256 tokenId) external view returns (VNTMetadata memory) {
        require(_ownerOf(tokenId) != address(0), "VNT: Token does not exist");
        return vntData[tokenId];
    }
    
    /**
     * @notice Get all VNTs for a specific address on a chain
     */
    function getVNTsForAddress(
        address targetAddress,
        uint256 chainId
    ) external view returns (uint256[] memory) {
        bytes32 key = keccak256(abi.encodePacked(targetAddress, chainId));
        return addressToVNTs[key];
    }
    
    /**
     * @notice Verify a VNT points to expected address
     * @dev Critical function for VAA policy enforcement
     */
    function verifyVNT(
        uint256 tokenId,
        address expectedAddress,
        uint256 expectedChainId
    ) external view returns (bool) {
        if (_ownerOf(tokenId) == address(0)) return false;
        
        VNTMetadata memory vnt = vntData[tokenId];
        return vnt.targetAddress == expectedAddress && vnt.chainId == expectedChainId;
    }
    
    /**
     * @notice Check if address is a contract
     */
    function _isContract(address addr) internal view returns (bool) {
        uint256 size;
        assembly {
            size := extcodesize(addr)
        }
        return size > 0;
    }
    
    /**
     * @notice Get all VNTs owned by an address
     */
    function getOwnedVNTs(address owner) external view returns (uint256[] memory) {
        uint256 balance = balanceOf(owner);
        uint256[] memory tokenIds = new uint256[](balance);
        
        uint256 currentIndex = 0;
        for (uint256 i = 1; i < _nextTokenId && currentIndex < balance; i++) {
            if (_ownerOf(i) == owner) {
                tokenIds[currentIndex] = i;
                currentIndex++;
            }
        }
        
        return tokenIds;
    }
    
    /**
     * @notice Total VNTs minted
     */
    function totalSupply() external view returns (uint256) {
        return _nextTokenId - 1;
    }
    
    /**
     * @notice Override transfer to update tag registry
     */
    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal override returns (address) {
        address from = _ownerOf(tokenId);
        
        // If transferring away, free up the tag for original creator
        if (from != address(0) && to != from) {
            VNTMetadata memory vnt = vntData[tokenId];
            usedTags[vnt.creator][vnt.humanTag] = false;
        }
        
        return super._update(to, tokenId, auth);
    }
}
