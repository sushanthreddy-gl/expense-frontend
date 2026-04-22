// src/components/PrivateRoute.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = useSelector((s) => s.user.token);

  return token ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
