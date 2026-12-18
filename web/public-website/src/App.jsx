
import { useState, useEffect } from "react";
import {BrowserRouter,Routes, Route, Link,useNavigate,} from "react-router-dom";
import {Header,Footer,Button,Input,Table,Dialog,} from "@printnest/shared-ui";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import CustomRequests from "./pages/CustomRequests";
import ProtectedRoute from "./auth/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Cart from "./pages/Cart";
import { api } from "@printnest/shared-ui/services/api";
import MyOrders from "./pages/MyOrders";
import FAQs from "./pages/FAQs";
import ContentPages from "./pages/ContentPages";
import ProductDetails from "./pages/ProductDetails";


function HomePage({ addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [healthLoading, setHealthLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await api.get("/api/categories/");
        setCategories(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        console.error("Category loading failed:", error.message);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (search.trim()) params.append("search", search.trim());
        if (category) params.append("category", category);

        const query = params.toString();
        const endpoint = query
          ? `/api/products/?${query}`
          : "/api/products/";

        const data = await api.get(endpoint);

        setProducts(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        setError("Unable to load products: " + error.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [search, category]);

  const checkBackend = async () => {
    setHealthLoading(true);
    setResult("");

    try {
      const data = await api.get("/api/health");
      setResult(`Backend connected: ${data.status}`);
    } catch (error) {
      setResult("Backend connection failed: " + error.message);
    } finally {
      setHealthLoading(false);
    }
  };

  const columns = [
  { key: "name", label: "Product" },
  { key: "category_name", label: "Category" },
  { key: "price", label: "Price (₹)" },
  { key: "stock", label: "Stock" },
  { key: "availability", label: "Availability" },
  { key: "action", label: "Action" },
];
const productRows = products.map((product) => ({
  ...product,

  name: (
    <Link
      to={`/products/${product.id}`}
      className="text-blue-600 hover:underline font-medium"
    >
      {product.name}
    </Link>
  ),

  price: Number(product.price).toFixed(2),

  availability: product.stock > 0
    ? "Available"
    : "Out of Stock",

  action: (
    <Button
      disabled={product.stock <= 0}
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </Button>
  ),
}));

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="text-center py-16">
          <p className="text-blue-600 font-semibold mb-3">
            Welcome to PrintNest
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Turn Your Ideas Into Reality
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            Explore 3D printing products, create custom requests,
            and bring your designs to life with PrintNest.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              to="/custom-requests"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
            >
              Start a Custom Request
            </Link>

            <Button
              variant="secondary"
              onClick={checkBackend}
              disabled={healthLoading}
            >
              {healthLoading ? "Checking..." : "Check Backend"}
            </Button>
          </div>

          {result && (
            <p className="mt-5 text-sm font-medium text-gray-700">
              {result}
            </p>
          )}
        </section>

        <section className="py-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            Explore Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <Input
              label="Search products"
              name="product-search"
              placeholder="Search by product name..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div>
              <label
                htmlFor="category-filter"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Filter by category
              </label>

              <select
                id="category-filter"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white"
              >
                <option value="">All Categories</option>

                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading && (
            <p className="text-center py-8 text-gray-600">
              Loading products...
            </p>
          )}

          {!loading && error && (
            <p className="text-center py-8 text-red-600">{error}</p>
          )}

          {!loading && !error && products.length === 0 && (
            <p className="text-center py-8 text-gray-600">
              No products found. Try another search or category.
            </p>
          )}

          {!loading && !error && products.length > 0 && (
            <Table columns={columns} data={productRows} />
          )}
        </section>
      </main>

      <Dialog
        isOpen={dialogOpen}
        title="Custom Printing Request"
        onClose={() => setDialogOpen(false)}
        onConfirm={() => setDialogOpen(false)}
        confirmText="Continue"
      >
        <p>
          Please use the Custom Requests page to continue.
        </p>
      </Dialog>
    </>
  );
}

function InformationPage({ title, description }) {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-center">
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="mt-4 text-gray-600">{description}</p>

      <Link
        to="/"
        className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </main>
  );
}


function AppLayout() {
  const [cart, setCart] = useState(() => {
  try {
    const savedCart = localStorage.getItem("printnest_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("printnest_cart", JSON.stringify(cart));
}, [cart]);

const addToCart = (product) => {
  setCart((previousCart) => {
    const existingItem = previousCart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        alert("Maximum available stock reached.");
        return previousCart;
      }

      return previousCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...previousCart, { ...product, quantity: 1 }];
  });
};
  const {
    user,
    isAuthenticated,
    loading,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="relative">
  <Header
    user={user}
    isAuthenticated={isAuthenticated}
    onLogout={handleLogout}
  />

  <Link
    to="/cart"
    className="absolute right-6 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg"
  >
    Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
  </Link>
</div>

      <div className="flex-1">
        <Routes>
          <Route
  path="/"
  element={<HomePage addToCart={addToCart} />}
/>
<Route path="/pages" element={<ContentPages />} />
<Route path="/pages/:slug" element={<ContentPages />} />
<Route
  path="/products"
  element={<HomePage addToCart={addToCart} />}
/>
<Route path="/faqs" element={<FAQs />} />
          <Route
  path="/cart"
  element={
    <Cart cart={cart} setCart={setCart} />
  }
/>
          <Route
             path="/custom-requests"
              element={<CustomRequests />}
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <MyOrders />
             </ProtectedRoute>
              }
          />
        <Route path="/products/:id" element={<ProductDetails />} />
          <Route
            path="/login"
            element={
              loading ? (
                <p className="text-center py-20">Loading...</p>
              ) : isAuthenticated ? (
                <InformationPage
                  title="Already Logged In"
                  description="You are already logged into PrintNest."
                />
              ) : (
                <LoginPage />
              )
            }
          />

          <Route
            path="/register"
            element={<RegisterPage />}
          />

          <Route
            path="*"
            element={
              <InformationPage
                title="Page Not Found"
                description="The page you requested does not exist."
              />
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;



