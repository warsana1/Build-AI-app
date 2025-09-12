import StarRating from "./StarRating";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { HiSparkles } from "react-icons/hi";
import ReviewSkelaton from "./ReviewSkelaton";
import {
  reviewsApi,
  type Props,
  type ReviewResponse,
  type SummaryResponse,
} from "./reviewsApi";

const ReviewList = ({ productId }: Props) => {
  const { mutate, isPending, isError, data } = useMutation<SummaryResponse>({
    mutationFn: async () => reviewsApi.summarizeReviews(productId),
  });
  const {
    data: reviewData,
    isLoading,
    error,
  } = useQuery<ReviewResponse>({
    queryKey: ["reviews", productId],
    queryFn: async () => reviewsApi.fetchReviews(productId),
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5">
        {[1, 2, 3].map((placeholder) => (
          <ReviewSkelaton key={placeholder} />
        ))}
      </div>
    );
  }
  if (error) {
    return <div className="text-red-500">{error.message}</div>;
  }

  if (!reviewData || reviewData.reviews.length === 0) {
    return <div>No reviews available.</div>;
  }

  const currentSummary = reviewData.summary || data?.summary;

  return (
    <>
      <div>
        <div className="mb-3">
          {currentSummary ? (
            <p>{currentSummary}</p>
          ) : (
            <div>
              <Button
                className="cursor-pointer"
                onClick={() => mutate()}
                disabled={isPending}
              >
                <HiSparkles />
                Summarize
              </Button>
              {isPending && (
                <div className="py-3">
                  <ReviewSkelaton />
                </div>
              )}
              {isError && (
                <div className="text-red-500">
                  Could not fetch reviews. Try again
                </div>
              )}
            </div>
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
