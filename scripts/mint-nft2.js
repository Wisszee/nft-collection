import { network } from "hardhat";

const COLLECTION_ADDRESS = "0x206382e2c351f83Ca0Da69e708cb5edF1eD6f77d";
const TOKEN_URI = "ipfs://bafkreifivda4cyxzuxjr54c6mtbijucbptwxomtfiwcojwu6adhtvdjljq";

const { ethers } = await network.create("sepolia");

const [signer] = await ethers.getSigners();
const nft = await ethers.getContractAt("AuzaiCollection", COLLECTION_ADDRESS, signer);

console.log("Minting NFT baru ke:", signer.address);
const tx = await nft.safeMint(signer.address, TOKEN_URI);
const receipt = await tx.wait();

console.log("Berhasil! Tx hash:", receipt.hash);
