// src/components/PublicRoute.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = useSelector((s) => s.user.token);

  return token ? <Navigate to="/dashboard" replace /> : children;
};

export default PublicRoute;
