import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/useAuth";

// Wraps the admin pages: anyone who isn't an admin goes back to the dashboard
function AdminOnly() {
  const { user } = useAuth();
  return user?.role === "admin" ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

export default AdminOnly;
