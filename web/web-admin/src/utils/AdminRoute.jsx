
import { Navigate, Outlet } from "react-router-dom";
import { getAdminToken } from "./adminAuth";

function AdminRoute() {
  const token = getAdminToken();

  return token ? <Outlet /> : <Navigate to="/admin-login" replace />;
}

export default AdminRoute;
