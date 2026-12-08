
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, requiredRole }) {
  const { token, role } = useContext(AuthContext);

  if (!token) return <Navigate to="/" replace />;

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/my-appointments" replace />;
  }

  return children;
}

export default ProtectedRoute;
