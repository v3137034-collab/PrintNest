
import { useState } from "react";
import { api } from "../../../shared-ui/services/api";
import { useAuth } from "../auth/AuthContext";

function CustomRequests() {
  const { accessToken, isAuthenticated } = useAuth();

  const [form, setForm] = useState({
    title: "",
    description: "",
    material: "PLA",
    color: "",
    quantity: 1,
  });

  const [designFile, setDesignFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!isAuthenticated) {
      setError("Please log in before submitting a custom request.");
      return;
    }

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (designFile) {
      data.append("design_file", designFile);
    }

    try {
      setLoading(true);

      await api.post("/api/requests/", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      setMessage("Your custom request was submitted successfully!");

      setForm({
        title: "",
        description: "",
        material: "PLA",
        color: "",
        quantity: 1,
      });

      setDesignFile(null);
      e.target.reset();
    } catch (err) {
      setError(
        err.message || "Unable to submit your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-2 text-3xl font-bold">
          Custom 3D Printing Request
        </h1>

        <p className="mb-8 text-gray-600">
          Tell us about your design and upload your 3D model.
        </p>

        {!isAuthenticated && (
          <p className="mb-5 rounded bg-yellow-100 p-3 text-yellow-800">
            Please log in to submit a custom request.
          </p>
        )}

        {message && (
          <p className="mb-5 rounded bg-green-100 p-3 text-green-800">
            {message}
          </p>
        )}

        {error && (
          <p className="mb-5 rounded bg-red-100 p-3 text-red-800">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block font-medium">
              Request Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              maxLength={200}
              className="w-full rounded-lg border p-3"
              placeholder="Example: Custom phone stand"
            />
          </div>

          <div>
            <label className="mb-1 block font-medium">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full rounded-lg border p-3"
              placeholder="Describe your design requirements..."
            />
          </div>

          <div>
            <label className="mb-1 block font-medium">
              Material
            </label>
            <select
              name="material"
              value={form.material}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            >
              <option value="PLA">PLA</option>
              <option value="ABS">ABS</option>
              <option value="PETG">PETG</option>
              <option value="Resin">Resin</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block font-medium">
              Color
            </label>
            <input
              name="color"
              value={form.color}
              onChange={handleChange}
              maxLength={50}
              className="w-full rounded-lg border p-3"
              placeholder="Preferred color"
            />
          </div>

          <div>
            <label className="mb-1 block font-medium">
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block font-medium">
              Upload 3D Design File
            </label>
            <input
              type="file"
              accept=".stl,.obj,.3mf,.step,.stp"
              onChange={(e) =>
                setDesignFile(e.target.files?.[0] || null)
              }
              className="w-full rounded-lg border p-3"
            />
            <p className="mt-1 text-sm text-gray-500">
              Accepted: STL, OBJ, 3MF, STEP, STP. Maximum 20 MB.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !isAuthenticated}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Custom Request"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustomRequests;
