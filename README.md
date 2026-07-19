# Auzai Collection (AUZN) — NFT ERC-721

Koleksi NFT sederhana yang dibangun dengan [OpenZeppelin](https://www.openzeppelin.com/contracts)
dan Hardhat. Dibuat untuk belajar standar token non-fungible (ERC-721) di Ethereum.

## Tentang Koleksi

- **Nama:** Auzai Collection
- **Simbol:** AUZN
- **Standar:** ERC-721 (setiap NFT unik, punya `tokenId` sendiri: 1, 2, 3, ...)
- **Metadata:** mendukung dua gaya — on-chain (data URI) maupun IPFS (link ke file eksternal)
- **Akses mint:** hanya owner (`Ownable`)

## Deployment

Koleksi ini sudah ter-deploy dan aktif di **Sepolia testnet**:

- **Alamat contract:** [`0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d`](https://sepolia.etherscan.io/address/0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d)
- **NFT #1** (SVG on-chain): [Lihat di Etherscan](https://sepolia.etherscan.io/nft/0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d/1)
- **NFT #2** (gambar PNG via IPFS/Pinata): [Lihat di Etherscan](https://sepolia.etherscan.io/nft/0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d/2)
- **Jaringan:** Sepolia (chain ID `11155111`)

## Fungsi Utama

Selain fungsi standar ERC-721 (`ownerOf`, `balanceOf`, `transferFrom`, `approve`, dll):

- `safeMint(address to, string uri)` — mencetak NFT baru dengan metadata. **Hanya owner.**
- `tokenURI(uint256 tokenId)` — mengembalikan metadata sebuah NFT.

## Teknologi

- [Solidity](https://soliditylang.org/) `0.8.28`
- [OpenZeppelin Contracts](https://www.openzeppelin.com/contracts) `v5` (ERC721 + ERC721URIStorage + Ownable)
- [Hardhat](https://hardhat.org/) v3 + ethers.js + Mocha

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Compile contract
npx hardhat compile

# Jalankan test
npx hardhat test

# Deploy ke Sepolia (butuh SEPOLIA_RPC_URL & SEPOLIA_PRIVATE_KEY di keystore)
# Modul ini juga langsung mint NFT #1 ke wallet deployer.
npx hardhat ignition deploy --network sepolia ignition/modules/AuzaiCollection.js

# Mint NFT tambahan (contoh: NFT #2 dengan gambar dari IPFS)
npx hardhat run scripts/mint-nft2.js --network sepolia
```

## Struktur Project

```
contracts/AuzaiCollection.sol         # Smart contract NFT
test/AuzaiCollection.test.js          # Unit test
ignition/modules/AuzaiCollection.js   # Modul deployment + mint NFT #1
scripts/mint-nft2.js                  # Script mint NFT #2 (gambar PNG via IPFS)
hardhat.config.js                     # Konfigurasi Hardhat
```

## Status

- [x] Contract & unit test (5 test lolos)
- [x] Deploy ke Sepolia testnet (NFT #1 ter-mint)
- [x] Verifikasi di Etherscan (kode publik + Read/Write Contract aktif)
