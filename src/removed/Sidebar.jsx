// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const active = "bg-blue-50 border-l-4 border-blue-500 text-blue-700";
  const base = "p-3 rounded hover:bg-gray-50";

  return (
    <aside className="w-64 border-r min-h-screen p-4 bg-white">
      <div className="text-lg font-semibold mb-6">Menu</div>

      <nav className="flex flex-col gap-2">
        <NavLink to="/dashboard" className={({isActive}) => `${base} ${isActive ? active : "text-gray-700"}`}>
          Dashboard
        </NavLink>
        <NavLink to="/groups" className={({isActive}) => `${base} ${isActive ? active : "text-gray-700"}`}>
          Groups
        </NavLink>
        <NavLink to="/personal-expenses" className={({isActive}) => `${base} ${isActive ? active : "text-gray-700"}`}>
          Personal Expenses
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
