
import { useEffect, useMemo, useState } from "react";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

function ContentFAQ() {
  const [pages, setPages] = useState([]);
  const [faqs, setFaqs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [editingItem, setEditingItem] = useState(null);

  const [form, setForm] = useState({
    type: "Content",
    title: "",
    slug: "",
    category: "",
    body: "",
    meta_description: "",
    sort_order: 0,
  });

  const token = getAdminToken();

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [pageData, faqData] = await Promise.all([
        api.get("/api/content/admin/pages/", { headers }),
        api.get("/api/content/admin/faqs/", { headers }),
      ]);

      setPages(Array.isArray(pageData) ? pageData : pageData.results || []);
      setFaqs(Array.isArray(faqData) ? faqData : faqData.results || []);
    } catch (err) {
      setError(err.message || "Failed to load content.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const allItems = useMemo(() => {
    const pageItems = pages.map((page) => ({
      id: page.id,
      key: `page-${page.id}`,
      type: "Content",
      title: page.title,
      slug: page.slug,
      category: "Website Page",
      body: page.content,
      meta_description: page.meta_description,
      isPublished: page.is_published,
      status: page.is_published ? "Published" : "Draft",
    }));

    const faqItems = faqs.map((faq) => ({
      id: faq.id,
      key: `faq-${faq.id}`,
      type: "FAQ",
      title: faq.question,
      category: faq.category,
      body: faq.answer,
      sort_order: faq.sort_order,
      isPublished: faq.is_active,
      status: faq.is_active ? "Published" : "Draft",
    }));

    return [...pageItems, ...faqItems];
  }, [pages, faqs]);

  const filteredItems = allItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.body.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  const resetForm = () => {
    setForm({
      type: "Content",
      title: "",
      slug: "",
      category: "",
      body: "",
      meta_description: "",
      sort_order: 0,
    });

    setEditingItem(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleEdit = (item) => {
    setEditingItem(item);

    setForm({
      type: item.type,
      title: item.title,
      slug: item.slug || "",
      category: item.category || "",
      body: item.body,
      meta_description: item.meta_description || "",
      sort_order: item.sort_order || 0,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setSuccess("");

      if (form.type === "Content") {
        const payload = {
          title: form.title,
          slug: form.slug,
          content: form.body,
          meta_description: form.meta_description,
          is_published: editingItem
            ? editingItem.isPublished
            : false,
        };

        if (editingItem) {
          await api.patch(
            `/api/content/admin/pages/${editingItem.id}/`,
            payload,
            { headers }
          );
        } else {
          await api.post(
            "/api/content/admin/pages/",
            payload,
            { headers }
          );
        }
      } else {
        const payload = {
          question: form.title,
          answer: form.body,
          category: form.category,
          sort_order: Number(form.sort_order),
          is_active: editingItem
            ? editingItem.isPublished
            : true,
        };

        if (editingItem) {
          await api.patch(
            `/api/content/admin/faqs/${editingItem.id}/`,
            payload,
            { headers }
          );
        } else {
          await api.post(
            "/api/content/admin/faqs/",
            payload,
            { headers }
          );
        }
      }

      setSuccess(
        editingItem
          ? "Item updated successfully."
          : "Item created successfully."
      );

      resetForm();
      await loadData();
    } catch (err) {
      setError(err.message || "Unable to save item.");
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      setError("");
      setSuccess("");

      if (item.type === "Content") {
        await api.patch(
          `/api/content/admin/pages/${item.id}/`,
          { is_published: !item.isPublished },
          { headers }
        );
      } else {
        await api.patch(
          `/api/content/admin/faqs/${item.id}/`,
          { is_active: !item.isPublished },
          { headers }
        );
      }

      setSuccess("Status updated successfully.");
      await loadData();
    } catch (err) {
      setError(err.message || "Unable to update status.");
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const endpoint =
        item.type === "Content"
          ? `/api/content/admin/pages/${item.id}/`
          : `/api/content/admin/faqs/${item.id}/`;

      await api.delete(endpoint, { headers });

      setSuccess("Item deleted successfully.");

      if (editingItem?.key === item.key) {
        resetForm();
      }

      await loadData();
    } catch (err) {
      setError(err.message || "Unable to delete item.");
    }
  };

  return (
    <section className="admin-page">
      <h1>Content & FAQ Management</h1>
      <p>Manage website pages and frequently asked questions.</p>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <div className="content-form">
        <h2>{editingItem ? "Edit Item" : "Add New Item"}</h2>

        <form onSubmit={handleSubmit}>
          <label>Type</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            disabled={Boolean(editingItem)}
          >
            <option value="Content">Website Content</option>
            <option value="FAQ">FAQ</option>
          </select>

          <label>
            {form.type === "Content" ? "Page Title" : "Question"}
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />

          {form.type === "Content" ? (
            <>
              <label>Page Slug</label>
              <input
                type="text"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="about-us"
                required
              />

              <label>Meta Description</label>
              <input
                type="text"
                name="meta_description"
                value={form.meta_description}
                onChange={handleChange}
                maxLength={300}
              />
            </>
          ) : (
            <>
              <label>Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Orders, Payments, Shipping..."
              />

              <label>Sort Order</label>
              <input
                type="number"
                name="sort_order"
                min="0"
                value={form.sort_order}
                onChange={handleChange}
              />
            </>
          )}

          <label>
            {form.type === "Content" ? "Page Content" : "Answer"}
          </label>
          <textarea
            name="body"
            value={form.body}
            onChange={handleChange}
            rows="6"
            required
          />

          <button type="submit">
            {editingItem ? "Update Item" : "Add Item"}
          </button>

          {editingItem && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="content-list">
        <h2>Existing Content & FAQs</h2>

        <input
          type="text"
          placeholder="Search content or FAQs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Items</option>
          <option value="Content">Website Content</option>
          <option value="FAQ">FAQs</option>
        </select>

        {loading ? (
          <p>Loading content...</p>
        ) : filteredItems.length === 0 ? (
          <p>No content or FAQs found.</p>
        ) : (
          <div className="content-items">
            {filteredItems.map((item) => (
              <article key={item.key} className="content-item">
                <div>
                  <h3>{item.title}</h3>
                  <p>Type: {item.type}</p>
                  <p>Category: {item.category || "General"}</p>
                  <p>Status: {item.status}</p>
                  {item.slug && <p>Slug: {item.slug}</p>}
                </div>

                <div className="content-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleStatus(item)}
                  >
                    {item.isPublished ? "Unpublish" : "Publish"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ContentFAQ;
