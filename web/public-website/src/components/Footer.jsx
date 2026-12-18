
function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-xl font-bold text-blue-400">
          PrintNest
        </h2>

        <p className="text-gray-400 mt-3">
          Your ideas, our technology.
        </p>

        <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} PrintNest. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer
