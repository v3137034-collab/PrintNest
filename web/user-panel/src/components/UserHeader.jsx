
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function UserHeader() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate("/login");
    }
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          PrintNest
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-gray-700">
          {isAuthenticated ? (
            <>
              <Link to="/orders">My Orders</Link>
              <Link to="/reviews">Reviews</Link>
              <Link to="/profile">My Profile</Link>

              <span className="text-sm text-gray-600">
                {user?.first_name || user?.email}
              </span>

              <button
                onClick={handleLogout}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default UserHeader;
