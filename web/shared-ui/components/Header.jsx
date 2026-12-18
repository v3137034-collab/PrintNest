
function Header({
  isAuthenticated = false,
  user = null,
  onLogout,
}) {
  const linkStyle = "hover:text-blue-600 transition-colors";

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <a href="/" className="text-2xl font-bold text-blue-600">
          PrintNest
        </a>

        <nav className="flex flex-wrap items-center gap-5 text-gray-700">
          <a href="/" className={linkStyle}>Home</a>
          <a href="/products" className={linkStyle}>Products</a>
          <a href="/custom-requests" className={linkStyle}>
            Custom Requests
          </a>
          {isAuthenticated && (
            <a href="/orders" className={linkStyle}>My Orders</a>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600">
                {user?.first_name || user?.email}
              </span>

              <button
                onClick={onLogout}
                className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <a
                href="/login"
                className="text-blue-600 px-3 py-2 hover:text-blue-800"
              >
                Login
              </a>

              <a
                href="/register"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Register
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
