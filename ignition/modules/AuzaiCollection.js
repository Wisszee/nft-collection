import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// --- Bikin metadata NFT #1 yang tersimpan penuh di blockchain (on-chain) ---
// Gambarnya berupa SVG, di-encode jadi data URI, jadi tidak butuh server/IPFS.

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
  <rect width="100%" height="100%" fill="#4f46e5"/>
  <text x="50%" y="46%" font-family="sans-serif" font-size="56" fill="white" text-anchor="middle">Auzai</text>
  <text x="50%" y="60%" font-family="sans-serif" font-size="40" fill="#c7d2fe" text-anchor="middle">#1</text>
</svg>`;

const image = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const metadata = {
  name: "Auzai #1",
  description: "NFT pertama dari Auzai Collection — dibuat sebagai latihan ERC-721.",
  image,
};

const tokenURI = `data:application/json;base64,${Buffer.from(
  JSON.stringify(metadata)
).toString("base64")}`;

export default buildModule("AuzaiCollectionModule", (m) => {
  const nft = m.contract("AuzaiCollection");

  // Mint NFT #1 ke wallet deployer segera setelah deploy.
  const deployer = m.getAccount(0);
  m.call(nft, "safeMint", [deployer, tokenURI]);

  return { nft };
});
