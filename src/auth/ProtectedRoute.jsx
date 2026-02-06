import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  const loginRequiredPaths = [
    "/app/image-generation",
    "/app/voice-generation",
    "/app/image-enhancer",
  ];

  if (loading) return null;

  if (!user) {
    if (loginRequiredPaths.some((path) => location.pathname.startsWith(path))) {
      // 🔑 store redirect safely
      sessionStorage.setItem("redirectAfterLogin", location.pathname);

      return <Navigate to="/login" replace />;
    }
    return <Navigate to="/home" replace />;
  }
  return children;
};

export default ProtectedRoute;
