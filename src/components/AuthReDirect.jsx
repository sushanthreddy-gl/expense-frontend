// src/components/AuthRedirect.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const AuthRedirect = ({ children }) => {
  const { token } = useSelector((state) => state.user);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default AuthRedirect;
