// src/components/GroupLedger.jsx
import React from "react";
import { Table } from "react-bootstrap";

const GroupLedger = ({ group, expenses }) => {
  const members = group.members;

  // Create a map for quick user lookup
  const userMap = {};
  members.forEach((m) => (userMap[m._id] = m.username));

  // Initialize totals per member
  const totals = {};
  members.forEach((m) => (totals[m._id] = 0));

  const formatDate = (d) => {
    if (!d) return "";
    const dt = new Date(d);
    if (isNaN(dt)) return "";
    return dt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const rows = expenses.map((exp, index) => {
    const participantIds = (exp.participants || [])
      .map((p) => (typeof p === "string" ? p : p?._id || p?.id))
      .filter(Boolean);

    const amountNum = Number(exp.amount) || 0;
    const participantCount = participantIds.length || 1;
    const split =
      participantCount > 0
        ? Number((amountNum / participantCount).toFixed(2))
        : 0;

    const perMemberSplits = members.map((m) => {
      const id = m._id || m.id;
      if (participantIds.includes(id)) {
        totals[id] = (totals[id] || 0) + split;
        return split;
      } else {
        return "-";
      }
    });

    let paidByName = "Unknown";
    if (!exp.paidBy) paidByName = "Unknown";
    else if (typeof exp.paidBy === "string") paidByName = userMap[exp.paidBy] || exp.paidBy;
    else
      paidByName =
        exp.paidBy.username ||
        exp.paidBy.name ||
        userMap[exp.paidBy._id] ||
        exp.paidBy._id;

    const dateStr = formatDate(exp.date || exp.createdAt);

    return {
      serial: index + 1,
      description: exp.description || "No description",
      amount: amountNum,
      paidBy: paidByName,
      perMemberSplits,
      date: dateStr,
    };
  });

  const totalExpenseAmount = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="mt-4">
      <Table striped bordered hover responsive className="bg-white">
        <thead className="table-primary">
          <tr>
            <th>S.No</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Paid By</th>
            {members.map((m) => (
              <th key={m._id}>{m.username}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.serial}>
              <td className="text-center">{row.serial}</td>
              <td>{row.description}</td>
              <td className="text-primary fw-semibold">₹ {row.amount}</td>
              <td className="text-secondary text-nowrap">{row.date}</td>
              <td className="text-secondary">{row.paidBy}</td>
              {row.perMemberSplits.map((val, idx) => (
                <td
                  key={idx}
                  className={`text-center ${val === "-" ? "text-muted" : "text-success fw-semibold"
                    }`}
                >
                  {val !== "-" ? `₹ ${val}` : "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

        <tfoot className="table-light fw-bold">
          <tr>
            <td colSpan={2} className="text-center">
              Total
            </td>
            <td colSpan={3} className="text-center">
              ₹ {Number(totalExpenseAmount || 0).toFixed(2)}
            </td>
            {members.map((m) => {
              const id = m._id || m.id;
              const memberTotal = totals[id] ?? 0;
              return (
                <td key={id} className="text-center text-primary">
                  ₹ {Number(memberTotal).toFixed(2)}
                </td>
              );
            })}
          </tr>
        </tfoot>
      </Table>
    </div>
  );
};

export default GroupLedger;
