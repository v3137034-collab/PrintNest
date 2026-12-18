
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Footer from "./components/Footer";
import UserHeader from "./components/UserHeader.jsx";

import Login from "./authentication/Login";
import Register from "./authentication/Register";

import Orders from "./order-management/Orders";
import Reviews from "./reviews/Reviews";
import Profile from "./customer-account/Profile";

import ProtectedRoute from "./utils/ProtectedRoute";
import { AuthProvider } from "./auth/AuthContext";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <UserHeader />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/orders" element={<Orders />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/profile" element={<Profile />} />
              </Route>

              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
