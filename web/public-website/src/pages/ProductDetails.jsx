
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "@printnest/shared-ui/services/api";
import { useAuth } from "../auth/AuthContext";

function ProductDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [reviewError, setReviewError] = useState("");

  const fetchReviews = async () => {
    const data = await api.get(`/api/products/${id}/reviews/`);

    setReviews(
      Array.isArray(data) ? data : data.results || []
    );
  };

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const productData = await api.get(`/api/products/${id}/`);

        setProduct(productData);
        await fetchReviews();
      } catch (err) {
        setError(err.message || "Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setMessage("");
    setReviewError("");
    
    try {
      const token = sessionStorage.getItem("printnest_access");

      await api.post(
        `/api/products/${id}/reviews/`,
        {
            product: Number(id),
            rating: Number(rating),
            comment: comment.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        "Your review has been submitted and is waiting for admin approval."
      );

      setRating(5);
      setComment("");
    } catch (err) {
      setReviewError(err.message || "Unable to submit your review.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="text-center py-16">Loading product...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-600 py-16">{error}</p>
    );
  }

  if (!product) {
    return <p className="text-center py-16">Product not found.</p>;
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/products" className="text-blue-600 hover:underline">
        ← Back to Products
      </Link>

      <section className="mt-8 bg-white rounded-xl shadow-sm p-6">
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-96 object-contain rounded-lg mb-6"
          />
        )}

        <h1 className="text-3xl font-bold">{product.name}</h1>

        <p className="mt-3 text-gray-600">{product.description}</p>

        <p className="mt-5 text-2xl font-bold text-blue-600">
          ₹{Number(product.price).toFixed(2)}
        </p>

        <p className="mt-2 text-gray-600">
          Stock: {product.stock}
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">
          Customer Reviews
        </h2>

        {reviews.length === 0 ? (
          <p className="text-gray-600">No approved reviews yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-white border rounded-lg p-5"
              >
                <h3 className="font-semibold">
                  {review.customer_name || "Customer"}
                </h3>

                <p className="text-yellow-600 mt-1">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </p>

                <p className="text-gray-700 mt-3">
                  {review.comment}
                </p>

                <p className="text-sm text-gray-500 mt-3">
                  {new Date(review.created_at).toLocaleDateString()}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mt-12 bg-white border rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-5">
          Write a Review
        </h2>

        {!isAuthenticated ? (
          <p className="text-gray-600">
            Please{" "}
            <Link to="/login" className="text-blue-600 underline">
              log in
            </Link>{" "}
            to submit a review.
          </p>
        ) : (
          <form onSubmit={handleReviewSubmit}>
            <label className="block font-medium mb-2">
              Your Rating
            </label>

            <select
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              className="w-full border rounded-lg p-3 mb-5"
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>

            <label className="block font-medium mb-2">
              Your Comment
            </label>

            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Share your experience with this product..."
              required
              rows={4}
              className="w-full border rounded-lg p-3 mb-5"
            />

            {message && (
              <p className="text-green-600 mb-4">{message}</p>
            )}

            {reviewError && (
              <p className="text-red-600 mb-4">{reviewError}</p>
            )}

            <button
              type="submit"
              disabled={submitting || !comment.trim()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

export default ProductDetails;
