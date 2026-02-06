import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import SplashScreen from "../components/SplashScreen";

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  // Wait until auth check finishes
  if (loading) return null; // or spinner

  // If logged in → dashboard
  if (
    user &&
    (location.pathname === "/login" || location.pathname === "/register")
  ) {
    console.log("user available public route");
    return null; // let Login handle redirect
  }

  console.log("No user data available. publicroute");
  // If not logged in → allow page
  return children;
};

export default PublicRoute;
