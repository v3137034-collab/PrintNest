
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirm: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.password !== form.password_confirm) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await api.post("/api/accounts/register/", form);

      navigate("/login", {
        state: {
          message: "Registration successful. Please login.",
        },
      });
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <p>Join the PrintNest community.</p>

        {error && <p className="error-message">{error}</p>}

        <Input
          label="First Name"
          name="first_name"
          value={form.first_name}
          onChange={handleChange}
          placeholder="Enter first name"
          required
        />

        <Input
          label="Last Name"
          name="last_name"
          value={form.last_name}
          onChange={handleChange}
          placeholder="Enter last name"
          required
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a password"
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          name="password_confirm"
          value={form.password_confirm}
          onChange={handleChange}
          placeholder="Confirm your password"
          required
        />

        <Button type="submit" disabled={submitting}>
          {submitting ? "Creating Account..." : "Create Account"}
        </Button>

        <p>
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </main>
  );
}

export default Register;
