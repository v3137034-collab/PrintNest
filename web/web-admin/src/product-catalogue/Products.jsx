
import { useEffect, useState } from "react";

import { Button, Table } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    name: "",
    sku: "",
    category: "",
    description: "",
    price: "",
    stock: "",
    is_active: true,
  };

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);

  const getHeaders = () => ({
    Authorization: `Bearer ${getAdminToken()}`,
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [productData, categoryData] = await Promise.all([
        api.get("/api/admin/products/", {
          headers: getHeaders(),
        }),
        api.get("/api/categories/"),
      ]);

      setProducts(Array.isArray(productData) ? productData : productData.results || []);
      setCategories(
        Array.isArray(categoryData) ? categoryData : categoryData.results || []
      );
    } catch (err) {
      setError(err.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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
    setImage(null);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("sku", form.sku);
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("is_active", String(form.is_active));

      if (image) {
        formData.append("image", image);
      }

      if (editingId) {
        await api.patch(
          `/api/admin/products/${editingId}/`,
          formData,
          { headers: getHeaders() }
        );
      } else {
        await api.post(
          "/api/admin/products/",
          formData,
          { headers: getHeaders() }
        );
      }

      resetForm();
      await fetchData();
    } catch (err) {
      setError(err.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name || "",
      sku: product.sku || "",
      category: String(product.category || ""),
      description: product.description || "",
      price: String(product.price || ""),
      stock: String(product.stock ?? 0),
      is_active: product.is_active,
    });

    setImage(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      setError("");

      await api.delete(`/api/admin/products/${id}/`, {
        headers: getHeaders(),
      });

      await fetchData();
    } catch (err) {
      setError(err.message || "Unable to delete product.");
    }
  };

  const columns = [
    { key: "name", label: "Product Name" },
    { key: "sku", label: "SKU" },
    { key: "category_name", label: "Category" },
    { key: "price", label: "Price (₹)" },
    { key: "stock", label: "Stock" },
    {
      key: "is_active",
      label: "Status",
      render: (value) => value ? "Active" : "Inactive",
    },
  ];

  return (
    <div className="page-content">
      <h1>Product Catalogue</h1>
      <p>Manage your store products.</p>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

        <label>Product Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />

        <label>SKU</label>
        <input
          name="sku"
          value={form.sku}
          onChange={handleChange}
          placeholder="Enter unique SKU"
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter product description"
          required
        />

        <label>Price (₹)</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <label>Stock Quantity</label>
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          min="0"
          step="1"
          required
        />

        <label>Product Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0] || null)}
        />

        <label>
          <input
            type="checkbox"
            name="is_active"
            checked={form.is_active}
            onChange={handleChange}
          />
          {" "}Active Product
        </label>

        <Button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : editingId
              ? "Update Product"
              : "Add Product"}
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

      <h2>Products</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <>
          <Table columns={columns} data={products} />

          <div className="product-actions">
            {products.map((product) => (
              <div key={product.id} className="product-action-row">
                <span>
                  {product.name} ({product.sku})
                </span>

                <div>
                  <Button
                    variant="secondary"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => handleDelete(product.id)}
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

export default Products;
