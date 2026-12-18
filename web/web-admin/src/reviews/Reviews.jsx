
import { useEffect, useMemo, useState } from "react";
import { Button, Input } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getAdminToken } from "../utils/adminAuth";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [selectedReview, setSelectedReview] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getAdminToken();

      const data = await api.get("/api/admin/reviews/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReviews(data);
    } catch (err) {
      setError(err.message || "Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const customer = (
        review.customer_name || review.customer_email || ""
      ).toLowerCase();

      const product = (review.product_name || "").toLowerCase();

      const matchesSearch =
        customer.includes(search.toLowerCase()) ||
        product.includes(search.toLowerCase()) ||
        (review.customer_email || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesRating =
        ratingFilter === "All" ||
        review.rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [reviews, search, ratingFilter]);

  const updateStatus = async (id, isApproved) => {
    try {
      setError("");
      setSuccess("");

      const token = getAdminToken();

      const updatedReview = await api.patch(
       `/api/admin/reviews/${id}/`,
        {
          is_approved: isApproved,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReviews((previous) =>
        previous.map((review) =>
          review.id === id ? updatedReview : review
        )
      );

      setSelectedReview((previous) =>
        previous?.id === id ? updatedReview : previous
      );

      setSuccess(
        isApproved
          ? "Review approved successfully."
          : "Review unapproved successfully."
      );
    } catch (err) {
      setError(err.message || "Failed to update review.");
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this review?")) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      const token = getAdminToken();

      await api.delete(`/api/admin/reviews/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReviews((previous) =>
        previous.filter((review) => review.id !== id)
      );

      setSelectedReview((previous) =>
        previous?.id === id ? null : previous
      );

      setSuccess("Review deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete review.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="page-content">
      <h1>Reviews Management</h1>
      <p>Manage customer feedback and product reviews.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <div className="order-filters">
        <Input
          label="Search Reviews"
          placeholder="Search by customer or product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div>
          <label htmlFor="rating-filter">Filter by Rating</label>
          <select
            id="rating-filter"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      <h2>Customer Reviews ({filteredReviews.length})</h2>

      {loading ? (
        <p>Loading reviews...</p>
      ) : (
        <div className="orders-list">
          {filteredReviews.length === 0 ? (
            <p>No matching reviews found.</p>
          ) : (
            filteredReviews.map((review) => (
              <div className="order-row" key={review.id}>
                <div>
                  <strong>
                    {review.customer_name ||
                      review.customer_email ||
                      "Customer"}
                  </strong>

                  <p>Email: {review.customer_email || "Not available"}</p>
                  <p>Product: {review.product_name}</p>

                  <p>
                    Rating: {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </p>

                  <p>{review.comment}</p>

                  <p>
                    Status: {review.is_approved ? "Approved" : "Pending"}
                  </p>

                  <p>Date: {formatDate(review.created_at)}</p>
                </div>

                <div className="order-actions">
                  <Button
                    variant="secondary"
                    onClick={() => setSelectedReview(review)}
                  >
                    View Details
                  </Button>

                  <Button
                    onClick={() =>
                      updateStatus(review.id, !review.is_approved)
                    }
                  >
                    {review.is_approved ? "Unapprove" : "Approve"}
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => deleteReview(review.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {selectedReview && (
        <div className="order-details">
          <h2>Review Details</h2>

          <p>Customer: {selectedReview.customer_name || "Customer"}</p>
          <p>Email: {selectedReview.customer_email}</p>
          <p>Product: {selectedReview.product_name}</p>
          <p>Rating: {selectedReview.rating}/5</p>
          <p>Comment: {selectedReview.comment}</p>

          <p>
            Status: {selectedReview.is_approved ? "Approved" : "Pending"}
          </p>

          <p>Date: {formatDate(selectedReview.created_at)}</p>

          <Button
            variant="secondary"
            onClick={() => setSelectedReview(null)}
          >
            Close Details
          </Button>
        </div>
      )}
    </div>
  );
}

export default Reviews;
