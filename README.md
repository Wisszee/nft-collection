# Auzai Collection (AUZN) — NFT ERC-721

Koleksi NFT sederhana yang dibangun dengan [OpenZeppelin](https://www.openzeppelin.com/contracts)
dan Hardhat. Dibuat untuk belajar standar token non-fungible (ERC-721) di Ethereum.

## Tentang Koleksi

- **Nama:** Auzai Collection
- **Simbol:** AUZN
- **Standar:** ERC-721 (setiap NFT unik, punya `tokenId` sendiri: 1, 2, 3, ...)
- **Metadata:** disimpan penuh on-chain (gambar SVG di-encode sebagai data URI)
- **Akses mint:** hanya owner (`Ownable`)

## Deployment

Koleksi ini sudah ter-deploy dan aktif di **Sepolia testnet** (NFT #1 sudah di-mint):

- **Alamat contract:** [`0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d`](https://sepolia.etherscan.io/address/0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d)
- **NFT #1 di OpenSea:** [testnets.opensea.io](https://testnets.opensea.io/assets/sepolia/0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d/1)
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
```

## Struktur Project

```
contracts/AuzaiCollection.sol         # Smart contract NFT
test/AuzaiCollection.test.js          # Unit test
ignition/modules/AuzaiCollection.js   # Modul deployment + mint NFT #1
hardhat.config.js                     # Konfigurasi Hardhat
```

## Status

- [x] Contract & unit test (5 test lolos)
- [x] Deploy ke Sepolia testnet (NFT #1 ter-mint)
- [x] Verifikasi di Etherscan (kode publik + Read/Write Contract aktif)
