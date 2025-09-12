import axios from "axios";
import StarRating from "./StarRating";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { HiSparkles } from "react-icons/hi";
import { useState } from "react";
import ReviewSkelaton from "./ReviewSkelaton";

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

type SummaryResponse = {
  summary: string;
};

const ReviewList = ({ productId }: Props) => {
  const { mutate, isPending, isError, data } = useMutation<SummaryResponse>({
    mutationFn: async () => summarizeReviews(),
  });
  const {
    data: reviewData,
    isLoading,
    error,
  } = useQuery<ReviewResponse>({
    queryKey: ["reviews", productId],
    queryFn: async () => fetchReviews(),
  });

  const summarizeReviews = async () => {
    const { data } = await axios.post<SummaryResponse>(
      `/api/products/${productId}/reviews/summarize`
    );
    return data;
  };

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
