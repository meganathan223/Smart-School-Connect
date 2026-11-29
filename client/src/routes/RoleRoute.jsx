import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function RoleRoute({ allowedRoles }) {
  const { user } = useAuth();

  // Check if current user's role is permitted
  const hasPermission = allowedRoles.includes(user?.role);

  if (!hasPermission) {
    // Return the user to their own dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default RoleRoute;
