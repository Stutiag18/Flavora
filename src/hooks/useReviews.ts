"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ReviewWithUser, ApiResponse } from "@/types";
import type { ReviewInput } from "@/lib/validations/review";

interface UseReviewsParams {
  dishId?: string;
  restaurantId?: string;
  filter?: "all" | "local" | "tourist";
  page?: number;
}

export function useReviews(params: UseReviewsParams = {}) {
  const { dishId, restaurantId, filter = "all", page = 1 } = params;

  return useQuery({
    queryKey: ["reviews", params],
    queryFn: async (): Promise<ApiResponse<ReviewWithUser[]>> => {
      const searchParams = new URLSearchParams();
      if (dishId) searchParams.set("dishId", dishId);
      if (restaurantId) searchParams.set("restaurantId", restaurantId);
      if (filter !== "all") searchParams.set("filter", filter);
      searchParams.set("page", page.toString());

      const res = await fetch(`/api/reviews?${searchParams}`);
      if (!res.ok) throw new Error("Failed to fetch reviews");
      return res.json();
    },
    enabled: !!(dishId || restaurantId),
  });
}

export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ReviewInput) => {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create review");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({ queryKey: ["restaurants"] });
      queryClient.invalidateQueries({ queryKey: ["dishes"] });
    },
  });
}

export function useToggleHelpful() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reviewId: string) => {
      const res = await fetch(`/api/reviews/${reviewId}/helpful`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Failed to toggle helpful");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}
