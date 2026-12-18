
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { api } from "@printnest/shared-ui/services/api";
import { useAuth } from "../auth/AuthContext";

function MyOrders() {
  const { accessToken } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api.get("/api/orders/", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        setOrders(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (err) {
        setError(err.message || "Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    if (accessToken) {
      fetchOrders();
    }
  }, [accessToken]);

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-6 py-16 text-center">
        Loading your orders...
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-red-600">{error}</p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl">
          <p className="text-gray-600 mb-5">
            You haven't placed any orders yet.
          </p>

          <Link
            to="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
            >
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold">
                    {order.order_number}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(order.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2">
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full capitalize">
                    {order.status}
                  </span>

                  <span className="text-sm text-gray-600 capitalize">
                    Payment: {order.payment_status}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-5 pt-5">
                <h3 className="font-semibold mb-3">
                  Ordered Products
                </h3>

                <div className="space-y-3">
                  {order.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap justify-between gap-3 text-sm"
                    >
                      <span>
                        {item.product_name} × {item.quantity}
                      </span>

                      <span>
                        ₹{Number(item.subtotal).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-200 mt-5 pt-5">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total Amount</span>

                  <span>
                    ₹{Number(order.total_amount).toFixed(2)}
                  </span>
                </div>

                <div className="mt-4 text-sm text-gray-600">
                  <span className="font-semibold">
                    Shipping Address:
                  </span>

                  <p className="mt-1">
                    {order.shipping_address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyOrders;
