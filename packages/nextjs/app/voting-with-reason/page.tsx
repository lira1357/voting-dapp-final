"use client";

import { useState } from "react";
import {
  useScaffoldReadContract,
  useScaffoldWriteContract,
} from "~~/hooks/scaffold-eth";

export default function VotingWithReasonPage() {
  // Чтение победителя
  const { data: winner } = useScaffoldReadContract({
    contractName: "VotingWithReason",
    functionName: "winnerName",
  });

  // Параметры формы
  const [proposal, setProposal] = useState("");
  const [reason, setReason] = useState("");

  // Запись в контракт
  const { writeAsync: vote } = useScaffoldWriteContract({
    contractName: "VotingWithReason",
    functionName: "vote",
    args: [proposal, reason],
  });

  // Отправка формы
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await vote();
      alert("✅ Vote submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Transaction failed. See console for details.");
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-3">🗳️ Voting With Reason</h1>
        <p className="text-gray-700">
          🏆 Current Winner: <b>{winner || "No votes yet"}</b>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Proposal ID</label>
          <input
            type="number"
            value={proposal}
            onChange={(e) => setProposal(e.target.value)}
            className="mt-1 p-2 w-full border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Reason</label>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter your reason..."
            className="mt-1 p-2 w-full border rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Submit Vote
        </button>
      </form>
    </div>
  );
}
