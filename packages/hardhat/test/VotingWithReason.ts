import { expect } from "chai";
import { ethers } from "hardhat";

describe("VotingWithReason", function () {
  it("Should allow voting with reason", async function () {
    const VotingWithReason = await ethers.getContractFactory("VotingWithReason");
    const voting = await VotingWithReason.deploy(["Alice", "Bob"]);
    await voting.waitForDeployment();

    await voting.vote(0, "Because she’s the best");
    const vote = await voting.getVote(0);
    expect(vote.reason).to.equal("Because she’s the best");
  });
});
