
import { useEffect, useState } from "react";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

function Dashboard() {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true);
        setError("");

        const token = getAdminToken();

        const data = await api.get(
          "/api/admin/dashboard-stats/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setStatistics(data);
      } catch (err) {
        setError(
          err.message || "Unable to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  if (loading) {
    return (
      <section className="admin-page">
        <h1>Dashboard</h1>
        <p>Loading dashboard statistics...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="admin-page">
        <h1>Dashboard</h1>
        <p className="error-message">{error}</p>
      </section>
    );
  }

  const cards = [
    {
      title: "Total Orders",
      value: statistics.total_orders,
    },
    {
      title: "Total Products",
      value: statistics.total_products,
    },
    {
      title: "Total Customers",
      value: statistics.total_customers,
    },
    {
      title: "Pending Orders",
      value: statistics.pending_orders,
    },
    {
      title: "Total Custom Requests",
      value: statistics.total_custom_requests,
    },
    {
      title: "Pending Requests",
      value: statistics.pending_custom_requests,
    },
    {
      title: "Total Revenue",
      value: `₹${Number(statistics.total_revenue).toFixed(2)}`,
    },
  ];

  return (
    <section className="admin-page">
      <h1>Dashboard</h1>
      <p>Welcome to your PrintNest administration panel.</p>

      <div className="stats-grid">
        {cards.map((item) => (
          <div className="stat-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-panel">
        <h2>Store Overview</h2>

        <p>
          Your dashboard is connected to the PrintNest database.
        </p>

        <p>
          Paid order revenue: ₹
          {Number(statistics.total_revenue).toFixed(2)}
        </p>
      </div>
    </section>
  );
}

export default Dashboard;
