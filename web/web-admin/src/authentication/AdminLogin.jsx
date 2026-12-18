
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, Input } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { saveAdminToken } from "../utils/adminAuth";

function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.username || !form.password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await api.post(
        "/api/accounts/admin-login/",
        {
          username: form.username,
          password: form.password,
        }
      );

      saveAdminToken(data.access, data.refresh);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.message || "Invalid credentials or admin access denied."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-container">
      <form
        className="admin-login-card"
        onSubmit={handleSubmit}
      >
        <h1>PrintNest Admin</h1>
        <p>Sign in to manage your store.</p>

        {error && (
          <p className="error-message">{error}</p>
        )}

        <Input
          label="Admin Username"
          type="text"
          name="username"
          placeholder="Enter admin username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login to Dashboard"}
        </Button>

        <p className="back-link">
          <Link to="/">Back to Admin Home</Link>
        </p>
      </form>
    </main>
  );
}

export default AdminLogin;
