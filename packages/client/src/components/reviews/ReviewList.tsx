import { useEffect, useState } from "react";
import axios from "axios";
import StarRating from "./StarRating";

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
  const [reviewData, setReviewData] = useState<ReviewResponse | null>(null);
  const fetchReviews = async () => {
    const { data } = await axios.get<ReviewResponse>(
      `/api/products/${productId}/reviews`
    );
    setReviewData(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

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
