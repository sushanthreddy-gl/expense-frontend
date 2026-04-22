import React from "react";
import { NavLink } from "react-router-dom";

const AnalyticsDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Analytics Dashboard</h1>
      <div className="grid grid-cols-2 gap-6">
        <NavLink
          to="/analytics/personal"
          className="p-6 bg-white rounded shadow hover:shadow-lg text-center font-semibold"
        >
          Personal Expenses Analytics
        </NavLink>
        <NavLink
          to="/analytics/group"
          className="p-6 bg-white rounded shadow hover:shadow-lg text-center font-semibold"
        >
          Group Expenses Analytics
        </NavLink>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
