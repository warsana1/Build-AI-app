import { reviewRepository } from "../repositories/review.repository";
import { llmClient } from "../llm/client";

export const reviewService = {
  async summarizeReviews(productId: number): Promise<string> {
    const existingSummary = await reviewRepository.getReviewSummary(productId);
    if (existingSummary) {
      return existingSummary;
    }
    const reviews = await reviewRepository.getReviews(productId, 10);

    const joinedReviews = reviews.map((r) => r.content).join("\n");

    const response = await llmClient.summarizeReviews(joinedReviews);

    const summary = response;
    await reviewRepository.storeReviewSummary(productId, summary);
    return summary;
  },
};
