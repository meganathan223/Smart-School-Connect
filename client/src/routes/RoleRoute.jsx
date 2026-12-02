import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function RoleRoute({ allowedRoles }) {
  // Get the logged-in user's information
  const { user, initialized } = useSelector((state) => state.auth);

  // Wait for authentication check
  if (!initialized) {
    return <div>Checking ...</div>;
  }

  // Check whether the user's role is allowed
  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default RoleRoute;
