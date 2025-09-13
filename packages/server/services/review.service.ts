import { reviewRepository } from "../repositories/review.repository";
import { llmClient } from "../llm/client";
import template from "../prompts/summarize-reviews.txt";

export const reviewService = {
  async summarizeReviews(productId: number): Promise<string> {
    const existingSummary = await reviewRepository.getReviewSummary(productId);
    if (existingSummary) {
      return existingSummary;
    }
    const reviews = await reviewRepository.getReviews(productId, 10);

    const joinedReviews = reviews.map((r) => r.content).join("\n");
    const prompt = template.replace("${reviews}", joinedReviews);

    const response = await llmClient.generateTextHF(joinedReviews);

    const summary = response;
    await reviewRepository.storeReviewSummary(productId, summary);
    return summary;
  },
};
