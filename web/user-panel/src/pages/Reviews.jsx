
import { useEffect, useState } from "react";
import { api } from "@printnest/shared-ui/services/api";
import { useAuth } from "../auth/AuthContext";

function Reviews() {
  const { accessToken } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api.get("/api/my-reviews/", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        setReviews(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        setError(err.message || "Unable to load reviews.");
      } finally {
        setLoading(false);
      }
    };

    if (accessToken) {
      fetchReviews();
    }
  }, [accessToken]);

  if (loading) {
    return <div className="p-6">Loading reviews...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Reviews</h1>

      {reviews.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6">
          You haven't submitted any product reviews yet.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg shadow p-5"
            >
              <h2 className="font-semibold">
                {review.product_name || `Product #${review.product}`}
              </h2>

              <p className="text-yellow-600 my-2">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>

              <p>{review.comment || "No comment provided."}</p>

              <p className="text-sm text-gray-500 mt-3">
                Submitted: {new Date(review.created_at).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Reviews;
