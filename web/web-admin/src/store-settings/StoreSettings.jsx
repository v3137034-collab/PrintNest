
import { useEffect, useState } from "react";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

function StoreSettings() {
  const [settings, setSettings] = useState({
    store_name: "",
    email: "",
    phone: "",
    address: "",
    currency: "INR",
    tax_rate: "0",
    shipping_charge: "0",
    store_status: "open",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const headers = {
    Authorization: `Bearer ${getAdminToken()}`,
  };

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api.get(
          "/api/admin/settings/",
          { headers }
        );

        setSettings({
          store_name: data.store_name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
          currency: data.currency || "INR",
          tax_rate: data.tax_rate ?? "0",
          shipping_charge: data.shipping_charge ?? "0",
          store_status: data.store_status || "open",
        });
      } catch (err) {
        setError(err.message || "Unable to load store settings.");
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await api.patch(
        "/api/admin/settings/",
        {
          ...settings,
          tax_rate: Number(settings.tax_rate),
          shipping_charge: Number(settings.shipping_charge),
        },
        { headers }
      );

      setSuccess("Store settings saved successfully.");
    } catch (err) {
      setError(err.message || "Unable to save settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Loading store settings...</p>;
  }

  return (
    <section className="admin-page">
      <h1>Store Settings</h1>
      <p>Manage your PrintNest store configuration.</p>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <form onSubmit={handleSubmit} className="settings-form">
        <h2>General Information</h2>

        <label>Store Name</label>
        <input
          name="store_name"
          value={settings.store_name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={settings.email}
          onChange={handleChange}
        />

        <label>Phone</label>
        <input
          name="phone"
          value={settings.phone}
          onChange={handleChange}
        />

        <label>Address</label>
        <textarea
          name="address"
          value={settings.address}
          onChange={handleChange}
          rows="3"
        />

        <h2>Payment & Shipping</h2>

        <label>Currency</label>
        <select
          name="currency"
          value={settings.currency}
          onChange={handleChange}
        >
          <option value="INR">INR (₹)</option>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
        </select>

        <label>Tax Rate (%)</label>
        <input
          type="number"
          name="tax_rate"
          min="0"
          max="999.99"
          step="0.01"
          value={settings.tax_rate}
          onChange={handleChange}
        />

        <label>Shipping Charge</label>
        <input
          type="number"
          name="shipping_charge"
          min="0"
          step="0.01"
          value={settings.shipping_charge}
          onChange={handleChange}
        />

        <h2>Store Availability</h2>

        <label>Store Status</label>
        <select
          name="store_status"
          value={settings.store_status}
          onChange={handleChange}
        >
          <option value="open">Open</option>
          <option value="maintenance">Maintenance</option>
        </select>

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </section>
  );
}

export default StoreSettings;
