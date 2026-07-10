import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

const SAMPLE_URI = "ipfs://contoh-metadata-nft-1";

describe("AuzaiCollection", function () {
  async function deploy() {
    const [owner, other] = await ethers.getSigners();
    const nft = await ethers.deployContract("AuzaiCollection");
    return { nft, owner, other };
  }

  it("punya nama dan simbol yang benar", async function () {
    const { nft } = await deploy();
    expect(await nft.name()).to.equal("Auzai Collection");
    expect(await nft.symbol()).to.equal("AUZN");
  });

  it("owner bisa mint NFT dengan ID mulai dari 1", async function () {
    const { nft, other } = await deploy();
    await nft.safeMint(other.address, SAMPLE_URI);
    expect(await nft.ownerOf(1)).to.equal(other.address);
    expect(await nft.balanceOf(other.address)).to.equal(1);
  });

  it("menyimpan tokenURI (metadata) tiap NFT", async function () {
    const { nft, other } = await deploy();
    await nft.safeMint(other.address, SAMPLE_URI);
    expect(await nft.tokenURI(1)).to.equal(SAMPLE_URI);
  });

  it("ID token bertambah otomatis (1, lalu 2)", async function () {
    const { nft, owner, other } = await deploy();
    await nft.safeMint(owner.address, "ipfs://satu");
    await nft.safeMint(other.address, "ipfs://dua");
    expect(await nft.ownerOf(1)).to.equal(owner.address);
    expect(await nft.ownerOf(2)).to.equal(other.address);
  });

  it("selain owner TIDAK bisa mint", async function () {
    const { nft, other } = await deploy();
    await expect(
      nft.connect(other).safeMint(other.address, SAMPLE_URI)
    ).to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount");
  });
});
