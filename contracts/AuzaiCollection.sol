// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title Auzai Collection (AUZN)
/// @notice Koleksi NFT ERC-721 sederhana. Setiap NFT unik, punya tokenId & metadata sendiri.
/// @dev ID token berjalan otomatis: 1, 2, 3, ... Hanya owner yang bisa mint.
contract AuzaiCollection is ERC721, ERC721URIStorage, Ownable {
    /// @dev ID untuk NFT berikutnya yang akan dicetak (mulai dari 1).
    uint256 private _nextTokenId = 1;

    constructor()
        ERC721("Auzai Collection", "AUZN")
        Ownable(msg.sender)
    {}

    /// @notice Mencetak NFT baru ke sebuah alamat dengan metadata (tokenURI) tertentu.
    /// @param to Alamat penerima NFT.
    /// @param uri Link/data metadata NFT (JSON berisi name, description, image).
    /// @return tokenId ID unik dari NFT yang baru dicetak.
    function safeMint(address to, string memory uri)
        public
        onlyOwner
        returns (uint256)
    {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        return tokenId;
    }

    // --- Override wajib (karena menggabungkan ERC721 + ERC721URIStorage) ---

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
