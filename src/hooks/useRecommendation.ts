"use client";

import { useMutation } from "@tanstack/react-query";

interface RecommendationRequest {
  citySlug: string;
  mood: string;
}

interface RecommendationResponse {
  dish: string;
  restaurant: string;
  reason: string;
}

export function useRecommendation() {
  return useMutation({
    mutationFn: async (params: RecommendationRequest): Promise<RecommendationResponse> => {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to get recommendation");
      }
      const json = await res.json();
      return json.data;
    },
  });
}
