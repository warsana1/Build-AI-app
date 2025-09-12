import { useEffect, useState } from "react";
import axios from "axios";
import StarRating from "./StarRating";
import Skeleton from "react-loading-skeleton";

interface Props {
  productId: number;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  content: string;
  createdAt: string;
}

type ReviewResponse = {
  summary: string | null;
  reviews: Review[];
};

const ReviewList = ({ productId }: Props) => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [reviewData, setReviewData] = useState<ReviewResponse | null>(null);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get<ReviewResponse>(
        `/api/products/${productId}/reviewsx`
      );
      setReviewData(data);
    } catch (error) {
      setError("Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col gap-5">
        {[1, 2, 3].map((placeholder) => (
          <div key={placeholder}>
            <Skeleton width={150} />
            <Skeleton width={100} />
            <Skeleton count={2} />
          </div>
        ))}
      </div>
    );
  }
  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <>
      <div className="flex flex-col gap-5">
        {reviewData?.reviews.map((review) => (
          <div key={review.id}>
            <div className="font-semibold">{review.author}</div>
            <div>
              <StarRating rating={review.rating} />
            </div>
            <p className="py-2">{review.content}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ReviewList;
