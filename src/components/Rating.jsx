import { useState } from "react";
import "./Rating.css";

export default function Rating() {
  const [rating, setRating] = useState(0);

  return (
    <div className="rating">
      <label>Estrelas:</label>
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${star <= rating ? "filled" : ""}`}
            onClick={() => setRating(star)}
          >
            ⭐
          </span>
        ))}
      </div>
      <input type="hidden" value={rating} />
    </div>
  );
}
