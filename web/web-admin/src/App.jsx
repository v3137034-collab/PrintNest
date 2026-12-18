
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import AdminLogin from "./authentication/AdminLogin";
import Dashboard from "./dashboard-and-reports/Dashboard";
import Products from "./product-catalogue/Products";
import Orders from "./order-management/Orders";
import CustomRequests from "./custom-requests/CustomRequests";
import Reviews from "./reviews/Reviews";
import ContentFAQ from "./content-and-faq/ContentFAQ";
import StoreSettings from "./store-settings/StoreSettings";
import AIAssistant from "./ai-assistant/AIAssistant";
import Categories from "./product-catalogue/Categories";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AdminRoute from "./utils/AdminRoute";

import "./App.css";

function AdminLayout() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <Topbar />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function ProtectedLayout() {
  return (
    <AdminRoute>
      <AdminLayout />
    </AdminRoute>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin-login" element={<AdminLogin />} />

        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/custom-requests" element={<CustomRequests />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/content" element={<ContentFAQ />} />
            <Route path="/settings" element={<StoreSettings />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/categories" element={<Categories />} />

          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
