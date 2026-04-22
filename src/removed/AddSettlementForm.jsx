import { useState } from "react";

export default function AddSettlementForm({ members, onSubmit }) {
  const [fromUser, setFromUser] = useState("");
  const [toUser, setToUser] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ fromUser, toUser, amount: Number(amount) });
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="border p-3 rounded">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium">From</label>
          <select
            className="border p-1 rounded"
            value={fromUser}
            onChange={(e) => setFromUser(e.target.value)}
          >
            <option value="">Select</option>
            {members.map((m) => (
              <option key={m._id} value={m._id}>
                {m.username}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">To</label>
          <select
            className="border p-1 rounded"
            value={toUser}
            onChange={(e) => setToUser(e.target.value)}
          >
            <option value="">Select</option>
            {members.map((m) => (
              <option key={m._id} value={m._id}>
                {m.username}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Amount</label>
          <input
            className="border p-1 rounded"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="flex items-end">
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded"
            type="submit"
          >
            Add
          </button>
        </div>
      </div>
    </form>
  );
}
