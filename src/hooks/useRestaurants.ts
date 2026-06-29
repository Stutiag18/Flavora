"use client";

import { useQuery } from "@tanstack/react-query";
import type { RestaurantCard, RestaurantDetail, ApiResponse } from "@/types";

interface UseRestaurantsParams {
  citySlug?: string;
  cuisineType?: string[];
  priceRange?: string[];
  page?: number;
  limit?: number;
}

export function useRestaurants(params: UseRestaurantsParams = {}) {
  const { citySlug, cuisineType, priceRange, page = 1, limit = 12 } = params;

  return useQuery({
    queryKey: ["restaurants", params],
    queryFn: async (): Promise<ApiResponse<RestaurantCard[]>> => {
      const searchParams = new URLSearchParams();
      if (citySlug) searchParams.set("city", citySlug);
      if (cuisineType?.length) searchParams.set("cuisine", cuisineType.join(","));
      if (priceRange?.length) searchParams.set("price", priceRange.join(","));
      searchParams.set("page", page.toString());
      searchParams.set("limit", limit.toString());

      const res = await fetch(`/api/restaurants?${searchParams}`);
      if (!res.ok) throw new Error("Failed to fetch restaurants");
      return res.json();
    },
  });
}

export function useRestaurant(id: string) {
  return useQuery({
    queryKey: ["restaurant", id],
    queryFn: async (): Promise<RestaurantDetail> => {
      const res = await fetch(`/api/restaurants/${id}`);
      if (!res.ok) throw new Error("Failed to fetch restaurant");
      const json = await res.json();
      return json.data;
    },
    enabled: !!id,
  });
}
