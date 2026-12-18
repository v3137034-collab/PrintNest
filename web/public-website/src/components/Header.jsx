
function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-blue-600">
          PrintNest
        </h1>

        <nav className="hidden md:flex items-center gap-8 text-gray-700">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/products" className="hover:text-blue-600">Products</a>
          <a href="/custom-requests" className="hover:text-blue-600">
            Custom Requests
          </a>
          <a href="/orders" className="hover:text-blue-600">My Orders</a>
        </nav>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          Login
        </button>

      </div>
    </header>
  )
}

export default Header
