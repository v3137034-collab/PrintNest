
import { useEffect, useState } from "react";
import { Table } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getToken } from "../utils/jwt";

const columns = [
  { key: "order_number", label: "Order ID" },
  { key: "date", label: "Date" },
  { key: "product", label: "Products" },
  { key: "status", label: "Status" },
  { key: "total", label: "Total" },
];

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchOrders() {
      try {
        const token = getToken();

        if (!token) {
          throw new Error("Please log in to view your orders.");
        }

        const response = await api.get("/api/orders/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const orderList = Array.isArray(response)
          ? response
          : response.results || [];

        if (active) {
          const formattedOrders = orderList.map((order) => ({
            order_number: order.order_number,
            date: new Date(order.created_at).toLocaleDateString("en-IN"),
            product: order.items
              .map(
                (item) =>
                  `${item.product_name} x ${item.quantity}`
              )
              .join(", "),
            status: order.status,
            total: new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
            }).format(Number(order.total_amount)),
          }));

          setOrders(formattedOrders);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load orders.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchOrders();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="p-6">Loading your orders...</p>;
  }

  if (error) {
    return (
      <p className="p-6 text-red-600">
        {error}
      </p>
    );
  }

  return (
    <section className="p-6">
      <h1 className="mb-6 text-2xl font-bold">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">
          You haven't placed any orders yet.
        </p>
      ) : (
        <Table columns={columns} data={orders} />
      )}
    </section>
  );
}

export default Orders;
