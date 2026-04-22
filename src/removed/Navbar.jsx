// src/components/Navbar.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/userSlice";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.user.user);

  // console.log(user.username)
  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="text-xl font-bold cursor-pointer" onClick={() => navigate("/dashboard")}>
          ExpenseSplit
        </div>
        <div className="text-sm text-gray-500">Group Expense + Personal Ledger</div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-700">{user?.username || "Guest"}</div>
        <button
          onClick={handleLogout}
          className="px-3 py-1 border rounded hover:bg-gray-50"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
