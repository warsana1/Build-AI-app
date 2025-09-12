import axios from "axios";

export interface Props {
  productId: number;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  content: string;
  createdAt: string;
}

export type ReviewResponse = {
  summary: string | null;
  reviews: Review[];
};

export type SummaryResponse = {
  summary: string;
};

export const reviewsApi = {
  async summarizeReviews(productId: number) {
    const { data } = await axios.post<SummaryResponse>(
      `/api/products/${productId}/reviews/summarize`
    );
    return data;
  },

  async fetchReviews(productId: number) {
    const { data } = await axios.get<ReviewResponse>(
      `/api/products/${productId}/reviews`
    );
    return data;
  },
};
