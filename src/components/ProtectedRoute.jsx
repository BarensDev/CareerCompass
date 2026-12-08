import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

import Loader from "./Loader.jsx";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return <Loader size={240} fullPage label="Checking your session…" />;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
