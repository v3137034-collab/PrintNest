
import { useEffect, useMemo, useState } from "react";
import { Button, Input } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const PAYMENT_STATUSES = [
  "pending",
  "paid",
  "failed",
  "refunded",
];

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await api.get("/api/orders/admin/orders/", {
        headers: {
          Authorization: `Bearer ${getAdminToken()}`,
        },
      });

      setOrders(data);
    } catch (err) {
      setError(err.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.order_number.toLowerCase().includes(search.toLowerCase()) ||
        order.customer_name.toLowerCase().includes(search.toLowerCase()) ||
        order.customer_email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const updateOrder = async (orderId, changes) => {
    try {
      setSavingId(orderId);
      setError("");

      const updated = await api.patch(
        `/api/orders/admin/orders/${orderId}/`,
        changes,
        {
          headers: {
            Authorization: `Bearer ${getAdminToken()}`,
          },
        }
      );

      setOrders((previous) =>
        previous.map((order) =>
          order.id === orderId ? { ...order, ...updated } : order
        )
      );

      setSelectedOrder((previous) =>
        previous?.id === orderId
          ? { ...previous, ...updated }
          : previous
      );
    } catch (err) {
      setError(err.message || "Unable to update order.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="page-content">
      <h1>Order Management</h1>
      <p>View and manage customer orders.</p>

      {error && <p className="error-message">{error}</p>}

      <div className="order-filters">
        <Input
          label="Search Orders"
          placeholder="Search order number, customer or email"
          value={search}
          onChange={(value) =>
            setSearch(
              typeof value === "string"
                ? value
                : value?.target?.value || ""
            )
          }
        />

        <div>
          <label htmlFor="status-filter">Filter by Status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Orders</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <h2>Orders ({filteredOrders.length})</h2>

      {loading ? (
        <p>Loading orders...</p>
      ) : filteredOrders.length === 0 ? (
        <p>No matching orders found.</p>
      ) : (
        <div className="orders-list">
          {filteredOrders.map((order) => (
            <div className="order-row" key={order.id}>
              <div>
                <strong>{order.order_number}</strong>
                <p>{order.customer_name}</p>
                <p>{order.customer_email}</p>
                <p>Amount: ₹{order.total_amount}</p>
                <p>
                  Status: {order.status}
                </p>
                <p>
                  Payment: {order.payment_status}
                </p>
                <p>
                  Date: {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>

              <div className="order-actions">
                <Button
                  variant="secondary"
                  onClick={() => setSelectedOrder(order)}
                >
                  View Details
                </Button>

                <label>Order Status</label>
                <select
                  value={order.status}
                  disabled={savingId === order.id}
                  onChange={(e) =>
                    updateOrder(order.id, {
                      status: e.target.value,
                    })
                  }
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>

                <label>Payment Status</label>
                <select
                  value={order.payment_status}
                  disabled={savingId === order.id}
                  onChange={(e) =>
                    updateOrder(order.id, {
                      payment_status: e.target.value,
                    })
                  }
                >
                  {PAYMENT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>

                {savingId === order.id && <p>Saving...</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
        <div className="order-details">
          <h2>Order Details: {selectedOrder.order_number}</h2>

          <p>Customer: {selectedOrder.customer_name}</p>
          <p>Email: {selectedOrder.customer_email}</p>
          <p>Shipping Address: {selectedOrder.shipping_address}</p>
          <p>Total Amount: ₹{selectedOrder.total_amount}</p>
          <p>Status: {selectedOrder.status}</p>
          <p>Payment: {selectedOrder.payment_status}</p>

          <h3>Order Items</h3>

          {selectedOrder.items.map((item) => (
            <div key={item.id}>
              <p>Product: {item.product_name}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Unit Price: ₹{item.unit_price}</p>
              <p>Subtotal: ₹{item.subtotal}</p>
            </div>
          ))}

          <Button
            variant="secondary"
            onClick={() => setSelectedOrder(null)}
          >
            Close Details
          </Button>
        </div>
      )}
    </div>
  );
}

export default Orders;
