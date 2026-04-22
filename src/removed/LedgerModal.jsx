import React from "react";
import GroupLedger from "./GroupLedger";

const LedgerModal = ({ open, onClose, group }) => {
  if (!open || !group) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-[90%] max-w-5xl p-6 max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Ledger</h2>

          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Close
          </button>
        </div>

        {/* Ledger Table */}
        <GroupLedger group={group} expenses={group.expenses} />
      </div>
    </div>
  );
};

export default LedgerModal;
