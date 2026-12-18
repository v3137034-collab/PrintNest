


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function RegisterPage() {
  const { register } = useAuth();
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
      await register(form);
      navigate("/login", {
        replace: true,
        state: { message: "Registration successful. Please log in." },
      });
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    { name: "first_name", label: "First name", type: "text" },
    { name: "last_name", label: "Last name", type: "text" },
    { name: "email", label: "Email address", type: "email" },
    { name: "password", label: "Password", type: "password" },
    {
      name: "password_confirm",
      label: "Confirm password",
      type: "password",
    },
  ];

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900 text-center">
        Create Your Account
      </h1>

      <p className="text-gray-600 text-center mt-3">
        Register with PrintNest to manage your orders.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="block text-sm font-medium mb-2"
            >
              {field.label}
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              required
              autoComplete={
                field.name === "password"
                  ? "new-password"
                  : field.name === "password_confirm"
                    ? "new-password"
                    : field.name
              }
              value={form[field.name]}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>
        ))}

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 text-white rounded-lg py-3 hover:bg-blue-700 disabled:opacity-60"
        >
          {submitting ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Already registered?{" "}
        <Link to="/login" className="text-blue-600 font-medium">
          Login here
        </Link>
      </p>
    </main>
  );
}

export default RegisterPage;
