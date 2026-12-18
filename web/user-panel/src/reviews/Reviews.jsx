
import { useState } from "react";
import { Button, Input } from "@printnest/shared-ui";

function Reviews() {
  const [product, setProduct] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!product.trim() || !review.trim()) {
      setMessage("Please complete all fields.");
      return;
    }

    setMessage("Your review has been submitted successfully (demo).");
    setProduct("");
    setRating("5");
    setReview("");
  };

  return (
    <section className="page-container">
      <h1>My Reviews</h1>
      <p>Share your experience with PrintNest products.</p>

      <form className="content-card" onSubmit={handleSubmit}>
        <Input
          label="Product Name"
          value={product}
          onChange={(event) => setProduct(event.target.value)}
          placeholder="Enter product name"
          required
        />

        <label htmlFor="rating">Rating</label>
        <select
          id="rating"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Fair</option>
          <option value="1">1 - Poor</option>
        </select>

        <label htmlFor="review">Your Review</label>
        <textarea
          id="review"
          value={review}
          onChange={(event) => setReview(event.target.value)}
          placeholder="Write your feedback"
          required
        />

        <Button type="submit">Submit Review</Button>

        {message && <p role="status">{message}</p>}
      </form>
    </section>
  );
}

export default Reviews;
