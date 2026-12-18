
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { api } from "@printnest/shared-ui/services/api";
import { useAuth } from "../auth/AuthContext";

function Cart({ cart, setCart }) {
  const { accessToken, isAuthenticated } = useAuth();

  const [shippingAddress, setShippingAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(true);

  const [error, setError] = useState("");
  const [settingsError, setSettingsError] = useState("");
  const [order, setOrder] = useState(null);
  const [settings, setSettings] = useState(null);

  // Fetch public store settings.
  useEffect(() => {
    let active = true;

    const fetchSettings = async () => {
      try {
        const response = await api.get("/api/store/settings/");

        if (active) {
          setSettings(response);
          setSettingsError("");
        }
      } catch (err) {
        if (active) {
          setSettingsError(
            err.message || "Unable to load store settings."
          );
        }
      } finally {
        if (active) {
          setLoadingSettings(false);
        }
      }
    };

    fetchSettings();

    return () => {
      active = false;
    };
  }, []);

  // Format amounts using the configured currency.
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
    }).format(Number(amount) || 0);
  };

  const currency = settings?.currency || "INR";

  const taxRate = Number(settings?.tax_rate || 0);

  const shippingCharge = Number(
    settings?.shipping_charge || 0
  );

  // Calculate cart subtotal.
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // Calculate estimated tax.
  const taxAmount = Math.round(
    (subtotal * taxRate / 100 + Number.EPSILON) * 100
  ) / 100;

  // Calculate estimated checkout total.
  const totalAmount = subtotal + taxAmount + shippingCharge;

  const updateQuantity = (productId, quantity) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.min(
                Math.max(1, quantity),
                item.stock
              ),
            }
          : item
      )
    );
  };

  const removeItem = (productId) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId)
    );
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    setError("");

    if (loadingSettings || !settings) {
      setError("Store settings are not available. Please try again.");
      return;
    }

    if (settings.store_status !== "open") {
      setError(
        "The store is currently under maintenance. Please try again later."
      );
      return;
    }

    if (!isAuthenticated || !accessToken) {
      setError("Please log in before placing your order.");
      return;
    }

    if (!shippingAddress.trim()) {
      setError("Please enter your shipping address.");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        shipping_address: shippingAddress.trim(),

        items: cart.map((item) => ({
          product: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await api.post(
        "/api/orders/",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setOrder(response);
      setCart([]);
      setShippingAddress("");

    } catch (err) {
      setError(
        err.message || "Unable to place your order."
      );
    } finally {
      setLoading(false);
    }
  };

  // Successful order confirmation.
  if (order) {
    const orderCurrency = order.currency || currency;

    return (
      <main className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-white rounded-xl shadow p-8">
          <h1 className="text-3xl font-bold text-green-600">
            Order Placed Successfully!
          </h1>

          <p className="mt-5 text-gray-600">
            Thank you for shopping with PrintNest.
          </p>

          <div className="mt-6 bg-gray-50 rounded-lg p-5">
            <p className="text-gray-600">
              Order Number
            </p>

            <p className="text-xl font-bold mt-2">
              {order.order_number}
            </p>

            <div className="mt-6 space-y-3 text-left">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  {formatCurrency(order.subtotal, orderCurrency)}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Tax ({order.tax_rate}%)</span>
                <span>
                  {formatCurrency(order.tax_amount, orderCurrency)}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {formatCurrency(order.shipping_charge, orderCurrency)}
                </span>
              </div>

              <div className="border-t pt-3 flex justify-between font-bold text-xl">
                <span>Total Amount</span>
                <span>
                  {formatCurrency(order.total_amount, orderCurrency)}
                </span>
              </div>
            </div>

            <p className="mt-5">
              Order Status: {order.status}
            </p>

            <p>
              Payment Status: {order.payment_status}
            </p>
          </div>

          <Link
            to="/products"
            className="inline-block mt-7 bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {loadingSettings && (
        <p className="text-gray-600 mb-5">
          Loading store settings...
        </p>
      )}

      {settingsError && (
        <p className="text-red-600 mb-5">
          {settingsError}
        </p>
      )}

      {settings?.store_status === "maintenance" && (
        <div className="bg-amber-100 text-amber-800 p-4 rounded-lg mb-6">
          The store is currently under maintenance.
          Order placement is temporarily unavailable.
        </div>
      )}

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 mb-5">
            Your cart is currently empty.
          </p>

          <Link
            to="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Subtotal</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-4 font-medium">
                      {item.name}
                    </td>

                    <td className="p-4 text-center">
                      {formatCurrency(item.price, currency)}
                    </td>

                    <td className="p-4 text-center">
                      <div className="flex justify-center items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                          className="border rounded px-3 py-1"
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                          disabled={item.quantity >= item.stock}
                          className="border rounded px-3 py-1 disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="p-4 text-center">
                      {formatCurrency(
                        Number(item.price) * item.quantity,
                        currency
                      )}
                    </td>

                    <td className="p-4 text-center">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 max-w-xl ml-auto">
            <h2 className="text-xl font-bold mb-5">
              Checkout Details
            </h2>

            <form onSubmit={placeOrder}>
              <label className="block font-medium mb-2">
                Shipping Address
              </label>

              <textarea
                value={shippingAddress}
                onChange={(event) =>
                  setShippingAddress(event.target.value)
                }
                placeholder="Enter your complete shipping address..."
                rows={4}
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />

              <div className="mt-6 bg-gray-50 rounded-lg p-5 space-y-3">
                <h3 className="font-bold text-lg mb-3">
                  Order Summary
                </h3>

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    {formatCurrency(subtotal, currency)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Tax ({taxRate}%)</span>
                  <span>
                    {formatCurrency(taxAmount, currency)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping Charge</span>
                  <span>
                    {formatCurrency(shippingCharge, currency)}
                  </span>
                </div>

                <div className="border-t pt-3 flex justify-between text-xl font-bold">
                  <span>Total Amount</span>
                  <span>
                    {formatCurrency(totalAmount, currency)}
                  </span>
                </div>
              </div>

              {!isAuthenticated && (
                <p className="mt-4 text-amber-700">
                  Please{" "}
                  <Link
                    to="/login"
                    className="underline font-semibold"
                  >
                    log in
                  </Link>{" "}
                  to place your order.
                </p>
              )}

              {error && (
                <p className="mt-4 text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  loading ||
                  loadingSettings ||
                  !settings ||
                  settings.store_status !== "open" ||
                  !isAuthenticated
                }
                className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
              >
                {loading
                  ? "Placing Order..."
                  : "Place Order"}
              </button>
            </form>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
