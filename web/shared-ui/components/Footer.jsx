
function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          <div>
            <h2 className="text-xl font-bold text-blue-400">
              PrintNest
            </h2>
            <p className="text-gray-400 mt-3">
              Your ideas, our technology.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Explore</h3>
            <div className="flex flex-col gap-2 text-gray-400">
              <a href="/" className="hover:text-white">Home</a>
              <a href="/products" className="hover:text-white">Products</a>
              <a href="/custom-requests" className="hover:text-white">
                Custom Requests
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Customer</h3>
            <div className="flex flex-col gap-2 text-gray-400">
              <a href="/login" className="hover:text-white">Login</a>
              <a href="/register" className="hover:text-white">Register</a>
              <a href="/orders" className="hover:text-white">My Orders</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} PrintNest. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
