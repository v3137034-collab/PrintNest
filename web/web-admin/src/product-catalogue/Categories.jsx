
import { useEffect, useState } from "react";

import { Button, Table } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    name: "",
    description: "",
    is_active: true,
  };

  const [form, setForm] = useState(initialForm);

  const getHeaders = () => ({
    Authorization: `Bearer ${getAdminToken()}`,
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await api.get("/api/admin/categories/", {
        headers: getHeaders(),
      });

      setCategories(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      setError(err.message || "Unable to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await api.patch(
          `/api/admin/categories/${editingId}/`,
          form,
          { headers: getHeaders() }
        );
      } else {
        await api.post(
          "/api/admin/categories/",
          form,
          { headers: getHeaders() }
        );
      }

      resetForm();
      await fetchCategories();
    } catch (err) {
      setError(err.message || "Unable to save category.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);

    setForm({
      name: category.name,
      description: category.description || "",
      is_active: category.is_active,
    });

    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      setError("");

      await api.delete(`/api/admin/categories/${id}/`, {
        headers: getHeaders(),
      });

      await fetchCategories();
    } catch (err) {
      setError(
        err.message ||
        "Unable to delete category. It may contain existing products."
      );
    }
  };

  const columns = [
    { key: "name", label: "Category Name" },
    { key: "description", label: "Description" },
    {
      key: "is_active",
      label: "Status",
      render: (value) => value ? "Active" : "Inactive",
    },
  ];

  return (
    <div className="page-content">
      <h1>Category Management</h1>
      <p>Manage your product categories.</p>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Category" : "Add New Category"}</h2>

        <label>Category Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter category name"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter category description"
        />

        <label>
          <input
            type="checkbox"
            name="is_active"
            checked={form.is_active}
            onChange={handleChange}
          />
          {" "}Active Category
        </label>

        <Button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : editingId
              ? "Update Category"
              : "Add Category"}
        </Button>

        {editingId && (
          <Button
            type="button"
            variant="secondary"
            onClick={resetForm}
          >
            Cancel Edit
          </Button>
        )}
      </form>

      <h2>Categories</h2>

      {loading ? (
        <p>Loading categories...</p>
      ) : categories.length === 0 ? (
        <p>No categories found.</p>
      ) : (
        <>
          <Table columns={columns} data={categories} />

          <div className="product-actions">
            {categories.map((category) => (
              <div key={category.id} className="product-action-row">
                <span>
                  {category.name} (
                  {category.is_active ? "Active" : "Inactive"})
                </span>

                <div>
                  <Button
                    variant="secondary"
                    onClick={() => handleEdit(category)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => handleDelete(category.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Categories;
