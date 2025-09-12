import axios from "axios";
import StarRating from "./StarRating";
import Skeleton from "react-loading-skeleton";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { HiSparkles } from "react-icons/hi";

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
  const {
    data: reviewData,
    isLoading,
    error,
  } = useQuery<ReviewResponse>({
    queryKey: ["reviews", productId],
    queryFn: async () => fetchReviews(),
  });

  const fetchReviews = async () => {
    const { data } = await axios.get<ReviewResponse>(
      `/api/products/${productId}/reviews`
    );
    return data;
  };

  if (isLoading) {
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
    return <div className="text-red-500">{error.message}</div>;
  }

  return (
    <>
      <div>
        <div className="mb-3">
          {reviewData?.summary ? (
            <p>{reviewData.summary}</p>
          ) : (
            <Button>
              <HiSparkles />
              Summarize
            </Button>
          )}
        </div>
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
      </div>
    </>
  );
};

export default ReviewList;
