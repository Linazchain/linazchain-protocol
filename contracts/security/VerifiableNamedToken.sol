// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract VerifiableNamedToken is ERC721, Ownable {
    uint256 private _nextTokenId;
    mapping(uint256 => string) public tokenNames;
    mapping(string => bool) public nameExists;
    
    event NameRegistered(uint256 indexed tokenId, string name, address indexed owner);
    
    constructor() ERC721("Verifiable Named Token", "VNT") Ownable(msg.sender) {}
    
    function mint(string memory name) external returns (uint256) {
        require(!nameExists[name], "Name already exists");
        
        uint256 tokenId = _nextTokenId++;
        _safeMint(msg.sender, tokenId);
        
        tokenNames[tokenId] = name;
        nameExists[name] = true;
        
        emit NameRegistered(tokenId, name, msg.sender);
        return tokenId;
    }
    
    function getTokenName(uint256 tokenId) external view returns (string memory) {
        return tokenNames[tokenId];
    }
}
