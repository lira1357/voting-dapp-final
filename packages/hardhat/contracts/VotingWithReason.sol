// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract VotingWithReason {
    struct Proposal {
        string name;
        uint voteCount;
    }

    struct Vote {
        address voter;
        uint proposalId;
        string reason;
    }

    address public chairperson;
    Proposal[] public proposals;
    mapping(address => bool) public hasVoted;
    Vote[] public votes;

    constructor(string[] memory proposalNames) {
        chairperson = msg.sender;
        for (uint i = 0; i < proposalNames.length; i++) {
            proposals.push(Proposal({name: proposalNames[i], voteCount: 0}));
        }
    }

    function vote(uint proposalId, string calldata reason) external {
        require(!hasVoted[msg.sender], "Already voted");
        require(proposalId < proposals.length, "Invalid proposal");
        hasVoted[msg.sender] = true;
        proposals[proposalId].voteCount += 1;
        votes.push(Vote(msg.sender, proposalId, reason));
    }

    function getVote(uint index) public view returns (Vote memory) {
        require(index < votes.length, "Out of range");
        return votes[index];
    }

    function winnerName() public view returns (string memory winner) {
        uint winningVoteCount = 0;
        for (uint p = 0; p < proposals.length; p++) {
            if (proposals[p].voteCount > winningVoteCount) {
                winningVoteCount = proposals[p].voteCount;
                winner = proposals[p].name;
            }
        }
    }
}
