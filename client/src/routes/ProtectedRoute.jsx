import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  // Get authentication details from Redux
  const { isAuthenticated, initialized } = useSelector((state) => state.auth);

  // Wait until the initial authentication check finishes
  if (!initialized) {
    return <div>Checking ...</div>;
  }

  // If user is not logged in, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, show the requested page
  return <Outlet />;
}

export default ProtectedRoute;
