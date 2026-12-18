
import { useEffect, useMemo, useState } from "react";
import { Button, Input } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

const REQUEST_STATUSES = [
  "pending",
  "reviewing",
  "quoted",
  "approved",
  "in_production",
  "completed",
  "rejected",
  "cancelled",
];

const formatStatus = (status) =>
  status.replaceAll("_", " ").replace(/\b\w/g, (letter) =>
    letter.toUpperCase()
  );

function CustomRequests() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await api.get("/api/requests/admin/", {
        headers: {
          Authorization: `Bearer ${getAdminToken()}`,
        },
      });

      setRequests(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(err.message || "Unable to load custom requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        String(request.id),
        request.customer_name,
        request.customer_email,
        request.title,
      ].some((value) => (value || "").toLowerCase().includes(searchText));

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

  const openDetails = async (request) => {
    try {
      const data = await api.get(`/api/requests/admin/${request.id}/`, {
        headers: {
          Authorization: `Bearer ${getAdminToken()}`,
        },
      });

      setSelectedRequest(data);
      setSelectedStatus(data.status);
      setAdminNotes(data.admin_notes || "");
      setError("");
      setSuccess("");
    } catch (err) {
      setError(err.message || "Unable to load request details.");
    }
  };

  const saveChanges = async () => {
    if (!selectedRequest) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updated = await api.patch(
        `/api/requests/admin/${selectedRequest.id}/`,
        {
          status: selectedStatus,
          admin_notes: adminNotes,
        },
        {
          headers: {
            Authorization: `Bearer ${getAdminToken()}`,
          },
        }
      );

      setSelectedRequest(updated);
      setSelectedStatus(updated.status);
      setAdminNotes(updated.admin_notes || "");

      await fetchRequests();
      setSuccess("Custom request updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update custom request.");
    } finally {
      setSaving(false);
    }
  };

  const getDesignFileUrl = (file) => {
    if (!file) return "";
    return file.startsWith("http")
      ? file
      : `http://127.0.0.1:8000${file.startsWith("/") ? "" : "/"}${file}`;
  };

  return (
    <div className="page-content">
      <h1>Custom Requests</h1>
      <p>Review customer requests for customized 3D printed products.</p>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <div className="order-filters">
        <Input
          label="Search Requests"
          placeholder="Search by ID, customer, email or title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div>
          <label htmlFor="request-status-filter">Filter by Status</label>
          <select
            id="request-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Requests</option>
            {REQUEST_STATUSES.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <h2>Requests ({filteredRequests.length})</h2>

      {loading ? (
        <p>Loading custom requests...</p>
      ) : filteredRequests.length === 0 ? (
        <p>No matching custom requests found.</p>
      ) : (
        <div className="orders-list">
          {filteredRequests.map((request) => (
            <div className="order-row" key={request.id}>
              <div>
                <strong>
                  #{request.id}: {request.title}
                </strong>
                <p>Customer: {request.customer_name}</p>
                <p>Email: {request.customer_email}</p>
                <p>Status: {formatStatus(request.status)}</p>
                <p>
                  Date:{" "}
                  {request.created_at
                    ? new Date(request.created_at).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>

              <div className="order-actions">
                <Button
                  variant="secondary"
                  onClick={() => openDetails(request)}
                >
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedRequest && (
        <div className="order-details">
          <h2>Request Details: #{selectedRequest.id}</h2>

          <p>Customer: {selectedRequest.customer_name}</p>
          <p>Email: {selectedRequest.customer_email}</p>
          <p>Title: {selectedRequest.title}</p>
          <p>Material: {selectedRequest.material}</p>
          <p>Color: {selectedRequest.color || "Not specified"}</p>
          <p>Quantity: {selectedRequest.quantity}</p>
          <p>Description: {selectedRequest.description}</p>

          <p>
            Submitted:{" "}
            {selectedRequest.created_at
              ? new Date(selectedRequest.created_at).toLocaleString()
              : "N/A"}
          </p>

          <p>
            Design File:{" "}
            {selectedRequest.design_file ? (
              <a
                href={getDesignFileUrl(selectedRequest.design_file)}
                target="_blank"
                rel="noreferrer"
              >
                View / Download Design
              </a>
            ) : (
              "No design file uploaded"
            )}
          </p>

          <div>
            <label htmlFor="request-status-update">Update Status</label>
            <select
              id="request-status-update"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {REQUEST_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="admin-notes">Admin Notes</label>
            <textarea
              id="admin-notes"
              rows="4"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add internal notes about this request..."
            />
          </div>

          <div className="order-actions">
            <Button onClick={saveChanges} disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>

            <Button
              variant="secondary"
              onClick={() => setSelectedRequest(null)}
            >
              Close Details
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomRequests;
